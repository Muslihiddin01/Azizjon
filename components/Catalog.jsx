'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { CATEGORIES, PRODUCTS } from '@/lib/data';

const word = n => (n === 1 ? 'товар' : n < 5 ? 'товара' : 'товаров');

export default function Catalog({ initialCat }) {
  const [cat, setCat] = useState(CATEGORIES.some(c => c.id === initialCat) ? initialCat : 'all');
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);

  function choose(id) {
    setCat(id);
    // Меняем адрес без перехода: страница не перерисовывается целиком
    window.history.replaceState(null, '', id === 'all' ? '/catalog' : `/catalog?cat=${id}`);
  }

  return (
    <section className="wrap page">
      <nav className="crumbs"><Link href="/">Главная</Link> / Каталог</nav>
      <h1 className="page-title">Каталог</h1>
      <p className="lead">Диваны, кресла, столы и свет — каждая модель в нескольких цветах.</p>
      <div className="filters">
        {CATEGORIES.map(c => (
          <button key={c.id} className={`chip ${c.id === cat ? 'on' : ''}`} onClick={() => choose(c.id)}>
            {c.id === cat && <motion.span className="chip-bg" layoutId="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
            <span className="chip-text">{c.name}</span>
          </button>
        ))}
      </div>
      <p className="count">{list.length} {word(list.length)}</p>
      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map(p => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
