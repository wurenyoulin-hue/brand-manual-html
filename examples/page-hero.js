// Example: Hero page (Pattern A)
// Full-screen background image + gradient overlay + text
// Usage: node page-hero.js

const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Hero Page — Brand Manual Example</title>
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
  position: relative; width: 100%; height: 100%;
  background: var(--bg-deep);
}

.bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg,
    rgba(45,42,74,0.92) 0%,
    rgba(45,42,74,0.4) 100%);
}

.content {
  position: relative; z-index: 2;
  display: flex; flex-direction: column;
  justify-content: center;
  height: 100%;
  padding: 0 160px;
  color: var(--bg-light);
}

.brand-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 18px; letter-spacing: 6px;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 60px;
}

.title {
  font-size: 72px; font-weight: 300; line-height: 1.15;
  margin-bottom: 30px;
}

.subtitle {
  font-size: 28px; font-weight: 300;
  color: var(--accent);
  margin-bottom: 50px;
}

.gold-line {
  width: 100px; height: 2px;
  background: var(--gold-line);
  margin-bottom: 50px;
}

.desc {
  font-size: 18px; line-height: 1.9;
  max-width: 680px;
  opacity: 0.85;
}

/* Replace these with your own background image */
/* .bg-img { position: absolute; inset: 0; }
   .bg-img img { width: 100%; height: 100%; object-fit: cover; } */
</style>
</head>
<body>
<div class="page">
  <!-- Add your background image here:
  <div class="bg-img"><img src="your-hero-image.jpg" alt=""></div> -->
  <div class="bg"></div>
  <div class="content">
    <div class="brand-name">Your Brand</div>
    <div class="title">Your big headline<br>goes right here</div>
    <div class="subtitle">A compelling one-line subhead</div>
    <div class="gold-line"></div>
    <div class="desc">
      Your supporting paragraph. Explain the brand philosophy, product story,
      or core value proposition. Keep it concise — let the headline carry the weight.
    </div>
  </div>
</div>
</body>
</html>`;

const outPath = path.join(__dirname, 'page-hero.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated:', outPath);
