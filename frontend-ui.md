# MyDexBot Frontend — Media Replacement Checklist

> **This file is git-ignored and will NOT be committed.**

---

## 🔴 DELETED — Must Be Replaced

These were removed during the scrub and have **no replacement yet**.

### Root-Level Directories (deleted entirely)
| What was removed | Notes |
|---|---|
| `/fonts/` (52 font files) | Duplicate of `public/fonts/` — not needed separately |
| `/images/` (18 files) | Duplicate of `public/images/` — not needed separately |
| `/media/` | Empty duplicate dir |
| `index.html` (377KB) | Original scraped Robinhood EU page — contained all original branding, CDN refs, Dutch-language content. **Fully removed.** |
| `goals.md` | Empty file — removed |

### Deleted Robinhood Favicons (from `public/images/`)
| File | Size | Replacement Needed |
|---|---|---|
| `rh_favicon_32.png` | 621B | ✅ Need MyDexBot 32x32 favicon |
| `rh_favicon_60.png` | 1KB | ✅ Need MyDexBot 60x60 apple-touch-icon |
| `rh_favicon_76.png` | 1.3KB | ✅ Need MyDexBot 76x76 apple-touch-icon |
| `rh_favicon_120.png` | 2KB | ✅ Need MyDexBot 120x120 apple-touch-icon |
| `rh_favicon_152.png` | 2KB | ✅ Need MyDexBot 152x152 apple-touch-icon |

### Deleted JS Bundle (from `public/js/`)
| What | Notes |
|---|---|
| `public/js/` (27 files, ~6MB total) | Original Robinhood webpack bundles, Ninetailed A/B testing SDK, image CDN loaders, consent management `bundle.js`. **All Robinhood CDN references lived here.** Not used by the Next.js app — safe to delete. |

---

## 🟡 STILL IN REPO — Needs MyDexBot Replacement

These files are currently in `public/` and are actively referenced by components. They work but are **placeholder / scaffold assets** that should be swapped for real MyDexBot branded media.

### Hero Section — `src/components/HeroSection.tsx`
| Asset | Path | Type | Purpose |
|---|---|---|---|
| Hero video (desktop) | `/media/EU_Web_Landing_Hero_Desktop_Short.webm` | video | Background loop behind hero headline |
| Hero video (mobile) | `/media/EU_Web_Landing_Hero_Mobile_Short.webm` | video | Mobile version of hero background |
| Hero fallback image | `/images/EU_Web_Landing_Hero_Desktop_Short.jpg` | image | Static fallback if video doesn't load |
| Hero fallback image (mobile) | `/images/EU_Web_Landing_Hero_Mobile_Short.jpg` | image | Not directly referenced but paired asset |

**Action:** Replace all 4 with MyDexBot-branded hero video + poster images.

### Invest / Strategies Section — `src/components/InvestSection.tsx`
| Asset | Path | Type | Purpose |
|---|---|---|---|
| Strategies phone mockup | `/images/mdb_crypto_mobile.png` | image | Phone screenshot showing bot strategies UI |

**Action:** Already MyDexBot-branded (`mdb_crypto_mobile.png`). Verify it's final or update with production screenshot.

### Crypto / Security Section — `src/components/CryptoSection.tsx`
| Asset | Path | Type | Purpose |
|---|---|---|---|
| Crypto BG (desktop) | `/images/landing-crypto-desktop.jpeg` | image | Full background image for security section |
| Crypto BG (wide) | `/images/landing-crypto-wide.jpeg` | image | Ultra-wide variant (≥1280px) |
| Crypto BG (tablet) | `/images/tablet_crypto_hero.jpeg` | image | Tablet variant (≤768px) |
| Crypto BG (mobile) | `/images/landing-crypto-mobile.jpg` | image | Mobile variant (≤425px) |

**Action:** Replace all 4 responsive variants with MyDexBot-branded security/crypto imagery.

