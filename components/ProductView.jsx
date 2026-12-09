'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import { Art } from './Art';
import ProductCard from './ProductCard';
import { useStore } from './Providers';
import { PRODUCTS } from '@/lib/data';
import { fmt } from '@/lib/selection';

// 3D грузится только на странице товара и только в браузере.
const Furniture3D = dynamic(() => import('./Furniture3D'), {
  ssr: false,
  loading: () => <div className="viewer-loading">Загружаем 3D…</div>,
});

export default function ProductView({ p, initialColor }) {
  const { add, showToast } = useStore();
  const [c, setC] = useState(initialColor);
  const [s, setS] = useState(0);
  const [view, setView] = useState('3d');
  const price = p.price + (p.sizes ? p.sizes[s].add : 0);
  const related = PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat).slice(0, 3);

  function pickColor(i) {
    setC(i);
    window.history.replaceState(null, '', `/product/${p.id}?c=${i}`);
  }

  return (
    <section className="wrap page">
      <nav className="crumbs"><Link href="/">Главная</Link> / <Link href="/catalog">Каталог</Link> / {p.name}</nav>
      <div className="pgrid">
        <div className={`pimg ${view === '3d' ? 'is-3d' : ''}`}>
          <AnimatePresence initial={false} mode="popLayout">
            {view === '3d' ? (
              <motion.div
                key="3d"
                className="viewer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Furniture3D p={p} c={c} s={s} />
                <span className="viewer-hint">Потяните, чтобы повернуть</span>
              </motion.div>
            ) : (
              <motion.div
                key={`art-${c}`}
                className="pimg-layer"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Art p={p} c={c} />
              </motion.div>
            )}
          </AnimatePresence>
          <div className="view-switch">
            {[['3d', '3D'], ['art', 'Рисунок']].map(([id, label]) => (
              <button key={id} className={view === id ? 'on' : ''} onClick={() => setView(id)}>
                {view === id && <motion.span className="chip-bg" layoutId="view-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="chip-text">{label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="pinfo">
          <span className="type">{p.type}</span>
          <h1>{p.name}</h1>
          <p className="pdesc">{p.desc}</p>
          <div className="opt">
            <span className="opt-label">{p.colorLabel}: <b>{p.colors[c].name}</b></span>
            <div className="chips">
              {p.colors.map((col, i) => (
                <button key={col.name} className={`chip color ${i === c ? 'on' : ''}`} onClick={() => pickColor(i)}>
                  {i === c && <motion.span className="chip-bg" layoutId="color-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="chip-text"><i style={{ '--c': col.hex }} />{col.name}</span>
                </button>
              ))}
            </div>
          </div>
          {p.sizes && (
            <div className="opt">
              <span className="opt-label">Размер</span>
              <div className="chips">
                {p.sizes.map((sz, i) => (
                  <button key={sz.label} className={`chip ${i === s ? 'on' : ''}`} onClick={() => setS(i)}>
                    {i === s && <motion.span className="chip-bg" layoutId="size-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                    <span className="chip-text">{sz.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="dims">Габариты: {p.dims}</p>
          <div className="pricebox">
            <span>Цена</span>
            <div className="price-roll">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.strong
                  key={price}
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -22, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {fmt(price)}
                </motion.strong>
              </AnimatePresence>
            </div>
            <motion.button
              className="btn light wide"
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                add(p.id, c, s);
                showToast(`${p.type} ${p.name} в подборке.`, { href: '/selection', text: 'Открыть' });
              }}
            >
              В подборку
            </motion.button>
            <small>Наличие и доставку уточнит салон в WhatsApp. Оплата — только после подтверждения.</small>
          </div>
        </div>
      </div>
      <h2 className="sub-title">С этим сочетается</h2>
      <div className="grid">{related.map(x => <ProductCard key={x.id} p={x} />)}</div>
    </section>
  );
}
