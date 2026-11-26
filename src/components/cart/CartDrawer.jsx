import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Grape, MessageSquarePlus, Minus, Pencil, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useBuilder } from '../../context/BuilderContext.jsx';
import { useModal } from '../../hooks/useModal.js';
import { cartTotals } from '../../utils/pricing.js';
import { formatBRL } from '../../utils/format.js';
import { STORE } from '../../config/store.js';
import { ProductMedia } from '../menu/ProductCard.jsx';

export default function CartDrawer() {
  const { items, isOpen, closeCart, setQty, removeItem, updateItem, openCheckout, clear } = useCart();
  const builder = useBuilder();
  const ref = useModal(isOpen, closeCart);
  const totals = cartTotals(items, { orderType: 'retirada' });

  const edit = (item) => {
    closeCart();
    builder.startBuilder(item.selection, { editKey: item.key, qty: item.qty, note: item.note });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div className="overlay" onClick={closeCart} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            ref={ref}
            tabIndex={-1}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <header className="drawer-head">
              <h2 id="cart-title">
                <ShoppingBag size={22} /> Seu pedido
              </h2>
              <button className="btn-icon icon-hover" onClick={closeCart} aria-label="Fechar carrinho" data-autofocus>
                <X size={20} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="cart-empty">
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}>
                  <Grape size={56} />
                </motion.div>
                <p>Seu carrinho está vazio.</p>
                <a href="#monte" className="btn btn-primary" onClick={closeCart}>
                  Monte seu Açaí
                </a>
                <a href="#cardapio" className="btn-link" onClick={closeCart}>
                  Ver cardápio
                </a>
              </div>
            ) : (
              <>
                <ul className="cart-list">
                  <AnimatePresence initial={false}>
                    {items.map((it) => (
                      <CartLine key={it.key} item={it} onQty={(q) => setQty(it.key, q)} onRemove={() => removeItem(it.key)} onEdit={() => edit(it)} onNote={(note) => updateItem(it.key, { ...it, note }, { silent: true })} />
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className="drawer-foot">
                  <div className="sum-row">
                    <span>Subtotal ({totals.count} {totals.count === 1 ? 'item' : 'itens'})</span>
                    <strong>{formatBRL(totals.subtotal)}</strong>
                  </div>
                  <div className="sum-row muted">
                    <span>
                      <Truck size={15} /> Entrega
                    </span>
                    <span>{STORE.deliveryFee === null ? 'a confirmar' : `${formatBRL(STORE.deliveryFee)} (se entrega)`}</span>
                  </div>
                  <button className="btn btn-primary btn-lg btn-block" onClick={openCheckout}>
                    Finalizar pedido <ArrowRight size={18} />
                  </button>
                  <button className="btn-link danger" onClick={() => window.confirm?.('Esvaziar o carrinho?') !== false && clear()}>
                    <Trash2 size={14} /> Esvaziar carrinho
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function CartLine({ item, onQty, onRemove, onEdit, onNote }) {
  const [noteOpen, setNoteOpen] = useState(Boolean(item.note));
  return (
    <motion.li layout className="cart-line" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0, padding: 0 }}>
      <div className="cart-thumb">
        <ProductMedia product={{ name: item.name, image: item.image, imageWidth: item.imageWidth, photo: item.photo, icon: item.icon }} className="compact" sizes="80px" reveal={false} />
      </div>
      <div className="cart-info">
        <div className="cart-title">
          <strong>{item.name}</strong>
          <span>{formatBRL(item.unitPrice * item.qty)}</span>
        </div>
        {item.details?.length > 0 && (
          <ul className="cart-details">
            {item.details.map((d) => (
              <li key={d.label}>
                <b>{d.label}:</b> {d.value}
              </li>
            ))}
          </ul>
        )}
        {noteOpen ? (
          <input
            className="cart-note"
            value={item.note || ''}
            maxLength={140}
            onChange={(e) => onNote(e.target.value)}
            placeholder={item.flavorsNote ? 'Quais sabores? Ex.: morango, chocolate e creme' : 'Observação deste item'}
            aria-label={`Observação para ${item.name}`}
          />
        ) : (
          <button className="btn-link small" onClick={() => setNoteOpen(true)}>
            <MessageSquarePlus size={14} /> {item.flavorsNote ? 'Escolher sabores' : 'Adicionar observação'}
          </button>
        )}
        <div className="cart-controls">
          <div className="qty sm">
            <button onClick={() => onQty(item.qty - 1)} aria-label={item.qty === 1 ? `Remover ${item.name}` : 'Diminuir quantidade'}>
              {item.qty === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
            </button>
            <motion.span key={item.qty} initial={{ scale: 1.4 }} animate={{ scale: 1 }}>
              {item.qty}
            </motion.span>
            <button onClick={() => onQty(item.qty + 1)} aria-label="Aumentar quantidade">
              <Plus size={14} />
            </button>
          </div>
          <span className="unit">{formatBRL(item.unitPrice)} un.</span>
          {item.type === 'custom' && (
            <button className="btn-icon sm icon-hover" onClick={onEdit} aria-label={`Editar ingredientes de ${item.name}`} title="Editar ingredientes">
              <Pencil size={15} />
            </button>
          )}
          <button className="btn-icon sm icon-hover danger" onClick={onRemove} aria-label={`Remover ${item.name}`} title="Remover">
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </motion.li>
  );
}
