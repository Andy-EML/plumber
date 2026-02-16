# EMD Minisite Template

A professional, conversion-focused website template for Exact Match Domain (EMD) minisites targeting plumbing and trade web design services. Optimized for semantic SEO with comprehensive Schema.org markup, n8n webhook integration, and AI service cross-selling.

## 🎯 Purpose

This template enables rapid deployment of location-specific and niche-specific EMD sites to capture high-intent Google Search traffic. Each site can be deployed in **15-20 minutes** by simply updating configuration and images.

## ✨ Features

- **Semantic HTML5** structure with full accessibility
- **Comprehensive Schema.org markup** (Organization, LocalBusiness, Service, Product, FAQPage)
- **Mobile-first responsive design** (optimized for Core Web Vitals)
- **n8n webhook integration** for lead capture and automation
- **AI Service cross-selling** (Antek Automation AI Receptionist)
- **Zero dependencies** (vanilla JavaScript, no frameworks)
- **SEO-optimized** with Open Graph and Twitter Card meta tags
- **Conversion-focused** design with trust badges and social proof

## 📦 What's Included

```
emd-minisite-template/
├── index.html              # Main HTML template with Schema.org markup
├── config.js.example       # Configuration template (copy to config.js)
├── privacy.html            # UK GDPR compliant privacy policy (auto-populates from config)
├── terms.html              # Business terms and conditions (auto-populates from config)
├── robots.txt              # Search engine crawling rules (template - run generator)
├── sitemap.xml             # XML sitemap for search engines (template - run generator)
├── llms.txt                # AI/LLM discoverability file (template - run generator)
├── styles/
│   └── main.css           # Responsive CSS (mobile-first, no framework)
├── scripts/
│   ├── form-handler.js    # Webhook form submission handler
│   └── generate-seo-files.js  # Auto-generates robots.txt, sitemap.xml, llms.txt
├── images/                # Placeholder for images
│   ├── hero-bg.jpg        # Hero section background
│   ├── logo.png           # Company logo (180x60px recommended)
│   ├── og-image.jpg       # Open Graph image (1200x630px)
│   ├── portfolio-1.jpg    # Portfolio example images
│   ├── portfolio-2.jpg
│   └── portfolio-3.jpg
└── README.md              # This file
```

## 🚀 Quick Start (Deploy Your First Site in 15 Minutes)

### Step 1: Clone This Repository

If using as GitHub template:
```bash
# Use GitHub's "Use this template" button or:
git clone https://github.com/yourusername/emd-minisite-template.git plumberwebdesignportsmouth
cd plumberwebdesignportsmouth
```

If copying locally:
```bash
# Copy entire folder
cp -r emd-minisite-template plumberwebdesignportsmouth
cd plumberwebdesignportsmouth
```

### Step 2: Configure Your Site

1. **Copy configuration template:**
   ```bash
   cp config.js.example config.js
   ```

2. **Edit `config.js`** with your site-specific details:
   ```javascript
   const SITE_CONFIG = {
       site_id: "plumber-portsmouth",
       domain: "plumberwebdesignportsmouth.co.uk",
       site_name: "Plumber Web Design Portsmouth",
       // ... update all 30+ fields
   };
   ```

   **Critical fields to update:**
   - `site_id` - Unique identifier
   - `domain` - Your EMD domain name
   - `site_name`, `tagline`, `meta_description` - SEO content
   - `phone`, `email` - Contact details
   - `city`, `county`, `latitude`, `longitude` - Location (if applicable)
   - `webhook_url` - Your n8n webhook endpoint
   - `primary_color`, `secondary_color` - Brand colors

### Step 3: Generate SEO Files

After configuring `config.js`, generate your SEO files:

```bash
node scripts/generate-seo-files.js
```

This will create/update:
- `robots.txt` - Search engine crawling instructions
- `sitemap.xml` - XML sitemap with your domain
- `llms.txt` - AI assistant discoverability file

All files are auto-populated from your config.js settings.

### Step 4: Add Your Images

Replace placeholder images in the `images/` folder:

