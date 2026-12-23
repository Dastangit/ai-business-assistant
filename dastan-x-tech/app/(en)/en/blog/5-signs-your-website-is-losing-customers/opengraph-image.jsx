import { portadaBlog } from '@/lib/portadaBlog';
import { PORTADAS } from '@/lib/portadasBlog';

// Vista previa al compartir: la misma portada que /portadas/5-signs-your-website-is-losing-customers.png
const p = PORTADAS['5-signs-your-website-is-losing-customers'];
export const alt = p.alt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return portadaBlog(p);
}
