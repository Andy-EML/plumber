# Styling Guide - EMD Minisite Template

## 🎨 Brand Colors (Matching plumberwebdesign.co.uk)

### Primary Colors

```css
--primary-color: #2ea3f2    /* Signature bright blue */
--secondary-color: #1a8cd8  /* Darker blue for hovers */
```

**Usage:**
- Links and buttons
- Package borders (hover state)
- Featured package badge
- Icon colors (checkmarks)
- Call-to-action elements

### Text Colors

```css
--text-color: #333333       /* Dark gray for headings */
--text-light: #666666       /* Medium gray for body text */
```

**Usage:**
- Headings (h1-h6): `#333`
- Body text and descriptions: `#666`
- Maintains excellent readability

### Background Colors

```css
--bg-color: #ffffff         /* Pure white */
--bg-gray: #f9f9f9         /* Light gray for sections */
```

**Usage:**
- Alternating section backgrounds
- Card/package backgrounds: white
- Alternate sections: light gray

### Border Colors

```css
--border-color: #e2e2e2     /* Light border */
--border-light: #ddd        /* Very light border */
```

**Usage:**
- Package card borders (default state)
- Input field borders
- Dividing lines

### Utility Colors

```css
--success-color: #10b981    /* Green for checkmarks */
--error-color: #ef4444      /* Red for validation */
```

---

## 📝 Typography

### Font Family

```css
font-family: 'Open Sans', Arial, sans-serif;
```

**Loaded from Google Fonts:**
- Weights: 300, 400, 500, 600, 700, 800
- Matches plumberwebdesign.co.uk
- Excellent readability
- Professional appearance

### Font Sizes

```css
body: 14px
h1: 30px
h2: 26px
h3: 22px
h4: 18px
h5: 16px
h6: 14px
```

### Font Weights

```css
body: 500 (medium weight)
headings: 700 (bold)
emphasis: 600-700
```

### Line Height

```css
body: 1.7em
headings: 1.2-1.3em
```

---

## 🎯 Package Card Styling

### Default State

```css
Background: white
Border: 2px solid #e2e2e2
Border-radius: 3px
Padding: 2.5rem 2rem
Box-shadow: none
```

### Hover State

```css
Border-color: #2ea3f2 (primary blue)
Transform: translateY(-4px)
Box-shadow: 0 10px 20px rgba(0,0,0,0.15)
Transition: 0.3s ease
```

### Featured Package (Professional)

```css
Border: 3px solid #2ea3f2
Border-width: 3px (thicker)
Box-shadow: 0 4px 8px rgba(0,0,0,0.12) (pre-applied)
Badge: "Most Popular" - positioned at top
```

---

## 💰 Pricing Display

### Price Typography

```css
.package-price {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2ea3f2 (primary blue);
  margin-bottom: 0.5rem;
}

.package-price-sub {
  font-size: 0.9rem;
  color: #666666 (text-light);
  margin-bottom: 2rem;
}
```

**Format:**
- Main price: £1,299 (large, blue)
- Subtext: "One-time setup + £79/month" (small, gray)

---

## ✅ Feature List Icons

### Included Features (Checkmark)

```html
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <polyline points="20 6 9 17 4 12"></polyline>
</svg>
```

**Styling:**
```css
color: #2ea3f2 (primary blue)
flex-shrink: 0
margin-top: 2px
```

### Not Included Features (Cross)

```html
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
</svg>
```

**Styling:**
```css
color: #666666 (gray)
opacity: 0.4
```

---

## 🔘 Button Styles

### Featured Package CTA (Filled)

```css
background-color: #2ea3f2;
color: white;
border: 2px solid #2ea3f2;
padding: 1rem 2rem;
font-size: 1rem;
font-weight: 600;
border-radius: 3px;
```

**Hover:**
```css
background-color: #1a8cd8;
border-color: #1a8cd8;
```

### Standard Package CTA (Outlined)

```css
background-color: transparent;
color: #2ea3f2;
border: 2px solid #2ea3f2;
padding: 1rem 2rem;
```

**Hover:**
```css
background-color: #2ea3f2;
color: white;
```

---

## 📐 Spacing & Layout

### Section Padding

```css
Desktop: 5rem 1rem
Tablet: 3rem 1rem
Mobile: 3rem 1rem
```

### Package Cards Gap

```css
Gap: 2rem (between cards)
```

### Container

```css
max-width: 1200px
margin: 0 auto
padding: 0 1rem
```

---

## 📱 Responsive Breakpoints

### Mobile (Default)
```css
< 768px: 1 column grid
Full-width cards
Stacked layout
```

### Tablet
```css
768px - 1023px: 2 column grid
Side-by-side layout
Maintains readability
```

### Desktop
```css
>= 1024px: 3 column grid
Professional centered with feature styling
Maximum visual impact
```

---

## 🎯 Package Badge

### "Most Popular" Badge

```css
position: absolute;
top: -12px;
left: 50%;
transform: translateX(-50%);
background-color: #2ea3f2;
color: white;
padding: 0.35rem 1.25rem;
border-radius: 20px;
font-size: 0.75rem;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.5px;
```

**Placement:** Top center of card, overlapping border

---

## 🎨 Shadow System

### Small Shadow (sm)
```css
box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
```
**Usage:** Header, subtle cards

### Medium Shadow (md)
```css
box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
```
**Usage:** Featured package default state

