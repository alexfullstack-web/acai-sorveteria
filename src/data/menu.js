/**
 * CARDÁPIO
 * ------------------------------------------------------------------
 * ⚠ ITENS E PREÇOS DE EXEMPLO — substitua pelos dados reais da loja
 * e desligue STORE.demoNotice em src/config/store.js.
 *
 * Campos:
 *  image      → fotografia recortada em public/img/produtos/<nome>.webp e <nome>-sm.webp
 *               (informe sem extensão: 'img/produtos/<nome>'). Sem image = aviso "foto em breve".
 *  imageWidth → largura do arquivo grande (para o srcset)
 *  icon       → ícone Lucide exibido enquanto não há foto
 *  variants   → tamanhos com preço próprio (opcional)
 *  preset     → abre o "Monte seu Açaí" já preenchido para personalizar
 *  available  → false desativa a compra ("Indisponível")
 */

const P = (name) => `img/produtos/${name}`;

export const CATEGORIES = [
  { id: 'acai', label: 'Açaí', icon: 'Grape' },
  { id: 'sorvetes', label: 'Sorvetes', icon: 'IceCreamCone' },
  { id: 'milkshakes', label: 'Milk-shakes', icon: 'CupSoda' },
  { id: 'copos', label: 'Copos especiais', icon: 'Sparkles' },
  { id: 'combos', label: 'Combinações', icon: 'Gift' },
  { id: 'adicionais', label: 'Adicionais', icon: 'CirclePlus' },
  { id: 'bebidas', label: 'Bebidas', icon: 'GlassWater' },
];

