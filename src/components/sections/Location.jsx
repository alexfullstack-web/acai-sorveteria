import { Clock, Mail, MapPin, Navigation } from 'lucide-react';
import { Reveal, SectionTitle } from '../ui/Primitives.jsx';
import { STORE, hasWhatsApp } from '../../config/store.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';
import { InstagramIcon, WhatsAppIcon } from '../illustrations/Floaters.jsx';

/** Localização, horário e contato — tudo vem de src/config/store.js. */
export default function Location() {
  const fullAddress = [STORE.address, STORE.city].filter(Boolean).join(' — ');
  const mapsQuery = encodeURIComponent(fullAddress);

  return (
    <section id="contato" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionTitle id="contact-title" eyebrow="Visite e fale com a gente" title="Localização, horário e contato" />
        <div className="contact-grid">
          <Reveal className="contact-card">
            <span className="contact-icon icon-hover">
              <MapPin size={24} />
            </span>
            <h3>Onde estamos</h3>
            {fullAddress ? (
              <>
                <p>{fullAddress}</p>
                <a className="btn-link" href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noopener noreferrer">
                  <Navigation size={16} /> Como chegar
                </a>
              </>
            ) : (
              <p className="muted">Endereço a configurar.</p>
            )}
          </Reveal>

          <Reveal className="contact-card" delay={0.08}>
            <span className="contact-icon icon-hover">
              <Clock size={24} />
            </span>
            <h3>Horário de funcionamento</h3>
            {STORE.hours.length ? (
              <ul className="hours">
                {STORE.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <b>{h.hours}</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">Horário a configurar.</p>
            )}
          </Reveal>

          <Reveal className="contact-card" delay={0.16}>
            <span className="contact-icon icon-hover">
              <WhatsAppIcon width="24" height="24" />
            </span>
            <h3>Contato</h3>
            <div className="contact-links">
              {hasWhatsApp() ? (
                <a className="btn btn-whatsapp" href={buildWhatsAppLink(STORE.whatsapp, `Olá, ${STORE.name}!`)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon width="18" height="18" /> Chamar no WhatsApp
                </a>
              ) : (
                <p className="muted">WhatsApp a configurar.</p>
              )}
              {STORE.instagram && (
                <a className="btn-link" href={`https://instagram.com/${STORE.instagram}`} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon width="16" height="16" /> @{STORE.instagram}
                </a>
              )}
              {STORE.email && (
                <a className="btn-link" href={`mailto:${STORE.email}`}>
                  <Mail size={16} /> {STORE.email}
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {fullAddress && (
          <Reveal className="map-wrap">
            <iframe title={`Mapa — ${STORE.name}`} src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
