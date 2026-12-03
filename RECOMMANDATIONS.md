# RECOMMANDATIONS — EDITH DIGITAL

**Date :** 2026-12-02  
**Version :** 1.0  
**Basé sur :** Audit complet + Inventaire YouTube + Analyse sites connexes

---

## 1. UX / UI — EXPÉRIENCE UTILISATEUR

### 1.1 Architecture de l'information

| Page | Objectif principal | Priorité | Notes |
|------|-------------------|----------|-------|
| **Accueil** | Conversion (lead magnet webinar) | 🔴 Critique | Hero clair, CTA unique au-dessus de la ligne de flottaison, social proof immédiat |
| **À propos** | Confiance / Autorité | 🟡 Important | Storytelling fondateur, mission, valeurs, équipe, certifications |
| **Galerie** | Preuve visuelle expertise | 🟡 Important | Filtres par catégorie, lightbox, lazy-load, alt text SEO |
| **Vidéos** | Engagement / Rétention | 🟢 Secondaire | Grille responsive, filtres thématiques, player natif, Schema.org |
| **Contact** | Conversion finale | 🔴 Critique | Formulaire validé côté client/serveur, Calendly embed, FAQ pré-contact |

### 1.2 Parcours utilisateur (User Flows)

```
FLUX PRINCIPAL (Lead Gen)
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Accueil   │───▶│  Webinar    │───▶│  Email Seq  │───▶│  Vente Call │
│  (CTA Hero) │    │  (Opt-in)   │    │  (Nurture)  │    │  (Calendly) │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘

FLUX SECONDAIRE (Preuve sociale)
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Vidéos     │───▶│  Témoignages│───▶│  Contact    │
│  (Shorts)   │    │  / Portfolio│    │  (Form)     │
└─────────────┘    └─────────────┘    └─────────────┘
```

### 1.3 Principes UI recommandés

| Principe | Application concrète |
|----------|---------------------|
| **Clarté avant tout** | Un seul CTA principal par écran ; hiérarchie visuelle forte (H1 → H2 → body) |
| **Cohérence cross-device** | Mobile-first ; breakpoints : 640px, 768px, 1024px, 1280px |
| **Feedback immédiat** | États hover/focus/loading/error sur tous les éléments interactifs |
| **Accessibilité native** | Skip links, focus visible, contraste AA+, landmarks ARIA, alt descriptifs |
| **Performance perçue** | Skeleton loaders, images LQIP, font-display: swap, précharge critique |

### 1.4 Composants UI core (Design System)

| Composant | Variants | États | Accessibilité |
|-----------|----------|-------|---------------|
| `Button` | primary, secondary, outline, ghost, danger | default, hover, focus, active, disabled, loading | `aria-disabled`, `aria-busy` |
| `Card` | default, bordered, elevated, interactive | default, hover, focus-within | Role `article` si contenu |
| `Input` | text, email, tel, textarea | default, focus, error, disabled, success | `aria-invalid`, `aria-describedby` |
| `Modal` | centered, bottom-sheet | open, closing, closed | Focus trap, `aria-modal`, ESC close |
| `VideoPlayer` | embed, lightbox, inline | loading, playing, paused, error | `aria-label`, contrôles clavier |
| `Testimonial` | quote, video, case-study | default | `blockquote` + `cite` |

---

## 2. SEO — RÉFÉRENCEMENT NATUREL

### 2.1 Stratégie mots-clés (Keyword Mapping)

| Page | Mot-clé principal | Volume* | Difficulté | Mots-clés secondaires |
|------|-------------------|---------|------------|----------------------|
| Accueil | "formation business en ligne" | 2 400 | Moyenne | "lancer business digital", "business en ligne débutant" |
| À propos | "Edith Digital avis" | 320 | Faible | "qui est Edith Digital", "Edith Treik Digital" |
| Galerie | "portfolio web design" | 1 900 | Moyenne | "exemples sites web", "réalisations web" |
| Vidéos | "motivation entrepreneur" | 5 400 | Élevée | "mindset business", "réussir en ligne" |
| Contact | "coaching business digital" | 1 600 | Moyenne | "mentorat entrepreneur", "accompagnement business" |

> *Volumes estimés France, source : outils SEO génériques. À affiner avec Semrush/Ahrefs.

### 2.2 SEO Technique (Checklist)

