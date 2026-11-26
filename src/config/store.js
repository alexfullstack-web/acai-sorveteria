/**
 * CONFIGURAÇÃO DA LOJA
 * ------------------------------------------------------------------
 * Tudo que é dado real do negócio fica aqui ou no arquivo .env.
 * Nada foi inventado: campos vazios aparecem no site como
 * "a configurar" até serem preenchidos.
 *
 * Variáveis de ambiente (arquivo .env na raiz — veja .env.example):
 *   VITE_WHATSAPP_NUMBER  → número com DDI + DDD, só dígitos. Ex.: 55DDNNNNNNNNN
 *   VITE_DELIVERY_FEE     → taxa de entrega em reais (ex.: 5 ou 4.50).
 *                           Deixe vazio para "taxa a confirmar".
 */

const env = import.meta.env || {};

function parseFee(value) {
  if (value === undefined || value === null || String(value).trim() === '') return null;
  const n = Number(String(value).replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export const STORE = {
  name: 'Açaí Sorveteria',
  slogan: 'Sabor que Refresca!',
  tagline: 'Açaí cremoso, sorvetes artesanais e milk-shakes montados do seu jeito.',

  /** Número do WhatsApp que recebe os pedidos (somente dígitos, com 55). */
  whatsapp: String(env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),

  /** Taxa de entrega. null = "a confirmar pelo WhatsApp". */
  deliveryFee: parseFee(env.VITE_DELIVERY_FEE),

  /** Formas de pagamento aceitas — remova as que não se aplicam. */
  paymentMethods: [
    { id: 'pix', label: 'Pix' },
    { id: 'dinheiro', label: 'Dinheiro' },
    { id: 'cartao', label: 'Cartão (na entrega/retirada)' },
  ],

  /** Permitir retirada no balcão? */
  allowPickup: true,

  /** Endereço da loja. Preencha para exibir e ativar o mapa. */
  address: '',
  city: '',

  /** Redes e contato (deixe vazio para ocultar). */
  instagram: '', // ex.: 'acaisorveteria' (sem @)
  email: '',

  /**
   * Horário de funcionamento. Ex.:
   * [{ days: 'Seg a Sex', hours: '13h às 22h' }, { days: 'Sáb e Dom', hours: '12h às 23h' }]
   */
  hours: [],

  /**
   * Avaliações REAIS de clientes (com autorização). Ex.:
   * [{ name: 'Maria S.', text: '...', rating: 5 }]
   * Vazio = a seção convida o cliente a avaliar.
   */
  reviews: [],
  /** Link para avaliações (Google Meu Negócio, iFood etc.). */
  reviewsUrl: '',

  /**
   * Aviso de demonstração. Enquanto o cardápio de src/data usar
   * preços de exemplo, deixe true. Troque para false ao publicar
   * com os preços reais.
   */
  demoNotice: true,
};

export const hasWhatsApp = () => STORE.whatsapp.length >= 12;
