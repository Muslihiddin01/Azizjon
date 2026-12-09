// Рисунки мебели в SVG. Каждая функция получает цвет и возвращает
// содержимое для <svg viewBox="0 0 400 300">. Пол — на линии y ≈ 258.

function mix(hex, amt) {
  // amt > 0 — светлее, amt < 0 — темнее
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
  r = Math.round(r + (t - r) * p);
  g = Math.round(g + (t - g) * p);
  b = Math.round(b + (t - b) * p);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

const shadow = (rx, cy = 262) =>
  `<ellipse cx="200" cy="${cy}" rx="${rx}" ry="11" fill="#000" opacity=".12"/>`;

const ART = {
  sofa(c) {
    const d = mix(c, -0.16), l = mix(c, 0.1), wood = '#b8794a';
    return `${shadow(172)}
      <rect x="58" y="226" width="284" height="20" rx="8" fill="${wood}"/>
      <rect x="62" y="238" width="276" height="8" rx="4" fill="${mix(wood, -0.25)}"/>
      <rect x="72" y="92" width="256" height="120" rx="46" fill="${d}"/>
      <rect x="104" y="104" width="94" height="84" rx="32" fill="${c}"/>
      <rect x="202" y="104" width="94" height="84" rx="32" fill="${c}"/>
      <rect x="118" y="112" width="60" height="12" rx="6" fill="#fff" opacity=".16"/>
      <rect x="216" y="112" width="60" height="12" rx="6" fill="#fff" opacity=".16"/>
      <rect x="96" y="168" width="104" height="60" rx="24" fill="${l}"/>
      <rect x="200" y="168" width="104" height="60" rx="24" fill="${l}"/>
      <rect x="40" y="136" width="72" height="98" rx="34" fill="${c}"/>
      <rect x="288" y="136" width="72" height="98" rx="34" fill="${c}"/>
      <rect x="50" y="146" width="40" height="12" rx="6" fill="#fff" opacity=".2"/>
      <rect x="298" y="146" width="40" height="12" rx="6" fill="#fff" opacity=".2"/>`;
  },

  armchair(c) {
    const wood = '#a8663a', wd = mix(wood, -0.3);
    return `${shadow(150)}
      <path d="M134 238 L150 150 H322 L338 238 M128 240 H344" fill="none" stroke="${wd}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="150" y="64" width="156" height="126" rx="34" fill="${mix(c, -0.1)}" transform="rotate(-8 228 127)"/>
      <rect x="168" y="76" width="90" height="14" rx="7" fill="#fff" opacity=".22" transform="rotate(-8 228 127)"/>
      <rect x="112" y="174" width="214" height="52" rx="24" fill="${c}"/>
      <rect x="126" y="182" width="120" height="10" rx="5" fill="#fff" opacity=".22"/>
      <path d="M96 252 L116 158 H290 L306 252 M84 254 H318" fill="none" stroke="${wood}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`;
  },

  roundTable(c) {
    return `${shadow(132)}
      <rect x="150" y="140" width="100" height="110" rx="14" fill="${mix(c, -0.2)}"/>
      <rect x="168" y="146" width="14" height="96" rx="7" fill="#fff" opacity=".08"/>
      <ellipse cx="200" cy="250" rx="54" ry="10" fill="${mix(c, -0.3)}"/>
      <path d="M80 128 v20 a120 26 0 0 0 240 0 v-20 z" fill="${mix(c, -0.14)}"/>
      <ellipse cx="200" cy="128" rx="120" ry="26" fill="${c}"/>
      <ellipse cx="190" cy="124" rx="86" ry="14" fill="#fff" opacity=".08"/>`;
  },

  lamp(c) {
    const pole = '#6f5a48';
    return `<ellipse cx="200" cy="262" rx="62" ry="8" fill="#000" opacity=".12"/>
      <rect x="197" y="138" width="6" height="118" rx="3" fill="${pole}"/>
      <ellipse cx="200" cy="256" rx="40" ry="8" fill="${pole}"/>
      <path d="M156 44 H244 L270 142 H130 Z" fill="${c}"/>
      <path d="M156 44 H178 L160 142 H130 Z" fill="#fff" opacity=".16"/>
      <path d="M222 44 H244 L270 142 H252 Z" fill="#000" opacity=".06"/>
      <ellipse cx="200" cy="142" rx="70" ry="6" fill="${mix(c, -0.22)}"/>`;
  },

  diningTable(c) {
    const d = mix(c, -0.18);
    return `${shadow(165)}
      <rect x="92" y="134" width="32" height="120" rx="5" fill="${d}"/>
      <rect x="276" y="134" width="32" height="120" rx="5" fill="${d}"/>
      <rect x="120" y="196" width="160" height="10" rx="4" fill="${mix(c, -0.3)}"/>
      <rect x="56" y="116" width="288" height="22" rx="6" fill="${c}"/>
      <rect x="64" y="118" width="200" height="6" rx="3" fill="#fff" opacity=".18"/>`;
  },

  bench(c) {
    const d = mix(c, -0.18);
    return `${shadow(150)}
      <rect x="96" y="200" width="26" height="56" rx="4" fill="${d}"/>
      <rect x="278" y="200" width="26" height="56" rx="4" fill="${d}"/>
      <rect x="66" y="184" width="268" height="20" rx="6" fill="${c}"/>
      <rect x="74" y="186" width="180" height="5" rx="2.5" fill="#fff" opacity=".2"/>`;
  },

  shelf(c) {
    const d = mix(c, -0.16);
    const shelves = [50, 106, 162, 218].map(y =>
      `<rect x="118" y="${y}" width="164" height="10" rx="3" fill="${d}"/>`).join('');
    return `${shadow(110)}
      <rect x="114" y="40" width="12" height="218" rx="3" fill="${c}"/>
      <rect x="274" y="40" width="12" height="218" rx="3" fill="${c}"/>
      ${shelves}
      <rect x="138" y="70" width="12" height="36" rx="2" fill="#7d8a5a"/>
      <rect x="152" y="64" width="14" height="42" rx="2" fill="#d4643a"/>
      <rect x="168" y="74" width="10" height="32" rx="2" fill="#e9dcc6"/>
      <rect x="181" y="76" width="34" height="9" rx="2" fill="#4a362b" transform="rotate(-24 198 80)"/>
      <ellipse cx="248" cy="148" rx="16" ry="14" fill="#e9dcc6"/>
      <rect x="241" y="126" width="14" height="10" rx="3" fill="#e9dcc6"/>
      <rect x="140" y="128" width="40" height="34" rx="4" fill="#c9cbc6"/>
      <rect x="200" y="186" width="12" height="32" rx="2" fill="#2f3a4d"/>
      <rect x="214" y="182" width="12" height="36" rx="2" fill="#a3ad7a"/>
      <rect x="228" y="190" width="10" height="28" rx="2" fill="#d9785a"/>
      <circle cx="160" cy="236" r="14" fill="#8a5432"/>`;
  },
};

function artFor(product, colorIndex = 0) {
  const color = product.colors[colorIndex] || product.colors[0];
  return ART[product.art](color.hex);
}

function svgFor(product, colorIndex = 0, cls = '') {
  return `<svg class="${cls}" viewBox="0 0 400 300" role="img" aria-label="${product.type} ${product.name}">${artFor(product, colorIndex)}</svg>`;
}

// Сцена для слайда «Готовые интерьеры», viewBox 0 0 1000 500
function sceneFor(set) {
  const [top, bottom] = set.tone;
  const gid = 'wall-' + set.id;
  const items = set.place.map(p => {
    const product = PRODUCTS.find(x => x.id === p.id);
    const colorIndex = (set.items.find(i => i[0] === p.id) || [0, 0])[1];
    const tx = p.cx - 200 * p.s, ty = p.floor - 258 * p.s;
    return `<g transform="translate(${tx} ${ty}) scale(${p.s})">${artFor(product, colorIndex)}</g>`;
  }).join('');
  return `<defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
      </linearGradient>
      <linearGradient id="${gid}-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#1c1410" stop-opacity=".62"/>
        <stop offset=".55" stop-color="#1c1410" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill="url(#${gid})"/>
    <rect y="400" width="1000" height="100" fill="${mix(bottom, -0.18)}"/>
    <polygon points="600,0 790,0 560,400 360,400" fill="#fff" opacity=".14"/>
    <polygon points="830,0 920,0 720,400 640,400" fill="#fff" opacity=".09"/>
    ${items}
    <rect width="1000" height="500" fill="url(#${gid}-shade)"/>`;
}