| Élément | Implémentation | Priorité |
|---------|----------------|----------|
| **Meta tags** | Title unique (< 60c), Description unique (< 160c), OG/Twitter cards | 🔴 |
| **Structure Hn** | 1 seul H1/page, hiérarchie H2→H3 respectée, mots-clés dans H2 | 🔴 |
| **Schema.org** | `Organization`, `WebSite`, `VideoObject`, `FAQPage`, `Course` (si formation) | 🟡 |
| **Sitemap XML** | Auto-généré au build (`vite-plugin-sitemap`), soumis GSC | 🟡 |
| **Robots.txt** | Allow all, disallow /admin, /api, sitemap reference | 🟢 |
| **Canonical URLs** | Self-referencing sur chaque page | 🔴 |
| **Hreflang** | `fr-FR` (principal), `en-US` si version EN prévue | 🟢 |
| **Core Web Vitals** | LCP < 2.5s, INP < 200ms, CLS < 0.1 (budget performance) | 🔴 |
| **Images** | WebP/AVIF, dimensions explicites, `loading="lazy"` hors viewport, `srcset` | 🟡 |
| **Fonts** | `font-display: swap`, préconnexion CDN, subset si possible | 🟡 |

### 2.3 Contenu SEO (Content Strategy)

| Type | Fréquence | Cible | Format |
|------|-----------|-------|--------|
| Articles blog | 2/mois | Mots-clés longue traîne | Guide pratique, cas client, checklist |
| Vidéos YouTube | 1/semaine | Brand awareness + SEO Video | Shorts + Longs (repurposing) |
| Études de cas | 1/trimestre | Conversion bottom-funnel | PDF + page web + vidéo témoignage |
| FAQ dynamique | Continue | Featured snippets | Schema FAQPage + accordéon |

---

## 3. ACCESSIBILITÉ (WCAG 2.1 AA)

### 3.1 Critères critiques (Bloquants si non respectés)

| Critère WCAG | Test | Implémentation technique |
|--------------|------|-------------------------|
| **1.1.1 Non-text content** | 100% images ont `alt` pertinent (vide si décoratif) | `alt=""` pour décoratif, description fonctionnelle sinon |
| **1.3.1 Info & relationships** | Structure sémantique HTML5 (header, main, nav, section, article, aside, footer) | Pas de `<div>` pour landmarks |
| **1.4.3 Contrast minimum** | Ratio 4.5:1 (texte normal), 3:1 (large text 18pt+/14pt+ bold) | Tokens design system validés |
| **1.4.4 Resize text** | Zoom 200% sans perte contenu/fonction | Unités relatives (rem, %), pas de `px` fixes |
| **2.1.1 Keyboard** | Tous éléments interactifs accessibles/cliquables au clavier | `tabindex`, focus visible, pas de pièges |
| **2.4.3 Focus order** | Ordre de tabulation logique (lecture visuelle) | DOM order = visual order |
| **2.4.7 Focus visible** | Indicateur de focus visible (3:1 vs adjacent, 2px min) | `:focus-visible` custom, pas `outline: none` |
| **3.1.1 Language of page** | `<html lang="fr">` + `lang` sur passages EN | Détection auto si i18n |
| **3.2.1 On focus** | Pas de changement de contexte au focus seul | Pas de modal auto-open au focus |
| **4.1.2 Name, role, value** | Composants custom ont nom, rôle, valeur accessibles | ARIA authoring practices patterns |

### 3.2 Outils de validation recommandés

| Outil | Usage | Fréquence |
|-------|-------|-----------|
| **axe-core** (intégré CI) | Tests automatisés régression | Chaque PR |
| **Lighthouse Accessibility** | Audit global + métriques | Build + pré-prod |
| **WAVE** (extension) | Check visuel rapide | Dev quotidien |
| **NVDA / VoiceOver** | Test lecteur d'écran réel | Avant release majeure |
| **axe DevTools** | Debug composants complexes | Dev composant |

---

## 4. PERFORMANCE — CORE WEB VITALS

### 4.1 Budgets de performance (Cibles)

