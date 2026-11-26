import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BUILDER_OPTIONS as O, EMPTY_SELECTION } from '../src/data/builder.js';
import { priceCustomAcai, describeCustomAcai, cartTotals } from '../src/utils/pricing.js';
import { buildOrderMessage, buildWhatsAppLink } from '../src/utils/whatsapp.js';

const sel = (s) => ({ ...EMPTY_SELECTION, ...s });

test('açaí sem tamanho/base é inválido', () => {
  assert.equal(priceCustomAcai(sel({}), O).valid, false);
});

test('preço base: tamanho + base', () => {
  const r = priceCustomAcai(sel({ size: 's500', base: 'zero' }), O);
  assert.equal(r.total, 20 + 2);
  assert.equal(r.valid, true);
});

test('acompanhamentos grátis até o limite do tamanho, depois cobrados', () => {
  // 300ml = 2 grátis; 3 escolhidos → 1 cobrado (R$2)
  const r = priceCustomAcai(sel({ size: 's300', base: 'tradicional', toppings: ['granola', 'granulado-colorido', 'leite-po'] }), O);
  assert.equal(r.total, 14 + 2);
  assert.deepEqual(r.lines.filter((l) => l.free).map((l) => l.label), ['Granola', 'Granulado colorido']);
});

test('soma cremes, frutas, coberturas e adicionais', () => {
  const r = priceCustomAcai(sel({ size: 's700', base: 'zero', cremes: ['ninho'], fruits: ['morango', 'banana', 'mirtilo'], syrups: ['chocolate'], extras: ['avela'] }), O);
  assert.equal(r.total, 26 + 2 + 3 + 3 + 2 + 4 + 2 + 6);
});

test('descrição legível para carrinho/WhatsApp', () => {
  const d = describeCustomAcai(sel({ size: 's500', base: 'tradicional', fruits: ['morango'] }), O);
  assert.deepEqual(d, [
    { label: 'Tamanho', value: '500 ml' },
    { label: 'Base', value: 'Açaí Tradicional' },
    { label: 'Frutas', value: 'Morango' },
  ]);
});

test('totais: entrega soma taxa; retirada não; taxa nula = a confirmar', () => {
  const items = [{ unitPrice: 10.1, qty: 2 }, { unitPrice: 5.35, qty: 1 }];
  assert.deepEqual(cartTotals(items, { orderType: 'entrega', deliveryFee: 5 }), { subtotal: 25.55, count: 3, fee: 5, feePending: false, total: 30.55 });
  assert.equal(cartTotals(items, { orderType: 'retirada', deliveryFee: 5 }).total, 25.55);
  const p = cartTotals(items, { orderType: 'entrega', deliveryFee: null });
  assert.equal(p.feePending, true);
  assert.equal(p.total, 25.55);
});

test('mensagem do WhatsApp contém todos os campos e link é codificado', () => {
  const items = [
    { name: 'Açaí Montado 500 ml', qty: 2, unitPrice: 27, details: [{ label: 'Tamanho', value: '500 ml' }, { label: 'Frutas', value: 'Morango, Banana' }], note: 'granola separada' },
    { name: 'Milk-shake de Chocolate', variantLabel: '300 ml', qty: 1, unitPrice: 16, details: [{ label: 'Tamanho', value: '300 ml' }] },
  ];
  const customer = { name: 'Ana', orderType: 'entrega', address: 'Rua A, 10 - Centro', reference: 'perto da praça', payment: 'dinheiro', change: 'R$ 100', notes: 'sem canudo' };
  const totals = cartTotals(items, { orderType: 'entrega', deliveryFee: 4.5 });
  const msg = buildOrderMessage({ customer, items, totals, storeName: 'Açaí Sorveteria', paymentLabel: 'Dinheiro' });
  for (const s of ['Ana', 'Entrega', '2x Açaí Montado 500 ml', 'Frutas: Morango, Banana', 'Obs.: granola separada', 'Tamanho: 300 ml', 'R$ 54,00', 'R$ 4,50', 'R$ 74,50', 'Dinheiro', 'Troco para:* R$ 100', 'Rua A, 10 - Centro', 'perto da praça', 'sem canudo']) {
    assert.ok(msg.includes(s), `faltou: ${s}\n${msg}`);
  }
  const link = buildWhatsAppLink('+55 (11) 9 1234-5678', msg);
  assert.ok(link.startsWith('https://wa.me/5511912345678?text='));
  assert.equal(decodeURIComponent(link.split('?text=')[1]), msg);
  assert.equal(buildWhatsAppLink('', 'x'), null);
});

test('retirada não inclui endereço nem taxa', () => {
  const items = [{ name: 'Picolé', qty: 1, unitPrice: 6 }];
  const customer = { name: 'Bia', orderType: 'retirada', address: '', payment: 'pix', notes: '' };
  const msg = buildOrderMessage({ customer, items, totals: cartTotals(items, { orderType: 'retirada', deliveryFee: 5 }), storeName: 'X', paymentLabel: 'Pix' });
  assert.ok(!msg.includes('Endereço'));
  assert.ok(!msg.includes('Taxa de entrega'));
  assert.ok(msg.includes('Retirada no local'));
});

test('todos os itens do configurador têm foto ou ícone de espera', () => {
  for (const [g, list] of Object.entries(O)) for (const o of list) assert.ok(o.photo || o.icon, `${g}/${o.id} sem foto nem ícone`);
});
