// Build all 4 example pages at once
// Run: node build-example.js
// Opens generated pages in browser (Windows)

const { execSync } = require('child_process');
const path = require('path');

const scripts = [
  'page-hero.js',
  'page-split.js',
  'page-centered.js',
  'page-cards.js'
];

console.log('Building all example pages...\n');

scripts.forEach(script => {
  console.log(`Running ${script}...`);
  try {
    execSync(`node "${path.join(__dirname, script)}"`, { stdio: 'inherit' });
  } catch(e) {
    console.error(`  Failed: ${e.message}`);
  }
});

console.log('\nDone! Open the .html files in your browser to preview.');
console.log('\nGenerated files:');
scripts.forEach(s => {
  const html = s.replace('.js', '.html');
  console.log(`  examples/${html}`);
});

// Optional: auto-open in browser (Windows)
try {
  execSync(`start "" "${path.join(__dirname, 'page-hero.html')}"`, { stdio: 'ignore' });
} catch(e) {}
