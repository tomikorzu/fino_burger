import type { Metadata } from 'next';
import { Contact } from '@/modules/contact/Contact.component';

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contacta a Fino Burger: consultas, sugerencias, eventos y mas. Respondemos por email, WhatsApp e Instagram.',
};

export default function ContactPage() {
  return <Contact />;
}
