import { MessageCircleHeart, Star } from 'lucide-react';
import { Reveal, SectionTitle } from '../ui/Primitives.jsx';
import { STORE, hasWhatsApp } from '../../config/store.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';

/**
 * Exibe somente avaliações REAIS cadastradas em STORE.reviews.
 * Sem avaliações, mostra um convite para o cliente avaliar.
 */
export default function Reviews() {
  const reviews = STORE.reviews || [];
  const reviewLink = STORE.reviewsUrl || (hasWhatsApp() ? buildWhatsAppLink(STORE.whatsapp, `Olá! Quero deixar minha avaliação sobre a ${STORE.name}: `) : null);

  return (
    <section id="avaliacoes" className="section section-tinted" aria-labelledby="reviews-title">
      <div className="container">
        <SectionTitle id="reviews-title" eyebrow="Avaliações" title="Quem prova, recomenda" />
        {reviews.length > 0 ? (
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <Reveal key={`${r.name}-${i}`} delay={i * 0.08} className="review-card">
                <div className="stars" aria-label={`${r.rating} de 5 estrelas`}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={18} fill={s < r.rating ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <blockquote>“{r.text}”</blockquote>
                <cite>{r.name}</cite>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="reviews-empty">
            <MessageCircleHeart size={40} />
            <p>Já provou nosso açaí? Conte pra gente o que achou — sua avaliação aparece aqui.</p>
            {reviewLink && (
              <a className="btn btn-primary" href={reviewLink} target="_blank" rel="noopener noreferrer">
                <Star size={18} /> Deixar minha avaliação
              </a>
            )}
          </Reveal>
        )}
      </div>
    </section>
  );
}
