import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SectionTitle } from '../ui/Primitives.jsx';
import Photo from '../ui/Photo.jsx';
import { asset } from '../../utils/format.js';
import { useModal } from '../../hooks/useModal.js';

/** Adicione fotos em public/img/fotos (versões .webp e -sm.webp) e liste aqui. */
const PHOTOS = [
  { base: 'img/fotos/ad-cup', w: 900, alt: 'Copo de açaí com banana e morango', span: 'tall', reveal: 'left' },
  { base: 'img/fotos/banner', w: 1536, alt: 'Açaí e casquinhas de sorvete', span: 'wide', reveal: 'wipe' },
  { base: 'img/fotos/casquinha', w: 900, alt: 'Casquinha tripla com granulado colorido', reveal: 'up' },
  { base: 'img/fotos/ad-cone', w: 900, alt: 'Casquinha com calda de chocolate e de morango', reveal: 'right' },
];

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const close = () => setOpen(null);
  const ref = useModal(open !== null, close);

  return (
    <section id="galeria" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <SectionTitle id="gallery-title" eyebrow="Galeria" title="Dá água na boca" />
        <div className="gallery">
          {PHOTOS.map((p, i) => (
            <button key={p.base} className={`gallery-item ${p.span || ''}`} onClick={() => setOpen(i)} aria-label={`Ampliar foto: ${p.alt}`}>
              <Photo base={p.base} width={p.w} alt={p.alt} reveal={p.reveal} sizes="(max-width: 700px) 90vw, 500px" className="gallery-photo" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div ref={ref} tabIndex={-1} className="lightbox" role="dialog" aria-modal="true" aria-label={PHOTOS[open].alt} onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="btn-icon lightbox-close" onClick={close} aria-label="Fechar" data-autofocus>
              <X size={22} />
            </button>
            <motion.img src={asset(`${PHOTOS[open].base}.webp`)} alt={PHOTOS[open].alt} initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }} onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
