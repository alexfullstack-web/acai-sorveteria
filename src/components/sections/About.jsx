import { HandHeart, Leaf, Snowflake, Sparkles } from 'lucide-react';
import { Reveal, SectionTitle } from '../ui/Primitives.jsx';
import Photo from '../ui/Photo.jsx';
import { STORE } from '../../config/store.js';

const VALUES = [
  { Icon: Leaf, title: 'Ingredientes selecionados', text: 'Frutas frescas e açaí cremoso para um copo cheio de sabor.' },
  { Icon: Snowflake, title: 'Sempre geladinho', text: 'Do freezer para o seu copo, no ponto certo de cremosidade.' },
  { Icon: HandHeart, title: 'Do seu jeito', text: 'Você escolhe cada camada — tamanho, base, frutas e coberturas.' },
  { Icon: Sparkles, title: 'Montado na hora', text: 'Cada pedido é preparado no momento, com capricho.' },
];

/**
 * Textos institucionais genéricos — personalize com a história real
 * da loja (ano de fundação, cidade, fundadores) quando tiver.
 */
export default function About() {
  return (
    <section id="sobre" className="section about" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal className="about-media">
          <Photo
            base="img/fotos/casquinha"
            width={900}
            alt="Casquinha com bolas de sorvete de morango, creme e chocolate com granulado colorido"
            sizes="(max-width: 900px) 80vw, 460px"
            reveal="left"
            className="about-photo"
          />
          <div className="about-sticker">
            <span className="script">{STORE.slogan}</span>
          </div>
        </Reveal>
        <div>
          <SectionTitle id="about-title" align="left" eyebrow="Sobre nós" title="Feito para refrescar o seu dia" text={`Na ${STORE.name}, açaí e sorvete são levados a sério. Nosso cardápio junta o açaí cremoso que você ama com sorvetes, milk-shakes e picolés — e você ainda pode montar cada copo do seu jeito, direto pelo site.`} />
          <div className="values">
            {VALUES.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="value-card">
                <span className="value-icon icon-hover">
                  <Icon size={22} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
