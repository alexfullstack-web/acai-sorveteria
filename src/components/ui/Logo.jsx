import { asset } from '../../utils/format.js';

/** Logotipo oficial (recortado da arte enviada pela loja). */
export default function Logo({ className = '', eager = false, title = 'Açaí Sorveteria' }) {
  return (
    <img
      src={asset('img/brand/logo-sm.webp')}
      srcSet={`${asset('img/brand/logo-sm.webp')} 360w, ${asset('img/brand/logo.webp')} 720w`}
      sizes="(max-width: 640px) 160px, 320px"
      alt={title}
      width="720"
      height="333"
      className={`logo-img ${className}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  );
}
