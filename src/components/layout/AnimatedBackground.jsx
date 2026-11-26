import { memo, useEffect } from 'react';
import { FRUIT_PHOTOS } from '../illustrations/Floaters.jsx';
import { asset } from '../../utils/format.js';

/**
 * Fundo em camadas 2D:
 *  1. gradientes da marca com transição lenta de cor
 *  2. partículas suaves de brilho
 *  3. fotografias recortadas de frutas em 3 profundidades, com
 *     parallax leve na rolagem (a camada de trás anda menos)
 * Somente transform/opacity (GPU). Sem movimento com prefers-reduced-motion.
 */
const ITEMS = [
  { k: 'morango', x: 4, y: 16, w: 74, depth: 1, r: -18 },
  { k: 'banana', x: 88, y: 12, w: 70, depth: 2, r: 12 },
  { k: 'framboesa', x: 93, y: 52, w: 44, depth: 1, r: 8 },
  { k: 'mirtilo', x: 7, y: 62, w: 38, depth: 2, r: 0 },
  { k: 'hortela', x: 48, y: 4, w: 56, depth: 3, r: -10 },
  { k: 'chocolate', x: 76, y: 80, w: 30, depth: 2, r: 0 },
  { k: 'morango', x: 58, y: 92, w: 52, depth: 3, r: 30 },
  { k: 'acai', x: 16, y: 90, w: 86, depth: 1, r: -6 },
  { k: 'mirtilo', x: 34, y: 40, w: 28, depth: 3, r: 0 },
  { k: 'framboesa', x: 70, y: 30, w: 30, depth: 3, r: -20 },
];

function AnimatedBackground() {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const root = document.documentElement;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => root.style.setProperty('--sy', String(window.scrollY)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="bg-blob bg-blob--a" />
      <div className="bg-blob bg-blob--b" />
      <div className="bg-blob bg-blob--c" />
      <div className="bg-grain" />

      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={`p${i}`}
          className="bg-particle"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 7) * 0.9}s`,
            animationDuration: `${6 + (i % 5) * 1.6}s`,
            '--ps': `${2 + (i % 3)}px`,
          }}
        />
      ))}

      {[1, 2, 3].map((depth) => (
        <div key={depth} className={`bg-layer depth-${depth}`}>
          {ITEMS.filter((it) => it.depth === depth).map((it, i) => (
            <img
              key={`${it.k}${i}`}
              src={asset(FRUIT_PHOTOS[it.k].file)}
              alt=""
              loading="lazy"
              decoding="async"
              className="bg-fruit"
              style={{ left: `${it.x}%`, top: `${it.y}%`, width: it.w, '--r': `${it.r}deg`, animationDelay: `${-(i * 2.3 + depth)}s` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default memo(AnimatedBackground);