export const PRODUCTS = [
  // ── AÇAÍ ──────────────────────────────────────────────
  {
    id: 'acai-tradicional', category: 'acai', name: 'Açaí Tradicional',
    description: 'O clássico da casa: açaí cremoso com banana e morango fresquinhos.',
    ingredients: ['Açaí', 'Banana', 'Morango'],
    image: P('copo-acai-logo'), imageWidth: 900, bestseller: true, available: true,
    variants: [{ id: '300', label: '300 ml', price: 18 }, { id: '500', label: '500 ml', price: 24 }, { id: '700', label: '700 ml', price: 30 }],
    preset: { size: 's500', base: 'tradicional', fruits: ['banana', 'morango'] },
  },
  {
    id: 'tigela-tropical', category: 'acai', name: 'Tigela Tropical',
    description: 'Açaí na tigela com banana, mirtilo, framboesa, kiwi e granola.',
    ingredients: ['Açaí', 'Banana', 'Mirtilo', 'Framboesa', 'Kiwi', 'Granola'],
    image: P('tigela-tropical'), imageWidth: 874, bestseller: true, available: true, price: 32,
    preset: { size: 's700', base: 'tradicional', fruits: ['banana', 'mirtilo', 'framboesa', 'kiwi'], toppings: ['granola'] },
  },
  {
    id: 'tigela-morango', category: 'acai', name: 'Açaí Puro na Tigela',
    description: 'Açaí puro e cremoso na tigela, finalizado com morango.',
    ingredients: ['Açaí', 'Morango'],
    image: P('tigela-acai-morango'), imageWidth: 369, available: true,
    variants: [{ id: '300', label: '300 ml', price: 17 }, { id: '500', label: '500 ml', price: 23 }],
    preset: { size: 's500', base: 'tradicional', fruits: ['morango'] },
  },

  // ── SORVETES ──────────────────────────────────────────
  {
    id: 'casquinha-tripla', category: 'sorvetes', name: 'Casquinha Tripla',
    description: 'Três bolas na casquinha crocante com granulado colorido e calda.',
    ingredients: ['3 bolas à escolha', 'Casquinha', 'Granulado', 'Calda'],
    image: P('casquinha-tripla'), imageWidth: 737, bestseller: true, available: true, price: 16, flavorsNote: true,
  },
  {
    id: 'casquinha-premium', category: 'sorvetes', name: 'Casquinha Premium',
    description: 'Morango, chocolate e creme com calda dupla e confeitos.',
    ingredients: ['Morango', 'Chocolate', 'Creme', 'Calda dupla', 'Confeitos'],
    image: P('casquinha-calda'), imageWidth: 900, available: true, price: 19,
  },
  {
    id: 'taca-chocolate', category: 'sorvetes', name: 'Taça Chocolate com Morango',
    description: 'Sorvete de chocolate, morangos, calda e pedaços de chocolate.',
    ingredients: ['Sorvete de chocolate', 'Morango', 'Calda', 'Chocolate'],
    image: P('taca-chocolate'), imageWidth: 297, available: true, price: 18,
  },
  {
    id: 'picole-fruta', category: 'sorvetes', name: 'Picolé de Fruta',
    description: 'Picolé refrescante de fruta. Consulte os sabores do dia.',
    ingredients: ['Polpa de fruta'], icon: 'Popsicle', available: true, price: 6, flavorsNote: true,
  },

  // ── MILK-SHAKES (fotos a enviar) ──────────────────────
  {
    id: 'shake-chocolate', category: 'milkshakes', name: 'Milk-shake de Chocolate',
    description: 'Sorvete de chocolate batido com leite, chantilly e calda.',
    ingredients: ['Sorvete de chocolate', 'Leite', 'Chantilly', 'Calda'], icon: 'CupSoda', available: true,
    variants: [{ id: '300', label: '300 ml', price: 16 }, { id: '500', label: '500 ml', price: 21 }],
  },
  {
    id: 'shake-morango', category: 'milkshakes', name: 'Milk-shake de Morango',
    description: 'Sorvete de morango batido, chantilly e calda de morango.',
    ingredients: ['Sorvete de morango', 'Leite', 'Chantilly', 'Calda de morango'], icon: 'CupSoda', available: true,
    variants: [{ id: '300', label: '300 ml', price: 16 }, { id: '500', label: '500 ml', price: 21 }],
  },
  {
    id: 'shake-acai', category: 'milkshakes', name: 'Milk-shake de Açaí',
    description: 'Açaí batido com sorvete de creme e leite condensado.',
    ingredients: ['Açaí', 'Sorvete de creme', 'Leite', 'Leite condensado'], icon: 'CupSoda', available: true,
    variants: [{ id: '300', label: '300 ml', price: 18 }, { id: '500', label: '500 ml', price: 23 }],
  },

  // ── COPOS ESPECIAIS ───────────────────────────────────
  {
    id: 'copo-granola', category: 'copos', name: 'Copo Granola Especial',
    description: 'Camadas de açaí e leite condensado, morangos e muita granola.',
    ingredients: ['Açaí', 'Leite condensado', 'Morango', 'Granola'],
    image: P('copo-acai-granola'), imageWidth: 328, bestseller: true, available: true, price: 27,
    preset: { size: 's500', base: 'tradicional', fruits: ['morango'], toppings: ['granola'], syrups: ['leite-condensado'] },
  },
  {
    id: 'copo-trufado', category: 'copos', name: 'Copo Trufado',
    description: 'Camadas de açaí, creme de avelã e creme de chocolate.',
    ingredients: ['Açaí', 'Creme de avelã', 'Creme de chocolate'], icon: 'Sparkles', available: true, price: 32,
    preset: { size: 's500', base: 'tradicional', cremes: ['chocolate'], extras: ['avela'] },
  },

  // ── COMBINAÇÕES ───────────────────────────────────────
  {
    id: 'combo-casal', category: 'combos', name: 'Combo Casal',
    description: '1 Açaí Tradicional 500 ml + 1 Copo Granola Especial.',
    ingredients: ['Açaí Tradicional 500 ml', 'Copo Granola Especial'],
    image: P('combo-casal'), imageWidth: 900, available: true, price: 45, special: true,
  },
  {
    id: 'combo-familia', category: 'combos', name: 'Combo Família',
    description: '1 Tigela Tropical + 2 Casquinhas Triplas para dividir.',
    ingredients: ['Tigela Tropical', '2 Casquinhas Triplas'],
    image: P('combo-familia'), imageWidth: 900, available: true, price: 58, special: true,
  },
  {
    id: 'combo-acai-casquinha', category: 'combos', name: 'Açaí + Casquinha',
    description: '1 Copo Granola Especial + 1 Casquinha Tripla.',
    ingredients: ['Copo Granola Especial', 'Casquinha Tripla'],
    image: P('combo-acai-casquinha'), imageWidth: 900, available: true, price: 39, special: true,
  },

  // ── ADICIONAIS ────────────────────────────────────────
  { id: 'add-morango', category: 'adicionais', name: 'Porção de morangos', description: 'Morangos frescos fatiados.', ingredients: ['Morango'], photo: 'img/ingredientes/morango.webp', available: true, price: 5 },
  { id: 'add-granola', category: 'adicionais', name: 'Porção de granola', description: 'Granola crocante.', ingredients: ['Granola'], photo: 'img/ingredientes/granola.webp', available: true, price: 3 },
  { id: 'add-avela', category: 'adicionais', name: 'Porção de creme de avelã', description: 'Porção extra para acompanhar.', ingredients: ['Creme de avelã'], icon: 'Cookie', available: true, price: 6 },

  // ── BEBIDAS (fotos a enviar) ──────────────────────────
  { id: 'agua', category: 'bebidas', name: 'Água mineral 500 ml', description: 'Com ou sem gás.', ingredients: ['Água mineral'], icon: 'GlassWater', available: true, price: 4 },
  { id: 'refrigerante', category: 'bebidas', name: 'Refrigerante lata', description: 'Consulte os sabores disponíveis.', ingredients: ['350 ml'], icon: 'CupSoda', available: true, price: 6 },
  { id: 'suco', category: 'bebidas', name: 'Suco natural 400 ml', description: 'Feito na hora com fruta.', ingredients: ['Fruta', 'Água ou leite'], icon: 'Citrus', available: true, price: 9 },
];

/** Promoções ativas (exemplo). Deixe [] para ocultar a seção. */
export const PROMOTIONS = [
  { id: 'promo-1', title: 'Terça do Açaí', text: 'Ganhe 1 acompanhamento extra em qualquer açaí de 500 ml ou mais.', badge: 'Toda terça', productId: 'acai-tradicional' },
  { id: 'promo-2', title: 'Casquinha em dobro', text: 'No combo Açaí + Casquinha, a segunda casquinha sai pela metade do preço.', badge: 'Fim de semana', productId: 'combo-acai-casquinha' },
];
