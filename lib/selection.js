import { PRODUCTS } from './data';

export const byId = id => PRODUCTS.find(p => p.id === id);

// 12500 → "12 500 сомони" (одинаково на сервере и в браузере)
export const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' сомони';

const clamp = (n, max) => (Number.isInteger(n) && n >= 0 && n < max ? n : 0);

export function itemPrice(item) {
  const p = byId(item.id);
  return p.price + (p.sizes ? p.sizes[item.s].add : 0);
}

export const total = items => items.reduce((sum, i) => sum + itemPrice(i) * i.q, 0);

export function variantText(item) {
  const p = byId(item.id);
  return [p.colors[item.c].name, p.sizes ? p.sizes[item.s].label : null].filter(Boolean).join(', ');
}

// Подборка в ссылке: id.цвет.размер.кол-во, позиции через "_"
export const encode = items => items.map(i => [i.id, i.c, i.s, i.q].join('.')).join('_');

export function decode(code) {
  return String(code || '').split('_').map(part => {
    const [id, c, s, q] = part.split('.');
    const p = byId(id);
    if (!p) return null;
    return {
      id,
      c: clamp(+c, p.colors.length),
      s: clamp(+s, p.sizes ? p.sizes.length : 1),
      q: Math.min(99, Math.max(1, +q || 1)),
    };
  }).filter(Boolean);
}

export const sanitize = items => decode(encode(Array.isArray(items) ? items : []));
