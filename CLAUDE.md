# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Site vitrine pour **RiseUp Communication**, une agence proposant : support de communication, personnalisation textile (broderie, sérigraphie, DTF), community management, identité visuelle et consulting.

Direction artistique : épuré, moderne, design premium — inspiré d'Apple. Animations soignées, typographie forte, palette sombre (#115462 vert pétrole + #c1a156 or). Fond de page : `#FAFAF8`.

## Commands

```bash
npm run dev       # Dev server (Vite)
npm run build     # TypeScript check + build prod
npm run lint      # ESLint
npm run preview   # Preview build prod
```

## Stack

- React 19 + TypeScript, Vite 7
- SCSS (sass-embedded) — pas de CSS-in-JS, pas de Tailwind
- react-router-dom (BrowserRouter, routes multi-pages)
- Pas de librairie d'animation externe — tout est fait en CSS + IntersectionObserver + requestAnimationFrame

## Architecture

### Routing (`src/App.tsx`)

| Route | Page |
|---|---|
| `/` | `Home` |
| `/support-communication` | `SupportCommunication` |
| `/broderie` | `PersonnalisationTextile` |
| `/community-management` | `CommunityManagement` |
| `/identite-visuelle` | `IdentiteVisuelle` |
| `/consulting` | `Consulting` |

`ScrollToTop` est monté dans `App` — il scroll en haut à chaque changement de route.

### Structure des dossiers

```
src/
├── pages/              # Une page = un dossier (TSX + SCSS)
├── layout/             # Header, Footer, Menu (déplacés hors de components/)
├── components/         # Composants réutilisables
│   ├── CTA/            # Bouton mailto paramétrable (label, subject, domain)
│   ├── ServiceCard/    # Carte service (reverse, href pour navigation)
│   ├── ScrollToTop/    # Scroll to top au changement de route
│   └── ...
├── hooks/
│   └── useReveal.ts    # IntersectionObserver global — ajoute .is-visible sur .reveal-block
└── styles/
    └── _service-animations.scss  # Animations héro + scroll reveal partagées entre pages de service
```

### Composants actifs (dans Home)

| Composant | Rôle |
|---|---|
| `layout/Header/Header` | Navbar sticky avec burger mobile, scroll-lock sur menu ouvert |
| `layout/Menu/Menu` | Liens de navigation — lien Accueil visible en mobile uniquement |
| `layout/Footer/Footer` | Pied de page avec réseaux sociaux réels |
| `Welcome/Welcome` | Hero section, parallaxe JS natif sur titre/sous-titre/texte |
| `ServiceCard` | Bloc service réutilisable, props : `reverse`, `href`, `index` |
| `Nous/Nous` | Section "Qui sommes nous", reveal IntersectionObserver |
| `Clients/Clients` | Ticker de logos clients (aria-hidden + sr-only list) |
| `CarrouselReview/CarouselReview` | Carrousel infini CSS, props : `showBand`, `showStars` |
| `CTA/CTA` | Bouton mailto, props : `label`, `subject`, `domain` |

### Structure d'une page de service

Chaque page de service suit ce pattern :
1. **Hero** — breadcrumb + label + h1 deux tons + description + CTA + image grisée
2. **Notre approche** — layout deux colonnes sticky (titre gauche, texte droit)
3. **Sections spécifiques** — selon le service (ex : 3 techniques pour textile, formulaire pour identité visuelle)
4. **CTA final** — titre deux tons centré + bouton

Toutes les pages importent `_service-animations.scss` et appellent `useReveal()`.

### Conventions SCSS

- Chaque composant/page a son propre fichier `.scss` colocalisé
- `src/index.scss` importe `reset.scss`, déclare la font Kiona, `.sr-only`, `:focus-visible`, `prefers-reduced-motion`
- Breakpoints : mobile `768px`, tablette `1150px`
- Couleurs : `#115462` (vert pétrole), `#c1a156` (or/accent), `#FAFAF8` (fond)
- Pas de variables SCSS centralisées — utiliser les valeurs hex directement

### Typographies

- **Kiona** (custom, `public/fonts/Kiona-Regular.ttf`) : font principale brand — labels, textes courants
- **ff-cocon-pro** : titres et blockquotes (Adobe Fonts CDN dans `index.html`)

### Animations

Deux patterns coexistent :

1. **Hero au chargement** (pages de service) : keyframes CSS dans `_service-animations.scss`
   - `.service-hero__breadcrumb/label/title/description/actions` → `svc-fadeInLeft` / `svc-fadeInUp`
   - `.service-hero__visual` → `svc-fadeInRight`

2. **Scroll reveal** : hook `useReveal()` + classe CSS `.reveal-block`
   - Ajouter `reveal-block` sur l'élément → il démarre à `opacity:0 translateY(40px)`
   - Le hook IntersectionObserver ajoute `.is-visible` → transition CSS
   - Délais optionnels : `reveal-block--delay-1` (0.15s), `--delay-2` (0.3s), `--delay-3` (0.45s)

3. **Parallaxe** (Welcome) : `scroll` event + `requestAnimationFrame` avec `will-change: transform`

### SEO

- `index.html` : Open Graph, Twitter Card, JSON-LD `ProfessionalService`
- `public/sitemap.xml` : toutes les routes
- `public/robots.txt` : Allow all + référence sitemap
- Domaine : `https://www.riseup-communication.com`
