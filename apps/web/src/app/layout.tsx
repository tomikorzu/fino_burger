import type { Metadata } from 'next';
import { fontDisplay, fontBody } from '@/theme/fonts';
import { AppProviders } from '@/modules/shared/providers';
import { Header } from '@/modules/shared/components/Header/Header.component';
import { Footer } from '@/modules/shared/components/Footer/Footer.component';
import { InitialLoader } from '@/modules/shared/components/InitialLoader/InitialLoader.component';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Fino Burger | Hamburguesas Artesanales',
    template: '%s | Fino Burger',
  },
  description:
    'Las mejores hamburguesas artesanales con ingredientes frescos y sabores unicos. Reservas, delivery y takeaway.',
  keywords: ['hamburguesas', 'restaurante', 'delivery', 'reservas', 'fino burger'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fontDisplay.variable} ${fontBody.variable}`}
      suppressHydrationWarning
    >
      <body
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <AppProviders>
          <InitialLoader />
          <Header />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
