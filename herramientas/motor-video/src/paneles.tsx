// Biblioteca de paneles: lo que se nombra en el video, se ve.
// Cada panel aparece arriba, dentro de la zona segura, en una tarjeta de 840 x 430.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { B, H, Icono, IconoWhatsApp, Paleta, Rotulo, Vidrio, ease, gradText, lin, sp } from './ui';

export type Ref = { palabra: string; n?: number; fin?: boolean; mas?: number };
export type Grafico = { tipo: string; desde: Ref; hasta: Ref; tono?: 'no' | 'si' | 'neutro'; [k: string]: unknown };
export type PanelProps = { f: number; dur: number; t: (r?: Ref) => number; g: Grafico; P: Paleta };

const W = 840, Hh = 430;
const borde = (g: Grafico, P: Paleta) => (g.tono === 'no' ? `${P.alerta}55` : g.tono === 'si' ? `${P.acento}55` : undefined);
const col = (g: Grafico, P: Paleta) => (g.tono === 'no' ? P.alerta : g.tono === 'si' ? P.acento : P.numero);
const fmt = (x: number, dec = 0) => x.toLocaleString('es-AR', { minimumFractionDigits: dec, maximumFractionDigits: dec });

// Dato grande: un número que cuenta hasta su valor, con texto y fuente.
const Dato: React.FC<PanelProps> = ({ f, g, P, t }) => {
  const numero = Number(g.numero ?? 0);
  const dec = Number(g.decimales ?? 0);
  const t0 = g.en ? t(g.en as Ref) : 4;
  const v = g.contar === false ? numero : lin(f, [t0, t0 + 18], [0, numero], (x) => 1 - Math.pow(1 - x, 3));
  const a = sp(f, t0 - 2, 12, 12);
  return (
    <Vidrio style={{ width: W, height: Hh, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }} borde={borde(g, P)}>
      {g.rotulo ? <Rotulo>{String(g.rotulo)}</Rotulo> : null}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, transform: `scale(${0.85 + 0.15 * a})`, opacity: Math.min(1, a * 1.5) }}>
        {g.antes ? <span style={{ fontFamily: H, fontWeight: 800, fontSize: 64, color: '#fff' }}>{String(g.antes)}</span> : null}
        <span style={{ fontFamily: H, fontWeight: 800, fontSize: 200, lineHeight: 1, letterSpacing: -8, ...gradText(`linear-gradient(180deg, ${col(g, P)}, ${col(g, P)}cc)`) }}>
          {String(g.prefijo ?? '')}{fmt(v, dec)}{String(g.sufijo ?? '')}
        </span>
        {g.despues ? <span style={{ fontFamily: H, fontWeight: 800, fontSize: 64, color: '#fff' }}>{String(g.despues)}</span> : null}
      </div>
      {g.texto ? <div style={{ fontFamily: H, fontWeight: 800, fontSize: 52, color: '#fff', textAlign: 'center', padding: '0 30px', opacity: lin(f, [t0 + 6, t0 + 14], [0, 1]) }}>{String(g.texto)}</div> : null}
      {g.fuente ? <div style={{ fontFamily: B, fontWeight: 700, fontSize: 22, color: P.mute, marginTop: 10 }}>Fuente: {String(g.fuente)}</div> : null}
    </Vidrio>
  );
};

