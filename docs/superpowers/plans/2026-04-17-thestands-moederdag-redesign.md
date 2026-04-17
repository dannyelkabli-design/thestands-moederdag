# The Stands Moederdagcadeau Landing Page Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium "Editorial Luxury" landing page for The Stands' Moederdagcadeau tassenstandaard — pure HTML/CSS/JS, dark theme with gold accents.

**Architecture:** Single-page static site. One HTML file with semantic sections, one CSS file with custom properties for theming, one JS file for scroll animations, FAQ accordion, and mobile hamburger menu. Images downloaded from the existing site.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript (IntersectionObserver, classList), Google Fonts (Playfair Display)

**Spec:** `docs/superpowers/specs/2026-04-17-thestands-moederdag-redesign-design.md`

---

## File Structure

| File | Responsibility |
|------|---------------|
| `index.html` | Complete page structure — all 7 sections, semantic HTML, Google Fonts link, meta tags |
| `css/style.css` | All styling — custom properties, reset, typography, layout, responsive breakpoints, animations |
| `js/main.js` | Interactivity — FAQ accordion, scroll fade-in (IntersectionObserver), hamburger menu toggle |
| `images/hero-bg.jpg` | Hero background image (from current site) |
| `images/product-showcase.jpg` | Product photo for section 3 (from current site) |
| `images/sfeerbeeld.jpg` | Lifestyle photo for section 5 (from current site) |

---

### Task 1: Project Setup & HTML Skeleton

**Files:**
- Create: `index.html`
- Create: `css/style.css`
- Create: `js/main.js`
- Create: `images/` (directory)

- [ ] **Step 1: Create directory structure**

```bash
cd "/Users/dannyelkabli/Website's/thestands-redesign"
mkdir -p css js images
```

- [ ] **Step 2: Create the base HTML skeleton**

Create `index.html` with:
- `<!DOCTYPE html>`, lang="nl"
- Meta tags: charset, viewport, description, Open Graph basics
- Google Fonts link for Playfair Display (weights 400, 400 italic)
- Link to `css/style.css`
- Script tag for `js/main.js` with `defer`
- CTA URL variable as a comment at the top for easy configuration: `<!-- CTA_URL: https://thestands.nl/ -->`
- Empty `<body>` with placeholder comment for each of the 7 sections
- All CTA links use `#` as href placeholder (configurable later)

```html
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Verras haar met het perfecte Moederdagcadeau — de tassenstandaard van The Stands. Nederlands design, dagelijks plezier.">
  <title>Moederdagcadeau — The Stands</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <!-- Section 1: Hero -->
  <!-- Section 2: USPs -->
  <!-- Section 3: Product Showcase -->
  <!-- Section 4: Persona Cards -->
  <!-- Section 5: Storytelling -->
  <!-- Section 6: FAQ -->
  <!-- Section 7: Final CTA + Footer -->
  <script src="js/main.js" defer></script>
</body>
</html>
```

- [ ] **Step 3: Create base CSS with custom properties and reset**

Create `css/style.css` with:
- CSS custom properties on `:root` for all colors, fonts, spacing
- Minimal reset (box-sizing, margin, padding)
- `html { scroll-behavior: smooth; }`
- Base body styling (background, font-family, color)
- Utility classes for gold accent text (`.gold { color: var(--gold); }`)

```css
:root {
  --black: #0D0D0D;
  --surface: #1A1A1A;
  --surface-light: #111111;
  --gold: #C9A96E;
  --ivory: #F5F0EB;
  --grey: #A0A0A0;
  --grey-dark: #666666;
  --grey-darker: #333333;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: -apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--black);
  color: var(--grey);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}
```

- [ ] **Step 4: Create empty JS file with structure comment**

Create `js/main.js`:

```javascript
// The Stands — Moederdagcadeau Landing Page
// 1. FAQ Accordion
// 2. Scroll fade-in animations (IntersectionObserver)
// 3. Mobile hamburger menu
```

- [ ] **Step 5: Open in browser and verify blank dark page loads**

```bash
open "/Users/dannyelkabli/Website's/thestands-redesign/index.html"
```

