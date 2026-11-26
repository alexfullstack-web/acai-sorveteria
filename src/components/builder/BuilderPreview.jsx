import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PhotoPending } from '../ui/Photo.jsx';
import { asset, imgSrc } from '../../utils/format.js';

const pick = (list, ids = []) => ids.map((id) => list.find((o) => o.id === id)).filter(Boolean);
const GROUPS = ['cremes', 'toppings', 'fruits', 'syrups', 'extras'];

/**
 * Pré-visualização fotográfica do copo:
 *  - foto real do copo, que cresce conforme o tamanho escolhido
 *  - cada ingrediente escolhido entra como uma foto circular ao redor do copo
 *  - selo de confirmação com o último item escolhido
 */
export default function BuilderPreview({ selection, options, lastAction }) {
  const size = options.size.find((s) => s.id === selection.size);
  const base = options.base.find((b) => b.id === selection.base);
  const items = GROUPS.flatMap((g) => pick(options[g], selection[g]).map((o) => ({ ...o, key: `${g}:${o.id}` })));
  const cup = imgSrc('img/produtos/copo-acai-logo', 900);

  return (
    <div className="bp">
      <div className="bp-stage">
        <div className="bp-glow" />
        <motion.img
          src={cup.src}
          srcSet={cup.srcSet}
          sizes="240px"
          alt={size ? `Copo de açaí de ${size.name}` : 'Copo de açaí'}
          className="bp-cup"
          draggable="false"
          animate={{ scale: size ? size.scale : 0.66, opacity: size ? 1 : 0.45, filter: size ? 'grayscale(0)' : 'grayscale(0.6)' }}
          transition={{ type: 'spring', stiffness: 140, damping: 16 }}
          style={{ transformOrigin: '50% 100%' }}
        />
        <AnimatePresence>
          {size && (
            <motion.span key={size.id} className="bp-size" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
              {size.name}
            </motion.span>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {base && (
            <motion.span key={base.id} className="bp-base" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              <img src={asset(base.photo)} alt="" /> {base.name}
            </motion.span>
          )}
        </AnimatePresence>

        <ul className="bp-bubbles" aria-hidden="true">
          <AnimatePresence>
            {items.map((it, i) => {
              const n = items.length;
              // distribui as fotos em arco: lado esquerdo → topo → lado direito
              const angle = n === 1 ? -90 : 160 + (i / (n - 1)) * 220;
              const rad = (angle * Math.PI) / 180;
              const rx = 43;
              const ry = 41;
              const size = n > 9 ? 13 : n > 6 ? 15 : 17;
              return (
                <motion.li
                  key={it.key}
                  className="bp-bubble"
                  style={{ left: `${50 + Math.cos(rad) * rx}%`, top: `${50 + Math.sin(rad) * ry}%`, width: `${size}%`, margin: `-${size / 2}% 0 0 -${size / 2}%` }}
                  initial={{ opacity: 0, scale: 0.2, y: -40 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.2 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                >
                  {it.photo ? <img src={asset(it.photo)} alt="" /> : <PhotoPending icon={it.icon} compact />}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      <div className="bp-confirm" aria-live="polite">
        <AnimatePresence mode="wait">
          {lastAction && (
            <motion.span
              key={lastAction.id}
              className={`bp-pill ${lastAction.removed ? 'is-removed' : ''}`}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {!lastAction.removed && <Check size={14} strokeWidth={3} />} {lastAction.text}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
