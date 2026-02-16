# 🚀 Deployment Guide

This guide walks you through deploying a new EMD minisite from start to finish.

## Prerequisites

- [ ] Domain registered (e.g., `plumberwebdesignportsmouth.co.uk`)
- [ ] GitHub account (for version control)
- [ ] Netlify or Vercel account (for hosting)
- [ ] n8n instance running (for webhook)
- [ ] Images prepared (logo, portfolio examples)

## Time Required

**Total:** 15-20 minutes per site

---

## Step-by-Step Deployment

### 1. Clone Template (2 minutes)

```bash
# Navigate to your projects folder
cd ~/projects

# Clone template
cp -r emd-minisite-template plumberwebdesignportsmouth

# Navigate to new site
cd plumberwebdesignportsmouth
```

### 2. Configure Site (5 minutes)

```bash
# Copy config template
cp config.js.example config.js

# Edit configuration
# Use your preferred editor (VS Code, Sublime, nano, etc.)
code config.js  # or: nano config.js
```

**Update these critical fields in `config.js`:**

```javascript
site_id: "plumber-portsmouth"           // ← Unique identifier
domain: "plumberwebdesignportsmouth.co.uk"  // ← Your EMD domain
site_name: "Plumber Web Design Portsmouth"
meta_description: "Custom web design for plumbers in Portsmouth..."
phone: "01234 567890"                   // ← Your phone number
email: "hello@plumberwebdesignportsmouth.co.uk"
city: "Portsmouth"                      // ← Target city
latitude: "50.8198"                     // ← Get from latlong.net
longitude: "-1.0880"
webhook_url: "https://n8n.yourdomain.com/webhook/emd-contact-form"
primary_color: "#2563eb"                // ← Brand color
```

