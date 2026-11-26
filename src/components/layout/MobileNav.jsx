import { Grape, Heart, House, IceCreamCone, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext.jsx';

/** Barra de navegação inferior (somente celular). */
export default function MobileNav() {
  const { count, openCart, bump } = useCart();
  const links = [
    { href: '#inicio', label: 'Início', Icon: House },
    { href: '#cardapio', label: 'Cardápio', Icon: IceCreamCone },
    { href: '#monte', label: 'Montar', Icon: Grape, featured: true },
    { href: '#cardapio', label: 'Favoritos', Icon: Heart, fav: true },
  ];
  return (
    <nav className="mobile-nav" aria-label="Navegação rápida">
      {links.map(({ href, label, Icon, featured, fav }) => (
        <a
          key={label}
          href={href}
          className={`mnav-item ${featured ? 'is-featured' : ''}`}
          onClick={fav ? () => window.dispatchEvent(new CustomEvent('menu:favorites')) : undefined}
        >
          <span className="mnav-icon">
            <Icon size={featured ? 24 : 20} />
          </span>
          <span>{label}</span>
        </a>
      ))}
      <button className="mnav-item" onClick={openCart} aria-label={`Carrinho, ${count} itens`}>
        <motion.span key={bump} className="mnav-icon" animate={bump ? { scale: [1, 1.3, 1] } : {}}>
          <ShoppingBag size={20} />
          {count > 0 && <span className="mnav-badge">{count > 99 ? '99+' : count}</span>}
        </motion.span>
        <span>Carrinho</span>
      </button>
    </nav>
  );
}
