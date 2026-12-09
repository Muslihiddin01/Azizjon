import Link from 'next/link';
import Hero from '@/components/Hero';
import Interiors from '@/components/Interiors';
import FamilyCard from '@/components/FamilyCard';
import Reveal from '@/components/Reveal';
import { Art } from '@/components/Art';
import { EXAMPLE_SELECTION, PRODUCTS } from '@/lib/data';
import { byId, encode } from '@/lib/selection';

const START = [
  { cat: 'sofa', title: 'Диваны', p: 'bolo', c: 2 },
  { cat: 'chair', title: 'Кресла и скамьи', p: 'lira', c: 0 },
  { cat: 'table', title: 'Столы', p: 'kolo', c: 1 },
  { cat: 'light', title: 'Свет', p: 'sham', c: 1 },
];
const countIn = cat => PRODUCTS.filter(p => p.cat === cat).length;
const models = n => (n === 1 ? 'модель' : n < 5 ? 'модели' : 'моделей');

const STEPS = [
  ['Соберите подборку', 'Выберите цвета и размеры, добавьте всё, что нравится.'],
  ['Покажите семье', 'Отправьте ссылку или QR-код — подборка откроется на любом телефоне.'],
  ['Напишите в салон', 'Одна кнопка — и в WhatsApp уходит список с ценами. Менеджер уточнит наличие и доставку.'],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="wrap section" id="start">
        <Reveal className="sec-head">
          <h2>С чего начнём?</h2>
          <p>Выберите, что нужно в первую очередь, — остальное подберём под него.</p>
        </Reveal>
        <div className="start-grid">
          {START.map((s, k) => (
            <Reveal key={s.cat} delay={k * 0.08}>
              <Link className="start-card" href={`/catalog?cat=${s.cat}`}>
                <div className="start-img"><Art p={byId(s.p)} c={s.c} /></div>
                <div className="start-text"><b>{s.title}</b><span>{countIn(s.cat)} {models(countIn(s.cat))} →</span></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Interiors />

      <section className="wrap section" id="how">
        <Reveal className="sec-head">
          <h2>Как заказать</h2>
          <p>Без корзины и предоплаты: сначала уточняем, потом оформляем.</p>
        </Reveal>
        <ol className="steps">
          {STEPS.map(([title, text], k) => (
            <Reveal as="li" key={title} delay={k * 0.1}>
              <span>{k + 1}</span><b>{title}</b><p>{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="family" id="family">
        <div className="wrap family-grid">
          <Reveal>
            <h2>Покажите выбор семье</h2>
            <p>Соберите подборку, а потом отправьте ссылку или QR-код: дома откроют её на телефоне с ценами и цветами.</p>
            <div className="row">
              <Link className="btn" href="/catalog">Собрать подборку</Link>
              <Link className="text-link" href={`/s/${encode(EXAMPLE_SELECTION)}`}>Посмотреть пример</Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}><FamilyCard /></Reveal>
        </div>
      </section>
    </>
  );
}
