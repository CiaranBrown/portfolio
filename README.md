# Portfolio: Bricks child theme

The custom code behind my portfolio site: a WordPress site built with [Bricks Builder](https://bricksbuilder.io), [ACF](https://www.advancedcustomfields.com) and [Automatic.css](https://automaticcss.com).

> **Status:** in progress. The site is being built now, and this repo grows with it. Scores and the finished write-up go on the site's "How I built this site" page at launch.

## What's in here

```
bricks-child/
├── style.css               Theme header (no styles; layout lives in components)
├── functions.php           Loads the files below and enqueues assets
├── inc/
│   ├── post-types.php      Case studies and testimonials, plus the sector taxonomy
│   └── acf.php             Site Settings options page and acf-json save/load paths
├── acf-json/               ACF field groups, version-controlled as JSON
└── assets/
    ├── css/components/     One BEM component per file, built on ACSS tokens
    └── js/                 Small, dependency-free scripts (typing code window, copy email)
```

## How it's put together

- **Content:** case studies and testimonials are custom post types with ACF fields. Home, Work and each case study pull from them with Bricks query loops, so a new case study appears everywhere at once.
- **CSS:** Automatic.css tokens for space, colour and type; BEM class names; one component per stylesheet. No styling in Bricks' style panels.
- **JS:** no libraries. Each script does one job and checks `prefers-reduced-motion`.
- **Accessibility:** WCAG 2.2 AA as the target: semantic landmarks and headings, keyboard access, visible focus, checked contrast, reduced motion respected.
- **Performance:** self-hosted fonts, WebP/AVIF images, no slider or animation plugins.

## Using it

1. Install Bricks (parent theme), ACF Pro and Automatic.css.
2. Copy `bricks-child/` into `wp-content/themes/` and activate **Portfolio (Bricks child)**.
3. In ACF, sync the field groups from `acf-json/`.

## Author

Ciaran Brown, WordPress developer.

## Fonts

The font files are self-hosted but not committed (Satoshi's licence doesn't allow redistribution). Put these in `bricks-child/assets/fonts/`:

- `satoshi-variable.woff2`: Satoshi variable, from [Fontshare](https://www.fontshare.com/fonts/satoshi)
- `instrument-serif-italic.woff2`: Instrument Serif italic (SIL OFL), from Google Fonts or Fontsource
- `instrument-serif-regular.woff2`: Instrument Serif upright (SIL OFL), Fontsource `latin-400-normal`
- `jetbrains-mono-variable.woff2`: JetBrains Mono variable (SIL OFL), from Google Fonts or Fontsource
