import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Grape, House, IceCreamCone, Info, MapPin, Menu, ShoppingBag, X } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { useCart } from '../../context/CartContext.jsx';

export const NAV = [
  { href: '#inicio', label: 'Início', Icon: House },
  { href: '#cardapio', label: 'Cardápio', Icon: IceCreamCone },
  { href: '#monte', label: 'Monte seu Açaí', Icon: Grape },
  { href: '#sobre', label: 'Sobre', Icon: Info },
  { href: '#contato', label: 'Contato', Icon: MapPin },
];

export function CartButton({ className = '' }) {
  const { count, openCart, bump } = useCart();
  return (
    <button className={`cart-btn icon-hover ${className}`} onClick={openCart} aria-label={`Abrir carrinho, ${count} ${count === 1 ? 'item' : 'itens'}`}>
      <motion.span key={bump} initial={{ rotate: 0 }} animate={bump ? { rotate: [0, -14, 12, -6, 0], scale: [1, 1.18, 1] } : {}} transition={{ duration: 0.55 }} style={{ display: 'grid' }}>
        <ShoppingBag size={22} />
      </motion.span>
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            className="cart-count"
            initial={{ scale: 0, y: -6 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 520, damping: 16 }}
          >
            {count > 99 ? '99+' : count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#inicio" className="header-logo" aria-label="Açaí Sorveteria — início">
          <Logo />
        </a>

        <nav className="header-nav" aria-label="Principal">
          {NAV.map(({ href, label }) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#monte" className="btn btn-primary btn-sm hide-mobile">
            Peça agora
          </a>
          <CartButton />
          <button className="menu-toggle icon-hover" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            aria-label="Menu móvel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {NAV.map(({ href, label, Icon }, i) => (
              <motion.a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0, transition: { delay: i * 0.05 } }}
              >
                <Icon size={20} /> {label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
