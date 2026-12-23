import { portadaBlog } from '@/lib/portadaBlog';
import { PORTADAS } from '@/lib/portadasBlog';

// Vista previa al compartir: la misma portada que /portadas/our-website-through-our-aeo-auditor.png
const p = PORTADAS['our-website-through-our-aeo-auditor'];
export const alt = p.alt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return portadaBlog(p);
}
