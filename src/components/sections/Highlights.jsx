import { Flame, Gift } from 'lucide-react';
import ProductCard from '../menu/ProductCard.jsx';
import { SectionTitle } from '../ui/Primitives.jsx';
import { menuService } from '../../services/menuService.js';

/** Produtos mais vendidos (marcados com bestseller: true no cardápio). */
export function BestSellers() {
  const list = menuService.getBestSellers();
  if (!list.length) return null;
  return (
    <section id="destaques" className="section" aria-labelledby="best-title">
      <div className="container">
        <SectionTitle id="best-title" eyebrow={<><Flame size={14} /> Os queridinhos</>} title="Mais pedidos da casa" text="Os sabores que a galera não larga. Escolha o tamanho e adicione em um toque." />
        <div className="product-grid">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Combinações especiais (marcadas com special: true). */
export function Combos() {
  const list = menuService.getSpecials();
  if (!list.length) return null;
  return (
    <section id="combos" className="section section-tinted" aria-labelledby="combo-title">
      <div className="container">
        <SectionTitle id="combo-title" eyebrow={<><Gift size={14} /> Para dividir</>} title="Combinações especiais" text="Combos pensados para o casal, a família e a turma." />
        <div className="product-grid">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