**Quick coordinate lookup:**
- Visit [LatLong.net](https://www.latlong.net/)
- Search for your city
- Copy latitude/longitude to config

### 3. Add Images (3 minutes)

Replace placeholder images in `images/` folder:

```bash
# Copy your prepared images
cp ~/your-images/logo.png images/
cp ~/your-images/hero-bg.jpg images/
cp ~/your-images/portfolio-*.jpg images/
```

**Required images:**
- `logo.png` (180x60px)
- `hero-bg.jpg` (1920x1080px)
- `og-image.jpg` (1200x630px)
- `portfolio-1.jpg`, `portfolio-2.jpg`, `portfolio-3.jpg` (800x600px each)

**Tip:** Use [TinyPNG.com](https://tinypng.com) to compress images first.

### 4. Test Locally (2 minutes)

```bash
# Open in browser to preview
open index.html   # Mac
# or
start index.html  # Windows
```

**Check:**
- [ ] Logo displays correctly
- [ ] Phone number shows in header
- [ ] Hero headline is correct
- [ ] Contact form fields are appropriate
- [ ] Service area is correct (if geographic site)

### 5. Initialize Git (1 minute)

```bash
# Initialize git repo
git init

# Add files
git add .

# Commit
git commit -m "Initial commit: Portsmouth plumber web design site"
```

### 6. Push to GitHub (2 minutes)

```bash
# Create repo on GitHub first (via web interface)
# Then link and push:

git remote add origin https://github.com/yourusername/plumberwebdesignportsmouth.git
git branch -M main
git push -u origin main
```

### 7. Deploy to Netlify (3 minutes)

**Option A: Connect GitHub repo**

1. Go to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** and authorize
4. Select your repository: `plumberwebdesignportsmouth`
5. Build settings:
   - **Build command:** (leave empty)
   - **Publish directory:** (leave empty or set to `/`)
6. Click **"Deploy site"**
7. Wait 30-60 seconds for deployment

**Option B: Drag & Drop (Fastest for testing)**

1. Go to [Netlify](https://app.netlify.com)
2. Drag your entire `plumberwebdesignportsmouth` folder onto the upload area
3. Wait for deployment

### 8. Configure Custom Domain (3 minutes)

In Netlify dashboard:

1. Click **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter: `plumberwebdesignportsmouth.co.uk`
4. Click **"Verify"** and **"Add domain"**

**Update DNS at your domain registrar:**

For **root domain** (`plumberwebdesignportsmouth.co.uk`):
```
Type: A
Name: @
Value: 75.2.60.5
```

For **www subdomain**:
```
Type: CNAME
Name: www
Value: [your-site-name].netlify.app
```

**DNS propagation:** 5 minutes to 48 hours (usually ~15 minutes)

### 9. Enable HTTPS (Automatic)

1. In Netlify: **Domain settings** → **HTTPS**
2. Wait for SSL certificate provisioning (2-5 minutes)
3. Certificate is automatically provided by Let's Encrypt
4. **Force HTTPS** toggle to ON

### 10. Test Form Submission (2 minutes)

1. Visit your live site: `https://plumberwebdesignportsmouth.co.uk`
2. Scroll to contact form
3. Fill in test data:
   - Name: Test User
   - Email: your-email@example.com
   - Phone: 07123456789
   - Service: Website Design
4. Submit form
5. **Verify:**
   - Success message appears
   - Check n8n workflow received data
   - Check email inbox for auto-responder

### 11. Submit to Google Search Console (2 minutes)

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Click **"Add property"**
3. Enter: `https://plumberwebdesignportsmouth.co.uk`
4. **Verify ownership** (choose method):
   - **HTML tag** (add to `index.html` `<head>`)
   - **DNS TXT record** (recommended)
5. Submit URL for indexing: Homepage
6. Monitor in 24-48 hours

---

## Post-Deployment Checklist

After deployment, verify everything works:

### Functionality
- [ ] Site loads via HTTPS (green padlock)
- [ ] Custom domain works (both www and non-www)
- [ ] Logo displays correctly
- [ ] Phone number clickable on mobile
- [ ] Email link opens mail client
- [ ] Mobile menu toggle works
- [ ] FAQ accordions expand/collapse
- [ ] Contact form submits successfully
- [ ] Success message appears after submission
- [ ] n8n webhook receives data
- [ ] Auto-responder email sent

### SEO
- [ ] Title tag is correct (view page source)
- [ ] Meta description is correct
- [ ] Open Graph tags present (`<meta property="og:...">`)
- [ ] Schema.org JSON-LD present (view page source, search for `@context`)
- [ ] Canonical URL is correct
- [ ] Images have alt attributes
- [ ] H1 heading is unique and keyword-rich

### Mobile
- [ ] Site responsive on iPhone
- [ ] Site responsive on Android
- [ ] Tap targets large enough (buttons, links)
- [ ] Text readable without zooming
- [ ] Form fields work on mobile keyboard

### Performance
- [ ] Lighthouse score 90+ (run in Chrome DevTools)
- [ ] Page loads in under 3 seconds
- [ ] Images optimized (not oversized)
- [ ] No console errors (check browser DevTools)

---

## Troubleshooting

### Problem: Form submission fails

**Solution:**
1. Open browser console (F12)
2. Look for error messages
3. Verify `config.js` is loaded: Type `SITE_CONFIG` in console
4. Check webhook URL is correct in `config.js`
5. Test webhook with curl:
   ```bash
   curl -X POST https://n8n.yourdomain.com/webhook/emd-contact-form \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@test.com"}'
   ```

### Problem: Images not loading

**Solution:**
1. Verify file paths match in `config.js`
2. Check file extensions (case-sensitive: `.jpg` vs `.JPG`)
3. Confirm files uploaded to `images/` folder
4. Hard refresh browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

### Problem: Custom domain not working

**Solution:**
1. Check DNS propagation: [WhatsMyDNS.net](https://www.whatsmydns.net/)
2. Verify DNS records at registrar:
   - A record: `@` → `75.2.60.5`
   - CNAME: `www` → `[yoursite].netlify.app`
3. Wait 15-30 minutes for propagation
4. Clear browser cache

### Problem: Schema markup errors

**Solution:**
1. Test with [Google Rich Results Test](https://search.google.com/test/rich-results)
2. Verify all config fields are filled (no empty strings)
3. Check `latitude`/`longitude` are numbers (not strings in quotes)
4. Ensure `has_location` is set correctly (true/false, not string)

---

## Alternative Deployment: Vercel

If using Vercel instead of Netlify:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd plumberwebdesignportsmouth
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? plumberwebdesignportsmouth
# - Directory? ./
# - Override settings? No

# Configure custom domain in Vercel dashboard
```

---

## Deployment Automation Script

Save time with this bash script:

```bash
#!/bin/bash
# deploy-emd.sh - Automated EMD site deployment

SITE_ID=$1
DOMAIN=$2

if [ -z "$SITE_ID" ] || [ -z "$DOMAIN" ]; then
    echo "Usage: ./deploy-emd.sh site-id domain.co.uk"
    exit 1
fi

echo "🚀 Deploying EMD site: $SITE_ID"

# Clone template
cp -r emd-minisite-template $SITE_ID
cd $SITE_ID

# Copy config
cp config.js.example config.js

# TODO: Update config.js with sed or manual editing
echo "⚙️  Please update config.js manually"
echo "Press Enter when ready to continue..."
read

# Initialize git
git init
git add .
git commit -m "Initial commit: $DOMAIN"

echo "✅ Site prepared. Next steps:"
echo "1. Push to GitHub"
echo "2. Deploy to Netlify/Vercel"
echo "3. Configure DNS"
```

Usage:
```bash
chmod +x deploy-emd.sh
./deploy-emd.sh plumber-portsmouth plumberwebdesignportsmouth.co.uk
```

---

## Bulk Deployment Strategy

To deploy multiple EMD sites efficiently:

### Week 1: Tier 1 Geographic Sites (4 sites)
- Monday: Portsmouth site
- Tuesday: Manchester site
- Wednesday: Liverpool site
- Thursday: Birmingham site
- Friday: Monitor all 4 sites, fix any issues

### Week 2: Tier 2 Generic Sites (3 sites)
- Monday: websitedesignforplumbers.co.uk
- Wednesday: plumberswebsitedesign.co.uk
- Friday: websitesforplumbers.co.uk

### Week 3: Tier 3 Niche Sites (2 sites)
- Tuesday: gasengineerwebdesign.co.uk
- Thursday: heatingengineerwebdesign.co.uk

### Week 4: Optimization & Monitoring
- Review Google Search Console data
- Optimize underperforming sites
- A/B test headline variations
- Monitor conversion rates

---

## Success Metrics Dashboard

Track these KPIs in a spreadsheet:

| Site | Domain | Launch Date | Impressions | Clicks | CTR | Position | Leads |
|------|--------|-------------|-------------|--------|-----|----------|-------|
| Portsmouth | plumberwebdesignportsmouth.co.uk | 2025-02-16 | 250 | 8 | 3.2% | 3.95 | 2 |
| Manchester | plumberwebdesignmanchester.co.uk | 2025-02-17 | 226 | 6 | 2.7% | 3.58 | 1 |
| ... | ... | ... | ... | ... | ... | ... | ... |

**Update weekly** using Google Search Console data.

---

## Next Steps After Launch

1. **Week 1:** Monitor Search Console for indexing
2. **Week 2:** Check ranking positions for target keywords
3. **Week 3:** Analyze conversion rate (impressions → leads)
4. **Week 4:** A/B test different headlines/CTAs
5. **Month 2:** Expand to Tier 2 if Tier 1 shows ROI

---

**Need Help?**
- Check `README.md` for detailed documentation
- Review `config.js.example` for configuration examples
- Test form handler at `/scripts/form-handler.js`

**Happy deploying! 🎉**
