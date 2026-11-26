import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Grape, IceCreamCone, Store, Truck } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { STORE } from '../../config/store.js';
import { asset, imgSrc } from '../../utils/format.js';
import { FRUIT_PHOTOS } from '../illustrations/Floaters.jsx';

const SLIDES = [
  { id: 'acai', base: 'img/produtos/copo-acai-logo', w: 900, alt: 'Copo de açaí cremoso com banana e morango', label: 'Açaí cremoso', Icon: Grape },
  { id: 'sorvete', base: 'img/produtos/casquinha-tripla', w: 737, alt: 'Casquinha com três bolas de sorvete, calda e granulado colorido', label: 'Sorvetes', Icon: IceCreamCone },
];

/** Frutas recortadas ao redor do produto: posição, tamanho e profundidade (parallax). */
const ORBIT = [
  { k: 'morango', cls: 'o1', d: 0.55 },
  { k: 'banana', cls: 'o2', d: 0.8 },
  { k: 'framboesa', cls: 'o3', d: 0.4 },
  { k: 'hortela', cls: 'o4', d: 0.65 },
  { k: 'mirtilo', cls: 'o5', d: 0.3 },
  { k: 'chocolate', cls: 'o6', d: 0.5 },
];

const TITLE_A = ['O', 'seu', 'açaí,'];
const TITLE_B = ['do', 'seu', 'jeito.'];
const word = {
  hidden: { opacity: 0, y: '0.6em', filter: 'blur(8px)' },
  show: (i) => ({ opacity: 1, y: 0, filter: 'blur(0px)', transition: { delay: 0.25 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }),
};
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
});

function Parallax({ children, depth, mx, my, scrollY, className }) {
  const x = useTransform(mx, (v) => v * 26 * depth);
  const y1 = useTransform(my, (v) => v * 20 * depth);
  const y2 = useTransform(scrollY, (v) => v * -0.25 * depth);
  const y = useTransform([y1, y2], ([a, b]) => a + b);
  return (
    <motion.div className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [slide, setSlide] = useState(0);
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 18 });
  const my = useSpring(myRaw, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  // parallax do banner: o produto desce mais devagar que a página e o fundo se afasta
  const productY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);
  const productScale = useTransform(scrollY, [0, 700], [1, reduce ? 1 : 0.92]);
  const glowScale = useTransform(scrollY, [0, 700], [1, reduce ? 1 : 1.25]);
  const copyY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -60]);

  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [reduce, slide]);

  const onMove = (e) => {
    if (reduce || e.pointerType === 'touch') return;
    const r = sectionRef.current.getBoundingClientRect();
    mxRaw.set(((e.clientX - r.left) / r.width) * 2 - 1);
    myRaw.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const current = SLIDES[slide];
  const { src, srcSet } = imgSrc(current.base, current.w);

  return (
    <section id="inicio" ref={sectionRef} className="hero" aria-labelledby="hero-title" onPointerMove={onMove} onPointerLeave={() => { mxRaw.set(0); myRaw.set(0); }}>
      <div className="hero-bg" aria-hidden="true">
        <motion.div className="hero-glow" style={{ scale: glowScale }} />
        <div className="hero-rays" />
      </div>

      <div className="container hero-grid">
        <motion.div className="hero-copy" style={{ y: copyY }}>
          <motion.div {...fadeUp(0.05)}>
            <Logo className="hero-logo" eager />
          </motion.div>
          <motion.span className="eyebrow" {...fadeUp(0.15)}>
            Açaí · Sorvetes · Milk-shakes · Picolés
          </motion.span>
          <h1 id="hero-title" className="hero-title">
            <span className="line">
              {TITLE_A.map((w, i) => (
                <motion.span key={w + i} className="word" custom={i} variants={word} initial="hidden" animate="show">
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="line script-line">
              {TITLE_B.map((w, i) => (
                <motion.span key={w + i} className="word" custom={i + 3} variants={word} initial="hidden" animate="show">
                  {w}
                </motion.span>
              ))}
            </span>
          </h1>
          <motion.p className="hero-lead" {...fadeUp(0.75)}>
            {STORE.tagline} <strong className="text-yellow">{STORE.slogan}</strong>
          </motion.p>
          <motion.div className="hero-ctas" {...fadeUp(0.9)}>
            <motion.a href="#monte" className="btn btn-primary btn-lg btn-shine" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
              <Grape size={20} /> Monte seu Açaí
            </motion.a>
            <motion.a href="#cardapio" className="btn btn-ghost btn-lg" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
              Ver Cardápio <ArrowRight size={18} className="arrow-nudge" />
            </motion.a>
          </motion.div>
          <motion.ul className="hero-chips" {...fadeUp(1.05)}>
            <li>
              <Truck size={16} /> Entrega
            </li>
            {STORE.allowPickup && (
              <li>
                <Store size={16} /> Retirada
              </li>
            )}
            <li>
              <IceCreamCone size={16} /> Montagem personalizada
            </li>
          </motion.ul>
        </motion.div>

        <div className="hero-stage">
          <div className="stage-ring" aria-hidden="true" />
          <motion.div className="stage-product" style={{ y: productY, scale: productScale }}>
            <span className="float-slow">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={current.id}
                src={src}
                srcSet={srcSet}
                sizes="(max-width: 900px) 70vw, 460px"
                alt={current.alt}
                className="stage-img"
                fetchpriority="high"
                draggable="false"
                initial={{ opacity: 0, x: 90, scale: 0.94, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -90, scale: 0.94, filter: 'blur(6px)' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            </span>
            <div className="stage-shadow" aria-hidden="true" />
          </motion.div>

          {ORBIT.map(({ k, cls, d }, i) => (
            <Parallax key={cls} depth={d} mx={mx} my={my} scrollY={scrollY} className={`orbit ${cls}`}>
              <span className="float" style={{ animationDelay: `${-i * 1.3}s` }}>
              <motion.img
                src={asset(FRUIT_PHOTOS[k].file)}
                alt=""
                aria-hidden="true"
                draggable="false"
                initial={{ opacity: 0, scale: 0.4, x: i % 2 ? 60 : -60 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.12, type: 'spring', stiffness: 90, damping: 14 }}
              />
              </span>
            </Parallax>
          ))}

          <div className="stage-switch" role="tablist" aria-label="Produto em destaque">
            {SLIDES.map((s, i) => (
              <button key={s.id} role="tab" aria-selected={i === slide} className={i === slide ? 'is-active' : ''} onClick={() => setSlide(i)}>
                <s.Icon size={16} /> {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <a href="#destaques" className="scroll-hint" aria-label="Rolar para os destaques">
        <span />
      </a>
    </section>
  );
}
