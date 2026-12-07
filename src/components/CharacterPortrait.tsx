import React from 'react';
import { GuestId, PortraitMood } from '../types/game';

interface CharacterPortraitProps {
  character: GuestId;
  mood?: PortraitMood;
  size?: number;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  mood = 'neutral',
  size = 210,
}) => {
  const isWarm = mood === 'warm' || mood === 'soft' || mood === 'moved';
  const isSurprised = mood === 'surprised';
  const isGuarded = mood === 'guarded';

  const palette = {
    haru: {
      coat: '#263852',
      shirt: '#d9dfe8',
      accent: '#c59d5f',
      skin: '#f0ccb0',
      hair: '#222631',
      halo: 'rgba(125, 164, 201, 0.24)',
    },
    elena: {
      coat: '#343640',
      shirt: '#e8d7c3',
      accent: '#6fb7b7',
      skin: '#f3d3bc',
      hair: '#1f1d27',
      halo: 'rgba(111, 183, 183, 0.24)',
    },
    kenji: {
      coat: '#4f382b',
      shirt: '#d6c3a5',
      accent: '#d9a45b',
      skin: '#e0b38f',
      hair: '#c8c3ba',
      halo: 'rgba(217, 164, 91, 0.28)',
    },
    sora: {
      coat: '#2d3b38',
      shirt: '#f2e8d9',
      accent: '#d97b48',
      skin: '#f2cfb5',
      hair: '#2a201d',
      halo: 'rgba(233, 168, 83, 0.26)',
    },
  }[character];

  const mouthPath =
    mood === 'moved'
      ? 'M 90 129 Q 100 137 110 129'
      : mood === 'warm'
        ? 'M 88 127 Q 100 138 112 127'
        : mood === 'soft'
          ? 'M 91 128 Q 100 134 109 128'
          : mood === 'surprised'
            ? 'M 96 129 A 4 4 0 1 0 104 129 A 4 4 0 1 0 96 129'
            : mood === 'guarded'
              ? 'M 92 131 Q 100 128 108 131'
              : 'M 92 129 Q 100 131 108 129';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 210"
      aria-label={`${character} portrait (${mood})`}
      style={{ display: 'block', filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.45))' }}
    >
      <defs>
        <radialGradient id={`glow-${character}`} cx="50%" cy="42%" r="52%">
          <stop offset="0%" stopColor={palette.halo} />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id={`rim-${character}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(245, 206, 141, 0.45)" />
          <stop offset="100%" stopColor="rgba(245, 206, 141, 0)" />
        </linearGradient>
      </defs>

      {/* Warm lantern backlight */}
      <circle cx="100" cy="96" r="88" fill={`url(#glow-${character})`} />

      {/* Shoulders & Coat */}
      <path
        d="M 30 210 C 34 158, 62 146, 100 146 C 138 146, 166 158, 170 210 Z"
        fill={palette.coat}
      />
      {/* Inner collar / shirt / apron */}
      <path d="M 80 148 L 100 184 L 120 148 Z" fill={palette.shirt} />

      {/* Character-specific attire details */}
      {character === 'haru' && (
        <>
          {/* Conductor brass buttons & lapel stripe */}
          <line x1="74" y1="158" x2="88" y2="195" stroke={palette.accent} strokeWidth="2.5" />
          <line x1="126" y1="158" x2="112" y2="195" stroke={palette.accent} strokeWidth="2.5" />
          <circle cx="72" cy="182" r="3.5" fill={palette.accent} />
          <circle cx="128" cy="182" r="3.5" fill={palette.accent} />
        </>
      )}
      {character === 'elena' && (
        <>
          {/* Trench scarf & silver pin */}
          <path
            d="M 74 152 Q 100 174 126 152 L 122 176 Q 100 186 78 176 Z"
            fill={palette.accent}
            opacity="0.85"
          />
        </>
      )}
      {character === 'kenji' && (
        <>
          {/* Knit cardigan collar */}
          <path d="M 75 152 Q 100 170 125 152" fill="none" stroke={palette.accent} strokeWidth="5" />
        </>
      )}
      {character === 'sora' && (
        <>
          {/* Chef apron straps */}
          <rect x="64" y="156" width="9" height="54" rx="3" fill={palette.accent} />
          <rect x="127" y="156" width="9" height="54" rx="3" fill={palette.accent} />
        </>
      )}

      {/* Neck */}
      <rect x="88" y="132" width="24" height="22" rx="8" fill={palette.skin} />

      {/* Back Hair for Elena / Sora */}
      {character === 'elena' && (
        <path
          d="M 55 86 C 50 128, 58 148, 68 150 L 132 150 C 142 148, 150 128, 145 86 Z"
          fill={palette.hair}
        />
      )}

      {/* Ears */}
      <ellipse cx="62" cy="103" rx="6" ry="10" fill={palette.skin} />
      <ellipse cx="138" cy="103" rx="6" ry="10" fill={palette.skin} />

      {/* Face */}
      <path
        d="M 64 82 C 64 56, 136 56, 136 82 L 135 112 C 134 132, 117 143, 100 143 C 83 143, 66 132, 65 112 Z"
        fill={palette.skin}
      />
      {/* Warm lantern side highlight */}
      <path
        d="M 64 82 C 64 60, 100 58, 100 58 L 96 142 C 80 142, 66 132, 65 112 Z"
        fill={`url(#rim-${character})`}
        opacity="0.45"
      />

      {/* Hair styles */}
      {character === 'haru' && (
        <path
          d="M 60 92 C 58 56, 86 42, 108 44 C 132 46, 142 66, 139 92 C 130 74, 118 68, 98 68 C 80 68, 69 78, 60 92 Z"
          fill={palette.hair}
        />
      )}
      {character === 'elena' && (
        <path
          d="M 58 96 C 56 54, 84 42, 104 44 C 132 46, 144 64, 142 98 C 132 76, 122 65, 106 66 C 84 68, 72 80, 58 96 Z"
          fill={palette.hair}
        />
      )}
      {character === 'kenji' && (
        <>
          {/* Silver jazz cap / hair */}
          <path
            d="M 61 82 C 64 52, 136 52, 139 82 C 122 72, 78 72, 61 82 Z"
            fill="#5e4637"
          />
          <path d="M 55 82 Q 100 72 146 82 Q 100 88 55 82 Z" fill="#443227" />
          {/* Silver beard & mustache */}
          <path
            d="M 69 118 C 72 142, 86 148, 100 148 C 114 148, 128 142, 131 118 C 122 128, 114 133, 100 133 C 86 133, 78 128, 69 118 Z"
            fill={palette.hair}
            opacity="0.92"
          />
        </>
      )}
      {character === 'sora' && (
        <path
          d="M 59 95 C 58 52, 85 40, 106 43 C 131 46, 143 64, 140 94 C 130 76, 116 68, 99 71 C 83 74, 70 82, 59 95 Z"
          fill={palette.hair}
        />
      )}

      {/* Eyebrows */}
      <path
        d={
          isGuarded
            ? 'M 75 90 L 91 93'
            : isSurprised
              ? 'M 75 86 Q 83 82 91 86'
              : 'M 75 89 Q 83 86 91 89'
        }
        stroke={character === 'kenji' ? '#a9a297' : '#2a221f'}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={
          isGuarded
            ? 'M 109 93 L 125 90'
            : isSurprised
              ? 'M 109 86 Q 117 82 125 86'
              : 'M 109 89 Q 117 86 125 89'
        }
        stroke={character === 'kenji' ? '#a9a297' : '#2a221f'}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eyes */}
      {mood === 'moved' ? (
        <>
          <path d="M 76 102 Q 83 96 90 102" stroke="#221c1a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M 110 102 Q 117 96 124 102" stroke="#221c1a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <circle cx="88" cy="109" r="2.2" fill="#9cd0e6" opacity="0.9" />
          <circle cx="112" cy="109" r="2.2" fill="#9cd0e6" opacity="0.9" />
        </>
      ) : (
        <>
          <ellipse cx="83" cy="102" rx={isSurprised ? 4.8 : 4.1} ry={isSurprised ? 5.2 : 4.2} fill="#231c1a" />
          <ellipse cx="117" cy="102" rx={isSurprised ? 4.8 : 4.1} ry={isSurprised ? 5.2 : 4.2} fill="#231c1a" />
          <circle cx="84.5" cy="100.5" r="1.4" fill="#fff8ee" />
          <circle cx="118.5" cy="100.5" r="1.4" fill="#fff8ee" />
        </>
      )}

      {/* Elena's sleek glasses */}
      {character === 'elena' && (
        <g stroke="#d9c6a3" strokeWidth="1.6" fill="rgba(255,255,255,0.06)">
          <rect x="72" y="95" width="22" height="14" rx="4" />
          <rect x="106" y="95" width="22" height="14" rx="4" />
          <line x1="94" y1="101" x2="106" y2="101" />
        </g>
      )}

      {/* Subtle warmth blush */}
      {isWarm && (
        <>
          <ellipse cx="75" cy="115" rx="7" ry="3.8" fill="#e07b67" opacity="0.32" />
          <ellipse cx="125" cy="115" rx="7" ry="3.8" fill="#e07b67" opacity="0.32" />
        </>
      )}

      {/* Nose */}
      <path d="M 100 107 L 98 117 L 102 117" stroke="#c39576" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* Mouth */}
      <path
        d={mouthPath}
        stroke="#6d4237"
        strokeWidth="2.4"
        fill={mood === 'surprised' ? '#8c4c40' : 'none'}
        strokeLinecap="round"
      />
    </svg>
  );
};