Verify: dark background, no errors in console, Playfair Display font loads.

- [ ] **Step 6: Commit**

```bash
git add index.html css/style.css js/main.js
git commit -m "feat: project setup with HTML skeleton, CSS foundation, empty JS"
```

---

### Task 2: Hero Section (Section 1)

**Files:**
- Modify: `index.html` (replace Section 1 comment)
- Modify: `css/style.css` (add hero styles)

- [ ] **Step 1: Add hero HTML to index.html**

Replace the `<!-- Section 1: Hero -->` comment with:

```html
<section class="hero" id="hero">
  <div class="hero__overlay"></div>
  <div class="hero__line-top"></div>

  <nav class="nav">
    <div class="nav__logo">THE STANDS</div>
    <button class="nav__hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav__links">
      <li><a href="https://thestands.nl/">Shop</a></li>
      <li><a href="https://thestands.nl/over-ons/">Over Ons</a></li>
      <li><a href="#hero" class="nav__link--active">Moederdag</a></li>
    </ul>
  </nav>

  <div class="hero__content">
    <p class="hero__label">Moederdag 2026 · Limited Editie</p>
    <h1 class="hero__title">Het Cadeau Dat Ze <em class="gold">Elke Dag</em> Waardeert</h1>
    <p class="hero__description">De tassenstandaard van The Stands — Nederlands design dat functionaliteit en elegantie samenbrengt.</p>
    <a href="#" class="btn btn--gold">Bestel Nu →</a>
    <p class="hero__urgency">Bestel vóór 7 mei · Gratis cadeauverpakking</p>
  </div>

  <div class="hero__scroll">
    <span>Scroll</span>
    <div class="hero__scroll-line"></div>
  </div>
  <div class="hero__line-bottom"></div>
</section>
```

- [ ] **Step 2: Add hero CSS**

Append to `css/style.css`:

```css
/* ===================== */
/* HERO                  */
/* ===================== */

.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url('../images/hero-bg.jpg') center/cover no-repeat;
  overflow: hidden;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(13,13,13,0.85), rgba(13,13,13,0.7), rgba(26,23,21,0.8));
}

.hero__line-top,
.hero__line-bottom {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 1px;
  background: linear-gradient(to bottom, transparent, var(--gold));
}

.hero__line-top {
  top: 0;
  height: 60px;
}

.hero__line-bottom {
  bottom: 60px;
  height: 40px;
  background: linear-gradient(to top, transparent, var(--gold));
}

/* Navigation */

.nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 48px;
  z-index: 10;
}

.nav__logo {
  font-family: var(--font-heading);
  font-size: 20px;
  color: var(--ivory);
  letter-spacing: 3px;
}

.nav__hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
}

.nav__hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--ivory);
  margin: 5px 0;
  transition: transform 0.3s, opacity 0.3s;
}

.nav__links {
  display: flex;
  gap: 32px;
  list-style: none;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.nav__links a {
  color: var(--grey);
  transition: color 0.3s;
}

.nav__links a:hover {
  color: var(--ivory);
}

.nav__link--active {
  color: var(--gold) !important;
}

/* Hero Content */

.hero__content {
  position: relative;
  z-index: 5;
  text-align: center;
  max-width: 700px;
  padding: 80px 24px 40px;
}

.hero__label {
  font-size: 11px;
  color: var(--gold);
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: 24px;
}

.hero__title {
  font-family: var(--font-heading);
  font-size: 52px;
  color: var(--ivory);
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 16px;
}

.hero__description {
  font-size: 17px;
  color: var(--grey);
  line-height: 1.7;
  max-width: 520px;
  margin: 0 auto 36px;
}

.hero__urgency {
  font-size: 12px;
  color: var(--grey-dark);
  margin-top: 16px;
}

/* Gold accent */
.gold {
  color: var(--gold);
}

/* CTA Button */

.btn {
  display: inline-block;
  padding: 16px 48px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}

.btn--gold {
  background-color: var(--gold);
  color: var(--black);
}

.btn--gold:hover {
  background-color: #d4b87a;
}

/* Scroll indicator */

.hero__scroll {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  z-index: 5;
}

.hero__scroll span {
  font-size: 10px;
  color: #555;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.hero__scroll-line {
  width: 1px;
  height: 20px;
  background: #555;
  margin: 8px auto 0;
}
```

