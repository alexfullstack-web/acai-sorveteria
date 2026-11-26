/**
 * OPÇÕES DO "MONTE SEU AÇAÍ"
 * ------------------------------------------------------------------
 * ⚠ PREÇOS DE EXEMPLO — substitua pelos valores reais da loja.
 *
 * photo → fotografia real do ingrediente em public/img/ingredientes/ (320×320, .webp).
 *         Sem photo, o card mostra um aviso discreto "foto em breve".
 *         Para adicionar: salve a foto quadrada como public/img/ingredientes/<id>.webp
 *         e preencha photo: 'img/ingredientes/<id>.webp'.
 */

const ING = (name) => `img/ingredientes/${name}.webp`;

export const BUILDER_STEPS = [
  { id: 'size', title: 'Tamanho', subtitle: 'Escolha o tamanho do copo', type: 'single', required: true },
  { id: 'base', title: 'Base', subtitle: 'Qual açaí vai no copo?', type: 'single', required: true },
  { id: 'cremes', title: 'Sabores', subtitle: 'Cremes para misturar (até 2)', type: 'multi', max: 2 },
  { id: 'toppings', title: 'Acompanhamentos', subtitle: 'Os primeiros saem grátis conforme o tamanho', type: 'multi' },
  { id: 'fruits', title: 'Frutas', subtitle: 'Frutas frescas por cima', type: 'multi' },
  { id: 'syrups', title: 'Coberturas', subtitle: 'Caldas para finalizar (até 2)', type: 'multi', max: 2 },
  { id: 'extras', title: 'Adicionais', subtitle: 'Turbine o seu copo', type: 'multi' },
  { id: 'review', title: 'Resumo', subtitle: 'Confira e adicione ao carrinho', type: 'review' },
];

export const BUILDER_OPTIONS = {
  size: [
    { id: 's300', name: '300 ml', price: 14, freeToppings: 2, scale: 0.72, photo: 'img/produtos/copo-acai-logo-sm.webp', desc: '2 acompanhamentos grátis' },
    { id: 's500', name: '500 ml', price: 20, freeToppings: 3, scale: 0.82, photo: 'img/produtos/copo-acai-logo-sm.webp', desc: '3 acompanhamentos grátis' },
    { id: 's700', name: '700 ml', price: 26, freeToppings: 4, scale: 0.92, photo: 'img/produtos/copo-acai-logo-sm.webp', desc: '4 acompanhamentos grátis' },
    { id: 's1000', name: '1 litro', price: 34, freeToppings: 5, scale: 1, photo: 'img/produtos/copo-acai-logo-sm.webp', desc: '5 acompanhamentos grátis' },
  ],
  base: [
    { id: 'tradicional', name: 'Açaí Tradicional', price: 0, photo: ING('base-tradicional'), desc: 'Cremoso e encorpado' },
    { id: 'zero', name: 'Açaí Zero Açúcar', price: 2, photo: ING('base-zero'), desc: 'Sem adição de açúcar' },
  ],
  cremes: [
    { id: 'ninho', name: 'Creme de Ninho', price: 3, photo: ING('creme-ninho') },
    { id: 'morango', name: 'Creme de Morango', price: 3, photo: ING('creme-morango') },
    { id: 'chocolate', name: 'Creme de Chocolate', price: 3, photo: ING('creme-chocolate') },
  ],
  toppings: [
    { id: 'granola', name: 'Granola', price: 2, photo: ING('granola') },
    { id: 'granulado-colorido', name: 'Granulado colorido', price: 2, photo: ING('granulado-colorido') },
    { id: 'granulado-chocolate', name: 'Granulado de chocolate', price: 2, photo: ING('granulado-chocolate') },
    { id: 'leite-po', name: 'Leite em pó', price: 2, photo: null, icon: 'Milk' },
  ],
  fruits: [
    { id: 'morango', name: 'Morango', price: 3, photo: ING('morango') },
    { id: 'banana', name: 'Banana', price: 2, photo: ING('banana') },
    { id: 'kiwi', name: 'Kiwi', price: 3, photo: ING('kiwi') },
    { id: 'mirtilo', name: 'Mirtilo', price: 4, photo: ING('mirtilo') },
    { id: 'framboesa', name: 'Framboesa', price: 4, photo: ING('framboesa') },
  ],
  syrups: [
    { id: 'leite-condensado', name: 'Leite condensado', price: 2, photo: ING('leite-condensado') },
    { id: 'chocolate', name: 'Calda de chocolate', price: 2, photo: ING('calda-chocolate') },
    { id: 'morango', name: 'Calda de morango', price: 2, photo: ING('calda-morango') },
  ],
  extras: [
    { id: 'bola-sorvete', name: 'Bola de sorvete', price: 5, photo: ING('bola-sorvete'), desc: 'Sabor à escolha' },
    { id: 'avela', name: 'Creme de avelã', price: 6, photo: null, icon: 'Cookie' },
    { id: 'chantilly', name: 'Chantilly', price: 3, photo: null, icon: 'CloudSnow' },
  ],
};

/** Seleção inicial vazia do configurador. */
export const EMPTY_SELECTION = {
  size: null,
  base: null,
  cremes: [],
  toppings: [],
  fruits: [],
  syrups: [],
  extras: [],
};
