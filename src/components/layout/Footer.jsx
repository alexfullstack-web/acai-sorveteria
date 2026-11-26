import { Clock, CreditCard, Heart, MapPin, Truck } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { STORE, hasWhatsApp } from '../../config/store.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';
import { InstagramIcon, WhatsAppIcon } from '../illustrations/Floaters.jsx';
import { NAV } from './Header.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <p>{STORE.tagline}</p>
          <div className="footer-social">
            {hasWhatsApp() && (
              <a className="social icon-hover" href={buildWhatsAppLink(STORE.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsAppIcon width="20" height="20" />
              </a>
            )}
            {STORE.instagram && (
              <a className="social icon-hover" href={`https://instagram.com/${STORE.instagram}`} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon width="20" height="20" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3>Navegação</h3>
          <ul>
            {NAV.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Atendimento</h3>
          <ul className="footer-info">
            <li>
              <Clock size={16} />
              {STORE.hours.length ? STORE.hours.map((h) => `${h.days}: ${h.hours}`).join(' · ') : 'Horário a configurar'}
            </li>
            <li>
              <MapPin size={16} />
              {STORE.address ? `${STORE.address}${STORE.city ? ` — ${STORE.city}` : ''}` : 'Endereço a configurar'}
            </li>
            <li>
              <Truck size={16} /> Entrega{STORE.allowPickup ? ' e retirada' : ''}
            </li>
            <li>
              <CreditCard size={16} /> {STORE.paymentMethods.map((p) => p.label.split(' (')[0]).join(', ')}
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {STORE.name}. Todos os direitos reservados.</span>
        <span className="made-with">
          Feito com <Heart size={14} fill="currentColor" /> e muito açaí
        </span>
      </div>
    </footer>
  );
}
