import React from 'react';
import { getFlavorMeta } from '../i18n/culinaryKo';
import { FLAVOR_AXES } from '../engine/flavorEngine';
import { FlavorAxis, FlavorProfile, Language } from '../types/game';

interface FlavorRadarProps {
  profile: FlavorProfile;
  highlightedAxes?: FlavorAxis[];
  size?: number;
  lang: Language;
}

export const FlavorRadar: React.FC<FlavorRadarProps> = ({
  profile,
  highlightedAxes = [],
  size = 240,
  lang,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.34;
  const maxVal = 18;

  const pointFor = (idx: number, ratio: number) => {
    const angle = -Math.PI / 2 + (idx * Math.PI * 2) / FLAVOR_AXES.length;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const rings = [0.33, 0.66, 1];
  const polyPoints = FLAVOR_AXES.map((axis, idx) => {
    const ratio = Math.min(1, Math.max(0.08, profile[axis] / maxVal));
    const p = pointFor(idx, ratio);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: 'block', margin: '0 auto' }}
    >
      <defs>
        <radialGradient id="flavorFill" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="rgba(233, 168, 83, 0.55)" />
          <stop offset="100%" stopColor="rgba(217, 108, 84, 0.22)" />
        </radialGradient>
      </defs>

      {rings.map((r) => {
        const pts = FLAVOR_AXES.map((_, idx) => {
          const p = pointFor(idx, r);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }).join(' ');
        return (
          <polygon
            key={r}
            points={pts}
            fill="none"
            stroke="rgba(233, 168, 83, 0.16)"
            strokeWidth="1"
          />
        );
      })}

      {FLAVOR_AXES.map((axis, idx) => {
        const end = pointFor(idx, 1);
        const labelPos = pointFor(idx, 1.24);
        const meta = getFlavorMeta(axis, lang);
        const isFav = highlightedAxes.includes(axis);

        return (
          <g key={axis}>
            <line
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke={isFav ? meta.color : 'rgba(233, 168, 83, 0.2)'}
              strokeWidth={isFav ? 1.8 : 1}
              strokeDasharray={isFav ? '3 2' : undefined}
            />
            <text
              x={labelPos.x}
              y={labelPos.y - 3}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={isFav ? meta.color : '#d5c7b4'}
              fontSize="10.5"
              fontWeight={isFav ? 700 : 500}
            >
              {meta.label}
            </text>
            <text
              x={labelPos.x}
              y={labelPos.y + 10}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={meta.color}
              fontSize="10"
              fontWeight={700}
            >
              {profile[axis]}
            </text>
          </g>
        );
      })}

      <polygon
        points={polyPoints}
        fill="url(#flavorFill)"
        stroke="#f5ce8d"
        strokeWidth="2"
        style={{ transition: 'all 0.28s ease' }}
      />

      {FLAVOR_AXES.map((axis, idx) => {
        const ratio = Math.min(1, Math.max(0.08, profile[axis] / maxVal));
        const p = pointFor(idx, ratio);
        return (
          <circle
            key={axis}
            cx={p.x}
            cy={p.y}
            r="3.8"
            fill={getFlavorMeta(axis, lang).color}
            stroke="#1b1513"
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
};
