// Motor de edición del Sistema de Adquisición · Rostagnol Media.
// Basado en el motor de los reels de Sistema C3 de Mathías Rostagnol (noviembre de 2026).
// Un video = uno o más bloques (por ejemplo "no hagas esto" y "hacé esto"), con transición entre bloques,
// titular del gancho, subtítulos palabra por palabra, paneles sincronizados, cierre y placa final.
import React from 'react';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Audio, Video as Vid } from '@remotion/media';
import { B, FPS, H, Icono, IconoWhatsApp, Marca, Paleta, SEG, SEG_W, ease, gradText, lin, paleta, sp } from './ui';
import { Grafico, PANELES, Ref } from './paneles';

export type Palabra = { t: string; s: number; e: number };
type Seg = { bloque: string; toma: number; s: number; e: number; ini: number; from: number; dur: number; trim: number; palabras: Palabra[] };
type Bloque = { id: string; tono?: 'no' | 'si' | 'neutro'; etiqueta?: string | null; titular?: boolean; clave?: string[] };
type Efecto = { palabra: string; n?: number; fin?: boolean; sonido: string; vol?: number; dur?: number };
type Cta = { antes?: string; resaltado?: string; icono?: 'whatsapp' | 'link' | 'telefono' | 'calendario' | 'chat' } | null;
export type Props = {
  segs: Seg[]; voz: number; caras: Record<string, { x: number; y: number }>;
  bloques?: Bloque[]; claves?: string[]; marca?: Marca;
  cierre?: string | null; cierreDesde?: Ref; cta?: Cta;
  graficos?: Grafico[]; efectos?: Efecto[];
  marcaAgua?: { x: number; y: number; w: number; h: number } | null;
  musica?: boolean; zoom?: { abierto?: number; cerrado?: number };
};

export const PAUSA = 9;    // respiro de la transición entre bloques
export const PLACA = 81;   // placa final (2,7 s)
export const COLA = 4;
const limpia = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,:;"'()]/g, '');

// ---------- Tiempo ----------
export const info = (p: Props) => {
  const segs = p.segs;
  const cambios = segs.map((s, i) => (i > 0 && s.bloque !== segs[i - 1].bloque ? i : -1)).filter((i) => i > 0);
  const tCambios = cambios.map((i) => segs[i].ini);
  const nPausas = (t: number) => tCambios.filter((c) => t >= c - 0.001).length;
  const tl = (t: number) => Math.round(t * FPS) + PAUSA * nPausas(t);
  const finVoz = tl(p.voz) + 0;
  const placaIni = finVoz + COLA;
  const total = placaIni + (p.cta === null ? 24 : PLACA);
  const palabras = segs.flatMap((s) => s.palabras.map((w) => ({ ...w, bloque: s.bloque })));
  const W = (r?: Ref) => {
    if (!r) return 0;
    const hits = palabras.filter((w) => limpia(w.t) === limpia(r.palabra));
    const w = hits[r.n ?? 0] ?? hits[hits.length - 1];
    if (!w) throw new Error(`No encuentro la palabra "${r.palabra}" en el video`);
    return (r.fin ? w.e : w.s) + (r.mas ?? 0);
  };
  return { segs, cambios, tl, finVoz, placaIni, total, palabras, W };
};
export const duracion = (p: Props) => info(p).total;

// ---------- Cámara ----------
type Plano = { from: number; dur: number; trim: number; toma: number; bloque: string; z: number; primero: boolean };

const armarPlanos = (p: Props): Plano[] => {
  const { segs, cambios, tl } = info(p);
  const za = p.zoom?.abierto ?? 1.21, zc = p.zoom?.cerrado ?? 1.39;
  const planos: Plano[] = [];
  let par = 0;
  segs.forEach((s, i) => {
    const k = cambios.filter((c) => c <= i).length;
    let from = s.from + PAUSA * k, trim = s.trim, dur = s.dur;
    if (cambios.includes(i)) { const d = Math.min(PAUSA, trim); from -= d; trim -= d; dur += d; }
    // nada quieto más de 3 s: los planos largos se parten en una palabra del medio
    const cortes: number[] = [];
    if (dur > 3 * FPS) {
      const n = Math.ceil(dur / (2.6 * FPS)) - 1;
      for (let j = 1; j <= n; j++) {
        const obj = from + (dur * j) / (n + 1);
        let mejor = obj, dist = 1e9;
        s.palabras.forEach((w) => { const g = tl(w.s) - 2; if (Math.abs(g - obj) < dist && g > from + 20 && g < from + dur - 20) { dist = Math.abs(g - obj); mejor = g; } });
        cortes.push(Math.round(mejor));
      }
    }
    const bordes = [from, ...cortes, from + dur];
    for (let j = 0; j < bordes.length - 1; j++) {
      const a = bordes[j], b = bordes[j + 1];
      planos.push({ from: a, dur: b - a, trim: trim + (a - from), toma: s.toma, bloque: s.bloque, z: par % 2 === 0 ? za : zc, primero: i === 0 && j === 0 });
      par++;
    }
  });
  return planos;
};

