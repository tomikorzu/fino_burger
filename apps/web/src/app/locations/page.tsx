import type { Metadata } from 'next';
import { Locations } from '@/modules/locations/Locations.component';

export const metadata: Metadata = {
  title: 'Nuestros Locales',
  description:
    'Encontra el Fino Burger mas cercano: Palermo, Belgrano y Recoleta. Direcciones, horarios y como llegar.',
};

export default function LocationsPage() {
  return <Locations />;
}
