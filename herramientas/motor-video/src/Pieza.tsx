// Carruseles (1080x1350) e historias (1080x1920) como imágenes fijas: un cuadro por lámina.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { B, H, Icono, IconoWhatsApp, Marca, Paleta, gradText, paleta } from './ui';

type Lamina =
  | { tipo: 'portada'; titulo: string; resaltar?: string[]; bajada?: string; rotulo?: string; foto?: string }
  | { tipo: 'texto'; titulo: string; cuerpo?: string; resaltar?: string[]; icono?: string }
  | { tipo: 'lista'; titulo: string; items: { texto: string; icono?: string }[] }
  | { tipo: 'dato'; numero: string; texto: string; fuente?: string }
  | { tipo: 'comparacion'; titulo?: string; izq: { rotulo: string; texto: string }; der: { rotulo: string; texto: string } }
  | { tipo: 'cita'; texto: string; autor?: string; estrellas?: number }
  | { tipo: 'foto'; foto: string; texto?: string }
  | { tipo: 'cierre'; titulo: string; accion: string; icono?: 'whatsapp' | 'link' | 'telefono' | 'calendario' | 'chat' };

export type PiezaProps = { formato?: 'carrusel' | 'historia'; tema?: 'oscuro' | 'claro'; marca?: Marca; usuario?: string; laminas: Lamina[] };

export const medidas = (p: PiezaProps) => (p.formato === 'historia' ? { width: 1080, height: 1920 } : { width: 1080, height: 1350 });

const limpia = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,:;"'()]/g, '');

// Título con palabras resaltadas en degradé
const Titulo: React.FC<{ t: string; resaltar?: string[]; s: number; P: Paleta; c: string }> = ({ t, resaltar = [], s, P, c }) => {
  const r = resaltar.map(limpia);
  return (
    <div style={{ fontFamily: H, fontWeight: 800, fontSize: s, lineHeight: 1.08, letterSpacing: -s * 0.03, color: c }}>
      {t.split(' ').map((w, i) => (
        <span key={i} style={r.includes(limpia(w)) ? gradText(P.gradSi) : undefined}>{w}{' '}</span>
      ))}
    </div>
  );
};