// zoom mínimo y límites para que la marca de agua quede siempre afuera del cuadro
const limitesMarca = (m: Props['marcaAgua']) => {
  if (!m) return { zMin: 1, lim: (_z: number, tx: number, ty: number) => [tx, ty] as [number, number] };
  const der = 1110 / m.x, izq = 1110 / (1080 - (m.x + m.w)), abajo = 1950 / m.y, arriba = 1950 / (1920 - (m.y + m.h));
  const opciones = [{ eje: 'der', z: der }, { eje: 'izq', z: izq }, { eje: 'abajo', z: abajo }, { eje: 'arriba', z: arriba }].filter((o) => o.z > 0).sort((a, b) => a.z - b.z);
  const o = opciones[0];
  return {
    zMin: o.z + 0.01,
    lim: (z: number, tx: number, ty: number): [number, number] => {
      if (o.eje === 'der') tx = Math.max(tx, 1110 - m.x * z);
      if (o.eje === 'izq') tx = Math.min(tx, -30 - (m.x + m.w) * z);
      if (o.eje === 'abajo') ty = Math.max(ty, 1950 - m.y * z);
      if (o.eje === 'arriba') ty = Math.min(ty, -30 - (m.y + m.h) * z);
      return [tx, ty];
    },
  };
};

const Camara: React.FC<{ p: Plano; g0: number; modoPanel: (g: number) => number; cambiosF: number[]; golpes: number[]; caras: Props['caras']; marca: ReturnType<typeof limitesMarca>; tono: string }> = ({ p, g0, modoPanel, cambiosF, golpes, caras, marca, tono }) => {
  const f = useCurrentFrame(); const g = g0 + f;
  const d = modoPanel(g);
  let z = p.z + lin(f, [0, p.dur], [0, 0.028]);
  if (d > 0) z = z * (1 - d) + Math.min(z, 1.27) * d;
  const entra = lin(f, [0, 5], [1, 0], ease);
  z *= 1 + 0.035 * entra;
  if (p.primero) z *= lin(f, [0, 9], [1.5, 1], ease);
  let blurT = 0;
  for (const T of cambiosF) {
    if (g >= T - 7 && g < T) { z *= lin(g, [T - 7, T], [1, 1.3], (x) => x * x); blurT = Math.max(blurT, lin(g, [T - 5, T], [0, 12])); }
    if (g >= T && g < T + PAUSA + 7) { z *= lin(g, [T, T + PAUSA + 7], [1.42, 1], ease); blurT = Math.max(blurT, lin(g, [T, T + PAUSA + 6], [14, 0])); }
  }
  for (const gg of golpes) if (g >= gg - 1 && g < gg + 12) z *= 1 + 0.06 * Math.sin(lin(g, [gg - 1, gg + 12], [0, Math.PI])) * lin(g, [gg - 1, gg + 1], [0, 1]);
  z = Math.max(z, marca.zMin);
  let sx = 0, sy = 0;
  const sac = (a: number, b: number, amp: number) => { if (g >= a && g < b) { const k = lin(g, [a, b], [1, 0]); sx += Math.sin(g * 3.3) * amp * k; sy += Math.cos(g * 2.7) * amp * 0.6 * k; } };
  if (p.primero) sac(0, 12, 16);
  for (const T of cambiosF) sac(T + PAUSA - 2, T + PAUSA + 10, 10);
  for (const gg of golpes) sac(gg, gg + 9, 7);
  const cara = caras[String(p.toma)] ?? { x: 540, y: 800 };
  const yObj = 1000 * (1 - d) + 1255 * d;
  let tx = 540 - cara.x * z + sx, ty = yObj - cara.y * z + sy;
  tx = Math.min(0, Math.max(1080 - 1080 * z, tx));
  ty = Math.min(0, Math.max(1920 - 1920 * z, ty));
  [tx, ty] = marca.lim(z, tx, ty);
  tx = Math.min(0, tx); ty = Math.min(0, ty);
  const blur = Math.max(entra * 5, blurT, p.primero ? lin(f, [0, 6], [10, 0]) : 0);
  const brillo = tono === 'no' ? 1.07 : 1.1;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})`, filter: `brightness(${brillo}) contrast(1.03)${blur > 0.3 ? ` blur(${blur / z}px)` : ''}` }}>
        <Vid src={staticFile(`toma${p.toma}.mp4`)} trimBefore={Math.max(0, p.trim)} muted style={{ width: 1080, height: 1920 }} />
      </div>
    </AbsoluteFill>
  );
};

// Acabado: viñeta, tinte según el tono del bloque, grano.
const Acabado: React.FC<{ tonoEn: (g: number) => string }> = ({ tonoEn }) => {
  const g = useCurrentFrame();
  const frio = tonoEn(g) === 'no' ? 1 : 0;
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 60% at 50% 48%, transparent 55%, rgba(0,0,0,0.32) 100%)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(10,30,70,0.16), rgba(10,20,50,0.10))', mixBlendMode: 'soft-light', opacity: frio }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 45% at 30% 20%, rgba(255,200,140,0.20), transparent 70%)', mixBlendMode: 'soft-light', opacity: 1 - frio }} />
      <AbsoluteFill style={{ background: 'linear-gradient(0deg, rgba(3,6,12,0.35) 0%, rgba(3,6,12,0) 26%)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(3,6,12,0.32) 0%, rgba(3,6,12,0) 20%)' }} />
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: 'overlay' }}>
        <svg width="1080" height="1920"><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={g % 10} /></filter><rect width="100%" height="100%" filter="url(#gr)" /></svg>
      </AbsoluteFill>
    </>
  );
};

// Etiqueta del bloque (píldora arriba)
const Etiqueta: React.FC<{ texto: string; tono: string; dur: number; P: Paleta }> = ({ texto, tono, dur, P }) => {
  const f = useCurrentFrame();
  const a = sp(f, 2, 14, 12);
  const sale = lin(f, [dur - 6, dur], [0, 1]);
  const no = tono === 'no';
  const c = no ? P.alerta : P.acento;
  return (
    <div style={{ position: 'absolute', top: 268, left: SEG.left, width: SEG_W, display: 'flex', justifyContent: 'center', opacity: Math.min(1, a) * (1 - sale) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 28px 14px 18px', borderRadius: 999, background: `${c}26`, border: `2px solid ${c}`, boxShadow: `0 0 34px ${c}55`, transform: `scale(${0.8 + 0.2 * a}) translateY(${(1 - a) * -20}px)` }}>
        <div style={{ width: 46, height: 46, borderRadius: 999, background: c, display: 'grid', placeItems: 'center' }}><Icono n={no ? 'x' : 'check'} s={30} c="#fff" w={3.4} /></div>
        <div style={{ fontFamily: B, fontWeight: 900, fontSize: 40, letterSpacing: 3, color: '#fff', textTransform: 'uppercase' }}>{texto}</div>
      </div>
    </div>
  );
};

// Titular grande: la primera frase del bloque, palabra por palabra
const Titular: React.FC<{ palabras: Palabra[]; tl: (t: number) => number; desde: number; hasta: number; clave: string[]; tono: string; P: Paleta }> = ({ palabras, tl, desde, hasta, clave, tono, P }) => {
  const g = useCurrentFrame() + desde;
  const marca = tl(palabras[palabras.length - 1].e) + 2;
  const sale = lin(g, [hasta - 7, hasta], [0, 1]);
  const ma = sp(g, marca, 12, 14);
  const no = tono === 'no', si = tono === 'si';
  const grad = no ? P.gradNo : P.gradSi;
  const claves = clave.map(limpia);
  const fs = palabras.length <= 7 ? 92 : palabras.length <= 11 ? 76 : 64;
  return (
    <div style={{ position: 'absolute', top: 360, left: SEG.left, width: SEG_W, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 22px', opacity: 1 - sale, transform: `translateY(${-30 * sale}px)` }}>
      {palabras.map((w, i) => {
        const a = sp(g, tl(w.s) - 2, 12, 9);
        const esClave = claves.includes(limpia(w.t));
        return (
          <span key={i} style={{ position: 'relative', display: 'inline-block', fontFamily: H, fontWeight: 800, fontSize: fs, lineHeight: 1.08, letterSpacing: -2.5, textTransform: 'uppercase', opacity: Math.min(1, a * 1.4), transform: `translateY(${(1 - a) * 40}px) scale(${0.85 + 0.15 * Math.min(1, a)})`, color: '#fff', textShadow: esClave ? undefined : '0 4px 24px rgba(0,0,0,0.55)', ...(esClave ? gradText(grad) : {}), filter: esClave ? 'drop-shadow(0 4px 18px rgba(0,0,0,0.5))' : undefined }}>
            {w.t.replace(/[.,]$/, '')}
            {esClave && no ? <span style={{ position: 'absolute', left: -6, right: -6, top: '52%', height: 9, borderRadius: 6, background: P.alerta, transformOrigin: '0 50%', transform: `scaleX(${lin(g, [marca, marca + 7], [0, 1], ease)}) rotate(-3deg)`, boxShadow: `0 0 18px ${P.alerta}` }} /> : null}
          </span>
        );
      })}
      {no || si ? (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: 18, height: 96 }}>
          <div style={{ width: 96, height: 96, borderRadius: 999, background: no ? P.alerta : P.acento2, display: 'grid', placeItems: 'center', boxShadow: `0 0 50px ${no ? P.alerta : P.acento}aa`, transform: `scale(${ma}) rotate(${(1 - ma) * -40}deg)`, opacity: Math.min(1, ma * 2) }}>
            <Icono n={no ? 'x' : 'check'} s={62} c="#fff" w={3.6} />
          </div>
        </div>
      ) : null}
    </div>
  );
};

// Subtítulos palabra por palabra
type PalB = Palabra & { bloque: string };
const grupos = (pal: PalB[]) => {
  const out: PalB[][] = []; let cur: PalB[] = [];
  pal.forEach((w, i) => {
    cur.push(w);
    const sig = pal[i + 1];
    const largo = cur.reduce((n, x) => n + x.t.length, 0);
    const fin = /[.,?:!]$/.test(w.t) || !sig || sig.s - w.e > 0.25 || sig.bloque !== w.bloque;
    if (fin || cur.length >= 4 || (cur.length >= 3 && largo > 13)) {
      const prev = out[out.length - 1];
      if (cur.length === 1 && prev && !/[.,?!]$/.test(prev[prev.length - 1].t) && prev.length < 4 && sig && !fin) { prev.push(w); cur = []; return; }
      out.push(cur); cur = [];
    }
  });
  if (cur.length) out.push(cur);
  return out;
};

const Subtitulos: React.FC<{ pal: PalB[]; tl: (t: number) => number; claves: string[]; ocultar: [number, number][]; modoPanel: (g: number) => number; tonoEn: (g: number) => string; finVoz: number; P: Paleta }> = ({ pal, tl, claves, ocultar, modoPanel, tonoEn, finVoz, P }) => {
  const g = useCurrentFrame();
  const gs = React.useMemo(() => grupos(pal), [pal]);
  if (ocultar.some(([a, b]) => g >= a && g < b) || g >= finVoz + 2) return null;
  const idx = gs.findIndex((bl, i) => g >= tl(bl[0].s) - 3 && (i === gs.length - 1 || g < tl(gs[i + 1][0].s) - 3));
  if (idx < 0) return null;
  const bl = gs[idx];
  if (g > tl(bl[bl.length - 1].e) + 14) return null;
  const a = sp(g, tl(bl[0].s) - 3, 14, 7);
  const d = modoPanel(g);
  const piso = 1442 * (1 - d) + 925 * d;
  const acc = tonoEn(g) === 'no' ? '#FF5A66' : P.acento;
  const cl = claves.map(limpia);
  return (
    <div style={{ position: 'absolute', bottom: 1920 - piso, left: SEG.left, width: SEG_W, display: 'flex', justifyContent: 'center', alignContent: 'flex-end', flexWrap: 'wrap', gap: '2px 22px', transform: `translateY(${(1 - Math.min(1, a)) * 22}px) scale(${0.92 + 0.08 * a})`, opacity: Math.min(1, a * 1.6) }}>
      {bl.map((w, i) => {
        const activa = g >= tl(w.s) - 2;
        const ahora = activa && g < (bl[i + 1] ? tl(bl[i + 1].s) - 2 : tl(w.e) + 8);
        const clave = cl.includes(limpia(w.t));
        const pa = sp(g, tl(w.s) - 2, 12, 6);
        return (
          <span key={i} style={{ fontFamily: B, fontWeight: 900, fontSize: 70, letterSpacing: -1, lineHeight: 1.14, textTransform: 'uppercase', display: 'inline-block', whiteSpace: 'nowrap', color: clave ? acc : '#fff', opacity: activa ? 1 : 0.55, textShadow: '0 3px 8px rgba(0,0,0,0.75), 0 8px 28px rgba(0,0,0,0.55)', WebkitTextStroke: '1.5px rgba(0,0,0,0.35)', transform: `scale(${ahora ? 1 + 0.08 * Math.min(1, pa) : 1}) rotate(${ahora && clave ? -2 : 0}deg)` }}>
            {w.t.replace(/[.,]$/, '')}
          </span>
        );
      })}
    </div>
  );
};

const Transicion: React.FC<{ T: number; P: Paleta }> = ({ T, P }) => {
  const g = useCurrentFrame();
  const fl = lin(g, [T - 1, T + 2, T + PAUSA + 4], [0, 1, 0]);
  const x = lin(g, [T - 4, T + PAUSA + 6], [-1300, 1300], ease);
  if (g < T - 6 || g > T + PAUSA + 9) return null;
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, rgba(230,245,255,0.95), ${P.acento2}73 45%, rgba(5,8,15,0.2) 80%)`, opacity: fl, mixBlendMode: 'screen' }} />
      <AbsoluteFill style={{ background: `linear-gradient(100deg, transparent 32%, ${P.acento}8c 47%, rgba(255,255,255,0.65) 50%, ${P.acento2}66 53%, transparent 68%)`, transform: `translateX(${x}px)`, mixBlendMode: 'screen' }} />
    </>
  );
};

