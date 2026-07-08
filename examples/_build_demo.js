// Build complete brand manual demo with responsive layout + color themes
// Usage: node _build_demo.js
// Output: examples/output/brand-manual-demo.html

const fs = require('fs');
const path = require('path');

const themes = {
  warmth: { name: '温暖金棕', bg: '#F5F0E8', dark: '#2C2416', accent: '#C8A45C', text: '#3A3028', light: '#FFF9F0', muted: '#8A7A65' },
  deepsea: { name: '深海蓝', bg: '#F2F5F8', dark: '#1A2A3E', accent: '#5B9EBD', text: '#2C3E50', light: '#EEF4F9', muted: '#7A8FA0' },
  forest: { name: '林间绿', bg: '#F4F6F2', dark: '#1E2D1E', accent: '#7A9B6A', text: '#2D3A2A', light: '#F0F4EC', muted: '#7A8A72' },
  magazine: { name: '杂志风', bg: '#F8F5F0', dark: '#1C1C1C', accent: '#C73E3A', text: '#2A2A2A', light: '#FDFBF7', muted: '#8C8C8C' },
  grape: { name: '梦幻酸甜葡萄紫', bg: '#E0D1E6', dark: '#3D274A', accent: '#7C5E8A', text: '#2D1A3A', light: '#EEE5F2', muted: '#5B7B6E' },
  custom: { name: '红棕×蓝', bg: '#FEF9F2', dark: '#70191D', accent: '#D1601F', text: '#2C1A1C', light: '#FDF7ED', muted: '#5686BB', accent2: '#970A12', gold: '#FECD6D' },
};

const theme = themes.warmth;

const pages = [
  {
    id: 'cover',
    type: 'hero',
    dark: true,
    title: 'BRAND',
    subtitle: 'ELEVATION',
    tag: '品牌手册 · BRAND MANUAL',
    body: '',
    bgColor: theme.dark,
    accent: theme.accent,
  },
  {
    id: 'story',
    type: 'split',
    kicker: '01 — 品牌故事',
    title: '我们相信，<br>好的品牌始于<br>一个真实的念头。',
    body: '从一间小工作室出发，我们用了三年时间，只为回答一个问题：什么样的品牌能让陌生人停下来多看三秒？<br><br>不是最响亮的，是最自然的。不是最复杂的，是最准确的。',
    bgColor: theme.bg,
    dark: false,
    rightBg: theme.accent,
    textColor: theme.text,
    accent: theme.accent,
  },
  {
    id: 'philosophy',
    type: 'centered',
    kicker: '02 — 设计哲学',
    title: 'Less,<br>But Better.',
    body: '去掉一切可以去掉的，留下的每一个字、每一块色、每一处留白，都必须有它的理由。',
    bgColor: theme.light,
    dark: false,
    textColor: theme.text,
    accent: theme.accent,
  },
  {
    id: 'services',
    type: 'cards',
    kicker: '03 — 服务内容',
    title: '从策略到视觉，<br>一个团队跟到底。',
    cards: [
      { title: '品牌策略', desc: '定位、命名、核心信息，找到那条只有你能讲的线。' },
      { title: '视觉设计', desc: 'Logo、配色、字体、版式——让策略落地为可触摸的感受。' },
      { title: '内容策划', desc: '品牌手册、社交媒体、产品文案——每个触点都保持统一语调。' },
    ],
    bgColor: theme.bg,
    textColor: theme.text,
    cardBg: '#FFFFFF',
    accent: theme.accent,
  },
  {
    id: 'contact',
    type: 'contact',
    dark: true,
    kicker: '04 — 找到我们',
    title: '让品牌成为<br>它本该成为的样子',
    body: 'hello@brandelevation.com',
    tag: '',
    bgColor: theme.dark,
    accent: theme.accent,
  },
];

