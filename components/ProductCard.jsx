'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Art } from './Art';
import { fmt } from '@/lib/selection';

export default function ProductCard({ p }) {
  const [c, setC] = useState(0);
  // Наклон карточки за курсором: px и py — положение мыши от -0.5 до 0.5.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const lift = useMotionValue(0);
  const spring = { stiffness: 220, damping: 20 };
  const rotateY = useSpring(useTransform(px, v => v * 14), spring);
  const rotateX = useSpring(useTransform(py, v => v * -14), spring);
  const y = useSpring(lift, spring);
  const artX = useSpring(useTransform(px, v => v * 18), spring);
  const artY = useSpring(useTransform(py, v => v * 12), spring);

  function onMove(e) {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
    lift.set(-6);
  }
  function onLeave() { px.set(0); py.set(0); lift.set(0); }

  return (
    <motion.article
      className="card tilt-card"
      style={{ rotateX, rotateY, y, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div className="card-img" style={{ x: artX, y: artY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={c}
            className="card-art"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Art p={p} c={c} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="card-body">
        <span className="type">{p.type}</span>
        <Link className="card-link" href={`/product/${p.id}?c=${c}`}>{p.name}</Link>
        <span className="price">от {fmt(p.price)}</span>
        <div className="dots">
          {p.colors.map((col, i) => (
            <button
              key={col.name}
              className={`dot ${i === c ? 'on' : ''}`}
              style={{ '--c': col.hex }}
              title={col.name}
              aria-label={col.name}
              onClick={() => setC(i)}
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
}
