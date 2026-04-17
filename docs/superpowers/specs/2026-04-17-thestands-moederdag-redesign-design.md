# The Stands — Moederdagcadeau Landingspagina Redesign

## Doel

Redesign van de bestaande Moederdagcadeau-landingspagina van The Stands (thestands.nl) met een premium, luxe "Editorial Luxury" uitstraling. De pagina promoot de tassenstandaard als stijlvol Moederdagcadeau.

## Scope

- Eén losstaande landingspagina
- Pure HTML/CSS/JS — geen framework, geen build-stap
- CTA-knoppen linken door naar de bestaande webshop op thestands.nl
- Afbeeldingen worden overgenomen van de huidige site

## Visuele Richting: Editorial Luxury

De pagina voelt als een spread uit een luxe lifestyle magazine. Donker, elegant, met gouden accenten.

### Kleurenpalet

| Kleur | Hex | Toepassing |
|-------|-----|------------|
| Rich Black | `#0D0D0D` | Hoofdachtergrond |
| Dark Surface | `#1A1A1A` | Cards, alternatieve secties |
| Antique Gold | `#C9A96E` | Accenten, CTA-knoppen, highlights |
| Warm Ivory | `#F5F0EB` | Headings, primaire tekst |
| Soft Grey | `#A0A0A0` | Body tekst |

### Typografie

- **Headings:** Playfair Display (serif), 400 weight — elegant, magazine-achtig
- **Body:** System sans-serif stack (`-apple-system, 'Helvetica Neue', sans-serif`) — clean en leesbaar
- **Accenten:** Playfair Display italic in goud voor emotionele highlights
- **Labels:** Sans-serif, uppercase, letter-spacing 2-4px, klein (11-12px)

### Design Elementen

- Dunne gouden lijnen als sectie-scheidingen
- Subtiele gradient overlays op afbeeldingen
- Ruime whitespace tussen secties
- Smooth scroll-animaties (CSS `scroll-behavior: smooth`, optioneel JS fade-in op scroll)
- Geen border-radius (scherpe hoeken) behalve bij afbeelding-placeholders
- Gouden onderrand op cards als accent

## Pagina Structuur

### Sectie 1: Hero (Full-Screen)

- **Layout:** Full viewport height, gecentreerde content
- **Achtergrond:** Productfoto van de huidige site met donkere gradient overlay (60-70% opacity)
- **Navigatie:** Transparante topbar — "THE STANDS" logo links, 3 links rechts (Shop, Over Ons, Moederdag). "Moederdag" in goud als actieve staat
- **Content:**
  - Subheading: "Moederdag 2026 · Limited Editie" — goud, uppercase, klein
  - Headline: "Het Cadeau Dat Ze *Elke Dag* Waardeert" — 52px Playfair Display, "Elke Dag" in goud italic
  - Beschrijving: Eén zin over het product — 17px, grijs
  - CTA-knop: "BESTEL NU →" — gouden achtergrond, zwarte tekst, uppercase, ruime padding
  - Urgentie-tekst: "Bestel vóór 7 mei · Gratis cadeauverpakking" — klein, grijs
- **Decoratie:** Dunne gouden verticale lijn boven en onder de content
- **Scroll-indicator:** "Scroll" label met verticale lijn onderaan

### Sectie 2: Waarom Dit Cadeau Anders Is (USPs)

- **Layout:** Gecentreerde heading, 3-koloms grid
- **Heading:** "Waarom Dit Cadeau *Anders* Is" — 36px, "Anders" in goud italic
- **Subtext:** "Geen bloemen die verwelken. Geen parfum dat opraakt."
- **3 USP-kaarten** (border, geen achtergrond):
  1. ✦ Nederlands Design — vakmanschap
  2. ◆ Dagelijks Plezier — ze denkt elke dag aan jou
  3. ♦ Persoonlijk & Stijlvol — past in elk interieur

### Sectie 3: Product Showcase (Magazine Split)

- **Layout:** 50/50 grid — afbeelding links, specificaties rechts
- **Achtergrond:** Iets lichter dan hoofdachtergrond (`#111`)
- **Links:** Productfoto van de tassenstandaard (van huidige site)
- **Rechts:**
  - Label: "HET PRODUCT" — goud, uppercase
  - Titel: "De Tassenstandaard" — 32px Playfair Display
  - Specificatie-rijen met label/waarde paren, gescheiden door dunne lijnen:
    - Materiaal: Gepoedercoat staal
    - Afmeting: Compact genoeg voor elke ruimte
    - Ontwerp: Minimalistisch Nederlands design
    - Geschikt voor: Handtassen, shoppers, rugzakken

### Sectie 4: Voor Wie Is Dit Perfect? (Persona Cards)

- **Layout:** Gecentreerde heading, 3-koloms grid
- **Heading:** "Voor Wie Is Dit *Perfect?*" — "Perfect?" in goud italic
- **3 persona-kaarten** (donkere achtergrond `#1A1A1A`, gouden border-bottom):
  1. 👜 De Tassenliefhebber
  2. 🏠 De Interieurliefhebber
  3. 💼 De Drukke Professional
- Elke kaart bevat: emoji, titel (Playfair Display), korte beschrijving

