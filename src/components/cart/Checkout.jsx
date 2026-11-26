import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Banknote, Bike, Check, ChevronLeft, Copy, CreditCard, QrCode, Send, Store, User, X } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useModal } from '../../hooks/useModal.js';
import { STORE, hasWhatsApp } from '../../config/store.js';
import { cartTotals } from '../../utils/pricing.js';
import { formatBRL } from '../../utils/format.js';
import { buildOrderMessage, buildWhatsAppLink } from '../../utils/whatsapp.js';
import { WhatsAppIcon } from '../illustrations/Floaters.jsx';

const PAY_ICONS = { pix: QrCode, dinheiro: Banknote, cartao: CreditCard };

const INITIAL = { name: '', orderType: 'entrega', address: '', reference: '', payment: '', change: '', notes: '' };

/** Validação do formulário — exportada para testes. */
export function validateCheckout(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Informe seu nome.';
  if (!f.orderType) e.orderType = 'Escolha entrega ou retirada.';
  if (f.orderType === 'entrega' && f.address.trim().length < 8) e.address = 'Informe o endereço completo (rua, número e bairro).';
  if (!f.payment) e.payment = 'Escolha a forma de pagamento.';
  return e;
}

export default function Checkout() {
  const { items, checkoutOpen, closeCheckout, openCart, clear } = useCart();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null); // { link, message }
  const [copied, setCopied] = useState(false);

  const close = () => {
    closeCheckout();
    setTimeout(() => setSent(null), 300);
  };
  const ref = useModal(checkoutOpen, close);

  const orderType = STORE.allowPickup ? form.orderType : 'entrega';
  const totals = useMemo(() => cartTotals(items, { orderType, deliveryFee: STORE.deliveryFee }), [items, orderType]);
  const set = (k) => (e) => {
    const v = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const data = { ...form, orderType };
    const errs = validateCheckout(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      ref.current?.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const paymentLabel = STORE.paymentMethods.find((p) => p.id === data.payment)?.label || data.payment;
    const message = buildOrderMessage({ customer: data, items, totals, storeName: STORE.name, paymentLabel });
    const link = buildWhatsAppLink(STORE.whatsapp, message);
    setSent({ link, message });
    if (link) window.open(link, '_blank', 'noopener,noreferrer');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sent.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* sem permissão de área de transferência */
    }
  };

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <>
          <motion.div className="overlay" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            ref={ref}
            tabIndex={-1}
            className="modal checkout"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <header className="drawer-head">
              {!sent && (
                <button
                  className="btn-icon icon-hover"
                  onClick={() => {
                    closeCheckout();
                    openCart();
                  }}
                  aria-label="Voltar ao carrinho"
                >
                  <ChevronLeft size={20} />
                </button>
              )}
              <h2 id="checkout-title">{sent ? 'Pedido pronto!' : 'Finalizar pedido'}</h2>
              <button className="btn-icon icon-hover" onClick={close} aria-label="Fechar">
                <X size={20} />
              </button>
            </header>

            {sent ? (
              <div className="sent">
                <motion.div className="sent-badge" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 12 }}>
                  <Check size={40} strokeWidth={3} />
                </motion.div>
                {sent.link ? (
                  <>
                    <p>Abrimos o WhatsApp com a mensagem do seu pedido. É só tocar em <b>enviar</b> por lá.</p>
                    <a href={sent.link} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg btn-block">
                      <WhatsAppIcon width="22" height="22" /> Abrir WhatsApp novamente
                    </a>
                  </>
                ) : (
                  <p className="warn">
                    <AlertTriangle size={18} /> O número de WhatsApp da loja ainda não foi configurado. Copie a mensagem abaixo e envie para a loja.
                  </p>
                )}
                <pre className="msg-preview" aria-label="Mensagem do pedido">{sent.message}</pre>
                <button className="btn btn-ghost btn-block" onClick={copy}>
                  {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? 'Mensagem copiada' : 'Copiar mensagem'}
                </button>
                <button
                  className="btn-link"
                  onClick={() => {
                    clear();
                    setForm(INITIAL);
                    close();
                  }}
                >
                  Já enviei — limpar carrinho
                </button>
              </div>
            ) : (
              <form className="checkout-form" onSubmit={submit} noValidate>
                {!hasWhatsApp() && (
                  <p className="warn small">
                    <AlertTriangle size={16} /> Modo de configuração: defina VITE_WHATSAPP_NUMBER para abrir o WhatsApp automaticamente.
                  </p>
                )}

                <label className="field">
                  <span>
                    <User size={15} /> Seu nome *
                  </span>
                  <input data-autofocus value={form.name} onChange={set('name')} autoComplete="name" maxLength={60} aria-invalid={Boolean(errors.name)} aria-describedby="err-name" />
                  {errors.name && <em id="err-name" className="field-error">{errors.name}</em>}
                </label>

                {STORE.allowPickup && (
                  <fieldset className="field">
                    <legend>Tipo de pedido *</legend>
                    <div className="segmented">
                      {[
                        { id: 'entrega', label: 'Entrega', Icon: Bike },
                        { id: 'retirada', label: 'Retirada', Icon: Store },
                      ].map(({ id, label, Icon }) => (
                        <label key={id} className={`seg ${form.orderType === id ? 'is-active' : ''}`}>
                          <input type="radio" name="orderType" value={id} checked={form.orderType === id} onChange={set('orderType')} />
                          <Icon size={18} /> {label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                <AnimatePresence initial={false}>
                  {orderType === 'entrega' && (
                    <motion.div className="field-group" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                      <label className="field">
                        <span>Endereço de entrega *</span>
                        <input value={form.address} onChange={set('address')} autoComplete="street-address" maxLength={160} placeholder="Rua, número, bairro" aria-invalid={Boolean(errors.address)} aria-describedby="err-address" />
                        {errors.address && <em id="err-address" className="field-error">{errors.address}</em>}
                      </label>
                      <label className="field">
                        <span>Ponto de referência</span>
                        <input value={form.reference} onChange={set('reference')} maxLength={100} placeholder="Ex.: próximo à praça" />
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                <fieldset className="field">
                  <legend>Forma de pagamento *</legend>
                  <div className="pay-grid" aria-invalid={Boolean(errors.payment)}>
                    {STORE.paymentMethods.map((p) => {
                      const Icon = PAY_ICONS[p.id] || CreditCard;
                      return (
                        <label key={p.id} className={`pay ${form.payment === p.id ? 'is-active' : ''}`}>
                          <input type="radio" name="payment" value={p.id} checked={form.payment === p.id} onChange={set('payment')} />
                          <Icon size={20} />
                          <span>{p.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.payment && <em className="field-error">{errors.payment}</em>}
                </fieldset>

                {form.payment === 'dinheiro' && (
                  <label className="field">
                    <span>Troco para quanto? (opcional)</span>
                    <input value={form.change} onChange={set('change')} inputMode="decimal" maxLength={20} placeholder="Ex.: R$ 50,00" />
                  </label>
                )}

                <label className="field">
                  <span>Observações</span>
                  <textarea value={form.notes} onChange={set('notes')} rows={2} maxLength={300} placeholder="Algo que a loja precise saber?" />
                </label>

                <div className="checkout-summary">
                  <div className="sum-row">
                    <span>Subtotal</span>
                    <span>{formatBRL(totals.subtotal)}</span>
                  </div>
                  {orderType === 'entrega' && (
                    <div className="sum-row">
                      <span>Taxa de entrega</span>
                      <span>{totals.feePending ? 'a confirmar' : formatBRL(totals.fee)}</span>
                    </div>
                  )}
                  <div className="sum-row total">
                    <span>Total</span>
                    <motion.strong key={totals.total} initial={{ scale: 1.15 }} animate={{ scale: 1 }}>
                      {formatBRL(totals.total)}
                      {totals.feePending ? ' + entrega' : ''}
                    </motion.strong>
                  </div>
                </div>

                <button type="submit" className="btn btn-whatsapp btn-lg btn-block" disabled={!items.length}>
                  <Send size={18} /> FINALIZAR PEDIDO
                </button>
                <p className="privacy-note">Seus dados são usados apenas para montar a mensagem do pedido e não ficam salvos neste site.</p>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
