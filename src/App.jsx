import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Info } from 'lucide-react';
import { CartProvider } from './context/CartContext.jsx';
import { BuilderProvider } from './context/BuilderContext.jsx';
import AnimatedBackground from './components/layout/AnimatedBackground.jsx';
import Header from './components/layout/Header.jsx';
import MobileNav from './components/layout/MobileNav.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import { BestSellers, Combos } from './components/sections/Highlights.jsx';
import AcaiBuilder from './components/builder/AcaiBuilder.jsx';
import Menu from './components/menu/Menu.jsx';
import CartDrawer from './components/cart/CartDrawer.jsx';
import Toast from './components/ui/Toast.jsx';
import WhatsAppFloat from './components/ui/WhatsAppFloat.jsx';
import { STORE } from './config/store.js';

// Seções abaixo da dobra carregadas sob demanda (lazy loading)
const Promotions = lazy(() => import('./components/sections/Promotions.jsx'));
const About = lazy(() => import('./components/sections/About.jsx'));
const Reviews = lazy(() => import('./components/sections/Reviews.jsx'));
const Gallery = lazy(() => import('./components/sections/Gallery.jsx'));
const Location = lazy(() => import('./components/sections/Location.jsx'));
const Checkout = lazy(() => import('./components/cart/Checkout.jsx'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BuilderProvider>
          <a href="#conteudo" className="skip-link">
            Pular para o conteúdo
          </a>
          <AnimatedBackground />
          {STORE.demoNotice && (
            <div className="demo-notice" role="note">
              <Info size={14} /> Cardápio e preços de demonstração — valores a confirmar com a loja.
            </div>
          )}
          <Header />
          <main id="conteudo">
            <Hero />
            <BestSellers />
            <AcaiBuilder />
            <Menu />
            <Suspense fallback={<div className="section-fallback" />}>
              <Combos />
              <Promotions />
              <About />
              <Reviews />
              <Gallery />
              <Location />
            </Suspense>
          </main>
          <Footer />
          <MobileNav />
          <WhatsAppFloat />
          <CartDrawer />
          <Suspense fallback={null}>
            <Checkout />
          </Suspense>
          <Toast />
        </BuilderProvider>
      </CartProvider>
    </MotionConfig>
  );
}
