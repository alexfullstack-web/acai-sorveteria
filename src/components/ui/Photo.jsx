import { useEffect, useRef, useState } from 'react';
import { Camera, CircleHelp, Citrus, Cookie, CloudSnow, CupSoda, GlassWater, Milk, Popsicle, Sparkles } from 'lucide-react';
import { useInView } from '../../hooks/useInView.js';
import { asset, imgSrc } from '../../utils/format.js';

/**
 * Fotografia com:
 *  - carregamento preguiçoso (lazy) e srcset responsivo
 *  - fade-in + zoom suave quando a imagem termina de carregar
 *  - revelação ao rolar (Intersection Observer)
 *
 * base     → caminho sem extensão para fotos com versão -sm (ex.: 'img/produtos/copo')
 * file     → caminho completo de um arquivo único (ex.: 'img/ingredientes/kiwi.webp')
 * cutout   → foto recortada (fundo transparente): sem moldura, com sombra projetada
 * reveal   → 'up' | 'left' | 'right' | 'wipe' | false
 */
export default function Photo({
  base,
  file,
  width = 900,
  alt = '',
  sizes = '(max-width: 640px) 90vw, 420px',
  cutout = false,
  reveal = 'up',
  eager = false,
  className = '',
  imgClassName = '',
  style,
}) {
  const [ref, inView] = useInView();
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth) setLoaded(true);
  }, []);

  const srcProps = base ? { ...imgSrc(base, width), sizes } : { src: asset(file) };
  const shown = !reveal || inView || eager;

  return (
    <span
      ref={ref}
      style={style}
      className={`photo ${cutout ? 'is-cutout' : ''} ${reveal ? `reveal-${reveal}` : ''} ${shown ? 'is-in' : ''} ${loaded ? 'is-loaded' : ''} ${className}`}
    >
      <img
        ref={imgRef}
        {...srcProps}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={eager ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        className={imgClassName}
        draggable="false"
      />
    </span>
  );
}

const FALLBACK_ICONS = { CupSoda, GlassWater, Popsicle, Sparkles, Cookie, CloudSnow, Citrus, Milk };

/**
 * Espaço reservado elegante enquanto a loja não envia a fotografia do item.
 * Não simula uma foto: deixa claro que a imagem virá.
 */
export function PhotoPending({ icon, label = 'Foto em breve', compact = false }) {
  const Icon = FALLBACK_ICONS[icon] || CircleHelp;
  return (
    <span className={`photo-pending ${compact ? 'is-compact' : ''}`} role="img" aria-label={label}>
      <Icon size={compact ? 26 : 44} strokeWidth={1.4} />
      {!compact && (
        <small>
          <Camera size={12} /> {label}
        </small>
      )}
    </span>
  );
}