export const Pieza: React.FC<PiezaProps> = (p) => {
  const f = useCurrentFrame();
  const P = paleta(p.marca);
  const L = p.laminas[Math.min(f, p.laminas.length - 1)];
  const { height } = medidas(p);
  const hist = p.formato === 'historia';
  const claro = p.tema === 'claro';
  const fondo = claro ? '#F6F7FB' : P.ink, tinta = claro ? '#0B1220' : '#F5F7FB', suave = claro ? '#4A5568' : '#9AA6BD';
  const top = hist ? 330 : 110, bot = hist ? 360 : 110, X = 90;
  const total = p.laminas.length;
  const caja: React.CSSProperties = { position: 'absolute', left: X, right: X, top, bottom: bot, display: 'flex', flexDirection: 'column', justifyContent: hist ? 'flex-start' : 'center', gap: 36, ...(hist ? { bottom: 760 } : {}) };
  const tarjeta: React.CSSProperties = { background: claro ? '#FFFFFF' : 'rgba(255,255,255,0.05)', border: `1.5px solid ${claro ? 'rgba(10,20,40,0.08)' : 'rgba(255,255,255,0.12)'}`, borderRadius: 30, padding: '34px 38px', boxShadow: claro ? '0 20px 50px rgba(10,20,40,0.08)' : 'none' };

  let cuerpo: React.ReactNode = null;
  if (L.tipo === 'portada') {
    cuerpo = (
      <div style={{ ...caja, justifyContent: L.foto ? 'flex-end' : 'center' }}>
        {L.rotulo ? <div style={{ fontFamily: B, fontWeight: 800, fontSize: 30, letterSpacing: 3, textTransform: 'uppercase', color: P.acento }}>{L.rotulo}</div> : null}
        <Titulo t={L.titulo} resaltar={L.resaltar} s={L.titulo.length > 60 ? 76 : 92} P={P} c={L.foto ? '#fff' : tinta} />
        {L.bajada ? <div style={{ fontFamily: B, fontWeight: 600, fontSize: 38, lineHeight: 1.3, color: L.foto ? 'rgba(255,255,255,0.85)' : suave }}>{L.bajada}</div> : null}
      </div>
    );
  } else if (L.tipo === 'texto') {
    cuerpo = (
      <div style={caja}>
        {L.icono ? <div style={{ width: 96, height: 96, borderRadius: 26, background: `${P.acento}22`, display: 'grid', placeItems: 'center' }}><Icono n={L.icono} s={56} c={P.acento} /></div> : null}
        <Titulo t={L.titulo} resaltar={L.resaltar} s={L.titulo.length > 50 ? 64 : 76} P={P} c={tinta} />
        {L.cuerpo ? <div style={{ fontFamily: B, fontWeight: 500, fontSize: 40, lineHeight: 1.38, color: suave, whiteSpace: 'pre-line' }}>{L.cuerpo}</div> : null}
      </div>
    );
  } else if (L.tipo === 'lista') {
    cuerpo = (
      <div style={caja}>
        <Titulo t={L.titulo} s={62} P={P} c={tinta} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {L.items.map((it, i) => (
            <div key={i} style={{ ...tarjeta, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 26 }}>
              <div style={{ minWidth: 64, height: 64, borderRadius: 18, background: `${P.acento}22`, display: 'grid', placeItems: 'center' }}>
                {it.icono ? <Icono n={it.icono} s={38} c={P.acento} /> : <span style={{ fontFamily: H, fontWeight: 800, fontSize: 34, color: P.acento }}>{i + 1}</span>}
              </div>
              <div style={{ fontFamily: B, fontWeight: 700, fontSize: 36, lineHeight: 1.25, color: tinta }}>{it.texto}</div>
            </div>
          ))}
        </div>
      </div>
    );
  } else if (L.tipo === 'dato') {
    cuerpo = (
      <div style={{ ...caja, alignItems: 'flex-start' }}>
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: L.numero.length > 6 ? 150 : 210, lineHeight: 1, letterSpacing: -6, ...gradText(P.gradSi) }}>{L.numero}</div>
        <div style={{ fontFamily: H, fontWeight: 800, fontSize: 56, lineHeight: 1.15, color: tinta }}>{L.texto}</div>
        {L.fuente ? <div style={{ fontFamily: B, fontWeight: 600, fontSize: 26, color: suave }}>Fuente: {L.fuente}</div> : null}
      </div>
    );
  } else if (L.tipo === 'comparacion') {
    const col = (c: { rotulo: string; texto: string }, bien: boolean) => (
      <div style={{ ...tarjeta, flex: 1, borderColor: bien ? P.acento : `${P.alerta}88`, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 99, background: bien ? P.acento : P.alerta, display: 'grid', placeItems: 'center' }}><Icono n={bien ? 'check' : 'x'} s={32} c="#fff" w={3.2} /></div>
          <div style={{ fontFamily: B, fontWeight: 900, fontSize: 30, letterSpacing: 2, textTransform: 'uppercase', color: bien ? P.acento : P.alerta }}>{c.rotulo}</div>
        </div>
        <div style={{ fontFamily: B, fontWeight: 600, fontSize: 36, lineHeight: 1.3, color: tinta }}>{c.texto}</div>
      </div>
    );
    cuerpo = (
      <div style={caja}>
        {L.titulo ? <Titulo t={L.titulo} s={62} P={P} c={tinta} /> : null}
        <div style={{ display: 'flex', flexDirection: hist ? 'column' : 'row', gap: 24 }}>{col(L.izq, false)}{col(L.der, true)}</div>
      </div>
    );
  } else if (L.tipo === 'cita') {
    cuerpo = (
      <div style={caja}>
        {L.estrellas ? <div style={{ display: 'flex', gap: 8 }}>{Array.from({ length: L.estrellas }).map((_, i) => <Icono key={i} n="estrella" s={50} c={P.numero} />)}</div> : null}
        <div style={{ fontFamily: H, fontWeight: 700, fontSize: L.texto.length > 140 ? 50 : 62, lineHeight: 1.2, color: tinta }}>“{L.texto}”</div>
        {L.autor ? <div style={{ fontFamily: B, fontWeight: 700, fontSize: 32, color: suave }}>{L.autor}</div> : null}
      </div>
    );
  } else if (L.tipo === 'foto') {
    cuerpo = L.texto ? (
      <div style={{ ...caja, justifyContent: 'flex-end' }}><div style={{ fontFamily: H, fontWeight: 800, fontSize: 60, lineHeight: 1.12, color: '#fff' }}>{L.texto}</div></div>
    ) : null;
  } else if (L.tipo === 'cierre') {
    const ic = L.icono ?? 'whatsapp';
    cuerpo = (
      <div style={{ ...caja, alignItems: 'center', textAlign: 'center' }}>
        <Titulo t={L.titulo} s={66} P={P} c={tinta} />
        <div>{ic === 'whatsapp' ? <IconoWhatsApp s={170} c={P.cta} /> : <div style={{ width: 170, height: 170, borderRadius: 99, background: P.cta, display: 'grid', placeItems: 'center' }}><Icono n={ic} s={96} c="#fff" w={2.2} /></div>}</div>
        <div style={{ fontFamily: B, fontWeight: 900, fontSize: 48, lineHeight: 1.2, color: tinta }}>{L.accion}</div>
      </div>
    );
  }

  const foto = (L.tipo === 'portada' || L.tipo === 'foto') && L.foto ? L.foto : null;
  return (
    <AbsoluteFill style={{ background: fondo }}>
      {foto ? (
        <>
          <Img src={staticFile(`img/${foto}`)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(3,6,12,0.15) 0%, rgba(3,6,12,0.25) 40%, rgba(3,6,12,0.88) 100%)' }} />
        </>
      ) : (
        <AbsoluteFill style={{ background: claro ? `radial-gradient(ellipse 80% 50% at 100% 0%, ${P.acento}1f, transparent 70%)` : `radial-gradient(ellipse 80% 50% at 100% 0%, ${P.acento2}33, transparent 70%), radial-gradient(ellipse 60% 40% at 0% 100%, ${P.acento}1a, transparent 70%)` }} />
      )}
      {cuerpo}
      {/* pie: usuario e indicador de lámina */}
      <div style={{ position: 'absolute', left: X, right: X, top: hist ? height - bot + 30 : height - 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: B, fontWeight: 700, fontSize: 26, color: foto ? 'rgba(255,255,255,0.8)' : suave }}>
        <span>{p.usuario ?? ''}</span>
        {!hist && total > 1 ? <span style={{ letterSpacing: 3 }}>{f + 1}/{total}</span> : null}
      </div>
      {!hist && total > 1 && f < total - 1 ? (
        <div style={{ position: 'absolute', right: 40, top: '50%', transform: 'translateY(-50%)', opacity: 0.6 }}><Icono n="flecha" s={44} c={foto ? '#fff' : suave} /></div>
      ) : null}
    </AbsoluteFill>
  );
};
