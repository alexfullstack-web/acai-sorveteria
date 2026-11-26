import { AnimatePresence, motion } from 'framer-motion';
import IngredientArt from '../illustrations/IngredientArt.jsx';

/**
 * Pré-visualização ao vivo do copo: o nível sobe com o tamanho,
 * a cor muda com a base, cremes viram camadas, e cada ingrediente
 * "cai" no copo ao ser selecionado.
 */
const pick = (list, ids = []) => ids.map((id) => list.find((o) => o.id === id)).filter(Boolean);

const SCALE = { s300: 0.8, s500: 0.88, s700: 0.95, s1000: 1 };

export default function CupPreview({ selection, options }) {
  const size = options.size.find((s) => s.id === selection.size);
  const base = options.base.find((b) => b.id === selection.base);
  const fill = size ? size.fill : 0.08;
  const baseColor = base?.color || '#4a1263';
  const scale = size ? SCALE[size.id] ?? 0.9 : 0.85;

  // geometria do copo (viewBox 240x300)
  const topY = 60;
  const bottomY = 270;
  const h = bottomY - topY;
  const levelY = bottomY - h * fill;
  const widthAt = (y) => 82 - ((y - topY) / h) * 22; // meia-largura
  const cremes = pick(options.cremes, selection.cremes);
  const syrups = pick(options.syrups, selection.syrups);
  const tops = [
    ...pick(options.fruits, selection.fruits),
    ...pick(options.toppings, selection.toppings),
    ...pick(options.extras, selection.extras),
  ];
  const surfaceW = widthAt(levelY);

  return (
    <div className="cup-preview">
      <div className="cup-shadow" />
      <motion.svg viewBox="0 0 240 300" className="cup-svg" animate={{ scale }} transition={{ type: 'spring', stiffness: 160, damping: 18 }} style={{ transformOrigin: '50% 90%' }} aria-hidden="true">
        <defs>
          <clipPath id="cup-clip">
            <path d={`M${120 - 82} ${topY} L${120 + 82} ${topY} L${120 + 60} ${bottomY} Q120 ${bottomY + 10} ${120 - 60} ${bottomY} Z`} />
          </clipPath>
          <linearGradient id="cup-shine" x1="0" x2="1">
            <stop offset="0" stopColor="rgba(255,255,255,.28)" />
            <stop offset=".18" stopColor="rgba(255,255,255,.05)" />
            <stop offset=".8" stopColor="rgba(255,255,255,0)" />
            <stop offset="1" stopColor="rgba(255,255,255,.18)" />
          </linearGradient>
          <linearGradient id="acai-shade" x1="0" x2="1">
            <stop offset="0" stopColor="rgba(0,0,0,.35)" />
            <stop offset=".45" stopColor="rgba(255,255,255,.08)" />
            <stop offset="1" stopColor="rgba(0,0,0,.4)" />
          </linearGradient>
        </defs>

        {/* conteúdo */}
        <g clipPath="url(#cup-clip)">
          <motion.rect x="0" width="240" animate={{ y: levelY, height: bottomY + 20 - levelY, fill: baseColor }} transition={{ type: 'spring', stiffness: 80, damping: 16 }} />
          {/* camadas de creme */}
          <AnimatePresence>
            {cremes.map((c, i) => {
              const y = levelY + ((bottomY - levelY) * (i + 1)) / (cremes.length + 1.4);
              return (
                <motion.path
                  key={c.id}
                  d={`M0 ${y} Q60 ${y - 14} 120 ${y} T240 ${y} V${y + 16} Q180 ${y + 26} 120 ${y + 14} T0 ${y + 16} Z`}
                  fill={c.color}
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 0.95, scaleX: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ transformOrigin: '120px 50%' }}
                />
              );
            })}
          </AnimatePresence>
          <rect x="0" y="0" width="240" height="300" fill="url(#acai-shade)" opacity={size ? 0.9 : 0} />
          {/* bolhas de textura */}
          {size &&
            Array.from({ length: 10 }).map((_, i) => (
              <circle key={i} cx={60 + ((i * 37) % 120)} cy={levelY + 20 + ((i * 53) % Math.max(30, bottomY - levelY - 30))} r={1.5 + (i % 3)} fill="rgba(255,255,255,.12)" />
            ))}
        </g>

        {/* superfície cremosa */}
        {size && (
          <motion.ellipse cx="120" rx={surfaceW} ry="10" animate={{ cy: levelY, fill: baseColor }} transition={{ type: 'spring', stiffness: 80, damping: 16 }} />
        )}
        {size && (
          <motion.path
            animate={{ d: `M${120 - surfaceW + 10} ${levelY} Q120 ${levelY - 46} ${120 + surfaceW - 10} ${levelY} Z`, fill: baseColor }}
            transition={{ type: 'spring', stiffness: 80, damping: 16 }}
            style={{ filter: 'brightness(1.15)' }}
          />
        )}

        {/* caldas escorrendo */}
        <AnimatePresence>
          {syrups.map((s, i) => {
            const y = levelY - 18 + i * 4;
            const w = surfaceW - 8;
            return (
              <motion.path
                key={s.id}
                className="syrup-drip"
                d={`M${120 - w} ${y} Q120 ${y - 30} ${120 + w} ${y} L${120 + w} ${y + 8} Q${120 + w - 8} ${y + 34} ${120 + w - 16} ${y + 8} Q${120 + 20} ${y + 44} ${120 + 10} ${y + 10} Q${120 - 14} ${y + 30} ${120 - 30} ${y + 10} Q${120 - w + 14} ${y + 52} ${120 - w + 6} ${y + 10} Z`}
                fill={s.color}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 0.95, scaleY: 1 }}
                exit={{ opacity: 0, scaleY: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                style={{ transformOrigin: `120px ${y}px` }}
              />
            );
          })}
        </AnimatePresence>

        {/* ingredientes por cima */}
        <AnimatePresence>
          {tops.map((t, i) => {
            const n = tops.length;
            const perRow = 5;
            const row = Math.floor(i / perRow);
            const inRow = Math.min(perRow, n - row * perRow);
            const col = i % perRow;
            const t01 = inRow === 1 ? 0.5 : col / (inRow - 1);
            const spread = Math.min(1, 0.4 + inRow * 0.15);
            const x = 120 + (t01 - 0.5) * 2 * (surfaceW - 26) * spread;
            const y = levelY - 40 - row * 20 - (1 - Math.abs(t01 - 0.5) * 2) * 12;
            return (
              <motion.g
                key={t.id + t.art}
                initial={{ opacity: 0, y: -160, rotate: -40 }}
                animate={{ opacity: 1, y: 0, rotate: ((i * 37) % 30) - 15 }}
                exit={{ opacity: 0, y: -40, scale: 0.4 }}
                transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                style={{ transformOrigin: `${x}px ${y + 18}px` }}
              >
                <g transform={`translate(${x - 22} ${y})`}>
                  <IngredientArt art={t.art} size={44} />
                </g>
              </motion.g>
            );
          })}
        </AnimatePresence>

        {/* copo de vidro */}
        <path d={`M${120 - 82} ${topY} L${120 + 82} ${topY} L${120 + 60} ${bottomY} Q120 ${bottomY + 10} ${120 - 60} ${bottomY} Z`} fill="url(#cup-shine)" stroke="rgba(255,255,255,.7)" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="120" cy={topY} rx="82" ry="9" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="3" />
        <path d={`M${120 - 66} ${topY + 18} L${120 - 50} ${bottomY - 16}`} stroke="rgba(255,255,255,.45)" strokeWidth="6" strokeLinecap="round" />
        {/* marcas de medida */}
        {options.size.map((s) => {
          const y = bottomY - h * s.fill;
          const active = s.id === selection.size;
          return (
            <g key={s.id} opacity={active ? 1 : 0.35}>
              <line x1={120 + widthAt(y) - 4} x2={120 + widthAt(y) + 10} y1={y} y2={y} stroke="#ffe14d" strokeWidth="2" />
              <text x={120 + widthAt(y) + 14} y={y + 4} fontSize="11" fill="#ffe14d" fontWeight="700">
                {s.name}
              </text>
            </g>
          );
        })}
      </motion.svg>
      {!size && <p className="cup-hint">Escolha um tamanho para começar</p>}
    </div>
  );
}
