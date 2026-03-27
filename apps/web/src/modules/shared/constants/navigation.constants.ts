export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Nosotros', href: '/about' },
  { label: 'Reservas', href: '/reservations' },
  { label: 'Contacto', href: '/contact' },
  { label: 'Locales', href: '/locations' },
];

export const ROUTES = {
  HOME: '/',
  MENU: '/menu',
  ABOUT: '/about',
  RESERVATIONS: '/reservations',
  CONTACT: '/contact',
  LOCATIONS: '/locations',
} as const;
