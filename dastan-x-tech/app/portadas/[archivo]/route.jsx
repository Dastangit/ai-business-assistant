import { portadaBlog } from '@/lib/portadaBlog';
import { PORTADAS } from '@/lib/portadasBlog';

// /portadas/<slug>.png: portada de cada entrada del blog con URL fija (la de opengraph-image lleva
// un sufijo aleatorio por los grupos de rutas). Se genera al compilar; otros nombres dan 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PORTADAS).map((slug) => ({ archivo: `${slug}.png` }));
}

export async function GET(_request, { params }) {
  const { archivo } = await params;
  return portadaBlog(PORTADAS[archivo.replace(/\.png$/, '')]);
}