| File | Size | Purpose |
|------|------|---------|
| `logo.png` | 180x60px | Header logo |
| `hero-bg.jpg` | 1920x1080px | Hero background |
| `og-image.jpg` | 1200x630px | Social media preview |
| `portfolio-1.jpg` | 800x600px | Portfolio example |
| `portfolio-2.jpg` | 800x600px | Portfolio example |
| `portfolio-3.jpg` | 800x600px | Portfolio example |

**Tip:** Use optimized images (WebP format recommended) to improve page speed.

### Step 4: Deploy to Netlify/Vercel

#### Option A: Deploy to Netlify

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portsmouth plumber site"
   git remote add origin https://github.com/yourusername/plumberwebdesignportsmouth.git
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Build settings: **None needed** (static HTML)
   - Click "Deploy site"

3. **Configure custom domain:**
   - In Netlify: Site settings → Domain management
   - Add custom domain: `plumberwebdesignportsmouth.co.uk`
   - Update DNS records at your domain registrar:
     ```
     Type: CNAME
     Name: www
     Value: [your-site].netlify.app

     Type: A
     Name: @
     Value: 75.2.60.5
     ```
   - Enable HTTPS (automatic via Let's Encrypt)

#### Option B: Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Configure custom domain in Vercel dashboard.

### Step 5: Set Up n8n Webhook Workflow

1. **Create n8n workflow:**
   - Webhook trigger (POST)
   - Extract data from `site_source` and `service_interest` fields
   - Route to appropriate CRM/email system
   - Send auto-responder email via SendGrid
   - Notify sales team

2. **Copy webhook URL to `config.js`:**
   ```javascript
   webhook_url: "https://n8n.yourdomain.com/webhook/emd-contact-form"
   ```

3. **Test form submission** on live site

### Step 6: Submit to Google Search Console

1. Add property in [Google Search Console](https://search.google.com/search-console)
2. Verify domain ownership (DNS TXT record)
3. Submit sitemap: `https://yourdomain.co.uk/sitemap.xml` (if generated)
4. Request indexing for homepage

---

## 📊 Recommended EMD Domains (Based on GSC Analysis)

### Tier 1 - Geographic EMDs (High Priority)

| Domain | Search Impressions | Position | Opportunity |
|--------|-------------------|----------|-------------|
| `plumberwebdesignportsmouth.co.uk` | 250 | 3.95 | **Immediate win** - Page 1 |
| `plumberwebdesignmanchester.co.uk` | 226 | 3.58 | **Immediate win** - Top 5 |
| `plumberwebdesignliverpool.co.uk` | 71 | 4.54 | **Quick win** - Page 1 |
| `plumberwebdesignbirmingham.co.uk` | 32 | 9.97 | Close to page 1 |

### Tier 2 - Generic EMDs (High Volume)

| Domain | Search Impressions | Position | Opportunity |
|--------|-------------------|----------|-------------|
| `websitedesignforplumbers.co.uk` | 902 | 21.23 | **Highest volume** |
| `plumberswebsitedesign.co.uk` | 772 | 17.45 | High volume |
| `websitesforplumbers.co.uk` | 697 | 21.58 | High volume |

### Tier 3 - Niche Expansion EMDs

| Domain | Search Impressions | Position | Opportunity |
|--------|-------------------|----------|-------------|
| `gasengineerwebdesign.co.uk` | 104 | 11.54 | Related niche |
| `heatingengineerwebdesign.co.uk` | 67 | 10.06 | **Already converting** |

---

## 🔧 Customization Guide

### Changing Colors

Edit `config.js`:
```javascript
primary_color: "#2563eb",    // Main brand color
secondary_color: "#1e40af",  // Hover/accent color
```

Or override CSS variables in `styles/main.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #1e40af;
}
```

### Editing Content

All text content is in `index.html`. Search for these sections:

- **Hero headline:** `<h1 class="hero-title">`
- **Hero subtitle:** `<p class="hero-subtitle">`
- **Service cards:** `<div class="service-card">`
- **Testimonials:** `<div class="testimonial-card">`
- **FAQ items:** `<div class="faq-item">`

### Adding/Removing Sections

To hide AI Services section:
```javascript
// In config.js
show_ai_services: false
```

To hide testimonials or portfolio:
```javascript
testimonials_enabled: false
portfolio_enabled: false
```

### Customizing Form Fields

Edit form in `index.html` (line ~450):
```html
<div class="form-group">
    <label for="your-field">Your Label *</label>
    <input type="text" id="your-field" name="your-field" required>
</div>
```

Update `scripts/form-handler.js` to include new field in webhook payload.

---

## 🎨 Design Patterns

### Color Schemes by Niche

```javascript
// Plumbing (Blue - trust, reliability)
primary_color: "#2563eb"
secondary_color: "#1e40af"

// Gas/Heating (Red - warmth, energy)
primary_color: "#dc2626"
secondary_color: "#991b1b"

// Electricians (Yellow/Orange - energy, safety)
primary_color: "#f59e0b"
secondary_color: "#d97706"

// General Trades (Green - growth, trust)
primary_color: "#10b981"
secondary_color: "#059669"
```

### Logo Placement

- **Recommended size:** 180x60px (3:1 aspect ratio)
- **Format:** PNG with transparent background or SVG
- **File path:** `images/logo.png`
- **Update in:** `config.js` → `logo_url`

---

## 📈 SEO Optimization Checklist

### Before Launch

- [ ] Update all meta tags (title, description, keywords)
- [ ] Set unique `site_id` in `config.js`
- [ ] Verify Schema.org markup with [Google Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Test mobile-friendliness with [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [ ] Check page speed with [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Optimize images (compress, use WebP if supported)
- [ ] Add `robots.txt` and `sitemap.xml` (optional)

### After Launch

- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Set up Google Analytics 4
- [ ] Install Facebook Pixel (optional)
- [ ] Monitor rankings for target keywords
- [ ] Test contact form submission
- [ ] Verify webhook receives data in n8n

---

## 🔗 n8n Webhook Integration

### Expected Webhook Payload

The contact form sends this JSON structure to your n8n webhook:

```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "phone": "07123456789",
  "business_name": "Smith Plumbing Ltd",
  "location": "Portsmouth",
  "service_interest": "Website Design",
  "message": "I need a new website for my plumbing business",
  "site_source": "plumber-portsmouth",
  "domain": "plumberwebdesignportsmouth.co.uk",
  "site_name": "Plumber Web Design Portsmouth",
  "city": "Portsmouth",
  "county": "Hampshire",
  "timestamp": "2025-02-16T10:30:00Z",
  "user_agent": "Mozilla/5.0...",
  "referrer": "https://google.com/...",
  "page_url": "https://plumberwebdesignportsmouth.co.uk/",
  "screen_resolution": "1920x1080",
  "viewport_size": "1440x900",
  "language": "en-GB",
  "timezone": "Europe/London"
}
```

### n8n Workflow Example

```
1. Webhook Trigger (POST)
   ↓
2. Switch Node (route by service_interest)
   ├─→ "AI Receptionist" → Route to Antek Automation CRM
   └─→ Other services → Route to Elmdale CRM
   ↓
3. Function Node (enrich data, assign salesperson)
   ↓
4. Parallel HTTP Requests:
   ├─→ SendGrid: Auto-responder to lead
   ├─→ SendGrid: Sales team notification
   ├─→ Google Sheets: Log lead
   └─→ Slack: Alert sales channel
   ↓
5. Wait 48 hours → Follow-up email (if no response)
```

### Testing Webhook

Use curl to test your webhook:

```bash
curl -X POST https://n8n.yourdomain.com/webhook/emd-contact-form \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "07123456789",
    "service_interest": "Website Design",
    "site_source": "test-site",
    "timestamp": "2025-02-16T10:00:00Z"
  }'
```

---

## 🧪 Testing Checklist

### Before Going Live

- [ ] Test form submission (successful)
- [ ] Test form submission (error handling)
- [ ] Verify n8n webhook receives data
- [ ] Check auto-responder email is sent
- [ ] Verify sales team notification email
- [ ] Test on mobile devices (iOS Safari, Android Chrome)
- [ ] Test on desktop browsers (Chrome, Firefox, Safari, Edge)
- [ ] Validate HTML with [W3C Validator](https://validator.w3.org/)
- [ ] Check accessibility with Lighthouse (90+ score)
- [ ] Test all internal links work
- [ ] Verify phone/email links work on mobile
- [ ] Check FAQ accordion functionality
- [ ] Test mobile menu toggle

---

## 📱 Browser Support

- **Chrome:** Latest 2 versions ✅
- **Firefox:** Latest 2 versions ✅
- **Safari:** Latest 2 versions ✅
- **Edge:** Latest 2 versions ✅
- **Mobile Safari (iOS):** iOS 13+ ✅
- **Chrome for Android:** Latest version ✅

---

## ⚡ Performance Optimization

### Image Optimization

Use [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/) to compress images:

```bash
# Recommended image sizes
logo.png:           180x60px,  <50KB
hero-bg.jpg:        1920x1080, <200KB (consider WebP)
og-image.jpg:       1200x630,  <100KB
portfolio-*.jpg:    800x600,   <100KB each
```

### Core Web Vitals Targets

- **LCP (Largest Contentful Paint):** <2.5s ✅
- **FID (First Input Delay):** <100ms ✅
- **CLS (Cumulative Layout Shift):** <0.1 ✅

### Optimization Tips

1. **Enable Gzip/Brotli compression** on server
2. **Use CDN** for static assets (Netlify/Vercel does this automatically)
3. **Lazy load images** (already implemented via `loading="lazy"`)
4. **Minimize CSS/JS** for production (optional)
5. **Use WebP images** with fallback to JPG

---

## 🔐 Security Best Practices

1. **Never commit `config.js`** to version control:
   ```bash
   # Add to .gitignore
   echo "config.js" >> .gitignore
   ```

2. **Use HTTPS** (mandatory - enabled by default on Netlify/Vercel)

3. **Validate form inputs** on both client and server (n8n workflow)

4. **Rate limit webhook** in n8n to prevent spam

5. **Sanitize user input** before storing in database/CRM

---

## 📊 Analytics & Tracking

### Google Analytics 4

Add to `config.js`:
```javascript
ga4_measurement_id: "G-XXXXXXXXXX"
```

Then add to `index.html` `<head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Facebook Pixel

Add to `config.js`:
```javascript
facebook_pixel_id: "1234567890"
```

Form submissions automatically fire `Lead` event (see `form-handler.js`).

---

## 🆘 Troubleshooting

### Form submission fails

1. Check browser console for JavaScript errors
2. Verify `SITE_CONFIG` is loaded (check console)
3. Test webhook URL with curl
4. Check n8n workflow is active
5. Verify CORS settings on webhook (should allow cross-origin)

### Schema markup errors

1. Test with [Google Rich Results Test](https://search.google.com/test/rich-results)
2. Verify `config.js` values are properly set (no empty strings for required fields)
3. Check JSON-LD script in browser inspector

### Images not loading

1. Verify image files exist in `images/` folder
2. Check file paths in `config.js` (relative to root)
3. Check image file extensions match (case-sensitive on Linux)

### Mobile menu not working

1. Check JavaScript console for errors
2. Verify `form-handler.js` is loaded
3. Test on actual mobile device (not just browser DevTools)

---

## 📞 Support & Contact

- **Template Creator:** Elmdale IT Services
- **AI Services:** Antek Automation ([antekautomation.com](https://antekautomation.com))
- **GitHub Issues:** [Create an issue](https://github.com/yourusername/emd-minisite-template/issues)

---

## 📝 License

This template is proprietary to Elmdale IT Services. Unauthorized distribution is prohibited.

---

## 🚀 Deployment Checklist

Use this checklist for each new EMD site:

- [ ] Clone template repository
- [ ] Copy `config.js.example` to `config.js`
- [ ] Update all 30+ config values
- [ ] Replace all images in `images/` folder
- [ ] Test locally (open `index.html` in browser)
- [ ] Commit to Git and push to GitHub
- [ ] Deploy to Netlify/Vercel
- [ ] Configure custom domain DNS
- [ ] Enable HTTPS (automatic)
- [ ] Test form submission → verify webhook works
- [ ] Submit to Google Search Console
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit
- [ ] Monitor rankings for target keywords

**Estimated time per site:** 15-20 minutes ⏱️

---

## 🎯 Success Metrics (Measure After 30 Days)

- **Search impressions:** +10% increase
- **CTR:** 2-5% for top 5 positions
- **Form submissions:** 2-5 enquiries/month per site
- **Position improvement:** Move from page 2-3 to page 1
- **AI Receptionist cross-sell:** 10-15% of web design enquiries

---

**Built with ❤️ for rapid EMD deployment**
