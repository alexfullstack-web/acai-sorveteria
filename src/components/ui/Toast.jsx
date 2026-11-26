import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { asset } from '../../utils/format.js';

/** Confirmação animada ao adicionar/atualizar itens. */
export default function Toast() {
  const { toast, dismissToast, openCart } = useCart();
  return (
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          >
            <motion.span
              className="toast-check"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 500, damping: 14 }}
            >
              <Check size={20} strokeWidth={3} />
            </motion.span>
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.i
                key={i}
                className="toast-confetti"
                style={{ background: ['#ffc300', '#ff70a6', '#8ac926', '#fff'][i % 4] }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: Math.cos((i / 8) * Math.PI * 2) * 34, y: Math.sin((i / 8) * Math.PI * 2) * 34, opacity: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
              />
            ))}
            {(toast.image || toast.photo) && (
              <motion.img
                className="toast-thumb"
                src={asset(toast.image ? `${toast.image}-sm.webp` : toast.photo)}
                alt=""
                initial={{ x: -30, opacity: 0, rotate: -12 }}
                animate={{ x: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 18 }}
              />
            )}
            <div className="toast-text">
              <strong>{toast.title}</strong>
              {toast.text && <span>{toast.text}</span>}
            </div>
            <button
              className="toast-action"
              onClick={() => {
                dismissToast();
                openCart();
              }}
            >
              <ShoppingBag size={16} /> Ver
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
