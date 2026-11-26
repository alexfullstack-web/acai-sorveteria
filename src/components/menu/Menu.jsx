import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Circle, CirclePlus, CupSoda, Gift, GlassWater, Grape, Heart, IceCreamCone, Search, Sparkles, X } from 'lucide-react';

const Icons = { Circle, CirclePlus, CupSoda, Gift, GlassWater, Grape, IceCreamCone, Sparkles };
import ProductCard from './ProductCard.jsx';
import { SectionTitle } from '../ui/Primitives.jsx';
import { menuService } from '../../services/menuService.js';
import { useFavorites } from '../../hooks/useFavorites.js';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Menu() {
  const categories = menuService.getCategories();
  const products = menuService.getProducts();
  const [active, setActive] = useState(categories[0].id);
  const [query, setQuery] = useState('');
  const [onlyFav, setOnlyFav] = useState(false);
  const { favorites } = useFavorites();

  useEffect(() => {
    const fn = () => {
      setOnlyFav(true);
      setQuery('');
    };
    window.addEventListener('menu:favorites', fn);
    return () => window.removeEventListener('menu:favorites', fn);
  }, []);

  const list = useMemo(() => {
    const q = normalize(query.trim());
    return products.filter((p) => {
      if (onlyFav) return favorites.includes(p.id);
      if (q) return normalize(`${p.name} ${p.description} ${(p.ingredients || []).join(' ')}`).includes(q);
      return p.category === active;
    });
  }, [products, active, query, onlyFav, favorites]);

  const viewKey = onlyFav ? 'fav' : query ? "search" : active;
  const heading = onlyFav ? 'Seus favoritos' : query ? `Resultados para “${query}”` : categories.find((c) => c.id === active)?.label;

  return (
    <section id="cardapio" className="section menu-section" aria-labelledby="menu-title">
      <div className="container">
        <SectionTitle id="menu-title" eyebrow="Cardápio digital" title="Escolha, peça e se refresque" text="Toque no tamanho, adicione ao carrinho e finalize pelo WhatsApp em poucos segundos." />

        <div className="menu-toolbar">
          <div className="menu-tabs" role="tablist" aria-label="Categorias do cardápio">
            {categories.map((c) => {
              const Icon = Icons[c.icon] || Icons.Circle;
              const isActive = !onlyFav && !query && c.id === active;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={isActive}
                  className={`menu-tab icon-hover ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    setActive(c.id);
                    setQuery('');
                    setOnlyFav(false);
                  }}
                >
                  {isActive && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <Icon size={18} />
                  <span>{c.label}</span>
                </button>
              );
            })}
            <button
              role="tab"
              aria-selected={onlyFav}
              className={`menu-tab icon-hover ${onlyFav ? 'is-active' : ''}`}
              onClick={() => setOnlyFav((v) => !v)}
            >
              {onlyFav && <motion.span layoutId="tab-pill" className="tab-pill" />}
              <Heart size={18} />
              <span>Favoritos{favorites.length ? ` (${favorites.length})` : ''}</span>
            </button>
          </div>

          <label className="menu-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Buscar no cardápio</span>
            <input
              type="search"
              placeholder="Buscar sabor, fruta, cobertura…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOnlyFav(false);
              }}
            />
            {query && (
              <button className="search-clear" onClick={() => setQuery('')} aria-label="Limpar busca">
                <X size={16} />
              </button>
            )}
          </label>
        </div>

        <h3 className="menu-heading" aria-live="polite">
          {heading} <small>{list.length} {list.length === 1 ? 'item' : 'itens'}</small>
        </h3>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={viewKey}
            className="product-grid"
            initial={{ opacity: 0, x: 36, filter: 'blur(4px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -36, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {list.length === 0 && (
          <div className="empty-state">
            {onlyFav ? 'Toque no coração dos produtos para salvar seus favoritos aqui.' : 'Nenhum produto encontrado. Tente outro termo.'}
          </div>
        )}
      </div>
    </section>
  );
}