const FlashInicio: React.FC<{ c: string }> = ({ c }) => {
  const g = useCurrentFrame();
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, rgba(255,240,240,0.9), ${c}59 50%, transparent 80%)`, opacity: lin(g, [0, 1, 7], [0.9, 0.9, 0]), mixBlendMode: 'screen' }} />;
};

const Panel: React.FC<{ g: Grafico; a: number; b: number; tl: (t: number) => number; W: (r?: Ref) => number; P: Paleta }> = ({ g, a, b, tl, W, P }) => {
  const f = useCurrentFrame(); const dur = b - a;
  const x = sp(f, 0, 16, 14);
  const s = lin(f, [dur - 8, dur], [0, 1]);
  const Comp = PANELES[g.tipo];
  if (!Comp) return null;
  return (
    <div style={{ position: 'absolute', top: 360, left: SEG.left, width: SEG_W, height: 430, display: 'flex', justifyContent: 'center', opacity: Math.min(1, x * 1.5) * (1 - s), transform: `translateY(${(1 - x) * 50 - s * 30}px) scale(${0.94 + 0.06 * x - 0.04 * s})`, filter: s > 0 ? `blur(${s * 8}px)` : x < 0.6 ? `blur(${(0.6 - x) * 14}px)` : undefined }}>
      <Comp f={f} dur={dur} g={g} P={P} t={(r) => (r ? tl(W(r)) - a : 0)} />
    </div>
  );
};

const CierreTexto: React.FC<{ texto: string; P: Paleta }> = ({ texto, P }) => {
  const f = useCurrentFrame();
  const a = sp(f, 0, 14, 14);
  return (
    <div style={{ position: 'absolute', top: 380, left: SEG.left, width: SEG_W, display: 'flex', justifyContent: 'center' }}>
      <div style={{ padding: '30px 38px', borderRadius: 30, background: 'linear-gradient(160deg, rgba(14,21,38,0.9), rgba(6,10,19,0.86))', border: `2px solid ${P.acento}66`, boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 40px ${P.acento2}33`, opacity: Math.min(1, a * 1.4), transform: `translateY(${(1 - a) * 40}px) scale(${0.94 + 0.06 * a})` }}>
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: 64, lineHeight: 1.1, letterSpacing: -1.5, textAlign: 'center', ...gradText(`linear-gradient(95deg, #FFFFFF, #E6F6FF 60%, ${P.acento})`) }}>{texto}</div>
      </div>
    </div>
  );
};

