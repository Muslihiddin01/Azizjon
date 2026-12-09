// Номер WhatsApp салона в международном формате без "+" и пробелов.
export const SALON_WHATSAPP = '99211144111';

export const CATEGORIES = [
  { id: 'all', name: 'Все' },
  { id: 'sofa', name: 'Диваны' },
  { id: 'chair', name: 'Кресла и скамьи' },
  { id: 'table', name: 'Столы' },
  { id: 'light', name: 'Свет' },
  { id: 'storage', name: 'Хранение' },
];

export const PRODUCTS = [
  {
    id: 'bolo', name: 'BOLO', type: 'Диван', cat: 'sofa', art: 'sofa', price: 9800,
    colorLabel: 'Обивка',
    colors: [
      { name: 'Песочный', hex: '#dcc6a6' },
      { name: 'Графит', hex: '#7b7e86' },
      { name: 'Терракота', hex: '#d4643a' },
      { name: 'Олива', hex: '#8c9a5c' },
    ],
    sizes: [{ label: '180 см', add: 0 }, { label: '210 см', add: 1400 }],
    dims: '180 × 92 × 78 см',
    desc: 'Мягкий диван с круглыми подлокотниками на деревянном цоколе. Чехлы снимаются и стираются.',
  },
  {
    id: 'lira', name: 'LIRA', type: 'Кресло', cat: 'chair', art: 'armchair', price: 4450,
    colorLabel: 'Обивка',
    colors: [
      { name: 'Молочный', hex: '#efe6d8' },
      { name: 'Туман', hex: '#c9cbc6' },
      { name: 'Графит', hex: '#6f7075' },
    ],
    sizes: [{ label: '74 см', add: 0 }, { label: '80 см', add: 400 }],
    dims: '74 × 82 × 76 см',
    desc: 'Кресло на деревянных полозьях с глубокой посадкой. Обивка — плотное букле.',
  },
  {
    id: 'kolo', name: 'KOLO', type: 'Журнальный стол', cat: 'table', art: 'roundTable', price: 2150,
    colorLabel: 'Цвет дерева',
    colors: [
      { name: 'Орех', hex: '#8a5432' },
      { name: 'Дуб', hex: '#c4925c' },
      { name: 'Чёрный', hex: '#3b3330' },
    ],
    dims: 'Ø 80 × 38 см',
    desc: 'Круглый стол на массивной опоре. Массив с матовым маслом, устойчив к пятнам от чашек.',
  },
  {
    id: 'sham', name: 'SHAM', type: 'Торшер', cat: 'light', art: 'lamp', price: 1850,
    colorLabel: 'Абажур',
    colors: [
      { name: 'Молочный', hex: '#f1e6d0' },
      { name: 'Терракота', hex: '#d9785a' },
      { name: 'Олива', hex: '#a3ad7a' },
    ],
    dims: 'Ø 45 × 155 см',
    desc: 'Торшер с льняным абажуром и тёплым мягким светом. Лампа E27 в комплекте.',
  },
  {
    id: 'sufra', name: 'SUFRA', type: 'Обеденный стол', cat: 'table', art: 'diningTable', price: 4800,
    colorLabel: 'Цвет дерева',
    colors: [
      { name: 'Дуб', hex: '#d29a5e' },
      { name: 'Орех', hex: '#8a5432' },
    ],
    sizes: [{ label: '160 см', add: 0 }, { label: '200 см', add: 900 }],
    dims: '160 × 85 × 75 см',
    desc: 'Стол на широких опорах для большой семьи. Помещаются шесть человек, при 200 см — восемь.',
  },
  {
    id: 'qator', name: 'QATOR', type: 'Скамья', cat: 'chair', art: 'bench', price: 2000,
    colorLabel: 'Цвет дерева',
    colors: [
      { name: 'Дуб', hex: '#d29a5e' },
      { name: 'Орех', hex: '#8a5432' },
    ],
    sizes: [{ label: '140 см', add: 0 }, { label: '180 см', add: 500 }],
    dims: '140 × 35 × 45 см',
    desc: 'Скамья к обеденному столу или в прихожую. Из того же массива, что и стол SUFRA.',
  },
  {
    id: 'raf', name: 'RAF', type: 'Стеллаж', cat: 'storage', art: 'shelf', price: 3200,
    colorLabel: 'Цвет дерева',
    colors: [
      { name: 'Дуб', hex: '#c4925c' },
      { name: 'Орех', hex: '#8a5432' },
      { name: 'Чёрный', hex: '#3b3330' },
    ],
    dims: '80 × 35 × 180 см',
    desc: 'Открытый стеллаж для книг и посуды. Четыре полки по 25 кг каждая.',
  },
];

// Темы главного экрана для каждого цвета дивана BOLO
export const HERO_THEMES = [
  { bg: '#f3ebdf', ink: '#6b4a35' },
  { bg: '#dfe5ee', ink: '#2f3a4d' },
  { bg: '#f6c9b4', ink: '#7a2f1d' },
  { bg: '#e4e8cf', ink: '#3f4a22' },
];

export const SETS = [
  {
    id: 'reading', title: 'Уголок для чтения.', modalTitle: 'Уголок для чтения по предметам',
    sub: 'Кресло, торшер и столик для вечера с книгой',
    tone: ['#e8cfae', '#b98559'],
    items: [['lira', 0], ['sham', 0], ['kolo', 0]],
    place: [
      { id: 'kolo', cx: 520, floor: 456, s: 0.7 },
      { id: 'lira', cx: 690, floor: 440, s: 1.25 },
      { id: 'sham', cx: 880, floor: 440, s: 1.45 },
    ],
  },
  {
    id: 'dining', title: 'За одним столом.', modalTitle: 'Столовая по предметам',
    sub: 'Большой стол и скамья для семейных ужинов',
    tone: ['#efe2cf', '#c8a982'],
    items: [['sufra', 0], ['qator', 0]],
    place: [
      { id: 'sufra', cx: 700, floor: 430, s: 1.4 },
      { id: 'qator', cx: 700, floor: 472, s: 1.25 },
    ],
  },
  {
    id: 'living', title: 'Гостиная без лишнего.', modalTitle: 'Гостиная по предметам',
    sub: 'Диван, столик и стеллаж в одном тоне',
    tone: ['#f1d6c6', '#c27d5e'],
    items: [['bolo', 2], ['kolo', 1], ['raf', 0]],
    place: [
      { id: 'raf', cx: 890, floor: 430, s: 1.25 },
      { id: 'bolo', cx: 660, floor: 438, s: 1.15 },
      { id: 'kolo', cx: 610, floor: 478, s: 0.6 },
    ],
  },
];

export const EXAMPLE_SELECTION = [
  { id: 'lira', c: 0, s: 0, q: 1 },
  { id: 'kolo', c: 0, s: 0, q: 1 },
  { id: 'sham', c: 0, s: 0, q: 1 },
];
