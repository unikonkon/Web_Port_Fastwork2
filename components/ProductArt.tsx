import { useId, type ReactNode } from 'react';
import type { ArtShape } from '@/data/products';

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt));
  const r = ch((n >> 16) & 255), g = ch((n >> 8) & 255), b = ch(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

interface Props {
  shape: ArtShape;
  colors: [string, string];
  className?: string;
}

/**
 * Airbrushed product illustration in the paperback-cover style: one lit body gradient,
 * one detail colour, a hard specular streak and a soft contact shadow.
 */
export default function ProductArt({ shape, colors, className }: Props) {
  const uid = useId().replace(/:/g, '');
  const [body, detail] = colors;
  const B = `url(#b${uid})`;
  const D = `url(#d${uid})`;
  const G = `url(#g${uid})`;
  const ink = '#1a1410';

  const art: Record<ArtShape, ReactNode> = {
    headphones: (
      <>
        <path d="M46 112 C46 52 154 52 154 112" fill="none" stroke={D} strokeWidth="13" strokeLinecap="round" />
        <path d="M52 108 C54 64 146 64 148 108" fill="none" stroke={shade(detail, -0.35)} strokeWidth="3" opacity=".5" />
        <rect x="30" y="98" width="38" height="58" rx="17" fill={B} />
        <rect x="132" y="98" width="38" height="58" rx="17" fill={B} />
        <rect x="44" y="106" width="16" height="42" rx="8" fill={D} />
        <rect x="140" y="106" width="16" height="42" rx="8" fill={D} />
        <path d="M36 112 q4 -8 12 -8" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" fill="none" />
      </>
    ),
    watch: (
      <>
        <rect x="76" y="24" width="48" height="152" rx="16" fill={D} />
        <circle cx="100" cy="100" r="44" fill={B} />
        <circle cx="100" cy="100" r="35" fill={ink} />
        <path d="M100 100 L100 76 M100 100 L117 108" stroke={detail} strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="100" r="35" fill="none" stroke={detail} strokeWidth="2" strokeDasharray="2 9" />
        <rect x="143" y="92" width="7" height="16" rx="3" fill={B} />
        <path d="M70 80 q10 -16 28 -20" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" fill="none" />
      </>
    ),
    speaker: (
      <>
        <path d="M52 150 L52 92 C52 44 148 44 148 92 L148 150 Z" fill={B} />
        <ellipse cx="100" cy="150" rx="48" ry="12" fill={shade(body, -0.35)} />
        <g fill={D}>
          {Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 7 }, (_, c) => (
              <circle key={`${r}-${c}`} cx={64 + c * 12} cy={96 + r * 11} r="3" />
            )),
          )}
        </g>
        <path d="M62 84 q6 -24 30 -30" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".55" fill="none" />
      </>
    ),
    keyboard: (
      <>
        <path d="M18 124 L36 82 L182 82 L170 124 Z" fill={shade(body, -0.25)} />
        <path d="M18 124 L170 124 L170 136 L18 136 Z" fill={shade(body, -0.45)} />
        <path d="M24 120 L40 86 L176 86 L164 120 Z" fill={B} />
        {Array.from({ length: 3 }, (_, r) =>
          Array.from({ length: 9 }, (_, c) => (
            <path
              key={`${r}-${c}`}
              d={`M${44 + c * 13.5 - r * 5} ${92 + r * 9} h10 l-2 6 h-10 z`}
              fill={r === 1 && c === 7 ? detail : shade(body, -0.12)}
            />
          )),
        )}
        <path d="M58 118 h66 l-2 -0.1" stroke={D} strokeWidth="6" strokeLinecap="round" />
      </>
    ),
    camera: (
      <>
        <rect x="28" y="66" width="144" height="84" rx="12" fill={B} />
        <rect x="28" y="66" width="144" height="22" rx="10" fill={D} />
        <rect x="128" y="54" width="28" height="14" rx="4" fill={B} />
        <circle cx="96" cy="112" r="34" fill={ink} />
        <circle cx="96" cy="112" r="24" fill={`url(#l${uid})`} />
        <circle cx="88" cy="104" r="6" fill="#fff" opacity=".7" />
        <circle cx="150" cy="104" r="6" fill={detail} />
      </>
    ),
    lipstick: (
      <>
        <rect x="74" y="104" width="52" height="66" rx="6" fill={D} />
        <rect x="80" y="84" width="40" height="24" rx="3" fill={shade(detail, -0.25)} />
        <path d="M84 84 L84 44 L116 30 L116 84 Z" fill={B} />
        <path d="M90 80 L90 48 L98 44" stroke="#fff" strokeWidth="4" opacity=".55" fill="none" strokeLinecap="round" />
        <rect x="80" y="110" width="8" height="54" rx="4" fill="#fff" opacity=".35" />
      </>
    ),
    perfume: (
      <>
        <rect x="88" y="30" width="24" height="22" rx="3" fill={D} />
        <rect x="94" y="50" width="12" height="12" fill={shade(detail, -0.3)} />
        <path d="M58 76 Q58 62 72 62 L128 62 Q142 62 142 76 L148 158 Q148 170 136 170 L64 170 Q52 170 52 158 Z" fill={B} opacity=".92" />
        <path d="M66 112 h68" stroke={detail} strokeWidth="2" />
        <text x="100" y="138" textAnchor="middle" fontSize="13" fontWeight="800" fill={ink} letterSpacing="2">STAR</text>
        <path d="M66 78 L62 150" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />
      </>
    ),
    sneaker: (
      <>
        <path d="M22 140 C24 112 46 104 66 96 L96 74 C108 70 118 80 124 92 C140 104 170 110 180 128 L180 140 Z" fill={B} />
        <path d="M18 140 L182 140 L178 156 L24 156 Z" fill={D} />
        <path d="M70 96 L84 116 M82 88 L96 108 M94 80 L108 100" stroke={shade(body, -0.35)} strokeWidth="4" strokeLinecap="round" />
        <path d="M124 100 C140 112 160 116 172 130" stroke={D} strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M32 132 C40 118 56 110 70 104" stroke="#fff" strokeWidth="4" opacity=".6" fill="none" strokeLinecap="round" />
      </>
    ),
    bag: (
      <>
        <path d="M54 92 C40 40 160 40 146 92" stroke={D} strokeWidth="9" fill="none" />
        <rect x="40" y="88" width="120" height="82" rx="24" fill={B} />
        <path d="M48 118 h104" stroke={D} strokeWidth="4" strokeDasharray="1 7" strokeLinecap="round" />
        <rect x="88" y="126" width="24" height="18" rx="4" fill={D} />
        <path d="M54 100 q10 -6 26 -6" stroke="#fff" strokeWidth="4" opacity=".4" fill="none" strokeLinecap="round" />
      </>
    ),
    sunglasses: (
      <>
        <path d="M30 92 h140" stroke={B} strokeWidth="8" strokeLinecap="round" />
        <circle cx="64" cy="112" r="34" fill={B} />
        <circle cx="136" cy="112" r="34" fill={B} />
        <circle cx="64" cy="112" r="27" fill={`url(#l${uid})`} />
        <circle cx="136" cy="112" r="27" fill={`url(#l${uid})`} />
        <path d="M96 106 q4 -8 8 0" stroke={B} strokeWidth="6" fill="none" />
        <path d="M48 100 q6 -8 16 -8 M120 100 q6 -8 16 -8" stroke="#fff" strokeWidth="4" opacity=".7" fill="none" strokeLinecap="round" />
      </>
    ),
    lamp: (
      <>
        <path d="M40 92 A60 60 0 0 1 160 92 Z" fill={B} />
        <path d="M44 92 h112" stroke={shade(body, -0.35)} strokeWidth="4" />
        <ellipse cx="100" cy="98" rx="46" ry="7" fill="#fff8d8" opacity=".9" />
        <rect x="96" y="96" width="8" height="64" fill={D} />
        <ellipse cx="100" cy="164" rx="40" ry="9" fill={D} />
        <path d="M60 78 q14 -30 44 -36" stroke="#fff" strokeWidth="5" opacity=".55" fill="none" strokeLinecap="round" />
      </>
    ),
    chair: (
      <>
        <path d="M60 40 C60 30 140 30 140 40 L132 104 L68 104 Z" fill={B} />
        <rect x="52" y="102" width="96" height="20" rx="8" fill={D} />
        <path d="M60 122 L50 176 M140 122 L150 176 M72 122 L76 168 M128 122 L124 168" stroke={shade(body, -0.3)} strokeWidth="8" strokeLinecap="round" />
        <path d="M70 48 q24 -8 56 -4" stroke="#fff" strokeWidth="4" opacity=".45" fill="none" strokeLinecap="round" />
      </>
    ),
    vase: (
      <>
        <path d="M78 34 h44 v14 C122 60 154 82 154 118 C154 156 128 172 100 172 C72 172 46 156 46 118 C46 82 78 60 78 48 Z" fill={B} />
        <g fill={shade(body, -0.3)}>
          <ellipse cx="78" cy="118" rx="9" ry="6" />
          <ellipse cx="118" cy="138" rx="12" ry="7" />
          <ellipse cx="124" cy="104" rx="6" ry="4" />
          <ellipse cx="92" cy="150" rx="5" ry="3" />
        </g>
        <path d="M60 100 C56 120 60 140 70 152" stroke="#fff" strokeWidth="6" opacity=".45" fill="none" strokeLinecap="round" />
        <rect x="78" y="30" width="44" height="8" rx="3" fill={D} />
      </>
    ),
    pillow: (
      <>
        <path d="M34 56 Q100 40 166 56 Q178 104 166 152 Q100 166 34 152 Q22 104 34 56 Z" fill={B} />
        <path d="M56 136 L122 70" stroke={D} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 8" />
        <circle cx="128" cy="64" r="12" fill={D} />
        <path d="M48 70 q30 -12 60 -12" stroke="#fff" strokeWidth="4" opacity=".3" fill="none" strokeLinecap="round" />
      </>
    ),
    clock: (
      <>
        <circle cx="100" cy="104" r="68" fill={D} />
        <circle cx="100" cy="104" r="58" fill={B} />
        {Array.from({ length: 12 }, (_, k) => {
          const a = (k / 12) * Math.PI * 2;
          return (
            <rect
              key={k}
              x={98}
              y={52}
              width={4}
              height={k % 3 === 0 ? 12 : 6}
              fill={ink}
              transform={`rotate(${(a * 180) / Math.PI} 100 104)`}
            />
          );
        })}
        <path d="M100 104 L100 66 M100 104 L126 116" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M100 104 L74 140" stroke={detail} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="100" cy="104" r="5" fill={detail} />
      </>
    ),
    coffee: (
      <>
        <path d="M56 54 L144 54 L152 170 L48 170 Z" fill={B} />
        <path d="M56 54 L70 38 L130 38 L144 54 Z" fill={shade(body, 0.15)} />
        <rect x="64" y="92" width="72" height="44" rx="4" fill={D} />
        <text x="100" y="119" textAnchor="middle" fontSize="14" fontWeight="900" fill={ink} letterSpacing="1">COFFEE</text>
        <path d="M62 62 L56 160" stroke="#fff" strokeWidth="5" opacity=".2" strokeLinecap="round" />
      </>
    ),
    tea: (
      <>
        <rect x="56" y="40" width="88" height="130" rx="10" fill={B} />
        <rect x="52" y="34" width="96" height="18" rx="6" fill={shade(body, -0.25)} />
        <circle cx="100" cy="108" r="26" fill={D} />
        <path d="M100 90 C112 100 112 116 100 126 C88 116 88 100 100 90 Z" fill={body} />
        <path d="M66 54 L66 156" stroke="#fff" strokeWidth="6" opacity=".35" strokeLinecap="round" />
      </>
    ),
    chocolate: (
      <>
        <path d="M44 60 L156 44 L164 150 L52 166 Z" fill={B} />
        <path d="M44 60 L156 44 L158 76 L46 92 Z" fill={D} />
        {Array.from({ length: 2 }, (_, r) =>
          Array.from({ length: 3 }, (_, c) => (
            <path
              key={`${r}-${c}`}
              d={`M${60 + c * 32 + r * 2} ${104 - c * 4 + r * 26} l26 -4 l2 20 l-26 4 z`}
              fill={shade(body, 0.12)}
            />
          )),
        )}
        <path d="M52 66 L150 52" stroke="#fff" strokeWidth="4" opacity=".5" strokeLinecap="round" />
      </>
    ),
    honey: (
      <>
        <rect x="64" y="30" width="72" height="26" rx="5" fill={shade('#8a5a2b', 0)} />
        <path d="M58 64 Q58 56 66 56 L134 56 Q142 56 142 64 L148 160 Q148 172 136 172 L64 172 Q52 172 52 160 Z" fill={B} />
        <path d="M100 96 l16 9 v18 l-16 9 l-16 -9 v-18 z" fill="none" stroke={D} strokeWidth="5" />
        <path d="M58 70 Q86 82 142 70 L142 78 Q100 92 58 78 Z" fill={shade(body, 0.25)} opacity=".7" />
        <path d="M66 86 L62 156" stroke="#fff" strokeWidth="6" opacity=".5" strokeLinecap="round" />
      </>
    ),
    tumbler: (
      <>
        <path d="M116 20 L124 52" stroke={D} strokeWidth="6" strokeLinecap="round" />
        <rect x="62" y="46" width="76" height="18" rx="6" fill={D} />
        <path d="M66 64 L134 64 L126 172 L74 172 Z" fill={B} />
        <path d="M70 112 L130 112" stroke={D} strokeWidth="10" />
        <path d="M76 72 L82 162" stroke="#fff" strokeWidth="6" opacity=".45" strokeLinecap="round" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 200 200" className={className} role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id={`b${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(body, 0.28)} />
          <stop offset=".55" stopColor={body} />
          <stop offset="1" stopColor={shade(body, -0.38)} />
        </linearGradient>
        <linearGradient id={`d${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(detail, 0.25)} />
          <stop offset="1" stopColor={shade(detail, -0.3)} />
        </linearGradient>
        <radialGradient id={`l${uid}`} cx=".35" cy=".35" r=".8">
          <stop offset="0" stopColor={shade(detail, 0.4)} />
          <stop offset=".5" stopColor={shade(detail, -0.2)} />
          <stop offset="1" stopColor="#120c08" />
        </radialGradient>
        <radialGradient id={`g${uid}`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="182" rx="64" ry="9" fill={G} />
      {art[shape]}
    </svg>
  );
}
