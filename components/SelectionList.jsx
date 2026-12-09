'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Art } from './Art';
import { byId, fmt, itemPrice, variantText } from '@/lib/selection';

export default function SelectionList({ items, onQty, onRemove }) {
  const editable = Boolean(onQty);
  return (
    <motion.ul layout className="sel-list">
      <AnimatePresence initial={false}>
        {items.map((i, k) => {
          const p = byId(i.id);
          return (
            <motion.li
              key={`${i.id}-${i.c}-${i.s}`}
              layout
              className="sel-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -40, transition: { duration: 0.25 } }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/product/${p.id}?c=${i.c}`}><Art p={p} c={i.c} className="thumb" /></Link>
              <div className="sel-name"><b>{p.type} {p.name}</b><span>{variantText(i)}</span></div>
              {editable ? (
                <div className="stepper">
                  <button onClick={() => onQty(k, i.q - 1)} aria-label="Меньше">−</button>
                  <span>{i.q}</span>
                  <button onClick={() => onQty(k, i.q + 1)} aria-label="Больше">+</button>
                </div>
              ) : (
                <div className="stepper ro"><span>× {i.q}</span></div>
              )}
              <div className="sel-price">
                <b>{fmt(itemPrice(i) * i.q)}</b>
                {editable && <button className="text-link small" onClick={() => onRemove(k)}>Убрать</button>}
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </motion.ul>
  );
}
