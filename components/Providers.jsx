'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { sanitize } from '@/lib/selection';

const STORE_KEY = 'uyut-selection';
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export default function Providers({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [toast, setToast] = useState(null);
  const timer = useRef();

  // Подборка хранится в браузере и переживает перезагрузку страницы
  useEffect(() => {
    try { setItems(sanitize(JSON.parse(localStorage.getItem(STORE_KEY)))); } catch { /* пусто */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(items)); } catch { /* приватный режим */ }
  }, [items, ready]);

  const showToast = useCallback((text, link) => {
    clearTimeout(timer.current);
    setToast({ text, link, key: Date.now() });
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const addMany = useCallback(list => {
    setItems(prev => {
      const next = prev.map(i => ({ ...i }));
      list.forEach(({ id, c = 0, s = 0, q = 1 }) => {
        const found = next.find(i => i.id === id && i.c === c && i.s === s);
        if (found) found.q = Math.min(99, found.q + q);
        else next.push({ id, c, s, q });
      });
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    items, ready, heroIdx, setHeroIdx, showToast, addMany,
    add: (id, c = 0, s = 0, q = 1) => addMany([{ id, c, s, q }]),
    setQty: (k, q) => setItems(prev => (q < 1 ? prev.filter((_, i) => i !== k) : prev.map((it, i) => (i === k ? { ...it, q: Math.min(99, q) } : it)))),
    remove: k => setItems(prev => prev.filter((_, i) => i !== k)),
    clear: () => setItems([]),
    count: items.reduce((t, i) => t + i.q, 0),
  }), [items, ready, heroIdx, showToast, addMany]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 24, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 24, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          >
            {toast.text}
            {toast.link && <Link href={toast.link.href} onClick={() => setToast(null)}>{toast.link.text}</Link>}
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