- [ ] **Step 3: Verify in browser**

Reload `index.html`. Verify:
- Full-height dark hero with gradient overlay
- Navigation bar with "THE STANDS" logo and 3 links
- "Moederdag" link in gold
- Headline with "Elke Dag" in gold italic
- Gold CTA button
- Scroll indicator at bottom

Note: Hero background image won't load yet (images not downloaded). The gradient overlay makes this still look correct.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add hero section with nav, headline, CTA, and scroll indicator"
```

---

### Task 3: USPs Section (Section 2)

**Files:**
- Modify: `index.html` (replace Section 2 comment)
- Modify: `css/style.css` (add USP styles)

- [ ] **Step 1: Add USPs HTML**

Replace `<!-- Section 2: USPs -->`:

```html
<section class="usps" id="usps">
  <div class="section-divider"></div>
  <h2 class="usps__title">Waarom Dit Cadeau <em class="gold">Anders</em> Is</h2>
  <p class="usps__subtitle">Geen bloemen die verwelken. Geen parfum dat opraakt.</p>
  <div class="usps__grid">
    <div class="usp-card">
      <div class="usp-card__icon">✦</div>
      <h3 class="usp-card__title">Nederlands Design</h3>
      <p class="usp-card__text">Ontworpen en geproduceerd in Nederland. Vakmanschap dat je ziet en voelt.</p>
    </div>
    <div class="usp-card">
      <div class="usp-card__icon">◆</div>
      <h3 class="usp-card__title">Dagelijks Plezier</h3>
      <p class="usp-card__text">Geen cadeau voor in de kast. Ze gebruikt het elke dag — en denkt elke dag aan jou.</p>
    </div>
    <div class="usp-card">
      <div class="usp-card__icon">♦</div>
      <h3 class="usp-card__title">Persoonlijk &amp; Stijlvol</h3>
      <p class="usp-card__text">Past in elk interieur. Een statement piece dat haar persoonlijke stijl compleet maakt.</p>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add USPs CSS**

```css
/* ===================== */
/* SECTION UTILITIES     */
/* ===================== */

.section-divider {
  width: 40px;
  height: 1px;
  background: var(--gold);
  margin: 0 auto 32px;
}

/* ===================== */
/* USPs                  */
/* ===================== */

.usps {
  padding: 80px 48px;
  text-align: center;
}

.usps__title {
  font-family: var(--font-heading);
  font-size: 36px;
  color: var(--ivory);
  font-weight: 400;
  margin-bottom: 12px;
}

.usps__subtitle {
  font-size: 15px;
  color: var(--grey-dark);
  margin-bottom: 48px;
}

.usps__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  max-width: 900px;
  margin: 0 auto;
}

.usp-card {
  text-align: center;
  padding: 32px 24px;
  border: 1px solid var(--grey-darker);
  transition: border-color 0.3s;
}

.usp-card:hover {
  border-color: var(--gold);
}

.usp-card__icon {
  font-size: 28px;
  color: var(--gold);
  margin-bottom: 16px;
}

.usp-card__title {
  font-family: var(--font-heading);
  font-size: 18px;
  color: var(--ivory);
  font-weight: 400;
  margin-bottom: 12px;
}

.usp-card__text {
  font-size: 14px;
  color: var(--grey);
  line-height: 1.6;
}
```

- [ ] **Step 3: Verify in browser**

