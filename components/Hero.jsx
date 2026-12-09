'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Art } from './Art';
import { useStore } from './Providers';
import { HERO_THEMES } from '@/lib/data';
import { byId, fmt } from '@/lib/selection';

const bolo = byId('bolo');

function Stage({ i, onAdd }) {
  const t = HERO_THEMES[i], col = bolo.colors[i];
  return (
    <>
      <div className="stage-word" aria-hidden="true">уют</div>
      <Art p={bolo} c={i} className="stage-sofa" />
      <div className="stage-foot">
        <div className="stage-caption">
          <b>Диван BOLO</b>
          <span>{col.name} · от {fmt(bolo.price)}</span>
        </div>
        <div className="stage-actions">
          <Link className="btn ghost" href={`/product/bolo?c=${i}`}>Подробнее</Link>
          <button className="btn" onClick={onAdd}>В подборку</button>
        </div>
      </div>
    </>
  );
}

export default function Hero() {
  const { heroIdx, setHeroIdx, add, showToast } = useStore();
  const heroRef = useRef(null);
  // Нижний слой — текущий цвет; новый цвет «раскрывается» кругом поверх него
  const [base, setBase] = useState(heroIdx);
  const [reveal, setReveal] = useState(null);

  function pick(i, e) {
    if (i === heroIdx || reveal) return;
    const r = heroRef.current.getBoundingClientRect();
    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + b.width / 2 - r.left, y = b.top + b.height / 2 - r.top;
    const radius = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    setReveal({ i, x, y, radius });
    setHeroIdx(i);
  }

  const addHero = () => {
    add('bolo', heroIdx);
    showToast('Диван BOLO в подборке.', { href: '/selection', text: 'Открыть' });
  };

  const themeStyle = i => ({ '--bg': HERO_THEMES[i].bg, '--ink': HERO_THEMES[i].ink });

  return (
    <section className="hero" ref={heroRef}>
      <div className="stage" style={themeStyle(base)}>
        <Stage i={base} onAdd={addHero} />
      </div>
      {reveal && (
        <motion.div
          key={reveal.i}
          className="stage incoming"
          style={themeStyle(reveal.i)}
          initial={{ clipPath: `circle(0px at ${reveal.x}px ${reveal.y}px)` }}
          animate={{ clipPath: `circle(${reveal.radius}px at ${reveal.x}px ${reveal.y}px)` }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={() => { setBase(reveal.i); setReveal(null); }}
        >
          <Stage i={reveal.i} onAdd={addHero} />
        </motion.div>
      )}
      <div className="hero-swatches" role="group" aria-label="Цвет дивана">
        {bolo.colors.map((c, i) => (
          <motion.button
            key={c.name}
            className={`swatch ${i === heroIdx ? 'on' : ''}`}
            onClick={e => pick(i, e)}
            aria-label={c.name}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Art p={bolo} c={i} />
            <span>{c.name}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