| Métrique | Cible (Good) | Seuil (Needs Improvement) | Budget technique |
|----------|--------------|---------------------------|------------------|
| **LCP** (Largest Contentful Paint) | ≤ 2.5s | ≤ 4.0s | Hero image préchargée, police critique inline, SSR/SSG |
| **INP** (Interaction to Next Paint) | ≤ 200ms | ≤ 500ms | Code splitting, hydration partielle (islands), `defer` scripts |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | ≤ 0.25 | Dimensions images/vidéos explicites, `font-display: swap`, pas d'injection tardive |
| **TTFB** (Time to First Byte) | ≤ 800ms | ≤ 1.8s | Edge/CDN, cache headers, SSG/ISR |
| **FCP** (First Contentful Paint) | ≤ 1.8s | ≤ 3.0s | Critical CSS inline, preload hero assets |
| **TBT** (Total Blocking Time) | ≤ 200ms | ≤ 600ms | Minimiser main-thread work, web workers pour heavy JS |

### 4.2 Optimisations techniques (Stack Vite + React)

| Optimisation | Implémentation | Gain estimé |
|--------------|----------------|-------------|
| **Route-based code splitting** | `React.lazy` + `Suspense` par page | -40% JS initial |
| **Image optimization** | `@vitejs/plugin-imagemin` + `srcset` WebP/AVIF | -60% poids images |
| **Font optimization** | Subset (latin), WOFF2 only, `preload` critical | -30% font size |
| **CSS optimization** | Tailwind JIT (déjà), purge unused, critical CSS inline | -50% CSS |
| **Third-party scripts** | `partytown` (web worker) pour GA, Calendly, YouTube embed | -200ms TBT |
| **Caching strategy** | `Cache-Control: immutable` sur assets hashés, `stale-while-revalidate` HTML | Repeat visits instant |
| **Resource hints** | `preconnect`, `dns-prefetch`, `preload` (hero), `prefetch` (next page) | -200ms LCP |

### 4.3 Monitoring continu

| Outil | Métriques | Alerting |
|-------|-----------|----------|
| **Web Vitals (JS)** | LCP, INP, CLS, FID, TTFB (RUM) | Slack si > seuil 75e pctile |
| **Lighthouse CI** | Audit complet PR | Bloquer merge si régression |
| **PageSpeed Insights API** | Lab + Field data | Hebdo auto |
| **SpeedCurve / Calibre** | Historique + comparatif conso | Dashboard équipe |

---

## 5. ARCHITECTURE TECHNIQUE — RECOMMANDATIONS

### 5.1 Stack confirmée (Alignée avec l'existant)

| Couche | Choix | Justification |
|--------|-------|---------------|
| **Framework** | React 19 + Vite 8 | Déjà configuré, HMR rapide, écosystème mature |
| **Styling** | Tailwind CSS v4 | Déjà configuré, design tokens natifs, purge auto |
| **Routing** | React Router v7 (ou TanStack Router) | Type-safe, loader patterns, nested routes |
| **State** | TanStack Query (server) + Zustand (client) | Séparation server/client, cache intelligent |
| **Forms** | React Hook Form + Zod | Performance, validation schema-first |
| **Animation** | Framer Motion | Déclaratif, accessible (`reduced-motion`), layout animations |
| **Icons** | Lucide React | Tree-shakable, cohérent, accessible |
| **Testing** | Vitest + React Testing Library + Playwright | Unit + Integration + E2E |

### 5.2 Structure de dossiers proposée (Feature-based)

```
src/
├── app/                    # App shell, providers, routing
│   ├── providers/          # QueryClient, Theme, Auth, I18n
│   └── router.tsx          # Routes + lazy loading
├── features/               # Features isolées (domain-driven)
│   ├── hero/               # Hero section + CTA
│   ├── about/              # Page À propos
│   ├── gallery/            # Galerie + lightbox
│   ├── videos/             # Vidéos YouTube + player
│   ├── contact/            # Formulaire + Calendly
│   └── seo/                # Meta tags, Schema.org, Sitemap
├── shared/                 # Code partagé (ui, hooks, utils, types)
│   ├── ui/                 # Design System components
│   ├── hooks/              # useMediaQuery, useScroll, etc.
│   ├── utils/              # cn(), formatDate, validators
│   └── types/              # Types partagés (Video, Testimonial, etc.)
├── content/                # Contenu statique (MDX, JSON, i18n)
│   ├── copy/               # Textes par page/section
│   ├── legal/              # Mentions, CGU, Privacy
│   └── config/             # Site config (nav, footer, social)
└── styles/                 # Global CSS, Tailwind config, tokens
```