// Comparación: lo de la izquierda se tacha, lo de la derecha se resalta.
type Lado = { rotulo?: string; texto: string; icono?: string };
const Comparacion: React.FC<PanelProps> = ({ f, g, P, t }) => {
  const izq = g.izq as Lado, der = g.der as Lado;
  const tTach = g.tachar ? t(g.tachar as Ref) : 14;
  const tRes = g.resaltar ? t(g.resaltar as Ref) : 20;
  const tach = lin(f, [tTach, tTach + 8], [0, 1], ease);
  const res = sp(f, tRes - 2, 12, 12);
  const tarjeta = (l: Lado, activa: number, tachada: number, c: string) => (
    <div style={{ flex: 1, height: 300, borderRadius: 26, background: 'rgba(255,255,255,0.06)', border: `2px solid ${activa > 0 ? c : P.line}`, boxShadow: activa > 0 ? `0 0 ${50 * activa}px ${c}66` : undefined, transform: `scale(${1 + 0.05 * activa})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, padding: 24, position: 'relative', opacity: 1 - 0.5 * tachada }}>
      {l.icono ? <Icono n={l.icono} s={64} c={activa > 0 ? c : P.mute} /> : null}
      {l.rotulo ? <Rotulo c={activa > 0 ? c : P.mute} s={22}>{l.rotulo}</Rotulo> : null}
      <div style={{ fontFamily: H, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: '#fff', textAlign: 'center' }}>{l.texto}</div>
      {tachada > 0 ? <div style={{ position: 'absolute', left: -6, right: -6, top: '50%', height: 9, borderRadius: 6, background: P.alerta, transform: `scaleX(${tachada}) rotate(-6deg)`, transformOrigin: '0 50%', boxShadow: `0 0 16px ${P.alerta}` }} /> : null}
    </div>
  );
  return (
    <Vidrio style={{ width: W, height: Hh, padding: '0 30px', display: 'flex', gap: 20, alignItems: 'center' }} borde={`${P.acento}55`}>
      {tarjeta(izq, 0, tach, P.alerta)}
      <div style={{ fontFamily: B, fontWeight: 900, fontSize: 54, color: P.acento, opacity: res }}>→</div>
      {tarjeta(der, res, 0, P.acento)}
    </Vidrio>
  );
};

// Lista: cada ítem entra cuando se lo nombra.
type Item = { texto: string; icono?: string; en?: Ref };
const Lista: React.FC<PanelProps> = ({ f, g, P, t, dur }) => {
  const items = (g.items as Item[]) ?? [];
  const c = col(g, P);
  return (
    <Vidrio style={{ width: W, height: Hh, padding: '34px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }} borde={borde(g, P)}>
      {g.titulo ? <Rotulo>{String(g.titulo)}</Rotulo> : null}
      {items.map((it, i) => {
        const ti = it.en ? t(it.en) : 4 + (i * (dur - 30)) / Math.max(1, items.length);
        const a = sp(f, ti - 2, 12, 12);
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, a * 1.5), transform: `translateX(${(1 - a) * 60}px)` }}>
            <div style={{ width: 62, height: 62, borderRadius: 18, background: `${c}22`, border: `2px solid ${c}`, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              {it.icono ? <Icono n={it.icono} s={36} c={c} /> : <span style={{ fontFamily: H, fontWeight: 800, fontSize: 34, color: c }}>{i + 1}</span>}
            </div>
            <div style={{ fontFamily: H, fontWeight: 800, fontSize: items.length > 3 ? 40 : 48, lineHeight: 1.08, color: '#fff' }}>{it.texto}</div>
          </div>
        );
      })}
    </Vidrio>
  );
};

// Íconos: una fila de personas (u otro ícono) que entran; con filtro, solo algunas quedan resaltadas.
const Iconos: React.FC<PanelProps> = ({ f, g, P, t }) => {
  const n = Number(g.cantidad ?? 6);
  const ic = String(g.icono ?? 'persona');
  const filtro = g.filtro as { en: Ref; quedan: number } | undefined;
  const tf = filtro ? t(filtro.en) : 1e9;
  const fa = lin(f, [tf, tf + 10], [0, 1], ease);
  // filas parejas: 10 -> 2 de 5, 12 -> 2 de 6, 20 -> 4 de 5
  const filas = Math.ceil(n / 6), cols = Math.ceil(n / filas);
  const tam = n <= 6 ? 96 : n <= 12 ? 80 : 56;
  return (
    <Vidrio style={{ width: W, height: Hh, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }} borde={borde(g, P)}>
      {g.rotulo ? <Rotulo>{String(g.rotulo)}</Rotulo> : null}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${tam}px)`, justifyContent: 'center', gap: n <= 12 ? 22 : 14 }}>
        {Array.from({ length: n }).map((_, i) => {
          const a = sp(f, 3 + i * 2, 12, 10);
          const queda = filtro ? i < filtro.quedan : true;
          const c = queda && filtro ? P.acento : '#fff';
          return (
            <div key={i} style={{ opacity: Math.min(1, a * 1.5) * (queda ? 1 : 1 - 0.75 * fa), transform: `translateY(${(1 - a) * 30}px) scale(${queda ? 1 + 0.12 * fa : 1 - 0.15 * fa})` }}>
              <Icono n={ic} s={tam} c={queda ? (fa > 0.5 ? c : '#fff') : P.mute} w={2.2} />
            </div>
          );
        })}
      </div>
      {g.texto ? <div style={{ fontFamily: H, fontWeight: 800, fontSize: 44, color: '#fff', textAlign: 'center', padding: '0 30px', opacity: filtro ? lin(f, [tf + 4, tf + 12], [0, 1]) : 1 }}>{String(g.texto)}</div> : null}
    </Vidrio>
  );
};

