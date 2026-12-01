import React from 'react';
import {Composition} from 'remotion';
import {EndCard, endCardSchema} from './EndCard';
import defaultData from '../data/pack-brasil-cinematico.json';

// One end card, three delivery formats. Same props, different canvas.
const FORMATS = [
  {id: 'EndCard-16x9', width: 1920, height: 1080},
  {id: 'EndCard-1x1', width: 1080, height: 1080},
  {id: 'EndCard-9x16', width: 1080, height: 1920},
];

export const RemotionRoot: React.FC = () => (
  <>
    {FORMATS.map((f) => (
      <Composition
        key={f.id}
        id={f.id}
        component={EndCard}
        schema={endCardSchema}
        durationInFrames={150} // 5 s at 30 fps
        fps={30}
        width={f.width}
        height={f.height}
        defaultProps={defaultData}
      />
    ))}
  </>
);
