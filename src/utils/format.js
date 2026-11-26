const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Formata em reais. Normaliza o espaço especial do Intl para espaço comum. */
export const formatBRL = (n) => brl.format(Number(n) || 0).replace(/ /g, ' ');

export const uid = () =>
  (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);

/** Monta srcset a partir do caminho base (sem extensão) das imagens otimizadas. */
const BASE = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
export const asset = (path) => `${BASE}${path.replace(/^\//, '')}`;

export const imgSrc = (base, width = 900) => ({
  src: asset(`${base}.webp`),
  srcSet: `${asset(`${base}-sm.webp`)} ${Math.round(width / 2)}w, ${asset(`${base}.webp`)} ${width}w`,
});
