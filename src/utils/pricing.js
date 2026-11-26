/** Funções puras de preço — testadas em tests/pricing.test.js */

export const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

const pick = (list, ids = []) => ids.map((id) => list.find((o) => o.id === id)).filter(Boolean);

/**
 * Calcula o preço de um açaí montado.
 * Acompanhamentos: os N primeiros (N = freeToppings do tamanho) são grátis.
 */
export function priceCustomAcai(selection, options) {
  const size = options.size.find((s) => s.id === selection.size) || null;
  const base = options.base.find((b) => b.id === selection.base) || null;
  const lines = [];
  if (size) lines.push({ label: `Copo ${size.name}`, price: size.price });
  if (base && base.price) lines.push({ label: base.name, price: base.price });

  pick(options.cremes, selection.cremes).forEach((o) => lines.push({ label: o.name, price: o.price }));

  const free = size ? size.freeToppings : 0;
  pick(options.toppings, selection.toppings).forEach((o, i) =>
    lines.push({ label: o.name, price: i < free ? 0 : o.price, free: i < free }),
  );

  ['fruits', 'syrups', 'extras'].forEach((group) =>
    pick(options[group], selection[group]).forEach((o) => lines.push({ label: o.name, price: o.price })),
  );

  const total = round2(lines.reduce((s, l) => s + l.price, 0));
  return { total, lines, freeToppings: free, valid: Boolean(size && base) };
}

/** Descrição legível (usada no carrinho e na mensagem do WhatsApp). */
export function describeCustomAcai(selection, options) {
  const names = (group) => pick(options[group], selection[group]).map((o) => o.name);
  const size = options.size.find((s) => s.id === selection.size);
  const base = options.base.find((b) => b.id === selection.base);
  const details = [];
  if (size) details.push({ label: 'Tamanho', value: size.name });
  if (base) details.push({ label: 'Base', value: base.name });
  const groups = [
    ['cremes', 'Sabores'],
    ['toppings', 'Acompanhamentos'],
    ['fruits', 'Frutas'],
    ['syrups', 'Coberturas'],
    ['extras', 'Adicionais'],
  ];
  groups.forEach(([g, label]) => {
    const n = names(g);
    if (n.length) details.push({ label, value: n.join(', ') });
  });
  return details;
}

/** Totais do carrinho. deliveryFee null = a confirmar (não soma). */
export function cartTotals(items, { orderType = 'entrega', deliveryFee = null } = {}) {
  const subtotal = round2(items.reduce((s, it) => s + it.unitPrice * it.qty, 0));
  const count = items.reduce((s, it) => s + it.qty, 0);
  const isDelivery = orderType === 'entrega';
  const fee = isDelivery && typeof deliveryFee === 'number' ? deliveryFee : 0;
  const feePending = isDelivery && deliveryFee === null;
  return { subtotal, count, fee: round2(fee), feePending, total: round2(subtotal + fee) };
}
