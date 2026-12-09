import Link from 'next/link';
import { Manrope, Unbounded } from 'next/font/google';
import Providers from '@/components/Providers';
import Header from '@/components/Header';
import './globals.css';

const text = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-text' });
const display = Unbounded({ subsets: ['latin', 'cyrillic'], weight: ['600', '700', '800'], variable: '--font-display' });

export const metadata = {
  title: 'уют — мебель и свет для дома',
  description: 'Диваны, кресла, столы и свет. Соберите подборку, покажите семье по QR-коду и уточните наличие в WhatsApp.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${text.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>
        <Providers>
          <Header />
          {children}
          <footer className="foot">
            <div className="wrap foot-in">
              <div>
                <div className="logo logo-big">уют</div>
                <p className="muted-light">Мебель и свет для дома</p>
              </div>
              <nav className="foot-links">
                <Link href="/catalog">Каталог</Link>
                <Link href="/#interiors">Интерьеры</Link>
                <Link href="/#how">Как заказать</Link>
                <Link href="/selection">Подборка</Link>
              </nav>
            </div>
            <div className="wrap foot-note">© 2026 уют · учебный проект</div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
