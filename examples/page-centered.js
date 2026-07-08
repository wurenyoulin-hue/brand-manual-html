// Example: Centered text page (Pattern C)
// Solid dark background, vertically centered content
// Best for: brand philosophy, conclusion, manifesto pages
// Usage: node page-centered.js

const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Centered Page — Brand Manual Example</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Noto+Serif+SC:wght@300;400;500;600&display=swap');

:root {
  --bg-deep: #2D2A4A;
  --bg-light: #F5F0EB;
  --accent: #D4C5A9;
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
  background: var(--bg-deep);
  display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  text-align: center;
  padding: 120px 300px;
  color: var(--bg-light);
}

.quote-mark {
  font-family: 'Cormorant Garamond', serif;
  font-size: 120px; line-height: 0.5;
  color: var(--accent); opacity: 0.3;
  margin-bottom: 40px;
}

.headline {
  font-size: 36px; font-weight: 300; line-height: 1.5;
  max-width: 900px;
  margin-bottom: 40px;
}

.gold-line {
  width: 80px; height: 2px;
  background: var(--gold-line);
  margin-bottom: 40px;
}

.body {
  font-size: 16px; line-height: 2;
  max-width: 700px;
  opacity: 0.75;
}

.signature {
  font-family: 'Cormorant Garamond', serif;
  font-size: 18px; font-style: italic;
  color: var(--accent);
  margin-top: 60px;
}
</style>
</head>
<body>
<div class="page">
  <div class="quote-mark">&ldquo;</div>
  <div class="headline">
    Your brand manifesto or<br>signature statement goes here.
  </div>
  <div class="gold-line"></div>
  <div class="body">
    One or two paragraphs that capture the essence of what you believe.
    This is where you tell the reader what drives you, not what you sell.
    Keep it warm, keep it honest.
  </div>
  <div class="signature">— Your Brand Name</div>
</div>
</body>
</html>`;

const outPath = path.join(__dirname, 'page-centered.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated:', outPath);
