import { portadaBlog } from '@/lib/portadaBlog';
import { PORTADAS } from '@/lib/portadasBlog';

// Vista previa al compartir: la misma portada que /portadas/how-to-appear-in-ai-search-results.png
const p = PORTADAS['how-to-appear-in-ai-search-results'];
export const alt = p.alt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return portadaBlog(p);
}