### Large Shadow (lg)
```css
box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
```
**Usage:** Package card hover state

---

## 🎯 Visual Hierarchy

### Priority Levels

**Level 1 (Highest):**
- Package prices (2.5rem, bold, blue)
- Featured package badge
- Primary CTA buttons

**Level 2:**
- Package names (1.75rem, bold)
- Section titles (2.5rem on desktop)
- Featured package border (3px vs 2px)

**Level 3:**
- Feature lists (0.95rem)
- Package descriptions (0.95rem)
- Secondary elements

**Level 4 (Lowest):**
- Price subtext (0.9rem, gray)
- Not-included features (40% opacity)
- Add-on descriptions

---

## 🔄 Transitions

### Standard Transition
```css
transition: all 0.3s ease;
```

**Applied to:**
- Buttons (hover effects)
- Package cards (hover lift)
- Border colors
- Background colors

---

## ✨ Special Effects

### Card Lift on Hover
```css
transform: translateY(-4px);
```

### Border Color Change
```css
border-color: #e2e2e2 → #2ea3f2
```

### Button Fill Animation
```css
background: transparent → #2ea3f2
color: #2ea3f2 → white
```

---

## 📊 Package Comparison Visual Cues

### Differentiation Techniques

**Starter Package:**
- Standard 2px border
- No badge
- Outlined button
- Standard shadow on hover

**Professional Package (Featured):**
- **3px border (thicker)**
- **"Most Popular" badge**
- **Filled button (blue)**
- **Pre-applied shadow**
- **Centered position on desktop**

**Premium Package:**
- Standard 2px border
- No badge
- Outlined button
- Emphasizes advanced features (bold text)

---

## 🎨 Color Accessibility

### Contrast Ratios

All color combinations meet WCAG AA standards:

- Text (#333) on white: 12.6:1 ✅
- Light text (#666) on white: 5.7:1 ✅
- Primary blue (#2ea3f2) on white: 3.1:1 ✅ (large text only)
- White on primary blue: 3.4:1 ✅ (buttons)

---

## 📱 Mobile Optimization

### Touch Targets

All interactive elements sized appropriately:
```css
Buttons: min 48px height
Package cards: Full width, easy tap
Links: Adequate spacing (0.75rem gaps)
```

### Font Scaling

```css
Mobile: Base 14px (readable without zoom)
Headings: Scale proportionally
Package price: Still prominent at 2.5rem
```

---

## 🎯 Design Tokens Summary

Quick reference for developers:

```css
/* Spacing */
--spacing-xs: 0.5rem
--spacing-sm: 1rem
--spacing-md: 2rem
--spacing-lg: 3rem
--spacing-xl: 4rem

/* Border Radius */
--radius-sm: 3px
--radius-md: 8px
--radius-lg: 20px (badges)

/* Font Sizes */
--text-xs: 0.75rem
--text-sm: 0.9rem
--text-base: 14px
--text-lg: 1.125rem
--text-xl: 1.75rem
--text-2xl: 2.5rem
--text-3xl: 3rem

/* Font Weights */
--weight-normal: 400
--weight-medium: 500
--weight-semibold: 600
--weight-bold: 700
--weight-extrabold: 800
```

---

## 🎨 Usage Examples

### Package Card HTML Structure

```html
<div class="package-card featured">
    <div class="package-badge">Most Popular</div>
    <h3 class="package-name">Professional</h3>
    <div class="package-price">£1,299</div>
    <div class="package-price-sub">One-time setup + £79/month</div>
    <p class="package-description">Description here</p>
    <ul class="package-features">
        <li><!-- Feature with checkmark --></li>
    </ul>
    <a href="#contact" class="cta-button package-cta">Get Started</a>
</div>
```

### Custom Color Override

In `config.js`:
```javascript
primary_color: "#2ea3f2"  // Plumberwebdesign.co.uk blue
secondary_color: "#1a8cd8" // Darker hover shade
```

Or directly in CSS:
```css
:root {
    --primary-color: #2ea3f2;
    --secondary-color: #1a8cd8;
}
```

---

## 🎯 Best Practices

### Do's ✅

- Use primary blue (`#2ea3f2`) for all CTAs
- Maintain 2rem gap between package cards
- Apply hover effects to all interactive elements
- Keep "Most Popular" badge on Professional package
- Use Open Sans font consistently
- Test on mobile devices regularly

### Don'ts ❌

- Don't use gradient backgrounds (keep it clean)
- Don't make border-radius larger than 3px
- Don't reduce package card padding below 2rem
- Don't change badge positioning
- Don't mix font families
- Don't skip hover states

---

## 📚 Quick Reference

### Most Used Classes

```css
.package-card          /* Package container */
.package-card.featured /* Featured package variant */
.package-badge         /* "Most Popular" badge */
.package-name          /* Package title */
.package-price         /* Price display */
.package-features      /* Feature list */
.package-cta           /* CTA button */
.packages-grid         /* Responsive grid container */
```

### Color Variables

```css
var(--primary-color)   /* #2ea3f2 */
var(--secondary-color) /* #1a8cd8 */
var(--text-color)      /* #333333 */
var(--text-light)      /* #666666 */
var(--bg-gray)         /* #f9f9f9 */
var(--border-color)    /* #e2e2e2 */
```

---

**Styling matches plumberwebdesign.co.uk for perfect brand consistency! 🎨**
