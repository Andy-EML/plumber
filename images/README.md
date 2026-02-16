# Images Directory

This folder contains all images for your EMD minisite.

## Required Images

Replace these placeholder files with your actual images:

### Logo
- **Filename:** `logo.png` or `logo.svg`
- **Recommended size:** 180x60px (3:1 aspect ratio)
- **Format:** PNG with transparent background or SVG
- **Max file size:** 50KB
- **Usage:** Header logo, footer
- **Update in:** `config.js` → `logo_url`

### Hero Background
- **Filename:** `hero-bg.jpg`
- **Recommended size:** 1920x1080px
- **Format:** JPG or WebP
- **Max file size:** 200KB (compress with TinyPNG)
- **Usage:** Hero section background
- **Alternative:** Use CSS gradient instead (edit `styles/main.css`)

### Open Graph / Social Media Image
- **Filename:** `og-image.jpg`
- **Required size:** 1200x630px (Facebook/LinkedIn standard)
- **Format:** JPG or PNG
- **Max file size:** 100KB
- **Usage:** Preview when sharing on social media
- **Content:** Include logo + tagline + website mockup

### Portfolio Examples (3 images)
- **Filenames:** `portfolio-1.jpg`, `portfolio-2.jpg`, `portfolio-3.jpg`
- **Recommended size:** 800x600px (4:3 aspect ratio)
- **Format:** JPG or WebP
- **Max file size:** 100KB each
- **Usage:** Portfolio grid section
- **Content:** Screenshots of websites you've built

### Favicon
- **Filename:** `favicon.png`
- **Required sizes:**
  - `favicon.png` - 32x32px
  - `apple-touch-icon.png` - 180x180px
- **Format:** PNG
- **Usage:** Browser tab icon
- **Tool:** Use [Favicon Generator](https://favicon.io/)

## Optional Images

### Service Icons (SVG)
- **Directory:** `service-icons/`
- **Format:** SVG (scalable, small file size)
- **Usage:** Replace inline SVGs in `index.html` if you want custom icons
- **Free resources:**
  - [Heroicons](https://heroicons.com/)
  - [Feather Icons](https://feathericons.com/)
  - [Lucide Icons](https://lucide.dev/)

## Image Optimization Tools

Before uploading images, optimize them to improve page speed:

1. **[TinyPNG](https://tinypng.com/)** - Compress PNG/JPG (free)
2. **[Squoosh](https://squoosh.app/)** - Convert to WebP, compress (free)
3. **[ImageOptim](https://imageoptim.com/)** - Mac app for batch optimization (free)
4. **[SVGOMG](https://jakearchibald.github.io/svgomg/)** - SVG optimization (free)

## WebP Format (Recommended)

For better performance, use WebP format with JPG fallback:

```html
<picture>
  <source srcset="hero-bg.webp" type="image/webp">
  <img src="hero-bg.jpg" alt="Hero background">
</picture>
```

## Stock Photo Resources (Free)

If you don't have custom images yet:

- **[Unsplash](https://unsplash.com/)** - High-quality free photos
- **[Pexels](https://www.pexels.com/)** - Free stock photos & videos
- **[Pixabay](https://pixabay.com/)** - Free images and vectors

**Search terms for plumber sites:**
- "plumber working"
- "plumbing tools"
- "modern bathroom"
- "professional tradesman"
- "home renovation"

## Image Checklist

Before going live, verify:

- [ ] All images are optimized (compressed)
- [ ] Images are properly sized (not oversized)
- [ ] File names are correct and match config.js
- [ ] Alt text is descriptive (for accessibility)
- [ ] Images load correctly on mobile
- [ ] OG image displays correctly when sharing URL

## Dimensions Quick Reference

| Image | Dimensions | Format | Max Size |
|-------|-----------|--------|----------|
| Logo | 180x60px | PNG/SVG | 50KB |
| Hero BG | 1920x1080px | JPG/WebP | 200KB |
| OG Image | 1200x630px | JPG | 100KB |
| Portfolio | 800x600px | JPG/WebP | 100KB |
| Favicon | 32x32px | PNG | 10KB |
| Apple Touch | 180x180px | PNG | 20KB |

---

**Tip:** Keep original high-res images in a separate folder (not in this repo) for future use.
