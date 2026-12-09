'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Art } from './Art';
import { useStore } from './Providers';
import { byId, fmt, itemPrice, total, variantText } from '@/lib/selection';

export default function SetPicker({ set, onDone }) {
  const { addMany, showToast } = useStore();
  const items = set.items.map(([id, c]) => ({ id, c, s: 0, q: 1 }));
  const [checked, setChecked] = useState(items.map(() => true));
  const chosen = items.filter((_, k) => checked[k]);

  function submit(e) {
    e.preventDefault();
    addMany(chosen);
    onDone();
    showToast('Набор добавлен в подборку.', { href: '/selection', text: 'Открыть' });
  }

  return (
    <>
      <h3 className="modal-title">{set.modalTitle}</h3>
      <form className="set-form" onSubmit={submit}>
        {items.map((i, k) => (
          <motion.label
            key={i.id}
            className="set-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * k + 0.1 }}
          >
            <input
              type="checkbox"
              checked={checked[k]}
              onChange={() => setChecked(prev => prev.map((v, n) => (n === k ? !v : v)))}
            />
            <Art p={byId(i.id)} c={i.c} className="thumb" />
            <span><b>{byId(i.id).type} {byId(i.id).name}</b><small>{variantText(i)}</small></span>
            <em>{fmt(itemPrice(i))}</em>
          </motion.label>
        ))}
        <div className="set-total"><span>Итого</span><b>{fmt(total(chosen))}</b></div>
        <button className="btn wide" type="submit" disabled={!chosen.length}>Собрать подборку</button>
      </form>
    </>
  );
}