function buildPage(p) {
  const c = theme;
  const isDark = p.dark;
  const textCol = isDark ? '#FFFFFF' : (p.textColor || c.text);
  const mutedCol = isDark ? 'rgba(255,255,255,0.55)' : c.muted;

  let cardHTML = '';
  if (p.cards) {
    cardHTML = `<div class="card-grid">
  ${p.cards.map(card => `
  <div class="card">
    <div class="card-accent"></div>
    <h3>${card.title}</h3>
    <p>${card.desc}</p>
  </div>`).join('')}
</div>`;
  }

  let kHTML = p.kicker ? `<p class="kicker">${p.kicker}</p>` : '';
  let tagHTML = p.tag ? `<p class="tag">${p.tag}</p>` : '';
  let bodyHTML = p.body ? `<p class="body-text">${p.body}</p>` : '';

  let layoutHTML;
  if (p.type === 'hero') {
    layoutHTML = `<div class="hero-content">${tagHTML}<h1>${p.title}${p.subtitle ? '<br>' + p.subtitle : ''}</h1>${bodyHTML}</div>`;
  } else if (p.type === 'contact') {
    layoutHTML = `<div class="hero-content contact-end"><span class="end-quote">「</span>${kHTML}<h1>${p.title}</h1>${bodyHTML}</div>`;
  } else if (p.type === 'split') {
    layoutHTML = `<div class="split-left"><div class="split-inner">${kHTML}<h2>${p.title}</h2>${bodyHTML}</div></div><div class="split-right"></div>`;
  } else if (p.type === 'centered') {
    layoutHTML = `<div class="centered-inner">${kHTML}<h2>${p.title}</h2>${bodyHTML}</div>`;
  } else if (p.type === 'cards') {
    layoutHTML = `<div class="cards-inner">${kHTML}<h2>${p.title}</h2>${cardHTML}</div>`;
  }

  // Split page accent bar
  let rightStyle = '';
  if (p.type === 'split') {
    const rb = p.rightBg || c.accent2 || c.accent;
    rightStyle = ` style="background:${rb};"`;
  }

  // Extra theme vars for custom themes with more colors
  let extraVars = '';
  if (c.accent2) extraVars += `--accent2:${c.accent2};`;
  if (c.gold) extraVars += `--gold:${c.gold};`;

  return `<section class="page ${isDark ? 'dark' : 'light'}" id="${p.id}" style="background:${p.bgColor}; color:${textCol}; --accent:${p.accent}; --muted:${mutedCol};${extraVars}${isDark ? '' : ' --text:' + textCol + ';'}">
${layoutHTML.replace('class="split-right"', `class="split-right"${rightStyle}`)}
</section>`;
}

const colorSwatches = Object.entries(themes).map(([key, t]) =>
  `<label class="swatch" title="${t.name}" onclick="setTheme('${key}')"><span style="background:${t.accent}"></span></label>`
).join('\n');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Brand Manual Demo</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Noto+Serif+SC:wght@200;300;400;500;600;700&display=swap');

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; scroll-snap-type: y mandatory; }

body {
  font-family: 'Noto Serif SC', 'Cormorant Garamond', serif;
  -webkit-font-smoothing: antialiased;
  background: #111;
}