const Placa: React.FC<{ cierre?: string | null; cta: NonNullable<Cta>; P: Paleta }> = ({ cierre, cta, P }) => {
  const f = useCurrentFrame();
  const fondo = lin(f, [0, 8], [0, 1]);
  const ic = sp(f, 3, 10, 16), t1 = sp(f, 9, 14, 14), t2 = sp(f, 15, 14, 14);
  const pulso = (f % 30) / 30;
  const icono = cta.icono ?? 'whatsapp';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(4,8,16,${0.78 * fondo})`, backdropFilter: `blur(${16 * fondo}px)` }} />
      <div style={{ position: 'absolute', top: 470, left: SEG.left, width: SEG_W, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
        {cierre ? <div style={{ fontFamily: H, fontWeight: 800, fontSize: 54, lineHeight: 1.14, color: '#fff', textAlign: 'center', letterSpacing: -0.5, opacity: Math.min(1, t1), transform: `translateY(${(1 - t1) * 24}px)` }}>{cierre}</div> : null}
        <div style={{ position: 'relative', width: 230, height: 230, display: 'grid', placeItems: 'center', marginTop: 20 }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 999, border: `4px solid ${P.cta}`, transform: `scale(${1 + pulso * 0.5})`, opacity: (1 - pulso) * ic }} />
          <div style={{ transform: `scale(${ic})` }}>
            {icono === 'whatsapp' ? <IconoWhatsApp s={210} c={P.cta} /> : (
              <div style={{ width: 210, height: 210, borderRadius: 999, background: P.cta, display: 'grid', placeItems: 'center' }}><Icono n={icono} s={120} c="#fff" w={2.2} /></div>
            )}
          </div>
        </div>
        <div style={{ fontFamily: B, fontWeight: 900, fontSize: 82, lineHeight: 1.04, textAlign: 'center', letterSpacing: -2, color: '#fff', opacity: Math.min(1, t2), transform: `translateY(${(1 - t2) * 30}px) scale(${0.9 + 0.1 * t2})` }}>
          {cta.antes ?? 'Escribinos por'} <span style={{ color: P.cta }}>{cta.resaltado ?? 'WhatsApp'}</span>
        </div>
        <div style={{ height: 8, width: lin(f, [18, 34], [0, 420], ease), borderRadius: 8, background: P.cta, boxShadow: `0 0 24px ${P.cta}` }} />
      </div>
    </AbsoluteFill>
  );
};

const S = (n: string) => staticFile(`sonidos/${n}.mp3`);

// ---------- Composición ----------
export const Video: React.FC<Props> = (p) => {
  const P = paleta(p.marca);
  const I = info(p);
  const { segs, cambios, tl, finVoz, placaIni, total, palabras, W } = I;
  const bloques: Bloque[] = p.bloques ?? [{ id: segs[0].bloque, tono: 'neutro', etiqueta: null }];
  const bloque = (id: string): Bloque => bloques.find((b) => b.id === id) ?? { id, tono: 'neutro' };
  const cambiosF = cambios.map((i) => tl(segs[i].ini) - PAUSA);
  const inicios = [0, ...cambios];
  const finBloque = (k: number) => (k + 1 < inicios.length ? cambiosF[k] : placaIni);
  const iniBloque = (k: number) => (k === 0 ? 0 : cambiosF[k - 1] + PAUSA);
  const tonoEn = (g: number) => { let k = 0; cambiosF.forEach((T, j) => { if (g >= T) k = j + 1; }); return bloque(segs[inicios[k]].bloque).tono ?? 'neutro'; };

  const planos = React.useMemo(() => armarPlanos(p), [p]);
  const marcaLim = React.useMemo(() => limitesMarca(p.marcaAgua), [p.marcaAgua]);
  const golpes = (p.efectos ?? []).filter((e) => e.sonido.startsWith('impacto')).map((e) => tl(W(e)));

  // titulares de cada bloque
  const titulares = inicios.map((i, k) => {
    const b = bloque(segs[i].bloque);
    if (b.titular === false) return null;
    const s = segs[i];
    const desde = iniBloque(k);
    const hasta = Math.max(tl(s.palabras[s.palabras.length - 1].e) + 26, k === 0 ? 66 : desde + 40);
    return { k, s, b, desde, hasta };
  }).filter(Boolean) as { k: number; s: Seg; b: Bloque; desde: number; hasta: number }[];

  const ctaIni = p.cierre ? (p.cierreDesde ? tl(W(p.cierreDesde)) : tl(segs[segs.length - 1].ini)) : placaIni;
  const rangos = (p.graficos ?? []).map((g) => ({ g, a: tl(W(g.desde)), b: tl(W(g.hasta)) }));
  const modoPanel = (gg: number) => {
    let v = 0;
    for (const r of rangos) v = Math.max(v, Math.min(lin(gg, [r.a - 2, r.a + 10], [0, 1], ease), lin(gg, [r.b - 6, r.b + 6], [1, 0], ease)));
    if (p.cierre) v = Math.max(v, lin(gg, [ctaIni - 2, ctaIni + 10], [0, 1], ease));
    for (const t of titulares) v = Math.max(v, Math.min(lin(gg, [t.desde - 4, t.desde + 6], [0, 1], ease), lin(gg, [t.hasta - 8, t.hasta + 4], [1, 0], ease)));
    return gg >= placaIni ? 0 : v;
  };

  const ventanas = palabras.map((w) => [tl(w.s), tl(w.e)]);
  const habla = (gg: number) => { let m = 99; for (const [a, b] of ventanas) { if (gg >= a && gg <= b) return 0; m = Math.min(m, Math.abs(gg - a), Math.abs(gg - b)); } return m; };
  const duck = (gg: number) => lin(habla(gg), [0, 8], [0.11, 0.2]);
  const claves = p.claves ?? [];
  const ultimo = planos[planos.length - 1];
  const tieneCta = p.cta !== null;
  const cta = p.cta ?? {};

  return (
    <AbsoluteFill style={{ background: P.ink }}>
      {planos.map((pl, i) => (
        <Sequence key={i} name={`Plano ${i + 1}`} from={pl.from} durationInFrames={pl.dur} premountFor={30}>
          <Camara p={pl} g0={pl.from} modoPanel={modoPanel} cambiosF={cambiosF} golpes={golpes} caras={p.caras} marca={marcaLim} tono={bloque(pl.bloque).tono ?? 'neutro'} />
        </Sequence>
      ))}
      <Sequence name="Fondo del final" from={ultimo.from + ultimo.dur} durationInFrames={Math.max(1, total - (ultimo.from + ultimo.dur))}>
        <Camara p={{ ...ultimo, trim: ultimo.trim + ultimo.dur }} g0={ultimo.from + ultimo.dur} modoPanel={() => 0} cambiosF={[]} golpes={[]} caras={p.caras} marca={marcaLim} tono={bloque(ultimo.bloque).tono ?? 'neutro'} />
      </Sequence>
      <Acabado tonoEn={tonoEn} />
      <Sequence from={0} durationInFrames={10} name="Destello inicio"><FlashInicio c={bloque(segs[0].bloque).tono === 'no' ? P.alerta : P.acento} /></Sequence>
      {cambiosF.map((T, i) => <Transicion key={i} T={T} P={P} />)}
      {inicios.map((i, k) => {
        const b = bloque(segs[i].bloque);
        if (!b.etiqueta) return null;
        const a = iniBloque(k), z = k + 1 < inicios.length ? finBloque(k) + 3 : placaIni;
        return <Sequence key={`et${k}`} name={`Etiqueta ${b.etiqueta}`} from={a} durationInFrames={Math.max(1, z - a)}><Etiqueta texto={b.etiqueta} tono={b.tono ?? 'neutro'} dur={z - a} P={P} /></Sequence>;
      })}
      {titulares.map((t) => (
        <Sequence key={`ti${t.k}`} name={`Titular ${t.k + 1}`} from={t.desde} durationInFrames={t.hasta - t.desde}>
          <Titular palabras={t.s.palabras} tl={tl} desde={t.desde} hasta={t.hasta} clave={t.b.clave ?? []} tono={t.b.tono ?? 'neutro'} P={P} />
        </Sequence>
      ))}
      {rangos.map((r, i) => (
        <Sequence key={`gr${i}`} name={`Panel ${r.g.tipo}`} from={r.a} durationInFrames={Math.max(1, r.b - r.a)}>
          <Panel g={r.g} a={r.a} b={r.b} tl={tl} W={W} P={P} />
        </Sequence>
      ))}
      {p.cierre ? <Sequence name="Texto de cierre" from={ctaIni} durationInFrames={Math.max(1, placaIni - ctaIni)}><CierreTexto texto={p.cierre} P={P} /></Sequence> : null}
      <Subtitulos pal={palabras} tl={tl} claves={claves} ocultar={titulares.map((t) => [t.desde - (t.k === 0 ? 0 : 2), t.hasta - 6] as [number, number])} modoPanel={modoPanel} tonoEn={tonoEn} finVoz={finVoz} P={P} />
      {tieneCta ? <Sequence name="Placa final" from={placaIni} durationInFrames={total - placaIni}><Placa cierre={p.cierre} cta={cta} P={P} /></Sequence> : null}

      {/* ---------- Audio ---------- */}
      {inicios.map((i, k) => {
        const a = iniBloque(k), z = k + 1 < inicios.length ? finBloque(k) : finVoz + 6;
        const trim = k === 0 ? 0 : Math.round(segs[i].ini * FPS);
        return <Sequence key={`voz${k}`} name={`Voz bloque ${k + 1}`} from={a} durationInFrames={Math.max(1, z - a)}><Audio src={staticFile('voz.wav')} trimBefore={trim} /></Sequence>;
      })}
      {p.musica !== false ? inicios.map((i, k) => {
        const no = bloque(segs[i].bloque).tono === 'no';
        const a = Math.max(0, iniBloque(k) - (k === 0 ? 0 : 3)), z = k + 1 < inicios.length ? finBloque(k) + 8 : total;
        return (
          <Sequence key={`mu${k}`} name={`Música ${k + 1}`} from={a} durationInFrames={Math.max(1, z - a)}>
            <Audio src={S(no ? 'musica_no_a' : 'musica_si_a')} trimBefore={no ? 4 * FPS : 0} volume={(x) => { const gg = x + a; const fin = k + 1 < inicios.length ? lin(gg, [z - 12, z], [1, 0]) : 1; return lin(x, [0, 4], [0.35, 1]) * fin * (gg < placaIni ? duck(gg) * (no ? 1.25 : 1) : lin(gg, [placaIni, placaIni + 6, total - 14, total], [0.2, 0.42, 0.42, 0])); }} />
          </Sequence>
        );
      }) : null}
      <Sequence name="Impacto gancho" from={0} durationInFrames={55}><Audio src={S('impacto_a')} volume={0.55} /></Sequence>
      <Sequence name="Whoosh gancho" from={0} durationInFrames={20}><Audio src={S('swipe_a')} volume={0.3} /></Sequence>
      {titulares.map((t) => {
        const fin = tl(t.s.palabras[t.s.palabras.length - 1].e) + 2;
        if (t.b.tono === 'no') return <Sequence key={`tsn${t.k}`} name="Tachado" from={fin} durationInFrames={20}><Audio src={S('error_b')} volume={0.35} /></Sequence>;
        if (t.b.tono === 'si') return <Sequence key={`tss${t.k}`} name="Tilde" from={fin} durationInFrames={24}><Audio src={S('check_a')} volume={0.4} /></Sequence>;
        return null;
      })}
      {cambiosF.map((T, i) => (
        <React.Fragment key={`tr${i}`}>
          <Sequence name="Whoosh transición" from={Math.max(0, T - 9)} durationInFrames={36}><Audio src={S('whoosh_a')} volume={0.6} /></Sequence>
          <Sequence name="Golpe bloque" from={T + PAUSA - 1} durationInFrames={55}><Audio src={S('impacto_b')} volume={0.38} /></Sequence>
        </React.Fragment>
      ))}
      {tieneCta ? (
        <>
          <Sequence name="Subida al cierre" from={Math.max(0, placaIni - 74)} durationInFrames={74}><Audio src={S('riser_a')} volume={(x) => 0.28 * lin(x, [0, 30], [0.3, 1])} /></Sequence>
          <Sequence name="Impacto placa" from={placaIni} durationInFrames={55}><Audio src={S('impacto_a')} volume={0.5} /></Sequence>
          <Sequence name="Notificación placa" from={placaIni + 8} durationInFrames={24}><Audio src={S('notif_b')} volume={0.45} /></Sequence>
        </>
      ) : null}
      {p.cierre ? <Sequence name="Entrada cierre" from={ctaIni} durationInFrames={20}><Audio src={S('swipe_a')} volume={0.3} /></Sequence> : null}
      {rangos.map((r, i) => <Sequence key={`ge${i}`} name="Entrada panel" from={r.a} durationInFrames={20}><Audio src={S('swipe_a')} volume={0.28} /></Sequence>)}
      {(p.efectos ?? []).map((e, i) => (
        <Sequence key={`fx${i}`} name={`Efecto ${e.sonido}`} from={tl(W(e))} durationInFrames={e.dur ?? 60}><Audio src={S(e.sonido)} volume={e.vol ?? 0.3} /></Sequence>
      ))}
      {palabras.filter((w) => claves.map(limpia).includes(limpia(w.t)) && !titulares.some((t) => tl(w.s) >= t.desde - 2 && tl(w.s) < t.hasta - 6)).map((w, i) => (
        <Sequence key={`pop${i}`} name="Pop clave" from={Math.max(0, tl(w.s) - 1)} durationInFrames={14}><Audio src={S('pop_a')} volume={0.16} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