Reload. Scroll past hero. Verify: gold divider, heading with "Anders" in gold, 3 cards in a row with icons, hover effect on cards.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add USPs section with 3 cards and gold accents"
```

---

### Task 4: Product Showcase Section (Section 3)

**Files:**
- Modify: `index.html` (replace Section 3 comment)
- Modify: `css/style.css` (add showcase styles)

- [ ] **Step 1: Add Product Showcase HTML**

Replace `<!-- Section 3: Product Showcase -->`:

```html
<section class="showcase" id="showcase">
  <div class="showcase__image">
    <img src="images/product-showcase.jpg" alt="The Stands tassenstandaard" loading="lazy">
  </div>
  <div class="showcase__details">
    <p class="showcase__label">Het Product</p>
    <h2 class="showcase__title">De Tassenstandaard</h2>
    <dl class="showcase__specs">
      <div class="showcase__spec">
        <dt>Materiaal</dt>
        <dd>Gepoedercoat staal</dd>
      </div>
      <div class="showcase__spec">
        <dt>Afmeting</dt>
        <dd>Compact genoeg voor elke ruimte</dd>
      </div>
      <div class="showcase__spec">
        <dt>Ontwerp</dt>
        <dd>Minimalistisch Nederlands design</dd>
      </div>
      <div class="showcase__spec">
        <dt>Geschikt voor</dt>
        <dd>Handtassen, shoppers, rugzakken</dd>
      </div>
    </dl>
  </div>
</section>
```

- [ ] **Step 2: Add Product Showcase CSS**

```css
/* ===================== */
/* PRODUCT SHOWCASE      */
/* ===================== */

.showcase {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 400px;
  background: var(--surface-light);
}

