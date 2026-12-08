// Sistema visual del motor: tipografías, paleta de la marca, utilidades e íconos.
import React from 'react';
import { spring, interpolate, Easing } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadManrope } from '@remotion/google-fonts/Manrope';

export const B = loadInter('normal', { weights: ['500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] }).fontFamily;
export const H = loadManrope('normal', { weights: ['700', '800'], subsets: ['latin', 'latin-ext'] }).fontFamily;

export type Marca = { acento?: string; acento2?: string; alerta?: string; alerta2?: string; cta?: string; numero?: string };
export type Paleta = { ink: string; text: string; mute: string; line: string; alerta: string; alerta2: string; acento: string; acento2: string; cta: string; numero: string; gradNo: string; gradSi: string };

export const paleta = (m: Marca = {}): Paleta => {
  const alerta = m.alerta ?? '#FF3B4E', alerta2 = m.alerta2 ?? '#FF7A59';
  const acento = m.acento ?? '#3FD0FF', acento2 = m.acento2 ?? '#1F7BFF';
  return {
    ink: '#05080F', text: '#F5F7FB', mute: '#9AA6BD', line: 'rgba(255,255,255,0.14)',
    alerta, alerta2, acento, acento2, cta: m.cta ?? '#25D366', numero: m.numero ?? '#FFB020',
    gradNo: `linear-gradient(95deg, ${alerta2}, ${alerta} 60%, ${alerta})`,
    gradSi: `linear-gradient(95deg, ${acento}, ${acento2} 65%, ${acento2})`,
  };
};

export const gradText = (g: string): React.CSSProperties => ({ background: g, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' });

export const FPS = 30;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const sp = (f: number, delay = 0, damping = 200, dur = 18) =>
  spring({ frame: f - delay, fps: FPS, config: { damping, mass: 0.7 }, durationInFrames: dur });
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const lin = (f: number, a: number[], b: number[], e?: (t: number) => number) => interpolate(f, a, b, { ...clamp, easing: e });

// Zona segura de Reels y TikTok: nada en los 250 px de arriba, los 450 de abajo ni los 150 de la derecha.
export const SEG = { top: 250, bottom: 1470, left: 90, right: 930 };
export const SEG_W = SEG.right - SEG.left;

const TRAZOS: Record<string, React.ReactNode> = {
  check: <path d="M5 12.5l4.2 4.2L19 7" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  persona: <><circle cx="12" cy="8" r="3.6" /><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6" /></>,
  reloj: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  calendario: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  chat: <path d="M4 5h16v11H9l-5 4V5z" />,
  megafono: <path d="M4 10v4h3l7 4V6L7 10H4zM17.5 9a4 4 0 010 6" />,
  filtro: <path d="M4 5h16l-6 8v6l-4-2v-4L4 5z" />,
  puerta: <path d="M6 21V4h12v17M3 21h18M14 12.5v.5" />,
  grafico: <path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-7" />,
  plata: <><circle cx="12" cy="12" r="9" /><path d="M14.8 9.2c-.5-.9-1.5-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2s1 1.7 2.8 2.1 2.9 1 2.9 2.2-1.2 2.1-2.9 2.1c-1.4 0-2.5-.6-3-1.6M12 6v1.8M12 16.2V18" /></>,
  estrella: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  casa: <path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5" />,
  diente: <path d="M8 4c-2.5 0-4 1.8-4 4.3 0 2.2 1 3.6 1.6 5.6.6 2 .8 6.1 2.4 6.1 1.7 0 1.5-4.5 4-4.5s2.3 4.5 4 4.5c1.6 0 1.8-4.1 2.4-6.1.6-2 1.6-3.4 1.6-5.6C20 5.8 18.5 4 16 4c-1.7 0-2.6.9-4 .9S9.7 4 8 4z" />,
  telefono: <path d="M6.6 3.5l3 3.2-1.8 2.2c1.2 2.5 3.1 4.4 5.6 5.6l2.2-1.8 3.2 3c.4.4.4 1 0 1.4l-1.6 1.6c-.9.9-2.3 1.2-3.5.7C9 17.4 6.6 15 4.6 10.3c-.5-1.2-.2-2.6.7-3.5l1.3-1.3z" />,
  link: <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1.2 1.2M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1.2-1.2" />,
  flecha: <path d="M5 12h14M13 6l6 6-6 6" />,
  alerta: <><path d="M12 3.5l9.5 16.5h-19z" /><path d="M12 10v4.5M12 17.2v.3" /></>,
  objetivo: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  rayo: <path d="M13 3L5 13.5h6l-1 7.5 8-10.5h-6z" />,
};
export const ICONOS = Object.keys(TRAZOS);

export const Icono: React.FC<{ n: string; s?: number; c?: string; w?: number }> = ({ n, s = 40, c = '#F5F7FB', w = 2.4 }) => (
  <svg viewBox="0 0 24 24" style={{ width: s, height: s, display: 'block' }} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    {TRAZOS[n] ?? TRAZOS.objetivo}
  </svg>
);

export const IconoWhatsApp: React.FC<{ s?: number; c?: string }> = ({ s = 120, c = '#25D366' }) => (
  <svg viewBox="0 0 64 64" style={{ width: s, height: s, display: 'block' }}>
    <circle cx="32" cy="32" r="30" fill={c} />
    <path d="M32 13c-10.5 0-19 8.3-19 18.6 0 3.6 1 6.9 2.8 9.8L13 51l9.9-2.6c2.7 1.5 5.9 2.3 9.1 2.3 10.5 0 19-8.3 19-18.6S42.5 13 32 13z" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M25.2 23.6c.5-.5 1.3-.6 1.8-.1l2.4 3c.4.5.4 1.2 0 1.7l-1.2 1.3c1.2 2.6 3.2 4.6 5.8 5.8l1.3-1.2c.5-.4 1.2-.4 1.7 0l3 2.4c.5.4.5 1.3-.1 1.8l-1.6 1.5c-1 .9-2.4 1.2-3.7.8-5.6-1.8-10-6.2-11.8-11.8-.4-1.3-.1-2.7.8-3.7l1.6-1.5z" fill="#fff" />
  </svg>
);

export const Vidrio: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode; borde?: string }> = ({ style, children, borde }) => (
  <div style={{
    background: 'linear-gradient(160deg, rgba(14,21,38,0.92), rgba(6,10,19,0.88))',
    border: `1.5px solid ${borde ?? 'rgba(255,255,255,0.14)'}`, borderRadius: 34,
    boxShadow: '0 40px 90px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
    ...style,
  }}>{children}</div>
);

export const Rotulo: React.FC<{ children: React.ReactNode; c?: string; s?: number; style?: React.CSSProperties }> = ({ children, c = '#9AA6BD', s = 26, style }) => (
  <div style={{ fontFamily: B, fontWeight: 800, fontSize: s, letterSpacing: 2.5, textTransform: 'uppercase', color: c, ...style }}>{children}</div>
);