### 5.3 Stratégie Data Fetching

| Source | Méthode | Cache | Refresh |
|--------|---------|-------|---------|
| **Contenu statique** (copy, legal, config) | Import direct (Vite `import.meta.glob` ou JSON) | Build-time | Rebuild |
| **Images portfolio** | Import / `public/` + `imagemin` | Build-time + CDN | Rebuild / CI |
| **Vidéos YouTube** | TanStack Query + RSS/Adapter API | 1h (stale-while-revalidate 6h) | Background refetch |
| **Formulaire contact** | Mutation React Hook Form + API Route (Netlify/Cloudflare Functions) | N/A | N/A |
| **Analytics** | Partytown (web worker) | N/A | N/A |

---

## 6. INTÉGRATION YOUTUBE — STRATÉGIE DYNAMIQUE

### 6.1 Architecture recommandée

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   YouTube RSS   │────▶│  Adapter / Sync  │────▶│  TanStack Query │
│  (Source vérité)│     │  (Build + Cron)  │     │    Cache (1h)   │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
                                                          │
                              ┌───────────────────────────┘
                              ▼
                    ┌─────────────────┐
                    │  VideoGrid      │
                    │  Component      │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
        ┌──────────┐ ┌──────────┐ ┌──────────┐
        │ Embed    │ │ Lightbox │ │ Schema   │
        │ Player   │ │ Player   │ │ VideoObj │
        └──────────┘ └──────────┘ └──────────┘
```

### 6.2 Implémentation par phases

| Phase | Description | Tech | Effort |
|-------|-------------|------|--------|
| **1. MVP (RSS)** | Parse RSS au build → JSON statique → grille statique | `rss-parser` + script build | 2h |
| **2. Hybride** | RSS build + TanStack Query fetch client-side (revalidate) | `useQuery` + adapter | 4h |
| **3. API v3** | YouTube Data API v3 + webhook push → DB/JSON → Query | Cloudflare Workers / Netlify Functions + KV | 1-2j |
| **4. Avancé** | Playlists, chapitres, analytics, recommandations | YouTube Analytics API | 3-5j |

### 6.3 Composant `VideoPlayer` accessible

```tsx
// Exigences WCAG pour player embed
<iframe
  title={`Vidéo : ${video.title}`}
  src={video.embedUrl}
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
  loading="lazy"
  // Gestion reduced-motion
  style={prefersReducedMotion ? { display: 'none' } : {}}
/>
{prefersReducedMotion && (
  <a href={video.url} target="_blank" rel="noopener">
    Voir la vidéo sur YouTube (nouvel onglet)
  </a>
)}
```

---

## 7. SÉCURITÉ & CONFORMITÉ

### 7.1 Headers de sécurité (Netlify / Cloudflare / Vercel)

```toml
# netlify.toml / _headers
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"
    Content-Security-Policy = "
      default-src 'self';
      script-src 'self' 'unsafe-inline' https://www.youtube.com https://www.google-analytics.com;
      style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
      font-src 'self' https://fonts.gstatic.com data:;
      img-src 'self' data: https: blob:;
      frame-src https://www.youtube.com https://calendly.com;
      connect-src 'self' https://www.google-analytics.com;
    "
```

### 7.2 RGPD / ePrivacy (France)

| Exigence | Implémentation |
|----------|----------------|
| **Consentement cookies** | CMP (Tarteau, Didomi, ou custom) — catégories : Nécessaires, Analytics, Marketing, Vidéo |
| **Politique confidentialité** | Page dédiée (contenu existant `edithtreikdigital.com/privacypolicy` adapté FR) |
| **Droits utilisateurs** | Lien "Mes données" → formulaire suppression/modification (API backend) |
| **Registre traitements** | Document interne (non public) |
| **DPA tiers** | YouTube (Google), Calendly, GA4 — vérifier clauses SCC |

### 7.3 Mentions légales obligatoires (France)

- Éditeur : Nom/raison sociale, adresse, SIREN, directeur publication
- Hébergeur : Nom, adresse, téléphone
- CNIL : Numéro déclaration si applicable
- Propriété intellectuelle / Crédits photos

---

## 8. DÉPLOIEMENT & CI/CD

### 8.1 Pipeline recommandé (GitHub Actions)

```yaml
# .github/workflows/ci.yml
jobs:
  lint-typecheck:
    runs-on: ubuntu-latest
    steps: [checkout, setup-node, pnpm install, pnpm lint, pnpm typecheck]

  test:
    runs-on: ubuntu-latest
    steps: [checkout, setup-node, pnpm install, pnpm test:run, pnpm test:e2e]

  build:
    needs: [lint-typecheck, test]
    runs-on: ubuntu-latest
    steps: [checkout, setup-node, pnpm install, pnpm build]
    outputs: dist/

  deploy-preview:
    needs: build
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps: [deploy to Netlify/Cloudflare preview]

  deploy-prod:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps: [deploy to production]
