# Açaí Sorveteria — site com cardápio, Monte seu Açaí e pedidos pelo WhatsApp

React 18 + Vite 5 + JavaScript (sem TypeScript) + CSS3 + Framer Motion + Lucide React.

## Rodar

```bash
npm install
cp .env.example .env     # preencha o número do WhatsApp
npm run dev              # desenvolvimento
npm test                 # testes de preço, totais e mensagem do WhatsApp
npm run build            # gera /dist pronto para publicar (Vercel, Netlify, hospedagem comum)
```

## Antes de publicar (checklist)

| O quê | Onde |
|---|---|
| Número do WhatsApp (55 + DDD + número) | `.env` → `VITE_WHATSAPP_NUMBER` (na Vercel: Settings → Environment Variables) |
| Taxa de entrega (vazio = "a confirmar") | `.env` → `VITE_DELIVERY_FEE` |
| Produtos, preços, fotos, disponibilidade | `src/data/menu.js` |
| Opções e preços do Monte seu Açaí | `src/data/builder.js` |
| Endereço, horário, Instagram, formas de pagamento, avaliações reais | `src/config/store.js` |
| Tirar o aviso "preços de demonstração" | `STORE.demoNotice = false` |

> Os preços e itens atuais são **de exemplo**. Nenhum número de telefone, endereço,
> horário ou avaliação foi inventado: esses campos aparecem como "a configurar"
> até serem preenchidos.

## Fotografias

Todo o visual usa **fotografias reais** (nada de 3D ou ilustração). As fotos enviadas pela loja
foram recortadas (fundo removido) e otimizadas em WebP:

```
public/img/brand/        logotipo recortado da arte oficial
public/img/produtos/     produtos recortados (<nome>.webp + <nome>-sm.webp)
public/img/ingredientes/ fotos quadradas 320×320 dos ingredientes do Monte seu Açaí
public/img/frutas/       frutas recortadas usadas no banner e no fundo
public/img/fotos/        fotos com fundo (galeria, promoções, sobre)
```

### Fotos que ainda faltam (aparecem como "Foto em breve")

| Item | Onde salvar | Onde ligar |
|---|---|---|
| Milk-shakes de chocolate, morango e açaí | `public/img/produtos/shake-<sabor>.webp` + `-sm.webp` | `image` em `src/data/menu.js` |
| Picolé de fruta, Copo Trufado | `public/img/produtos/<id>.webp` + `-sm.webp` | `image` em `src/data/menu.js` |
| Água, refrigerante, suco | `public/img/produtos/<id>.webp` + `-sm.webp` | `image` em `src/data/menu.js` |
| Creme de avelã, chantilly, leite em pó | `public/img/ingredientes/<id>.webp` (320×320) | `photo` em `src/data/builder.js` |

Use fotos com fundo transparente (PNG/WebP recortado) para os produtos; o site aplica sombra,
flutuação e zoom automaticamente.

## Animações

Framer Motion (entrada dos textos, transições entre categorias, parallax do banner, seleção de
ingredientes), CSS keyframes (flutuação, brilho dos botões, gradientes), Intersection Observer
(`src/hooks/useInView.js` → revelação das fotos ao rolar) e transições CSS. Tudo é desligado
automaticamente para quem usa "reduzir movimento" no sistema.

## Estrutura

```
src/
  config/store.js          dados da loja (WhatsApp, taxa, pagamentos, horário…)
  data/                    cardápio e opções do configurador
  services/menuService.js  camada de dados (trocar por API quando houver backend)
  services/bootLoader.js   loading inicial com progresso real
  context/                 CartContext (carrinho + localStorage), BuilderContext
  hooks/                   useFavorites, useModal (Esc, foco, trava de rolagem)
  utils/                   pricing.js, whatsapp.js (wa.me), format.js
  components/
    layout/                Header, MobileNav, Footer, AnimatedBackground
    sections/              Hero, Highlights, Promotions, About, Reviews, Gallery, Location
    builder/               AcaiBuilder (8 etapas), BuilderPreview (foto do copo + ingredientes)
    menu/                  Menu (categorias, busca, favoritos), ProductCard
    cart/                  CartDrawer, Checkout
    ui/Photo.jsx           foto com fade-in, zoom e revelação; PhotoPending
    illustrations/         ícones de WhatsApp/Instagram e lista das frutas recortadas
  styles/                  global, sections, builder, cart
tests/order.test.js
```

## Como funciona o pedido

1. Cliente adiciona itens (cardápio ou Monte seu Açaí). O carrinho fica salvo no navegador.
2. No carrinho: alterar quantidade, remover, observações/sabores e **editar ingredientes** de açaís montados.
3. Checkout valida nome, endereço (se entrega) e pagamento; troco opcional para dinheiro.
4. Gera a mensagem e abre `https://wa.me/<número>?text=<mensagem codificada>`. Sem API paga.
5. Os dados do cliente não são salvos no site.

## Regras de preço do Monte seu Açaí

Preço = tamanho + base + cremes + acompanhamentos excedentes + frutas + coberturas + adicionais.
Cada tamanho inclui N acompanhamentos grátis (`freeToppings`); os seguintes são cobrados.

## Painel administrativo

Não há backend neste projeto. Para editar produtos sem mexer no código, o próximo passo é
uma API (Node + Express + Prisma + PostgreSQL) com login protegido; o front já lê tudo por
`menuService`, então só essa camada muda.

## Acessibilidade e desempenho

- Respeita `prefers-reduced-motion` (CSS e Framer Motion `reducedMotion="user"`).
- Imagens em WebP com `srcset`, lazy loading e seções abaixo da dobra carregadas sob demanda.
- Fontes locais (Fontsource), sem depender do Google Fonts.
- Navegação por teclado, foco visível, modais com Esc e trap de foco, rótulos ARIA.
