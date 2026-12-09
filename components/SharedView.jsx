'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SelectionList from './SelectionList';
import { useStore } from './Providers';
import { fmt, total } from '@/lib/selection';

export default function SharedView({ items }) {
  const { addMany, showToast } = useStore();
  const router = useRouter();

  if (!items.length) {
    return (
      <section className="wrap page">
        <h1 className="page-title">Подборка не найдена</h1>
        <p className="lead">Ссылка повреждена или устарела.</p>
        <Link className="btn" href="/catalog">Смотреть каталог</Link>
      </section>
    );
  }

  return (
    <section className="wrap page">
      <nav className="crumbs"><Link href="/">Главная</Link> / Подборка по ссылке</nav>
      <div className="banner">С вами поделились подборкой. Её можно сохранить себе и изменить.</div>
      <h1 className="page-title">Подборка</h1>
      <div className="sel-grid">
        <SelectionList items={items} />
        <aside className="sel-aside">
          <span>Стоимость подборки</span>
          <strong>{fmt(total(items))}</strong>
          <button
            className="btn wide"
            onClick={() => {
              addMany(items);
              showToast('Подборка сохранена на этом устройстве.');
              router.push('/selection');
            }}
          >
            Сохранить в мою подборку
          </button>
          <Link className="btn ghost wide" href="/catalog">Смотреть каталог</Link>
        </aside>
      </div>
    </section>
  );
}
