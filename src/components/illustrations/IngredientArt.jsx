import { useId } from 'react';

/**
 * Ilustrações vetoriais dos ingredientes (leves, sem requisições extras).
 * Para usar fotos reais, troque por <img> em OptionCard.
 */

const DRIZZLE = {
  'drizzle-milk': '#fff3d6',
  'drizzle-choco': '#4a2511',
  'drizzle-strawberry': '#d7263d',
  'drizzle-caramel': '#c97b2a',
  'drizzle-honey': '#f2b33d',
};
const CREAM = {
  'cream-milk': ['#fffaf0', '#f1e2c0'],
  'cream-strawberry': ['#ffb3c7', '#ff6f91'],
  'cream-cupuacu': ['#f8e5b9', '#dcbb7a'],
  'cream-peanut': ['#e9b77f', '#b97a3e'],
};

function Cup({ fill = 0.7, id }) {
  const top = 14 + (1 - fill) * 38;
  return (
    <>
      <defs>
        <linearGradient id={`${id}a`} x1="0" x2="1">
          <stop offset="0" stopColor="#3a0c52" />
          <stop offset=".5" stopColor="#6a1f8c" />
          <stop offset="1" stopColor="#3a0c52" />
        </linearGradient>
      </defs>
      <path d={`M${16 + (top - 12) * 0.12} ${top} L${48 - (top - 12) * 0.12} ${top} L44 56 Q32 59 20 56 Z`} fill={`url(#${id}a)`} />
      <path d="M14 12 L50 12 L44 56 Q32 59 20 56 Z" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.75)" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="32" cy={top} rx={16 - (top - 12) * 0.12} ry="3" fill="#7d2fa3" />
      <path d="M19 16 L22 52" stroke="rgba(255,255,255,.5)" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

export default function IngredientArt({ art, size = 56, className = '', title }) {
  const id = useId().replace(/:/g, '');
  let body;

  if (art?.startsWith('cup-')) {
    const fills = { 'cup-s': 0.45, 'cup-m': 0.62, 'cup-l': 0.78, 'cup-xl': 0.92 };
    const scale = { 'cup-s': 0.72, 'cup-m': 0.82, 'cup-l': 0.92, 'cup-xl': 1 }[art];
    body = (
      <g transform={`translate(32 60) scale(${scale}) translate(-32 -60)`}>
        <Cup fill={fills[art]} id={id} />
      </g>
    );
  } else if (DRIZZLE[art]) {
    const c = DRIZZLE[art];
    body = (
      <>
        <path d="M10 14 Q32 6 54 14 L54 22 Q50 30 47 22 Q44 38 40 22 Q36 28 32 22 Q28 44 24 22 Q20 30 17 22 Q14 32 10 22 Z" fill={c} stroke="rgba(0,0,0,.12)" />
        <ellipse cx="24" cy="48" rx="4" ry="5.5" fill={c} />
        <path d="M20 14 Q30 10 40 13" stroke="rgba(255,255,255,.55)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </>
    );
  } else if (CREAM[art]) {
    const [a, b] = CREAM[art];
    body = (
      <>
        <defs>
          <radialGradient id={`${id}c`} cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </radialGradient>
        </defs>
        <path d="M10 46 Q8 34 20 32 Q18 20 32 20 Q46 20 44 32 Q56 34 54 46 Q32 56 10 46 Z" fill={`url(#${id}c)`} />
        <path d="M24 30 Q32 14 40 30" stroke="rgba(255,255,255,.6)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M32 20 Q36 10 30 8" stroke={b} strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    );
  } else {
    switch (art) {
      case 'berry':
        body = (
          <>
            <path d="M34 18 Q46 4 56 12 Q48 22 34 18Z" fill="#43b02a" />
            {[[22, 36], [40, 34], [31, 48], [16, 50], [46, 48]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="10" fill="#2b0a3d" />
                <circle cx={x} cy={y} r="10" fill={`url(#${id}b)`} />
                <circle cx={x - 3} cy={y - 3} r="2.4" fill="rgba(255,255,255,.55)" />
              </g>
            ))}
            <defs>
              <radialGradient id={`${id}b`} cx=".35" cy=".3" r=".75">
                <stop offset="0" stopColor="#7b3aa6" />
                <stop offset="1" stopColor="#1d0629" />
              </radialGradient>
            </defs>
          </>
        );
        break;
      case 'banana':
        body = (
          <>
            <circle cx="32" cy="34" r="22" fill="#f6e7a1" stroke="#e8c95a" strokeWidth="3" />
            <circle cx="32" cy="34" r="14" fill="#fff6cf" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <circle key={a} cx={32 + Math.cos((a * Math.PI) / 180) * 6} cy={34 + Math.sin((a * Math.PI) / 180) * 6} r="1.6" fill="#7a5a2a" />
            ))}
          </>
        );
        break;
      case 'strawberry':
        body = (
          <>
            <defs>
              <radialGradient id={`${id}s`} cx=".35" cy=".3" r=".8">
                <stop offset="0" stopColor="#ff6b6b" />
                <stop offset="1" stopColor="#c1121f" />
              </radialGradient>
            </defs>
            <path d="M32 58 Q10 40 12 24 Q14 14 32 16 Q50 14 52 24 Q54 40 32 58Z" fill={`url(#${id}s)`} />
            <path d="M20 14 L32 20 L44 14 L40 22 L32 24 L24 22Z M32 20 L32 8" fill="#3fa34d" stroke="#3fa34d" strokeWidth="2" strokeLinejoin="round" />
            {[[22, 30], [32, 32], [42, 30], [26, 40], [38, 40], [32, 48], [18, 24], [46, 24]].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx="1.2" ry="2" fill="#ffe08a" />
            ))}
          </>
        );
        break;
      case 'kiwi':
        body = (
          <>
            <circle cx="32" cy="32" r="24" fill="#7a5a2a" />
            <circle cx="32" cy="32" r="21" fill="#8cc63f" />
            <circle cx="32" cy="32" r="8" fill="#f3f7d7" />
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              return <ellipse key={i} cx={32 + Math.cos(a) * 12} cy={32 + Math.sin(a) * 12} rx="1.2" ry="2.2" transform={`rotate(${(a * 180) / Math.PI + 90} ${32 + Math.cos(a) * 12} ${32 + Math.sin(a) * 12})`} fill="#1f1f1f" />;
            })}
          </>
        );
        break;
      case 'mango':
        body = (
          <>
            {[[12, 28], [32, 24], [20, 42], [38, 40]].map(([x, y], i) => (
              <g key={i} transform={`rotate(${i * 9 - 10} ${x + 8} ${y + 8})`}>
                <rect x={x} y={y} width="16" height="16" rx="3" fill="#ffb703" />
                <rect x={x} y={y} width="16" height="5" rx="2" fill="#ffd166" />
              </g>
            ))}
          </>
        );
        break;
      case 'grape':
        body = (
          <>
            <path d="M32 12 Q34 4 42 6" stroke="#5b3a1a" strokeWidth="3" fill="none" />
            <path d="M34 10 Q46 6 50 16 Q40 18 34 10Z" fill="#43b02a" />
            {[[24, 22], [36, 22], [18, 33], [30, 33], [42, 33], [24, 44], [36, 44], [30, 54]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="7" fill="#6a2c91" />
                <circle cx={x - 2} cy={y - 2} r="2" fill="rgba(255,255,255,.5)" />
              </g>
            ))}
          </>
        );
        break;
      case 'granola':
        body = [[14, 34], [26, 26], [38, 30], [22, 42], [36, 42], [48, 38], [30, 52]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} l6 -4 l7 3 l-1 7 l-8 3 l-5 -4z`} fill={['#c48a3f', '#a86b2d', '#d9a45b'][i % 3]} />
        ));
        break;
      case 'powder':
        body = (
          <>
            <path d="M6 52 Q32 10 58 52 Z" fill="#fffaf0" stroke="#efe3c8" strokeWidth="2" />
            <circle cx="24" cy="38" r="2" fill="#f1e2c0" />
            <circle cx="36" cy="32" r="2" fill="#f1e2c0" />
          </>
        );
        break;
      case 'pacoca':
        body = (
          <>
            <rect x="14" y="20" width="36" height="30" rx="5" fill="#d9a066" />
            <rect x="14" y="20" width="36" height="9" rx="4" fill="#e9bd85" />
            {[[22, 36], [34, 40], [42, 34], [28, 44]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#a86b2d" />)}
          </>
        );
        break;
      case 'peanut':
        body = [[18, 26, -30], [36, 30, 20], [26, 44, 70]].map(([x, y, r], i) => (
          <g key={i} transform={`rotate(${r} ${x + 6} ${y + 10})`}>
            <path d={`M${x} ${y} q6 -8 12 0 q-2 6 0 10 q-6 10 -12 0 q2 -4 0 -10z`} fill="#d9a066" stroke="#a86b2d" strokeWidth="1.5" />
          </g>
        ));
        break;
      case 'cereal':
        body = [[12, 22], [30, 18], [20, 38], [38, 34], [28, 48], [44, 46]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} q8 -6 14 2 q-2 8 -10 8 q-6 -2 -4 -10z`} fill={i % 2 ? '#f4c430' : '#e6a817'} />
        ));
        break;
      case 'rice':
        body = Array.from({ length: 12 }).map((_, i) => (
          <circle key={i} cx={14 + ((i * 17) % 38)} cy={18 + ((i * 23) % 36)} r="4.5" fill="#fdf6e3" stroke="#e8dcc0" />
        ));
        break;
      case 'sprinkles':
      case 'candy': {
        const colors = art === 'candy' ? ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff70a6'] : ['#4a2511', '#5c2f16', '#3b1d0c'];
        body = Array.from({ length: 16 }).map((_, i) => {
          const x = 12 + ((i * 19) % 40);
          const y = 14 + ((i * 29) % 40);
          return art === 'candy' ? (
            <circle key={i} cx={x} cy={y} r="4" fill={colors[i % colors.length]} />
          ) : (
            <rect key={i} x={x} y={y} width="9" height="3" rx="1.5" fill={colors[i % 3]} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} />
          );
        });
        break;
      }
      case 'nutcream':
        body = (
          <>
            <rect x="16" y="22" width="32" height="34" rx="6" fill="#5a3420" />
            <rect x="14" y="14" width="36" height="10" rx="3" fill="#ffffff" />
            <rect x="20" y="32" width="24" height="12" rx="3" fill="#f6e7c8" />
            <path d="M28 18 q4 -10 8 0" fill="#7b4a2c" />
          </>
        );
        break;
      case 'whipped':
        body = (
          <>
            <path d="M12 50 Q10 40 20 38 Q16 28 28 26 Q28 14 36 14 Q42 22 40 28 Q52 30 46 40 Q56 42 52 50 Z" fill="#fff" stroke="#ece3f3" strokeWidth="2" />
            <path d="M22 44 Q30 36 40 42" stroke="#ece3f3" strokeWidth="2" fill="none" />
          </>
        );
        break;
      case 'wafer':
        body = [0, 1].map((i) => (
          <g key={i} transform={`rotate(${-30 + i * 22} 32 32)`}>
            <rect x="10" y={26 + i * 4} width="44" height="10" rx="3" fill="#d9a45b" />
            <rect x="10" y={26 + i * 4} width="22" height="10" rx="3" fill="#4a2511" />
          </g>
        ));
        break;
      case 'chocolate':
        body = [[12, 20], [32, 18], [18, 38], [38, 38]].map(([x, y], i) => (
          <g key={i} transform={`rotate(${i * 12 - 10} ${x + 8} ${y + 8})`}>
            <rect x={x} y={y} width="16" height="14" rx="2" fill="#4a2511" />
            <rect x={x + 2} y={y + 2} width="12" height="4" rx="1" fill="#6b3a1f" />
          </g>
        ));
        break;
      case 'malt':
        body = [[18, 24], [34, 22], [46, 34], [26, 38], [40, 46], [20, 50]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="#7b4a2c" />
            <circle cx={x - 2} cy={y - 2} r="2" fill="#a9724a" />
          </g>
        ));
        break;
      default:
        body = <circle cx="32" cy="32" r="18" fill="#7b2cbf" />;
    }
  }

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {body}
    </svg>
  );
}
