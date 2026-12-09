'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Art } from './Art';
import { fmt } from '@/lib/selection';

export default function ProductCard({ p }) {
  const [c, setC] = useState(0);
  return (
    <article className="card">
      <div className="card-img">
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
      </div>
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
    </article>
  );
}
