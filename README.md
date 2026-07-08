# Brand Manual HTML Generator

> Generate premium multi-page brand manuals as HTML pages — one script per page, iterable independently, exportable as PDF.

## What is this?

A workflow + template system for creating beautiful brand/product manuals using HTML + CSS. Designed for designers, brand strategists, and freelancers who need to deliver polished brand presentations quickly, with minimal back-and-forth with clients.

**16:9 horizontal layout** → screenshot/PDF export ready.

## Who is this for?

- Freelance brand strategists & copywriters
- Designers who want code-based layout (faster than Figma for multi-page iteration)
- Small agencies delivering brand manuals to clients
- Anyone who's tired of "change this one thing → re-export all pages"

## Why HTML instead of Figma/PPT?

| | HTML | Figma/PPT |
|---|---|---|
| Change one page | Re-run 1 script | Re-export everything |
| Version control | Git-friendly | Binary files |
| Client iteration | Edit text in file | Re-open, re-edit, re-export |
| Image swaps | Change 1 filename | Re-place, re-crop |
| Batch screenshots | `node screenshot-all.js` | Manual export |
| Cost | Free | $$$ |

## Quick Start

```bash
# Generate one page
node examples/page-hero.js
# Open in browser, screenshot → paste into your presentation

# Generate all pages
node examples/build-all.js
```

## Page Patterns

| Pattern | Layout | Best for |
|---------|--------|----------|
| Hero | Full BG + text overlay | Covers, section openers |
| Split | 60/40 image+text | Product intros, founder stories |
| Centered | Solid color + centered text | Philosophy, conclusions |
| Cards | Grid of cards (3-6) | Ingredients, features, benefits |
| Gallery | Image grid + labels | Product range, process steps |

## Color Systems (ready to copy-paste)

### Premium European
Purple + gold + cream. Works for beauty, skincare, luxury goods.

### Clean Japanese  
Rice paper + ink + muted pink. Works for minimalist, lifestyle, wellness brands.

### Modern Luxury
Black + white + rose gold. Works for fashion, tech, architecture.

All in `SKILL.md` with full CSS variable sets.

## Workflow

```
1. Write all copy first (markdown)
   ↓
2. Choose color system + font pair
   ↓
3. Generate pages (one script per page)
   ↓
4. Client feedback → edit only that page's script
   ↓
5. Merge → screenshot → PDF
   ↓
6. Archive scripts, clean previews
```

## What's included

```
brand-manual-html/
├── README.md           # You are here
├── SKILL.md            # Full workflow guide
├── LICENSE             # MIT
├── examples/           # Ready-to-run page templates
│   ├── page-hero.js        # Full background + overlay
│   ├── page-split.js       # 60/40 image-text split
│   ├── page-centered.js    # Solid background, centered text
│   ├── page-cards.js       # Card grid (5 cards)
│   └── build-example.js    # Generates all 4 example pages
└── styles/
    └── patterns.css     # Reusable CSS patterns
```

## Example Output

Running `node examples/build-example.js` produces 4 HTML pages, each a 16:9 slide:

1. **Hero page** — deep purple background with gold-accented title
2. **Split page** — product image on left, description on right  
3. **Centered page** — brand philosophy in the middle of a dark canvas
4. **Card page** — 5 ingredient/feature cards in a grid

## Technical Notes

- **Windows users**: Always use Node.js `fs.writeFileSync(path, content, 'utf8')` for Chinese text. PowerShell's `Set-Content` uses GBK encoding and will corrupt UTF-8.
- **Images**: Default to `object-fit: contain` to preserve full image. Switch to `cover` only for background/atmosphere shots.
- **Fonts**: Uses Google Fonts (Noto Serif SC + Cormorant Garamond). Add `@import` at top of each page's `<style>` block.

## License

MIT — use it, modify it, sell work made with it. Attribution appreciated but not required.