.page {
  width: 100vw;
  height: 100vh;
  scroll-snap-align: start;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

/* === HERO === */
.hero-content {
  text-align: center;
  padding: clamp(2rem, 6vw, 8rem);
}
.tag {
  font-size: clamp(0.7rem, 1vw, 0.9rem);
  letter-spacing: 0.4em;
  text-transform: uppercase;
  opacity: 0.5;
  margin-bottom: clamp(1.5rem, 3vh, 3rem);
}
.hero-content h1 {
  font-size: clamp(3rem, 7vw, 8rem);
  font-weight: 200;
  line-height: 1.05;
  letter-spacing: 0.03em;
}
.hero-content .body-text {
  margin-top: clamp(1.5rem, 3vh, 3rem);
  font-size: clamp(0.8rem, 1.2vw, 1rem);
  opacity: 0.5;
  letter-spacing: 0.15em;
}

/* === CONTACT END QUOTE === */
.contact-end { position: relative; }
.end-quote {
  position: absolute;
  top: -0.35em;
  left: -0.15em;
  font-size: clamp(8rem, 18vw, 20rem);
  font-weight: 100;
  line-height: 1;
  opacity: 0.08;
  pointer-events: none;
  color: var(--gold, var(--accent));
  font-family: 'Cormorant Garamond', 'Noto Serif SC', serif;
}

/* === SPLIT === */
.split-left {
  flex: 0 0 52%;
  display: flex;
  align-items: center;
  padding: clamp(3rem, 8vw, 10rem);
}
.split-right {
  flex: 0 0 48%;
  height: 100%;
}
.split-inner { max-width: 560px; }
.split-inner h2 {
  font-size: clamp(1.8rem, 3.5vw, 3.2rem);
  font-weight: 300;
  line-height: 1.35;
  margin-top: clamp(0.8rem, 2vh, 1.5rem);
}

/* === CENTERED === */
.centered-inner {
  text-align: center;
  max-width: 700px;
  padding: clamp(2rem, 6vw, 6rem);
}
.centered-inner h2 {
  font-size: clamp(2.2rem, 4.5vw, 4rem);
  font-weight: 200;
  line-height: 1.15;
  margin-top: clamp(0.8rem, 2vh, 1.5rem);
}

/* === CARDS === */
.cards-inner {
  max-width: 1000px;
  padding: clamp(2rem, 6vw, 6rem);
}
.cards-inner h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.8rem);
  font-weight: 300;
  line-height: 1.3;
  margin-top: clamp(0.6rem, 1.5vh, 1rem);
  margin-bottom: clamp(2rem, 5vh, 3.5rem);
}
.card-grid {
  display: flex;
  gap: clamp(1rem, 2.5vw, 2.5rem);
}
.card {
  flex: 1;
  background: #fff;
  padding: clamp(1.8rem, 3.5vw, 3rem);
  box-shadow: 0 4px 24px rgba(0,0,0,0.04);
}
.card-accent {
  width: clamp(24px, 3vw, 36px);
  height: 2px;
  background: var(--accent2, var(--accent, #C4A060));
  margin-bottom: clamp(1.2rem, 2.5vh, 2rem);
}
.card h3 {
  font-size: clamp(1rem, 1.6vw, 1.3rem);
  font-weight: 500;
  color: inherit;
  margin-bottom: 0.6em;
}
.card p {
  font-size: clamp(0.8rem, 1.1vw, 0.95rem);
  line-height: 1.7;
  opacity: 0.7;
}

/* === SHARED === */
.kicker {
  font-size: clamp(0.7rem, 0.95vw, 0.85rem);
  letter-spacing: 0.25em;
  text-transform: uppercase;
  opacity: 0.45;
}
.body-text {
  font-size: clamp(0.85rem, 1.15vw, 1rem);
  line-height: 1.85;
  opacity: 0.75;
  margin-top: clamp(0.8rem, 2vh, 1.5rem);
  max-width: 520px;
}
.split-inner .body-text { opacity: 0.65; }

/* Decorative line */
.page::after {
  content: '';
  position: absolute;
  bottom: clamp(1.5rem, 3vh, 2.5rem);
  left: 50%;
  transform: translateX(-50%);
  width: clamp(30px, 4vw, 50px);
  height: 1px;
  background: var(--accent, #C4A060);
}

/* === THEME SWITCHER === */
.theme-switcher {
  position: fixed;
  top: clamp(1rem, 2.5vh, 2rem);
  right: clamp(1rem, 2.5vw, 2rem);
  z-index: 999;
  display: flex;
  gap: 0.6rem;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(12px);
  padding: 0.5rem 0.8rem;
  border-radius: 100px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.swatch {
  cursor: pointer;
  width: clamp(18px, 2vw, 22px);
  height: clamp(18px, 2vw, 22px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid transparent;
  transition: border-color 0.2s;
}
.swatch:hover, .swatch.active { border-color: #999; }
.swatch span {
  width: clamp(10px, 1.2vw, 14px);
  height: clamp(10px, 1.2vw, 14px);
  border-radius: 50%;
  display: block;
}

/* === RESPONSIVE === */
@media (max-width: 768px) {
  .split-left { flex: 0 0 100%; padding: clamp(2rem, 8vw, 4rem); }
  .split-right { display: none; }
  .card-grid { flex-direction: column; }
  .hero-content h1 { font-size: clamp(2rem, 8vw, 3.5rem); }
}
</style>
</head>
<body>
<div class="theme-switcher">${colorSwatches}</div>
${pages.map(p => buildPage(p)).join('\n')}

<script>
const themesData = ${JSON.stringify(themes)};
function setTheme(key) {
  const t = themesData[key];
  if (!t) return;
  const sections = document.querySelectorAll('section.page');
  const isDark = [true, false, false, false, true];
  sections.forEach((s, i) => {
    const d = isDark[i];
    s.style.background = d ? t.dark : (i === 2 ? t.light : t.bg);
    s.style.color = d ? '#fff' : t.text;
    s.style.setProperty('--accent', t.accent);
    s.style.setProperty('--muted', d ? 'rgba(255,255,255,0.55)' : t.muted);
    if (t.accent2) s.style.setProperty('--accent2', t.accent2);
    if (t.gold) s.style.setProperty('--gold', t.gold);
  });
  // Update split right bg
  const splitRight = document.querySelector('.split-right');
  if (splitRight) splitRight.style.background = t.accent2 || t.accent;
  // Update swatches
  document.querySelectorAll('.swatch').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.swatch')[Object.keys(themesData).indexOf(key)]?.classList.add('active');
}
// Init active swatch
document.querySelectorAll('.swatch')[0]?.classList.add('active');
</script>
</body>
</html>`;

const outDir = path.join(__dirname, 'output');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'brand-manual-demo.html');
fs.writeFileSync(outPath, html, 'utf8');

console.log('Generated:', outPath);
console.log('Pages:', pages.length);
console.log('Themes:', Object.keys(themes).length, Object.values(themes).map(t => t.name).join(', '));
console.log('\nOpen: http://localhost:3333/brand-manual-demo.html');
