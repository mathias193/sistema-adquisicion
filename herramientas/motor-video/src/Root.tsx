import React from 'react';
import { Composition } from 'remotion';
import { Video, Props, duracion } from './Video';
import { Pieza, PiezaProps, medidas } from './Pieza';

const vacio: Props = {
  segs: [{ bloque: 'a', toma: 1, s: 0, e: 1, ini: 0, from: 0, dur: 30, trim: 0, palabras: [{ t: 'Hola', s: 0.1, e: 0.6 }] }],
  voz: 1, caras: { '1': { x: 540, y: 800 } },
};
const piezaVacia: PiezaProps = { laminas: [{ tipo: 'portada', titulo: 'Título de prueba', resaltar: ['prueba'] }] };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="video"
      component={Video as unknown as React.FC<Record<string, unknown>>}
      width={1080} height={1920} fps={30} durationInFrames={60}
      defaultProps={vacio as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => ({ durationInFrames: duracion(props as unknown as Props) })}
    />
    <Composition
      id="pieza"
      component={Pieza as unknown as React.FC<Record<string, unknown>>}
      width={1080} height={1350} fps={30} durationInFrames={1}
      defaultProps={piezaVacia as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => { const p = props as unknown as PiezaProps; return { durationInFrames: Math.max(1, p.laminas.length), ...medidas(p) }; }}
    />
  </>
);
