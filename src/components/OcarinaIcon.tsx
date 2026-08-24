import React from 'react';
import { MIDI_MAP, HoleState } from '../types';

interface OcarinaIconProps {
  midi: number;
  size?: number;
  className?: string;
}

export const OcarinaIcon: React.FC<OcarinaIconProps> = ({
  midi,
  size = 55,
  className = '',
}) => {
  const holes: [HoleState, HoleState, HoleState, HoleState, HoleState, HoleState] =
    MIDI_MAP[midi] || [0, 0, 0, 0, 0, 0];

  const renderHole = (cx: number, cy: number, r: number, state: HoleState, key: string | number) => {
    if (state === 1) {
      return (
        <circle
          key={key}
          cx={cx}
          cy={cy}
          r={r}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.75"
        />
      );
    }

    if (state === 0.5) {
      return (
        <g key={key}>
          {/* Left half filled */}
          <path
            d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`}
            fill="currentColor"
          />
          {/* Outer circle stroke */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          />
        </g>
      );
    }

    return (
      <circle
        key={key}
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    );
  };

  return (
    <svg
      width={size}
      height={size * 1.22}
      viewBox="0 0 100 122"
      className={`transition-all select-none ${className}`}
    >
      {/* Ocarina Pendant Outline matching chart */}
      <path
        d="M 50 6 C 75 6 90 24 90 48 C 90 68 76 80 66 84 C 64 88 64 96 64 104 C 64 108 58 110 50 110 C 42 110 36 108 36 104 C 36 96 36 88 34 84 C 24 80 10 68 10 48 C 10 24 25 6 50 6 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Top 4 Front Finger Holes (2x2 grid inside body) */}
      {renderHole(35, 34, 8.5, holes[0], 'h0')}
      {renderHole(65, 34, 8.5, holes[1], 'h1')}
      {renderHole(35, 60, 8.5, holes[2], 'h2')}
      {renderHole(65, 60, 8.5, holes[3], 'h3')}

      {/* 2 Thumb Holes (outside alongside bottom mouthpiece) */}
      {renderHole(18, 96, 6.5, holes[4], 'h4')}
      {renderHole(82, 96, 6.5, holes[5], 'h5')}
    </svg>
  );
};
