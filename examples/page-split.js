// Example: Split layout (Pattern B)
// 60/40 split — large image left, text column right
// Usage: node page-split.js

const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Split Page — Brand Manual Example</title>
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

.page { display: flex; width: 100%; height: 100%; }

/* Left: large image */
.image-side {
  flex: 0 0 60%; position: relative;
  background: var(--bg-deep);
  display: flex; align-items: center; justify-content: center;
}
.image-side img {
  width: 100%; height: 100%; object-fit: contain;
}
.image-placeholder {
  color: var(--accent); opacity: 0.3;
  font-size: 24px; text-align: center;
}

/* Right: text column */
.text-side {
  flex: 0 0 40%;
  display: flex; flex-direction: column;
  justify-content: center;
  padding: 100px 70px;
  background: var(--bg-light);
}

.kicker {
  font-size: 12px; letter-spacing: 4px;
  text-transform: uppercase; color: var(--accent);
  margin-bottom: 20px;
}

.title {
  font-size: 42px; font-weight: 500;
  color: var(--bg-deep); line-height: 1.3;
  margin-bottom: 25px;
}

.gold-line {
  width: 60px; height: 2px;
  background: var(--gold-line);
  margin-bottom: 30px;
}

.body {
  font-size: 16px; line-height: 1.9;
  color: var(--text-body);
  margin-bottom: 20px;
}

.footer-note {
  font-size: 13px; color: var(--text-muted);
  font-style: italic; margin-top: 10px;
}
</style>
</head>
<body>
<div class="page">
  <div class="image-side">
    <!-- Replace with your image: -->
    <img src="your-product-image.jpg" alt="Product image">
    <!-- Or show placeholder: -->
    <!-- <div class="image-placeholder">Your product image here<br>1920×1080 recommended</div> -->
  </div>
  <div class="text-side">
    <div class="kicker">Product Story</div>
    <div class="title">Where it comes from,<br>why we made it</div>
    <div class="gold-line"></div>
    <div class="body">
      Tell the origin story. Who founded it, what problem they saw,
      why existing solutions weren't good enough.
    </div>
    <div class="body">
      Describe the key insight or breakthrough. What makes this
      different from everything else on the market.
    </div>
    <div class="footer-note">Founder name · Year established</div>
  </div>
</div>
</body>
</html>`;

const outPath = path.join(__dirname, 'page-split.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated:', outPath);