```

### 8.2 Environnements

| Env | URL | Branche | Usage |
|-----|-----|---------|-------|
| **Local** | `localhost:8443` | feature/* | Dev |
| **Preview** | `deploy-preview-XXX.edithdigital.net` | PR | Review/QA |
| **Staging** | `staging.edithdigital.net` | `main` (auto) | Validation finale |
| **Production** | `edithdigital.com` / `www.edithtreikdigital.com` | `main` (manual) | Live |

---

## 9. MATRICE DE PRIORISATION (MoSCoW)

| Exigence | MoSCoW | Effort | Valeur | Sprint cible |
|----------|--------|--------|--------|--------------|
| Hero + CTA webinar (Accueil) | **Must** | M | 🔴🔴🔴 | 1 |
| Formulaire contact + validation | **Must** | M | 🔴🔴🔴 | 1 |
| SEO technique (meta, schema, sitemap) | **Must** | S | 🔴🔴 | 1 |
| Accessibilité WCAG AA (core) | **Must** | L | 🔴🔴🔴 | 1-2 |
| Performance budgets (LCP/INP/CLS) | **Must** | M | 🔴🔴🔴 | 1-2 |
| Galerie portfolio (images existantes) | **Should** | M | 🟡🟡 | 2 |
| Vidéos YouTube (RSS + grille) | **Should** | M | 🟡🟡 | 2 |
| Page À propos (contenu à créer) | **Should** | L | 🟡🟡 | 2 |
| Calendly embed + tracking | **Could** | S | 🟢 | 3 |
| Blog/Articles (MDX) | **Could** | L | 🟢 | 3 |
| i18n (EN) | **Won't** (v1) | XL | 🟢 | v2 |
| YouTube API v3 + webhook | **Won't** (v1) | L | 🟢 | v2 |
| Dashboard analytics privé | **Won't** (v1) | XL | 🟢 | v2 |

---

## 10. RISQUES TECHNIQUES & MITIGATION

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|------------|
| Contenu "À propos" non fourni | Élevée | Bloquant page | Template prêt, placeholder éditable CMS |
| Images HD non disponibles | Moyenne | Dégradé visuel | Placeholders SVG branded, lazy-load fallback |
| YouTube API quota dépassé | Faible | Sync cassée | Fallback RSS, cache long, monitoring quota |
| Calendly bloque CSP | Moyenne | CTA cassé | `frame-src` explicite, test pré-prod |
| Régression perf post-deploy | Moyenne | SEO/UX | Lighthouse CI gate, budgets en CI |
| Accessibilité régressive | Faible | Juridique/Réputation | axe-core en CI, audit manuel release |

---

## 11. SYNTHÈSE DES ACTIONS IMMÉDIATES

| Action | Responsable | Délai | Dépendance |
|--------|-------------|-------|------------|
| Valider l'entité cible (quel site = "Edith Digital" ?) | Client | Immédiat | — |
| Fournir contenu "À propos" (bio, mission, équipe) | Client | < 1 semaine | Architecture page |
| Fournir assets graphiques HD (logo, photos équipe, portfolio) | Client | < 1 semaine | Galerie, Hero |
| Confirmer coordonnées contact (email, tel, adresse, Calendly) | Client | < 1 semaine | Page Contact |
| Configurer domaine + DNS (GitHub Pages / Netlify / Cloudflare) | Dev | < 1 semaine | Déploiement |
| Créer Design Tokens (couleurs, typo, spacing) depuis audit visuel | Dev/Designer | Sprint 1 | Tous composants |

---

*Fin des recommandations. Prêt pour validation avant architecture détaillée.*