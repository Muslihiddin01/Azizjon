'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import Modal from './Modal';
import SelectionList from './SelectionList';
import { useStore } from './Providers';
import { SALON_WHATSAPP } from '@/lib/data';
import { byId, encode, fmt, itemPrice, total, variantText } from '@/lib/selection';

function RequestForm({ items, shareUrl, onDone }) {
  const [note, setNote] = useState('');
  function send() {
    const lines = items.map((i, k) =>
      `${k + 1}. ${byId(i.id).type} ${byId(i.id).name} — ${variantText(i)} × ${i.q} — ${fmt(itemPrice(i) * i.q)}`);
    const msg = ['Здравствуйте! Хочу уточнить наличие:', ...lines,
      `Итого: ${fmt(total(items))}`, `Подборка: ${shareUrl}`,
      note.trim() ? `Комментарий: ${note.trim()}` : ''].filter(Boolean).join('\n');
    window.open(`https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    onDone();
  }
  return (
    <>
      <h3 className="modal-title">Запрос в салон</h3>
      <p className="modal-text">Откроем WhatsApp с готовым сообщением: список товаров, цвета, размеры и итог.</p>
      <label className="field">
        <span>Комментарий (необязательно)</span>
        <textarea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="Например: интересует доставка в субботу" />
      </label>
      <button className="btn wide" onClick={send}>Открыть WhatsApp</button>
    </>
  );
}

function ShareBox({ url }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(url); } catch { /* старый браузер */ }
    setCopied(true);
  }
  return (
    <>
      <h3 className="modal-title">Заберите подборку с собой</h3>
      <p className="modal-text">Отсканируйте QR-код телефоном — подборка откроется на нём. Или отправьте ссылку семье.</p>
      <motion.div className="qr" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}>
        <QRCodeSVG value={url} size={200} fgColor="#2a211c" />
      </motion.div>
      <label className="field"><span>Ссылка на подборку</span><input readOnly value={url} onFocus={e => e.target.select()} /></label>
      <button className="btn wide" onClick={copy}>{copied ? 'Ссылка скопирована ✓' : 'Скопировать ссылку'}</button>
    </>
  );
}

export default function SelectionView() {
  const { items, ready, setQty, remove, clear } = useStore();
  const [modal, setModal] = useState(null);
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(window.location.origin), []);
  const shareUrl = `${origin}/s/${encode(items)}`;
  const sum = total(items);

  if (!ready) return <section className="wrap page"><h1 className="page-title">Ваша подборка</h1></section>;

  return (
    <section className="wrap page">
      <nav className="crumbs"><Link href="/">Главная</Link> / Подборка</nav>
      <h1 className="page-title">Ваша подборка</h1>
      <AnimatePresence mode="wait" initial={false}>
        {items.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <p className="lead">Пока пусто. Добавляйте понравившиеся вещи кнопкой «В подборку» — они сохранятся на этом устройстве.</p>
            <Link className="btn" href="/catalog">Перейти в каталог</Link>
          </motion.div>
        ) : (
          <motion.div key="full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="lead">Сохраните выбор, покажите семье и уточните наличие в салоне.</p>
            <div className="sel-grid">
              <SelectionList items={items} onQty={setQty} onRemove={remove} />
              <aside className="sel-aside">
                <span>Стоимость подборки</span>
                <div className="price-roll">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.strong key={sum} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.3 }}>
                      {fmt(sum)}
                    </motion.strong>
                  </AnimatePresence>
                </div>
                <small>Без доставки и сборки — их посчитает менеджер.</small>
                <button className="btn wide" onClick={() => setModal('request')}>Уточнить наличие</button>
                <button className="btn ghost wide" onClick={() => setModal('share')}>Забрать с собой</button>
                <button className="text-link small" onClick={() => confirm('Очистить подборку?') && clear()}>Очистить подборку</button>
              </aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Modal open={!!modal} onClose={() => setModal(null)}>
        {modal === 'request' && <RequestForm items={items} shareUrl={shareUrl} onDone={() => setModal(null)} />}
        {modal === 'share' && <ShareBox url={shareUrl} />}
      </Modal>
    </section>
  );
}