// Chat: mensajes de WhatsApp que van llegando.
type Msj = { texto: string; de?: 'cliente' | 'negocio'; en?: Ref };
const Chat: React.FC<PanelProps> = ({ f, g, P, t, dur }) => {
  const ms = (g.mensajes as Msj[]) ?? [];
  return (
    <Vidrio style={{ width: W, height: Hh, padding: '26px 34px', display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }} borde={`${P.cta}55`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <IconoWhatsApp s={44} c={P.cta} />
        <Rotulo c="#fff" s={24}>{String(g.rotulo ?? 'WhatsApp')}</Rotulo>
        {g.hora ? <Rotulo s={22} style={{ marginLeft: 'auto' }}>{String(g.hora)}</Rotulo> : null}
      </div>
      {ms.map((m, i) => {
        const ti = m.en ? t(m.en) : 4 + (i * (dur - 30)) / Math.max(1, ms.length);
        const a = sp(f, ti - 2, 12, 10);
        const yo = m.de === 'negocio';
        return (
          <div key={i} style={{ alignSelf: yo ? 'flex-end' : 'flex-start', maxWidth: 600, padding: '16px 22px', borderRadius: 24, borderTopLeftRadius: yo ? 24 : 6, borderTopRightRadius: yo ? 6 : 24, background: yo ? '#1F5C45' : 'rgba(255,255,255,0.1)', fontFamily: B, fontWeight: 700, fontSize: 32, color: '#fff', opacity: Math.min(1, a * 1.5), transform: `translateY(${(1 - a) * 30}px) scale(${0.9 + 0.1 * a})` }}>
            {m.texto}
          </div>
        );
      })}
    </Vidrio>
  );
};

// Imagen o captura real (va en trabajo/img/), con un acercamiento lento.
const Imagen: React.FC<PanelProps> = ({ f, g, P, dur }) => {
  const z = lin(f, [0, dur], [1.0, 1.08]);
  return (
    <div style={{ width: W, height: Hh, borderRadius: 30, overflow: 'hidden', position: 'relative', background: '#0B1220', boxShadow: `0 30px 80px rgba(0,0,0,0.55), 0 0 0 2px ${P.acento}55` }}>
      <Img src={staticFile(`img/${String(g.src)}`)} style={{ width: '100%', height: '100%', objectFit: (g.ajuste as 'cover' | 'contain') ?? 'cover', transform: `scale(${z})` }} />
      {g.texto ? (
        <>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(5,8,15,0.8), rgba(5,8,15,0) 55%)' }} />
          <div style={{ position: 'absolute', left: 30, bottom: 26, right: 30 }}><Rotulo c="#fff" s={26}>{String(g.texto)}</Rotulo></div>
        </>
      ) : null}
    </div>
  );
};

// Frase: una idea destacada en una tarjeta.
const Frase: React.FC<PanelProps> = ({ f, g, P }) => {
  const a = sp(f, 2, 14, 14);
  return (
    <Vidrio style={{ width: W, height: Hh, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, padding: '0 50px' }} borde={borde(g, P)}>
      {g.icono ? <Icono n={String(g.icono)} s={80} c={col(g, P)} /> : null}
      {g.rotulo ? <Rotulo>{String(g.rotulo)}</Rotulo> : null}
      <div style={{ fontFamily: H, fontWeight: 800, fontSize: 60, lineHeight: 1.1, letterSpacing: -1.5, textAlign: 'center', opacity: Math.min(1, a * 1.4), transform: `translateY(${(1 - a) * 24}px)`, ...gradText(`linear-gradient(95deg, #FFFFFF, ${col(g, P)})`) }}>{String(g.texto ?? '')}</div>
    </Vidrio>
  );
};

export const PANELES: Record<string, React.FC<PanelProps>> = {
  dato: Dato, comparacion: Comparacion, lista: Lista, iconos: Iconos, chat: Chat, imagen: Imagen, frase: Frase,
};
