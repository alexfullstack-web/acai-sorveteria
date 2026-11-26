import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Título de seção com entrada animada (selo → título → texto). */
export function SectionTitle({ eyebrow, title, text, align = 'center', id }) {
  return (
    <motion.div
      className={`section-title align-${align}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
    >
      {eyebrow && (
        <motion.span className="eyebrow" variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}>
          {eyebrow}
        </motion.span>
      )}
      <motion.h2 id={id} variants={{ hidden: { opacity: 0, y: 26, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease } } }}>
        {title}
      </motion.h2>
      {text && (
        <motion.p variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>{text}</motion.p>
      )}
    </motion.div>
  );
}

/** Entrada ao rolar a página (de baixo ou lateral). */
export function Reveal({ children, delay = 0, y = 28, x = 0, className = '', as = 'div' }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: x ? 0 : y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </M>
  );
}