.showcase__image {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: linear-gradient(135deg, #1a1a1a, #252220);
}

.showcase__image img {
  max-height: 400px;
  object-fit: contain;
}

.showcase__details {
  padding: 60px 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.showcase__label {
  font-size: 11px;
  color: var(--gold);
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.showcase__title {
  font-family: var(--font-heading);
  font-size: 32px;
  color: var(--ivory);
  font-weight: 400;
  margin-bottom: 24px;
}

.showcase__specs {
  display: flex;
  flex-direction: column;
}

.showcase__spec {
  padding: 20px 0;
  border-bottom: 1px solid #222;
}

.showcase__spec:last-child {
  border-bottom: none;
}

.showcase__spec dt {
  font-size: 12px;
  color: var(--grey-dark);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 4px;
}

.showcase__spec dd {
  font-size: 15px;
  color: var(--ivory);
}
```

- [ ] **Step 3: Verify in browser**

Reload. Scroll to section 3. Verify: 50/50 split layout, left side shows image area (placeholder if no image), right side has gold label, title, and spec rows separated by lines.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add product showcase section with magazine split layout"
```

---

### Task 5: Persona Cards Section (Section 4)

**Files:**
- Modify: `index.html` (replace Section 4 comment)
- Modify: `css/style.css` (add persona styles)

- [ ] **Step 1: Add Persona Cards HTML**

Replace `<!-- Section 4: Persona Cards -->`:

```html
<section class="personas" id="personas">
  <div class="section-divider"></div>
  <h2 class="personas__title">Voor Wie Is Dit <em class="gold">Perfect?</em></h2>
  <div class="personas__grid">
    <div class="persona-card">
      <div class="persona-card__emoji">👜</div>
      <h3 class="persona-card__title">De Tassenliefhebber</h3>
      <p class="persona-card__text">Ze heeft een collectie waar ze trots op is. Geef haar de manier om die mooi te presenteren.</p>
    </div>
    <div class="persona-card">
      <div class="persona-card__emoji">🏠</div>
      <h3 class="persona-card__title">De Interieurliefhebber</h3>
      <p class="persona-card__text">Alles in huis is met zorg gekozen. Dit past naadloos in haar stijl.</p>
    </div>
    <div class="persona-card">
      <div class="persona-card__emoji">💼</div>
      <h3 class="persona-card__title">De Drukke Professional</h3>
      <p class="persona-card__text">Altijd onderweg, altijd georganiseerd. Haar tas verdient een vaste plek.</p>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add Persona Cards CSS**

```css
/* ===================== */
/* PERSONA CARDS         */
/* ===================== */

.personas {
  padding: 80px 48px;
  text-align: center;
}

.personas__title {
  font-family: var(--font-heading);
  font-size: 36px;
  color: var(--ivory);
  font-weight: 400;
  margin-bottom: 48px;
}

.personas__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 900px;
  margin: 0 auto;
}

.persona-card {
  background: var(--surface);
  padding: 36px 28px;
  border-bottom: 2px solid var(--gold);
  text-align: left;
  transition: transform 0.3s;
}

.persona-card:hover {
  transform: translateY(-4px);
}

.persona-card__emoji {
  font-size: 32px;
  margin-bottom: 16px;
}

.persona-card__title {
  font-family: var(--font-heading);
  font-size: 20px;
  color: var(--ivory);
  font-weight: 400;
  margin-bottom: 12px;
}

.persona-card__text {
  font-size: 14px;
  color: var(--grey);
  line-height: 1.7;
}
```

- [ ] **Step 3: Verify in browser**

Reload. Verify: 3 dark cards with gold bottom border, emojis, hover lifts cards up.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add persona cards section with hover effects"
```

---

### Task 6: Storytelling Section (Section 5)

**Files:**
- Modify: `index.html` (replace Section 5 comment)
- Modify: `css/style.css` (add storytelling styles)

- [ ] **Step 1: Add Storytelling HTML**

Replace `<!-- Section 5: Storytelling -->`:

```html
<section class="story" id="story">
  <div class="story__text">
    <p class="story__label">Stel Je Voor</p>
    <h2 class="story__title">Moederdag Ochtend.<br><em class="gold">Ze opent jouw cadeau.</em></h2>
    <p class="story__body">Een prachtig verpakt pakket. Ze maakt het open en ziet meteen: dit is geen standaard cadeau. Dit is iets dat je hebt uitgezocht met aandacht. Iets dat precies past bij wie ze is.</p>
    <p class="story__quote">"Dat vergeet ze niet."</p>
  </div>
  <div class="story__image">
    <img src="images/sfeerbeeld.jpg" alt="Moederdagcadeau uitpakken" loading="lazy">
  </div>
</section>
```

- [ ] **Step 2: Add Storytelling CSS**

```css
/* ===================== */
/* STORYTELLING          */
/* ===================== */

.story {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 350px;
  background: var(--surface-light);
}

.story__text {
  padding: 60px 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.story__label {
  font-size: 11px;
  color: var(--gold);
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.story__title {
  font-family: var(--font-heading);
  font-size: 30px;
  color: var(--ivory);
  font-weight: 400;
  line-height: 1.4;
  margin-bottom: 20px;
}

.story__body {
  font-size: 15px;
  color: var(--grey);
  line-height: 1.8;
  margin-bottom: 24px;
}

.story__quote {
  font-family: var(--font-heading);
  font-size: 18px;
  color: var(--gold);
  font-style: italic;
}

.story__image {
  background: linear-gradient(135deg, #1a1715, #1a1a1a);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.story__image img {
  max-height: 400px;
  object-fit: cover;
  width: 100%;
}
```

- [ ] **Step 3: Verify in browser**

Reload. Verify: text on left with gold label and quote, image area on right. Reversed direction from section 3.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add storytelling section with split layout"
```

---

### Task 7: FAQ Section (Section 6)

**Files:**
- Modify: `index.html` (replace Section 6 comment)
- Modify: `css/style.css` (add FAQ styles)

- [ ] **Step 1: Add FAQ HTML**

Replace `<!-- Section 6: FAQ -->`:

```html
<section class="faq" id="faq">
  <div class="section-divider"></div>
  <h2 class="faq__title">Veelgestelde Vragen</h2>
  <div class="faq__list">
    <div class="faq__item">
      <button class="faq__question" aria-expanded="false">
        <span>Komt het op tijd voor Moederdag?</span>
        <span class="faq__icon">+</span>
      </button>
      <div class="faq__answer">
        <p>Ja! Bestel vóór 7 mei en je ontvangt het ruim op tijd voor Moederdag (11 mei). We verzenden met zorg zodat het perfect aankomt.</p>
      </div>
    </div>
    <div class="faq__item">
      <button class="faq__question" aria-expanded="false">
        <span>Kan ik het laten inpakken als cadeau?</span>
        <span class="faq__icon">+</span>
      </button>
      <div class="faq__answer">
        <p>Uiteraard! Elke bestelling wordt standaard in een luxe cadeauverpakking geleverd. Voeg eventueel een persoonlijk kaartje toe bij het afrekenen.</p>
      </div>
    </div>
    <div class="faq__item">
      <button class="faq__question" aria-expanded="false">
        <span>Voor welke tassen is de standaard geschikt?</span>
        <span class="faq__icon">+</span>
      </button>
      <div class="faq__answer">
        <p>De standaard is ontworpen voor handtassen, shoppers, clutches en rugzakken. Of het nu een designer tas is of je dagelijkse shopper — hij houdt ze allemaal mooi in vorm.</p>
      </div>
    </div>
    <div class="faq__item">
      <button class="faq__question" aria-expanded="false">
        <span>Wat als ze het al heeft?</span>
        <span class="faq__icon">+</span>
      </button>
      <div class="faq__answer">
        <p>Retourneren kan altijd binnen 30 dagen, geen vragen gesteld. Maar eerlijk? Eentje extra voor in de slaapkamer of bij de voordeur is net zo handig.</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add FAQ CSS**

```css
/* ===================== */
/* FAQ                   */
/* ===================== */

.faq {
  padding: 80px 48px;
  text-align: center;
}

.faq__title {
  font-family: var(--font-heading);
  font-size: 36px;
  color: var(--ivory);
  font-weight: 400;
  margin-bottom: 48px;
}

.faq__list {
  max-width: 650px;
  margin: 0 auto;
  text-align: left;
}

.faq__item {
  border-bottom: 1px solid #222;
}

.faq__question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 16px;
  color: var(--ivory);
  text-align: left;
}

.faq__icon {
  color: var(--gold);
  font-size: 20px;
  flex-shrink: 0;
  margin-left: 16px;
  transition: transform 0.3s;
}

.faq__answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out;
}

.faq__answer p {
  padding: 0 40px 20px 0;
  font-size: 14px;
  color: var(--grey);
  line-height: 1.7;
}

.faq__item--open .faq__answer {
  max-height: 200px;
}

.faq__item--open .faq__icon {
  transform: rotate(45deg);
}
```

- [ ] **Step 3: Verify in browser**

Reload. Verify: centered FAQ heading, 4 questions visible, answers hidden by default, gold +/− icons. Accordion won't work yet (JS in next task).

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add FAQ section with accordion markup and styles"
```

---

### Task 8: Final CTA + Footer (Section 7)

**Files:**
- Modify: `index.html` (replace Section 7 comment)
- Modify: `css/style.css` (add final CTA and footer styles)

- [ ] **Step 1: Add Final CTA + Footer HTML**

Replace `<!-- Section 7: Final CTA + Footer -->`:

```html
<section class="final-cta" id="bestellen">
  <div class="section-divider" style="width: 60px;"></div>
  <h2 class="final-cta__title">Maak Deze Moederdag <em class="gold">Onvergetelijk</em></h2>
  <p class="final-cta__text">Bestel vóór 7 mei voor gegarandeerde levering op tijd. Inclusief gratis cadeauverpakking.</p>
  <a href="#" class="btn btn--gold btn--large">Bestel Het Perfecte Cadeau →</a>
  <p class="final-cta__trust">Gratis verzending · 30 dagen retour · Nederlands design</p>
</section>

<footer class="footer">
  <div class="footer__logo">THE STANDS</div>
  <p class="footer__copy">© 2026 The Stands · Nederlands Design</p>
</footer>
```

- [ ] **Step 2: Add Final CTA + Footer CSS**

```css
/* ===================== */
/* FINAL CTA             */
/* ===================== */

.final-cta {
  padding: 80px 48px;
  text-align: center;
  background: linear-gradient(180deg, var(--black), #151210);
}

.final-cta__title {
  font-family: var(--font-heading);
  font-size: 40px;
  color: var(--ivory);
  font-weight: 400;
  line-height: 1.3;
  margin-bottom: 16px;
}

.final-cta__text {
  font-size: 16px;
  color: var(--grey);
  max-width: 480px;
  margin: 0 auto 36px;
  line-height: 1.7;
}

.btn--large {
  padding: 18px 56px;
}

.final-cta__trust {
  font-size: 12px;
  color: #555;
  margin-top: 16px;
}

/* ===================== */
/* FOOTER                */
/* ===================== */

.footer {
  padding: 32px 48px;
  text-align: center;
  border-top: 1px solid #1a1a1a;
}

.footer__logo {
  font-family: var(--font-heading);
  font-size: 16px;
  color: var(--grey-darker);
  letter-spacing: 3px;
  margin-bottom: 12px;
}

.footer__copy {
  font-size: 11px;
  color: var(--grey-darker);
}
```

- [ ] **Step 3: Verify in browser**

Reload. Scroll to bottom. Verify: large gold CTA button, trust signals below, subtle footer with logo and copyright.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add final CTA section and footer"
```

---

### Task 9: JavaScript — FAQ Accordion, Scroll Animations, Hamburger Menu

**Files:**
- Modify: `js/main.js` (write all JS)

- [ ] **Step 1: Implement FAQ accordion**

Replace contents of `js/main.js`:

```javascript
// ========================
// FAQ Accordion
// ========================

document.querySelectorAll('.faq__question').forEach(function (button) {
  button.addEventListener('click', function () {
    var item = this.closest('.faq__item');
    var isOpen = item.classList.contains('faq__item--open');

    // Close all items
    document.querySelectorAll('.faq__item--open').forEach(function (openItem) {
      openItem.classList.remove('faq__item--open');
      openItem.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
    });

    // Toggle clicked item
    if (!isOpen) {
      item.classList.add('faq__item--open');
      this.setAttribute('aria-expanded', 'true');
    }
  });
});
```

- [ ] **Step 2: Verify FAQ works in browser**

Reload. Click FAQ questions. Verify: clicking opens answer with smooth transition, clicking again closes it, only one answer open at a time, + icon rotates to ×.

- [ ] **Step 3: Add scroll fade-in animations**

Append to `js/main.js`:

```javascript
// ========================
// Scroll Fade-In Animations
// ========================

var fadeElements = document.querySelectorAll('.usps, .showcase, .personas, .story, .faq, .final-cta');

var fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in--visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeElements.forEach(function (el) {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});
```

Add corresponding CSS to `css/style.css`:

```css
/* ===================== */
/* SCROLL ANIMATIONS     */
/* ===================== */

.fade-in {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.fade-in--visible {
  opacity: 1;
  transform: translateY(0);
}
```

- [ ] **Step 4: Verify scroll animations in browser**

Reload. Scroll down. Verify: each section fades in and slides up as it enters the viewport.

- [ ] **Step 5: Add hamburger menu toggle**

Append to `js/main.js`:

```javascript
// ========================
// Hamburger Menu
// ========================

var hamburger = document.querySelector('.nav__hamburger');
var navLinks = document.querySelector('.nav__links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('nav__links--open');
    hamburger.classList.toggle('nav__hamburger--open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('nav__links--open');
      hamburger.classList.remove('nav__hamburger--open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}
```

- [ ] **Step 6: Verify all JS works**

Reload. Test:
- FAQ accordion opens/closes
- Sections fade in on scroll
- (Hamburger menu will be testable after responsive CSS in next task)

- [ ] **Step 7: Commit**

```bash
git add js/main.js css/style.css
git commit -m "feat: add FAQ accordion, scroll animations, hamburger menu JS"
```

---

### Task 10: Responsive CSS

**Files:**
- Modify: `css/style.css` (add media queries)

- [ ] **Step 1: Add tablet breakpoint (768-1023px)**

Append to `css/style.css`:

```css
/* ===================== */
/* RESPONSIVE — TABLET   */
/* ===================== */

@media (max-width: 1023px) {
  .usps__grid,
  .personas__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .showcase,
  .story {
    grid-template-columns: 1fr;
  }

  .showcase__image,
  .story__image {
    min-height: 300px;
  }
}
```

- [ ] **Step 2: Add mobile breakpoint (<768px)**

Append to `css/style.css`:

```css
/* ===================== */
/* RESPONSIVE — MOBILE   */
/* ===================== */

@media (max-width: 767px) {
  /* Navigation */
  .nav {
    padding: 16px 24px;
  }

  .nav__hamburger {
    display: block;
    z-index: 20;
  }

  .nav__links {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(13, 13, 13, 0.95);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 32px;
    font-size: 16px;
    z-index: 15;
  }

  .nav__links--open {
    display: flex;
  }

  .nav__hamburger--open span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }

  .nav__hamburger--open span:nth-child(2) {
    opacity: 0;
  }

  .nav__hamburger--open span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }

  /* Hero */
  .hero__title {
    font-size: 36px;
  }

  .hero__content {
    padding: 60px 20px 40px;
  }

  .hero__description {
    font-size: 15px;
  }

  /* Sections */
  .usps,
  .personas,
  .faq,
  .final-cta {
    padding: 60px 24px;
  }

  .usps__grid,
  .personas__grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .usps__title,
  .personas__title,
  .faq__title {
    font-size: 28px;
  }

  .showcase,
  .story {
    grid-template-columns: 1fr;
  }

  .showcase__details,
  .story__text {
    padding: 40px 24px;
  }

  .story__title {
    font-size: 24px;
  }

  /* Final CTA */
  .final-cta__title {
    font-size: 30px;
  }

  .btn--large {
    padding: 16px 36px;
    font-size: 12px;
  }

  .footer {
    padding: 24px;
  }
}
```

- [ ] **Step 3: Verify responsive in browser**

Use browser DevTools to test at:
- 1440px (desktop) — full layout
- 900px (tablet) — 2-column grids, stacked splits
- 375px (mobile) — single column, hamburger menu, smaller headings

Test hamburger menu on mobile: opens full-screen overlay, X animation on button, clicking link closes menu.

- [ ] **Step 4: Commit**

```bash
git add css/style.css
git commit -m "feat: add responsive CSS for tablet and mobile breakpoints"
```

---

### Task 11: Download Images & Final Polish

**Files:**
- Create: `images/hero-bg.jpg`
- Create: `images/product-showcase.jpg`
- Create: `images/sfeerbeeld.jpg`

- [ ] **Step 1: Download images from the current site**

Fetch the page source to find image URLs:

```bash
curl -s "https://thestands.nl/moederdagcadeau-stijlvolle-vrouw-tassenstandaard/" | grep -oP 'https://[^"]+\.(jpg|jpeg|png|webp)' | sort -u
```

Download the relevant images into `images/`. If specific URLs can't be found, create dark placeholder images:

```bash
# Example — adjust URLs based on what curl finds
cd "/Users/dannyelkabli/Website's/thestands-redesign/images"
# curl -o hero-bg.jpg "URL_FROM_SITE"
# curl -o product-showcase.jpg "URL_FROM_SITE"
# curl -o sfeerbeeld.jpg "URL_FROM_SITE"
```

If images can't be downloaded, the page still works — the CSS gradient backgrounds serve as fallbacks.

- [ ] **Step 2: Full visual review in browser**

Open `index.html` and review the complete page:
- [ ] Hero: full-screen, dark overlay, gold accents, CTA visible
- [ ] USPs: 3 cards, proper spacing, hover works
- [ ] Product Showcase: split layout, specs readable
- [ ] Persona Cards: 3 cards with gold border-bottom, hover lifts
- [ ] Storytelling: split layout (reversed), quote in gold
- [ ] FAQ: accordion opens/closes, gold icons rotate
- [ ] Final CTA: large button, trust signals
- [ ] Footer: subtle, minimal
- [ ] Scroll animations: sections fade in
- [ ] Mobile: hamburger menu works, all sections stack properly
- [ ] No console errors

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add images and complete landing page"
```

---

## Summary

| Task | What it builds |
|------|---------------|
| 1 | Project setup — HTML skeleton, CSS foundation, empty JS |
| 2 | Hero section — full-screen with nav, CTA, gold accents |
| 3 | USPs section — 3-card grid |
| 4 | Product Showcase — magazine split layout |
| 5 | Persona Cards — 3 cards with hover effects |
| 6 | Storytelling — reversed split layout |
| 7 | FAQ — accordion markup and styles |
| 8 | Final CTA + Footer |
| 9 | JavaScript — FAQ accordion, scroll animations, hamburger menu |
| 10 | Responsive CSS — tablet and mobile breakpoints |
| 11 | Images download & final review |
