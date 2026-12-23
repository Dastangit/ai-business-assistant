import Image from 'next/image';
import { PORTADAS } from '@/lib/portadasBlog';

// Portada del artículo (/portadas/<slug>.png, la misma imagen que su vista previa al compartir),
// optimizada por next/image (WebP/AVIF y tamaños por pantalla). Va arriba, así que se precarga.
export default function PortadaArticulo({ slug }) {
  return (
    <Image
      className="art-portada"
      src={`/portadas/${slug}.png`}
      alt={PORTADAS[slug].alt}
      width={1200}
      height={630}
      sizes="(max-width: 760px) 100vw, 720px"
      preload
    />
  );
}
