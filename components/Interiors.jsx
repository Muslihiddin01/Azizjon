'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Scene } from './Art';
import Modal from './Modal';
import SetPicker from './SetPicker';
import { SETS } from '@/lib/data';

export default function Interiors() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openSet, setOpenSet] = useState(null);
  const go = i => setIdx((i + SETS.length) % SETS.length);

  useEffect(() => {
    if (paused || openSet) return;
    const t = setInterval(() => !document.hidden && setIdx(i => (i + 1) % SETS.length), 6000);
    return () => clearInterval(t);
  }, [paused, openSet, idx]);

  return (
    <section className="interiors" id="interiors">
      <div className="wrap">
        <div className="sec-head light">
          <h2>Готовые интерьеры</h2>
          <p>Наборы, которые уже хорошо смотрятся вместе. Заберите целиком или по предметам.</p>
        </div>
        <div className="slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <motion.div
            className="track"
            animate={{ x: `-${idx * 100}%` }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(e, info) => {
              if (info.offset.x < -60) go(idx + 1);
              else if (info.offset.x > 60) go(idx - 1);
            }}
          >
            {SETS.map((s, i) => (
              <article className="slide" key={s.id}>
                <Scene set={s} />
                <div className="slide-text">
                  <motion.div
                    initial={false}
                    animate={i === idx ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{ duration: 0.6, delay: i === idx ? 0.35 : 0 }}
                  >
                    <div className="pills"><span>Набор</span><span>{s.items.length} предмета</span></div>
                    <h3>{s.title}</h3>
                    <p>{s.sub}</p>
                    <button className="btn light" onClick={() => setOpenSet(s)}>Посмотреть набор</button>
                  </motion.div>
                </div>
              </article>
            ))}
          </motion.div>
          <button className="slide-nav prev" onClick={() => go(idx - 1)} aria-label="Назад">‹</button>
          <button className="slide-nav next" onClick={() => go(idx + 1)} aria-label="Вперёд">›</button>
          <div className="slide-dots">
            {SETS.map((s, i) => (
              <button key={s.id} className={i === idx ? 'on' : ''} onClick={() => go(i)} aria-label={`Слайд ${i + 1}`} />
            ))}
          </div>
        </div>
      </div>
      <Modal open={!!openSet} onClose={() => setOpenSet(null)}>
        {openSet && <SetPicker set={openSet} onDone={() => setOpenSet(null)} />}
      </Modal>
    </section>
  );
}
