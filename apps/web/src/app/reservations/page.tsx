import type { Metadata } from 'next';
import { Reservations } from '@/modules/reservations/Reservations.component';

export const metadata: Metadata = {
  title: 'Reservas',
  description:
    'Reserva tu mesa online en Fino Burger. Disponible para todos nuestros locales en Buenos Aires.',
};

export default function ReservationsPage() {
  return <Reservations />;
}
