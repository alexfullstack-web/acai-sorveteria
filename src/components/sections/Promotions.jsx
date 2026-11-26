import { motion } from 'framer-motion';
import { ArrowRight, Tag } from 'lucide-react';
import { Reveal, SectionTitle } from '../ui/Primitives.jsx';
import { menuService } from '../../services/menuService.js';
import Photo from '../ui/Photo.jsx';

export default function Promotions() {
  const promos = menuService.getPromotions();
  if (!promos.length) return null;
  return (
    <section id="promocoes" className="section" aria-labelledby="promo-title">
      <div className="container">
        <SectionTitle id="promo-title" eyebrow={<><Tag size={14} /> Promoções</>} title="Ofertas que refrescam" />
        <div className="promo-layout">
          <div className="promo-banner">
            <Photo base="img/fotos/banner" width={1536} alt="Açaí com banana e morango e casquinhas de sorvete" sizes="(max-width: 900px) 95vw, 640px" reveal="wipe" className="promo-photo" />
          </div>
          <div className="promo-list">
            {promos.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.12} x={40}>
                <motion.a href="#cardapio" className="promo-card" whileHover={{ x: 6 }}>
                  <span className="promo-badge">{p.badge}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <span className="promo-cta">
                    Aproveitar <ArrowRight size={16} />
                  </span>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
