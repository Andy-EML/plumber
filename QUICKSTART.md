# ⚡ Quick Start Guide

Deploy your first EMD minisite in 15 minutes.

## 🎯 Goal

Get `plumberwebdesignportsmouth.co.uk` live with:
- ✅ Professional design
- ✅ SEO optimized
- ✅ Working contact form
- ✅ n8n webhook integration
- ✅ HTTPS enabled

---

## 📋 Before You Start

Have these ready:

1. **Domain name** registered (e.g., plumberwebdesignportsmouth.co.uk)
2. **n8n webhook URL** (e.g., `https://n8n.yourdomain.com/webhook/emd-contact-form`)
3. **Images** prepared:
   - Logo (180x60px PNG)
   - Hero background (1920x1080px JPG)
   - 3 portfolio images (800x600px JPG)
4. **GitHub account** (free at github.com)
5. **Netlify account** (free at netlify.com)

---

## 🚀 5-Step Deployment

### Step 1: Clone & Configure (5 min)

```bash
# Copy template
cp -r emd-minisite-template plumberwebdesignportsmouth
cd plumberwebdesignportsmouth

# Copy config template
cp config.js.example config.js

# Edit config (use your favorite editor)
nano config.js
```

**Essential fields to update:**

```javascript
site_id: "plumber-portsmouth"
domain: "plumberwebdesignportsmouth.co.uk"
site_name: "Plumber Web Design Portsmouth"
phone: "01234 567890"
email: "hello@plumberwebdesignportsmouth.co.uk"
city: "Portsmouth"
latitude: "50.8198"
longitude: "-1.0880"
webhook_url: "https://n8n.yourdomain.com/webhook/emd-contact-form"
```

**Get coordinates:** [LatLong.net](https://www.latlong.net/)

---

### Step 2: Add Images (2 min)

```bash
# Replace placeholder images
cp ~/your-images/logo.png images/
cp ~/your-images/hero-bg.jpg images/
cp ~/your-images/portfolio-*.jpg images/
```

**Optimize first:** [TinyPNG.com](https://tinypng.com)

---

### Step 3: Push to GitHub (2 min)

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit: Portsmouth plumber site"

# Create repo on GitHub (via web), then:
git remote add origin https://github.com/yourusername/plumberwebdesignportsmouth.git
git branch -M main
git push -u origin main
```

---

### Step 4: Deploy to Netlify (3 min)

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** → Select your repo
4. Build settings: Leave empty
5. Click **"Deploy site"**
6. Wait 60 seconds ⏱️

---

### Step 5: Configure Domain (3 min)

**In Netlify:**
1. Domain settings → Add custom domain
2. Enter: `plumberwebdesignportsmouth.co.uk`

**At your domain registrar (e.g., Namecheap, GoDaddy):**

Add these DNS records:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: [yoursite].netlify.app
```

**Wait 15 minutes** for DNS propagation.

---

## ✅ Test Your Site

1. Visit: `https://plumberwebdesignportsmouth.co.uk`
2. Check:
   - [ ] Logo displays
   - [ ] Phone number correct
   - [ ] Hero headline shows "Portsmouth"
   - [ ] Contact form loads
3. **Submit test enquiry:**
   - Fill in form with test data
   - Click "Get Your Free Quote"
   - Verify success message appears
4. **Check n8n:**
   - Open your n8n workflow
   - Verify webhook received the test data

---

## 🎉 You're Live!

Your EMD site is now:
- ✅ Live on custom domain with HTTPS
- ✅ Optimized for Google Search
- ✅ Capturing leads via n8n webhook
- ✅ Mobile-responsive

---

## 📈 Next Steps

### Day 1: Submit to Google
1. [Google Search Console](https://search.google.com/search-console)
2. Add property → Verify via DNS
3. Submit homepage URL for indexing

### Week 1: Monitor
- Check Search Console for indexing status
- Monitor n8n workflow for form submissions
- Test on mobile devices (iPhone/Android)

### Week 2: Optimize
- Review analytics data
- Test different headlines
- A/B test CTA button text

### Month 1: Measure ROI
- Search impressions
- CTR (click-through rate)
- Form submissions (leads)
- Position improvement

---

## 🆘 Common Issues

### "Form not submitting"
→ Check `config.js`: `webhook_url` is correct
→ Test webhook with curl (see README.md)
→ Check browser console (F12) for errors

### "Images not loading"
→ Verify files in `images/` folder
→ Check file names match `config.js`
→ Hard refresh: Ctrl+Shift+R

### "Domain not working"
→ Wait 15-30 min for DNS propagation
→ Check [WhatsMyDNS.net](https://www.whatsmydns.net)
→ Verify DNS records at registrar

---

## 📚 Full Documentation

- **README.md** - Complete guide with all features
- **DEPLOY.md** - Detailed deployment walkthrough
- **config.js.example** - Configuration reference with examples

---

## 🎯 Deploy More Sites

**Portsmouth done? Deploy the next one:**

**Manchester** (226 impressions, position 3.58):
```bash
cp -r emd-minisite-template plumberwebdesignmanchester
cd plumberwebdesignmanchester
cp config.js.example config.js
# Update config with Manchester details
# Repeat steps 3-5
```

**Liverpool** (71 impressions, position 4.54):
```bash
# Same process, update city to Liverpool
```

**Goal:** 10 EMD sites in 4 weeks = 20-30 leads/month 📊

---

## 💡 Pro Tips

1. **Batch prepare images:** Optimize all logos/backgrounds in one session
2. **Reuse config:** Copy Portsmouth config.js, change city-specific fields
3. **Monitor together:** Track all sites in one Google Sheets dashboard
4. **Deploy systematically:** Geographic sites first (Tier 1), then generic (Tier 2)

---

## 🚨 Critical Reminders

- ✅ **Always** test form submission after deployment
- ✅ **Never** commit `config.js` to GitHub (contains sensitive data)
- ✅ **Always** enable HTTPS (automatic on Netlify)
- ✅ **Always** submit to Google Search Console within 24 hours

---

**Time to launch: 15 minutes ⏱️**

**Questions?** Check README.md or DEPLOY.md for detailed help.

**Let's go! 🚀**
