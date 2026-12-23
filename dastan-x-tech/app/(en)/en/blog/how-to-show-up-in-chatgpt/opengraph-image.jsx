import { portadaBlog } from '@/lib/portadaBlog';
import { PORTADAS } from '@/lib/portadasBlog';

// Vista previa al compartir: la misma portada que /portadas/how-to-show-up-in-chatgpt.png
const p = PORTADAS['how-to-show-up-in-chatgpt'];
export const alt = p.alt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return portadaBlog(p);
}
