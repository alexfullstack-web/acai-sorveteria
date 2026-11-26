import { motion } from 'framer-motion';
import { STORE, hasWhatsApp } from '../../config/store.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';
import { WhatsAppIcon } from '../illustrations/Floaters.jsx';

/** Botão flutuante do WhatsApp — só aparece com número configurado. */
export default function WhatsAppFloat() {
  if (!hasWhatsApp()) return null;
  const href = buildWhatsAppLink(STORE.whatsapp, `Olá! Vim pelo site da ${STORE.name} e gostaria de fazer um pedido.`);
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Falar no WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring' }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="wa-pulse" />
      <WhatsAppIcon width="30" height="30" />
    </motion.a>
  );
}
