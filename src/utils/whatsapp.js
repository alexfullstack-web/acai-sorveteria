/**
 * Integração oficial via link wa.me (sem API paga).
 * Mensagem sem emojis para evitar caracteres quebrados em
 * algumas versões do WhatsApp Web/Desktop.
 */
import { formatBRL } from './format.js';

export function buildOrderMessage({ customer, items, totals, storeName, paymentLabel }) {
  const L = [];
  L.push(`*NOVO PEDIDO - ${storeName.toUpperCase()}*`);
  L.push('');
  L.push(`*Cliente:* ${customer.name.trim()}`);
  L.push(`*Tipo:* ${customer.orderType === 'entrega' ? 'Entrega' : 'Retirada no local'}`);
  L.push('');
  L.push('*ITENS DO PEDIDO*');
  L.push('--------------------------------');

  items.forEach((it, i) => {
    L.push(`*${i + 1}. ${it.qty}x ${it.name}*`);
    (it.details || []).forEach((d) => L.push(`   - ${d.label}: ${d.value}`));
    if (it.note) L.push(`   - Obs.: ${it.note}`);
    L.push(`   Unitário: ${formatBRL(it.unitPrice)} | Subtotal: ${formatBRL(it.unitPrice * it.qty)}`);
    L.push('');
  });

  L.push('--------------------------------');
  L.push(`*Subtotal:* ${formatBRL(totals.subtotal)}`);
  if (customer.orderType === 'entrega') {
    L.push(`*Taxa de entrega:* ${totals.feePending ? 'a confirmar' : formatBRL(totals.fee)}`);
  }
  L.push(`*TOTAL:* ${formatBRL(totals.total)}${totals.feePending ? ' + entrega' : ''}`);
  L.push('');
  L.push(`*Pagamento:* ${paymentLabel}`);
  if (customer.payment === 'dinheiro' && customer.change) {
    L.push(`*Troco para:* ${customer.change}`);
  }

  if (customer.orderType === 'entrega') {
    L.push('');
    L.push(`*Endereço:* ${customer.address.trim()}`);
    if (customer.reference?.trim()) L.push(`*Referência:* ${customer.reference.trim()}`);
  }
  if (customer.notes?.trim()) {
    L.push('');
    L.push(`*Observações:* ${customer.notes.trim()}`);
  }
  return L.join('\n');
}

export function buildWhatsAppLink(number, message = '') {
  const digits = String(number || '').replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