### Sectie 5: Cadeau-Ervaring (Storytelling)

- **Layout:** 50/50 grid — tekst links, sfeerbeeld rechts (omgekeerde richting t.o.v. sectie 3)
- **Achtergrond:** `#111`
- **Links:**
  - Label: "STEL JE VOOR" — goud, uppercase
  - Headline: "Moederdag Ochtend. *Ze opent jouw cadeau.*" — goud italic voor tweede regel
  - Verhalende paragraaf over het moment van uitpakken
  - Afsluitend citaat: "*Dat vergeet ze niet.*" — Playfair Display, goud, italic
- **Rechts:** Sfeerbeeld (van huidige site)

### Sectie 6: FAQ (Accordion)

- **Layout:** Gecentreerde heading, smalle kolom (max 650px)
- **Heading:** "Veelgestelde Vragen"
- **FAQ-items** met accordion-functionaliteit:
  1. **Komt het op tijd voor Moederdag?** — "Ja! Bestel vóór 7 mei en je ontvangt het ruim op tijd voor Moederdag (11 mei). We verzenden met zorg zodat het perfect aankomt."
  2. **Kan ik het laten inpakken als cadeau?** — "Uiteraard! Elke bestelling wordt standaard in een luxe cadeauverpakking geleverd. Voeg eventueel een persoonlijk kaartje toe bij het afrekenen."
  3. **Voor welke tassen is de standaard geschikt?** — "De standaard is ontworpen voor handtassen, shoppers, clutches en rugzakken. Of het nu een designer tas is of je dagelijkse shopper — hij houdt ze allemaal mooi in vorm."
  4. **Wat als ze het al heeft?** — "Retourneren kan altijd binnen 30 dagen, geen vragen gesteld. Maar eerlijk? Eentje extra voor in de slaapkamer of bij de voordeur is net zo handig."
- **Interactie:** Klik op vraag om antwoord te tonen/verbergen
- **Styling:** Gouden +/− iconen, dunne scheidingslijnen, antwoord in grijs

### Sectie 7: Final CTA

- **Layout:** Gecentreerd, ruime padding
- **Achtergrond:** Subtiele gradient van `#0D0D0D` naar warm-donker
- **Content:**
  - Gouden scheidingslijn bovenaan
  - Headline: "Maak Deze Moederdag *Onvergetelijk*" — 40px, "Onvergetelijk" in goud italic
  - Beschrijving: Urgentie + gratis cadeauverpakking
  - CTA-knop: "BESTEL HET PERFECTE CADEAU →" — groter dan hero-CTA
  - Trust-signalen: "Gratis verzending · 30 dagen retour · Nederlands design"
- **Footer:** Logo + copyright, minimaal

## Responsive Gedrag

- **Desktop (1024px+):** Volledige layout zoals beschreven, split grids naast elkaar
- **Tablet (768-1023px):** Split grids worden gestapeld, grid-kolommen worden 2 breed
- **Mobiel (<768px):** Alles gestapeld, hero-tekst kleiner (36px heading), persona/USP kaarten onder elkaar, nav wordt hamburger-menu

## Interactiviteit

- **Smooth scroll:** CSS `scroll-behavior: smooth` op html
- **Fade-in animaties:** Secties faden in bij scrollen (IntersectionObserver)
- **FAQ accordion:** Klik om antwoorden te tonen/verbergen met CSS transition
- **Hover-effecten:** CTA-knoppen krijgen lichtere goudtint, cards krijgen subtiele border-kleurverandering

## Bestandsstructuur

```
thestands-redesign/
├── index.html          # Volledige landingspagina
├── css/
│   └── style.css       # Alle styling
├── js/
│   └── main.js         # Scroll-animaties, FAQ accordion, hamburger menu
└── images/             # Productfoto's (gedownload van huidige site)
```

## Afbeeldingen

De volgende afbeeldingen worden van de huidige site overgenomen en lokaal opgeslagen in `images/`:

| Bestand | Bron | Gebruik |
|---------|------|---------|
| `hero-bg.jpg` | Hero-afbeelding van de huidige pagina (zwarte standaard in woonkamer) | Hero achtergrond met overlay |
| `product-showcase.jpg` | Productfoto close-up van de tassenstandaard | Sectie 3: Product Showcase links |
| `sfeerbeeld.jpg` | Sfeerbeeld/lifestyle foto van de huidige pagina | Sectie 5: Cadeau-Ervaring rechts |

Afbeeldingen worden gedownload tijdens implementatie. Als een afbeelding niet beschikbaar is, wordt een donkere placeholder met tekst gebruikt totdat de juiste afbeelding wordt aangeleverd.

## Content Bron

Alle tekst wordt overgenomen van de huidige pagina op thestands.nl/moederdagcadeau-stijlvolle-vrouw-tassenstandaard/, maar ingekort en herschreven voor de magazine-stijl. De emotionele copy wordt behouden maar strakker gemaakt.

## CTA Links

Alle "Bestel Nu" knoppen linken naar de productpagina op de bestaande webshop van The Stands. De exacte URL wordt geconfigureerd als variabele bovenaan het HTML-bestand voor makkelijk aanpassen.
