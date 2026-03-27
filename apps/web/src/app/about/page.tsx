import type { Metadata } from 'next';
import { About } from '@/modules/about/About.component';

export const metadata: Metadata = {
  title: 'Nosotros',
  description:
    'Conoce la historia de Fino Burger: hamburguesas artesanales con pasion, ingredientes frescos y recetas de autor en Buenos Aires.',
};

export default function AboutPage() {
  return <About />;
}
