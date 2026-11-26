/**
 * Camada de dados do cardápio.
 * Hoje lê os arquivos locais de src/data. Quando houver backend
 * (Node + Express + Prisma + PostgreSQL com painel administrativo),
 * basta trocar estas funções por fetch para a API — os componentes
 * não precisam mudar.
 *
 * Exemplo futuro:
 *   const res = await fetch(`${import.meta.env.VITE_API_URL}/products`);
 *   return res.json();
 */
import { CATEGORIES, PRODUCTS, PROMOTIONS } from '../data/menu.js';
import { BUILDER_OPTIONS, BUILDER_STEPS } from '../data/builder.js';

export const menuService = {
  getCategories: () => CATEGORIES,
  getProducts: () => PRODUCTS,
  getProduct: (id) => PRODUCTS.find((p) => p.id === id),
  getBestSellers: () => PRODUCTS.filter((p) => p.bestseller),
  getSpecials: () => PRODUCTS.filter((p) => p.special),
  getPromotions: () => PROMOTIONS,
  getBuilder: () => ({ steps: BUILDER_STEPS, options: BUILDER_OPTIONS }),
};
