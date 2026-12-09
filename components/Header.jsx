'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from './Providers';

export default function Header() {
  const pathname = usePathname();
  const { count } = useStore();
  const links = [
    { href: '/catalog', text: 'Каталог' },
    { href: '/#interiors', text: 'Интерьеры', hideSm: true },
    { href: '/#how', text: 'Как заказать', hideSm: true },
  ];

  return (
    <header className="top">
      <div className="wrap top-in">
        <Link className="logo" href="/">уют</Link>
        <nav className="menu">
          {links.map(l => (
            <Link key={l.href} href={l.href} className={`${l.hideSm ? 'hide-sm' : ''} ${pathname.startsWith(l.href) ? 'on' : ''}`}>
              {l.text}
              {pathname.startsWith(l.href) && <motion.span className="menu-line" layoutId="menu-line" />}
            </Link>
          ))}
        </nav>
        <Link className="sel-link" href="/selection">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.6-7.5 10-7.5 10Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          <span className="hide-sm">Подборка</span>
          <span className={`badge ${count ? 'on' : ''}`}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={count}
                initial={{ y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 12, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {count}
              </motion.span>
            </AnimatePresence>
          </span>
        </Link>
      </div>
    </header>
  );
}
