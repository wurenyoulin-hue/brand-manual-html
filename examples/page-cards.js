// Example: Card grid page (Pattern D)
// 5 cards in a row — each with number, title, description
// Best for: ingredients, features, benefits, process steps
// Usage: node page-cards.js

const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Card Grid — Brand Manual Example</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Noto+Serif+SC:wght@300;400;500;600&display=swap');

:root {
  --bg-deep: #2D2A4A;
  --bg-light: #F5F0EB;
  --accent: #D4C5A9;
  --text-body: #5C5A7A;
  --text-muted: #8B7BA7;
  --gold-line: #C4A060;
}

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

body {
  width: 1920px; height: 1080px; overflow: hidden;
  font-family: 'Noto Serif SC', 'Cormorant Garamond', serif;
  -webkit-font-smoothing: antialiased;
}

.page {
  width: 100%; height: 100%;
  background: var(--bg-light);
  display: flex; flex-direction: column;
  justify-content: center;
  padding: 60px 100px;
}

/* Header row */
.header-row {
  display: flex; align-items: center; gap: 30px;
  margin-bottom: 60px; margin-left: 10px;
}
.header-row .section-number {
  font-family: 'Cormorant Garamond', serif;
  font-size: 14px; letter-spacing: 4px;
  color: var(--accent); text-transform: uppercase;
}
.header-row .gold-line {
  width: 50px; height: 2px;
  background: var(--gold-line);
}
.header-row .section-title {
  font-size: 32px; font-weight: 500;
  color: var(--bg-deep);
}

/* Card grid */
.cards {
  display: flex; gap: 30px;
  justify-content: center;
}

.card {
  flex: 1; max-width: 300px;
  background: white;
  border-radius: 4px;
  padding: 40px 30px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.05);
}

.card .card-num {
  font-size: 42px; font-weight: 600;
  color: var(--accent); opacity: 0.25;
  margin-bottom: 15px;
}

.card .card-title {
  font-size: 18px; font-weight: 600;
  color: var(--bg-deep);
  margin-bottom: 12px;
}

.card .card-desc {
  font-size: 13px; line-height: 1.7;
  color: var(--text-muted);
}
</style>
</head>
<body>
<div class="page">
  <div class="header-row">
    <div class="section-number">Key Ingredients</div>
    <div class="gold-line"></div>
    <div class="section-title">What's inside</div>
  </div>

  <div class="cards">
    <!-- Card 1 -->
    <div class="card">
      <div class="card-num">01</div>
      <div class="card-title">Ingredient Name</div>
      <div class="card-desc">Where it comes from and what it does. One to two sentences that feel substantive, not marketing-speak.</div>
    </div>

    <!-- Card 2 -->
    <div class="card">
      <div class="card-num">02</div>
      <div class="card-title">Ingredient Name</div>
      <div class="card-desc">Origin story or mechanism. Short, specific, make the reader feel they learned something.</div>
    </div>

    <!-- Card 3 -->
    <div class="card">
      <div class="card-num">03</div>
      <div class="card-title">Ingredient Name</div>
      <div class="card-desc">One key differentiator. What makes this ingredient special compared to common alternatives.</div>
    </div>

    <!-- Card 4 -->
    <div class="card">
      <div class="card-num">04</div>
      <div class="card-title">Ingredient Name</div>
      <div class="card-desc">Evidence or tradition behind it. Studies, history, anecdotal — be specific about the source.</div>
    </div>

    <!-- Card 5 -->
    <div class="card">
      <div class="card-num">05</div>
      <div class="card-title">Ingredient Name</div>
      <div class="card-desc">How it works with the others. Synergy or balance — connect the dots between ingredients.</div>
    </div>
  </div>
</div>
</body>
</html>`;

const outPath = path.join(__dirname, 'page-cards.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated:', outPath);