### Futures / Execution Section — `src/components/FuturesSection.tsx`
| Asset | Path | Type | Purpose |
|---|---|---|---|
| Futures UI (desktop) | `/images/landing-futures-ui-desktop_2x.png` | image | Phone mockup showing trading execution UI |
| Futures UI (mobile) | `/images/landing-futures-ui-mobile_2x.png` | image | Mobile variant of the above |

**Action:** Replace with MyDexBot bot execution / strategy UI screenshots.

### Get Started CTA Section — `src/components/GetStartedSection.tsx`
| Asset | Path | Type | Purpose |
|---|---|---|---|
| CTA background video | `/media/abstract-digital-tunnel.mp4` | video (12MB) | Looping abstract animation behind CTA |
| CTA fallback image | `/images/Texture_1_Desktop.jpg` | image | Static fallback texture |
| Source .mov (unused) | `/media/abstract-digital-tunnel-animation.mov` | video (349MB!) | ⚠️ Original source file. **DELETE before push — way too large for git.** |
| Texture mobile (unused) | `/images/Texture_1_Mobile.jpg` | image | Not referenced in code but in public/ |

**Action:** Keep or replace the `.mp4`. **Must delete the 349MB `.mov` before git push.** Optionally replace with MyDexBot-branded animation.

### Unused Texture Videos (in `public/media/`)
| Asset | Path | Size | Referenced? |
|---|---|---|---|
| `Texture_1_Desktop.webm` | `/media/Texture_1_Desktop.webm` | 1.8MB | ❌ Not referenced |
| `Texture_1_Mobile.webm` | `/media/Texture_1_Mobile.webm` | 880KB | ❌ Not referenced |

**Action:** Safe to delete to reduce repo size.

---

## 🟢 ALREADY BRANDED — Keep As-Is

These are already MyDexBot-branded and actively used.

| Asset | Path | Used By |
|---|---|---|
| MyDexBot SVG logo | `/auth-logo.svg` | Navbar, Footer |
| MyDexBot favicon/logo | `/images/logo.png` | `layout.tsx` metadata, MarketOverviewCards |
| OpenGraph image | `/images/Opengraph-Landing-1.jpg` | Not referenced in code — consider replacing with MDB OG image |

---

## 🔵 FONTS — Decision Needed

The app uses 3 custom font families loaded from `public/fonts/` via `globals.css`:

| Font Family | Weights | Origin | Notes |
|---|---|---|---|
| **Capsule Sans Text** | 300, 400, 500, 700 | Robinhood proprietary | ⚠️ This is Robinhood's custom font. **Should be replaced** with a licensed alternative (Inter, DM Sans, etc.) |
| **Phonic (RHPhonic)** | 300, 400, 500, 700 | Robinhood proprietary (`RH` prefix) | ⚠️ Robinhood's display font. **Must be replaced.** Currently the primary body font via `--font-phonic`. |
| **Martina Plantijn** | 400 | Serif accent | Used as `--font-serif`. May be fine to keep or swap. |

**Action:** Replace Capsule Sans Text and RHPhonic with licensed web fonts. Update `globals.css` `@font-face` declarations and CSS custom properties (`--font-sans`, `--font-phonic`).

---

## ⚠️ CRITICAL PRE-PUSH CHECKLIST

1. **DELETE** `public/media/abstract-digital-tunnel-animation.mov` (349MB — will bloat the repo permanently)
2. **DELETE** unreferenced files: `Texture_1_Desktop.webm`, `Texture_1_Mobile.webm`, `Texture_1_Mobile.jpg`, `home-invest-ui-desktop.png`, `home-invest-ui-mobile.png`, `Opengraph-Landing-1.jpg`, `EU_Web_Landing_Hero_Mobile_Short.jpg`
3. **Replace** Robinhood proprietary fonts (Capsule Sans Text, RHPhonic)
4. **Generate** proper MyDexBot favicon set (32, 60, 76, 120, 152px)
5. Ensure `src/app/favicon.ico` is MyDexBot branded
