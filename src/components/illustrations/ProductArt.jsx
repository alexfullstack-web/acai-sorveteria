import { useId } from 'react';

/** Ilustrações dos produtos sem fotografia. Troque por fotos reais quando houver. */

function AcaiCup({ id, top = 'fruit' }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}cup`} x1="0" x2="1">
          <stop offset="0" stopColor="#2a0740" />
          <stop offset=".45" stopColor="#6a1f8c" />
          <stop offset="1" stopColor="#2a0740" />
        </linearGradient>
      </defs>
      <path d="M52 70 L148 70 L134 176 Q100 186 66 176 Z" fill={`url(#${id}cup)`} />
      <path d="M52 70 L148 70 L134 176 Q100 186 66 176 Z" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="3" />
      <path d="M64 82 L74 168" stroke="rgba(255,255,255,.35)" strokeWidth="5" strokeLinecap="round" />
      {/* topo cremoso */}
      <path d="M46 72 Q56 40 100 44 Q144 40 154 72 Q100 84 46 72Z" fill="#4a1263" />
      <path d="M70 58 Q100 30 128 58" stroke="#7d2fa3" strokeWidth="8" fill="none" strokeLinecap="round" />
      {top === 'milk' && <path d="M60 66 Q80 46 100 56 Q120 44 142 66 Q100 76 60 66Z" fill="#fff6e0" />}
      {top === 'choco' && (
        <>
          <path className="drip" d="M58 70 Q100 52 142 70 L142 80 Q138 96 134 80 Q128 104 122 80 Q112 90 104 80 Q96 110 88 80 Q78 94 70 80 Q64 98 58 80Z" fill="#4a2511" />
          <rect x="84" y="36" width="14" height="12" rx="2" fill="#6b3a1f" transform="rotate(-15 90 42)" />
        </>
      )}
      {(top === 'fruit' || top === 'milk') && (
        <>
          <path d="M112 40 Q100 62 118 66 Q136 62 128 42 Q120 34 112 40Z" fill="#e63946" />
          <path d="M112 40 L120 34 L128 42" stroke="#3fa34d" strokeWidth="4" fill="none" />
          <circle cx="78" cy="56" r="13" fill="#f6e7a1" stroke="#e8c95a" strokeWidth="3" />
          <circle cx="78" cy="56" r="6" fill="#fff6cf" />
        </>
      )}
    </g>
  );
}

