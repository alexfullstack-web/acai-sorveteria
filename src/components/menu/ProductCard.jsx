import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Flame, Heart, Plus, SlidersHorizontal } from 'lucide-react';
import Photo, { PhotoPending } from '../ui/Photo.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useBuilder } from '../../context/BuilderContext.jsx';
import { useFavorites } from '../../hooks/useFavorites.js';
import { formatBRL } from '../../utils/format.js';
import { EMPTY_SELECTION } from '../../data/builder.js';

export function productToCartItem(product, variant) {
  return {
    type: 'product',
    productId: product.id,
    name: product.name,
    variantLabel: variant?.label || '',
    unitPrice: variant ? variant.price : product.price,
    details: variant ? [{ label: 'Tamanho', value: variant.label }] : [],
    flavorsNote: Boolean(product.flavorsNote),
    image: product.image || null,
    imageWidth: product.imageWidth,
    photo: product.photo || null,
    icon: product.icon,
    mergeKey: `${product.id}:${variant?.id || 'u'}`,
  };
}

export function ProductMedia({ product, className = '', sizes, reveal = 'up' }) {
  if (product.image) {
    return (
      <Photo
        base={product.image}
        width={product.imageWidth || 900}
        alt={product.name}
        cutout
        reveal={reveal}
        sizes={sizes || '(max-width: 640px) 80vw, 300px'}
        className={`media-cutout ${className}`}
      />
    );
  }
  if (product.photo) {
    return <Photo file={product.photo} alt={product.name} reveal={reveal} className={`media-cover ${className}`} />;
  }
  return <PhotoPending icon={product.icon} compact={className.includes('compact')} />;
}

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const builder = useBuilder();
  const { isFavorite, toggle } = useFavorites();
  const [variantId, setVariantId] = useState(product.variants?.[0]?.id);
  const [added, setAdded] = useState(false);
  const variant = product.variants?.find((v) => v.id === variantId);
  const price = variant ? variant.price : product.price;
  const fav = isFavorite(product.id);
  const unavailable = product.available === false;

  const handleAdd = () => {
    addItem(productToCartItem(product, variant));
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.article
      layout="position"
      className={`product-card ${unavailable ? 'is-unavailable' : ''} ${product.image ? 'has-cutout' : ''}`}
      initial={{ opacity: 0, x: index % 2 ? 40 : -40, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.985 }}
    >
      <div className="product-media">
        <div className="media-glow" />
        <ProductMedia product={product} />
        {product.bestseller && (
          <span className="badge badge-hot">
            <Flame size={14} /> Mais pedido
          </span>
        )}
        <motion.button
          className={`fav-btn ${fav ? 'is-fav' : ''}`}
          onClick={() => toggle(product.id)}
          aria-pressed={fav}
          aria-label={fav ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
          whileTap={{ scale: 0.75 }}
        >
          <motion.span key={String(fav)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 600, damping: 12 }} style={{ display: 'grid' }}>
            <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
          </motion.span>
        </motion.button>
      </div>

      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        {product.ingredients?.length > 0 && (
          <ul className="ingredients" aria-label="Ingredientes">
            {product.ingredients.map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>
        )}

        {product.variants && (
          <div className="variant-chips" role="radiogroup" aria-label={`Tamanho de ${product.name}`}>
            {product.variants.map((v) => (
              <button key={v.id} role="radio" aria-checked={v.id === variantId} className={v.id === variantId ? 'is-active' : ''} onClick={() => setVariantId(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div className="product-foot">
          <motion.span key={price} className="price" initial={{ scale: 1.15, color: '#ffe14d' }} animate={{ scale: 1, color: '#ffffff' }}>
            {formatBRL(price)}
          </motion.span>
          <div className="product-actions">
            {product.preset && !unavailable && (
              <button
                className="btn-icon icon-hover"
                title="Personalizar no Monte seu Açaí"
                aria-label={`Personalizar ${product.name}`}
                onClick={() => builder.startBuilder({ ...EMPTY_SELECTION, ...product.preset }, { name: product.name })}
              >
                <SlidersHorizontal size={18} />
              </button>
            )}
            <motion.button className={`btn btn-primary btn-add ${added ? 'is-added' : ''}`} onClick={handleAdd} disabled={unavailable} whileTap={{ scale: 0.92 }} aria-label={`Adicionar ${product.name} ao carrinho`}>
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span key="ok" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>
                    <Check size={18} /> Adicionado
                  </motion.span>
                ) : (
                  <motion.span key="add" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>
                    <Plus size={18} /> {unavailable ? 'Indisponível' : 'Adicionar'}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
