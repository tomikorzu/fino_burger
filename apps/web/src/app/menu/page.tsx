import type { Metadata } from 'next';
import { Menu } from '@/modules/menu/Menu.component';

export const metadata: Metadata = {
  title: 'Nuestro Menu',
  description:
    'Explora nuestro menu de hamburguesas artesanales, smash burgers, opciones veggie, acompañamientos y bebidas.',
};

export default function MenuPage() {
  return <Menu />;
}