function Cone({ id }) {
  return (
    <g>
      <defs>
        <pattern id={`${id}w`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill="#e0a458" />
          <path d="M0 0 L0 14 M0 0 L14 0" stroke="#b5762d" strokeWidth="3" />
        </pattern>
      </defs>
      <path d="M60 96 L140 96 L100 186 Z" fill={`url(#${id}w)`} />
      <circle cx="74" cy="84" r="28" fill="#ffb3c7" />
      <circle cx="126" cy="84" r="28" fill="#fff3d6" />
      <circle cx="100" cy="58" r="30" fill="#7b4a2c" />
      <path className="drip" d="M76 50 Q100 30 124 50 L124 58 Q120 72 116 58 Q110 80 104 58 Q98 66 92 58 Q86 76 80 58 Q78 64 76 58Z" fill="#3b1d0c" />
      {[[70, 72, '#ff595e'], [86, 90, '#ffca3a'], [120, 70, '#8ac926'], [132, 92, '#1982c4'], [108, 46, '#ff70a6'], [62, 92, '#6a4c93']].map(([x, y, c], i) => (
        <rect key={i} x={x} y={y} width="10" height="4" rx="2" fill={c} transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
    </g>
  );
}

function Shake({ id, color }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sh`} x1="0" x2="1">
          <stop offset="0" stopColor={color} stopOpacity=".85" />
          <stop offset=".5" stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity=".85" />
        </linearGradient>
      </defs>
      <rect x="112" y="10" width="10" height="70" rx="4" fill="#ffc300" transform="rotate(14 117 45)" />
      <path d="M56 70 L144 70 L132 182 Q100 190 68 182 Z" fill={`url(#${id}sh)`} />
      <path d="M56 70 L144 70 L132 182 Q100 190 68 182 Z" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="3" />
      <path d="M50 72 Q50 40 76 46 Q84 24 104 34 Q124 22 132 46 Q154 42 150 72 Z" fill="#fff" />
      <path className="drip" d="M62 70 Q100 58 138 70 L138 78 Q134 92 130 78 Q122 98 116 78 Q106 88 98 78 Q90 102 84 78 Q74 90 66 78 Z" fill={color} opacity=".9" />
      <circle cx="100" cy="30" r="9" fill="#c1121f" />
      <path d="M64 86 L74 172" stroke="rgba(255,255,255,.4)" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function Sundae() {
  return (
    <g>
      <path d="M44 100 Q100 150 156 100 Z" fill="rgba(255,255,255,.25)" stroke="rgba(255,255,255,.7)" strokeWidth="3" />
      <rect x="94" y="126" width="12" height="40" fill="rgba(255,255,255,.4)" />
      <ellipse cx="100" cy="170" rx="34" ry="8" fill="rgba(255,255,255,.4)" />
      <circle cx="78" cy="92" r="26" fill="#ffb3c7" />
      <circle cx="122" cy="92" r="26" fill="#7b4a2c" />
      <path d="M70 70 Q80 46 100 56 Q118 40 132 68 Q100 60 70 70Z" fill="#fff" />
      <path className="drip" d="M64 84 Q100 70 136 84 L136 90 Q132 104 128 90 Q118 110 112 90 Q100 102 92 90 Q84 112 78 90 Q70 100 64 90Z" fill="#3b1d0c" />
      <circle cx="100" cy="46" r="10" fill="#c1121f" />
    </g>
  );
}

function Popsicle() {
  return (
    <g transform="rotate(-12 100 100)">
      <rect x="92" y="130" width="16" height="56" rx="8" fill="#e0b97a" />
      <rect x="62" y="24" width="76" height="120" rx="36" fill="#ff8fab" />
      <rect x="62" y="24" width="76" height="60" rx="36" fill="#ff6f91" />
      <path d="M78 46 L78 110" stroke="rgba(255,255,255,.5)" strokeWidth="8" strokeLinecap="round" />
    </g>
  );
}

function Bottle({ color }) {
  return (
    <g>
      <rect x="84" y="16" width="32" height="18" rx="4" fill="#fff" />
      <path d="M80 34 L120 34 L126 56 Q138 64 138 82 L138 172 Q138 184 126 184 L74 184 Q62 184 62 172 L62 82 Q62 64 74 56 Z" fill={color} opacity=".9" />
      <rect x="62" y="96" width="76" height="40" fill="rgba(255,255,255,.85)" />
      <path d="M74 70 L74 172" stroke="rgba(255,255,255,.5)" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function Topping({ color }) {
  return (
    <g>
      <ellipse cx="100" cy="150" rx="66" ry="20" fill="rgba(255,255,255,.3)" />
      <path d="M34 120 Q100 196 166 120 Z" fill="#fff" />
      <path d="M44 122 Q60 84 100 90 Q140 84 156 122 Z" fill={color} />
      <circle cx="80" cy="106" r="6" fill="rgba(255,255,255,.4)" />
    </g>
  );
}

export default function ProductArt({ product, className = '' }) {
  const id = useId().replace(/:/g, '');
  const { art, artTop, artColor } = product;
  let content;
  switch (art) {
    case 'acai':
      content = <AcaiCup id={id} top={artTop} />;
      break;
    case 'cone':
      content = <Cone id={id} />;
      break;
    case 'shake':
      content = <Shake id={id} color={artColor || '#6b3a1f'} />;
      break;
    case 'sundae':
      content = <Sundae />;
      break;
    case 'popsicle':
      content = <Popsicle />;
      break;
    case 'bottle':
      content = <Bottle color={artColor || '#7fd3ff'} />;
      break;
    case 'topping':
      content = <Topping color={artColor || '#7b2cbf'} />;
      break;
    case 'combo':
      content = (
        <g>
          <g transform="translate(-34 14) scale(.8)">
            <AcaiCup id={`${id}a`} top="fruit" />
          </g>
          <g transform="translate(76 22) scale(.75)">
            <Cone id={`${id}b`} />
          </g>
        </g>
      );
      break;
    default:
      content = <AcaiCup id={id} />;
  }
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {content}
    </svg>
  );
}
