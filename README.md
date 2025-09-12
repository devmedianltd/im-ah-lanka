# Median Invoice Maker

> **Professional invoices. Simple. Branded. Yours in 1 day.**
> Design · Develop · Maintain · Grow

A lightweight, mobile-friendly invoice creator with PDF export and PWA offline support. Perfect for small businesses and client‑branded deployments on Cloudflare Pages.

---

## ✨ Features

- **Branded invoices** (logo, agency details, colors via config)
- **Line items** with qty/price, mobile stepper, per‑line total
- **Smart totals** (tax %, discount, currency formatting)
- **One‑click PDF export** (`html-to-image` + `jsPDF`; logo embedded as base64)
- **Fixed canvas preview** (A4 ratio) with clean layout
- **PWA**: installable, **offline‑ready**, SPA fallback
- **Companies presets** (remote JSON with local/cache fallback)
- **Config‑first** customization per client/repo
- **Pro toggle**: optionally lock Agency editing for Basic plans

---

## 🧱 Tech Stack

- React + TypeScript + Vite
- Tailwind CSS
- framer‑motion (subtle motion)
- `html-to-image` + `jspdf` (PDF export)
- `vite-plugin-pwa` (Service Worker + manifest)
- Cloudflare Pages (hosting + CI/CD)

---

## 📁 Project Structure (key parts)

```
src/
  components/
    InvoiceForm/
      InvoiceForm.tsx
      ItemsEditor.tsx          # mobile-friendly (qty stepper, per-line total)
      AgencyCard.tsx           # read-only card for Basic plan
    InvoicePreview/
      InvoiceHeader.tsx
      ItemsTable.tsx
      TotalsPanel.tsx
  config/
    defaults.ts                # <-- edit this per client
  lib/
    image/toDataUrl.ts         # base64 helpers for logo
    data/companies.ts          # companies loader (remote + cache + local fallback)
  constants/
  types/
  pwa.ts                       # PWA registration
  main.tsx
  App.tsx
public/
  data/companies.json          # local fallback for companies list
  icons/192.png, 512.png,...   # PWA icons (maskable optional)
```

---

## ⚙️ Configuration (per client)

Edit **`src/config/defaults.ts`** once per repo:

```ts
export type Plan = "basic" | "pro" | "admin";

const CONFIG = {
  plan: "basic", // change to "pro" for Pro repos
  defaults: {
    notes:
      "Design. Develop. Maintain. Grow. Thank you for choosing Median. Payment is due within 7 days.",
    currency: "AED",
    companiesUrl:
      "https://ahmedalavi.github.io/median_data/invoice_companies.json",
    logoPath: "/median_logo.svg", // file in /public
  },
  agency: {
    name: "Median Ltd.",
    email: "hello@median.ltd",
    phone: "+94 7X XXX XXXX",
    address: "Colombo, Sri Lanka",
    website: "median.ltd",
  },
  ui: {
    processChips: [
      "Plan & Design",
      "Develop & Ship",
      "Maintain & Support",
      "Optimize & Grow",
    ],
    agencyEditable: false, // Basic: read-only
    hideAgencyEditOnMobile: true, // keep UI tidy on phones
    proUpsellUrl: "/invoice-maker#pricing",
  },
} as const;

export default CONFIG;
```

- App state is initialized from this config.
- **Agency** section can be **read‑only** (Basic) via `agencyEditable: false`; Pro repos can enable editing.
- The default **logo** path is converted to **base64** on mount and persisted to `localStorage` → PDF works offline.

---

## 🧪 Getting Started

```bash
# install
npm i

# dev
npm run dev

# build + preview (recommended for PWA testing)
npm run build
npm run preview
```

Open `http://localhost:5173` (dev) or `http://localhost:4173` (preview).

---

## 📦 PWA / Offline

We use `vite-plugin-pwa` to generate a manifest + service worker.

- **Install** the app from the browser (desktop or mobile).
- Works **offline** after first load:

  - App shell (JS/CSS/HTML) is pre‑cached
  - Logo is base64 (no network needed for PDF)
  - Companies list: cached and persisted; local fallback at `/data/companies.json`
  - SPA fallback enabled for deep links

**Test offline locally:**

1. `npm run build && npm run preview`
2. DevTools → Application → Service Workers → confirm “This page is controlled…”
3. Network → **Offline** → reload → app still loads
4. Try export PDF offline → logo present

---

## ☁️ Deploy (Cloudflare Pages)

1. Push repo to GitHub.
2. Cloudflare Dashboard → **Pages** → Create Project → Connect to Git.
3. Build settings:

   - Framework: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`

4. (Optional) Add a custom domain (e.g., `invoice.median.ltd`).

Pages gives you CI/CD on push, preview envs for PRs, and great free limits.

---

## 🧭 New Client Launch Checklist

1. **Create** repo from your template (or duplicate this repo).
2. Update `src/config/defaults.ts` (agency, currency, notes, logo path, plan).
3. Put a default **logo** in `/public` and keep user‑uploaded logos (base64 persisted).
4. (Optional) Update `/public/data/companies.json`.
5. Push → Cloudflare Pages project → custom domain.

---

## 🛠 Scripts

```bash
npm run dev       # local dev server
npm run build     # production build (generates sw.js + manifest)
npm run preview   # serve dist locally to test PWA
```

---

## 🧩 Dev Notes

- **Assets & CSS typing:** we declare modules for `*.png/*.svg/*.css` so `tsc` is happy.
- **PWA types:** `vite-env.d.ts` includes:

  ```ts
  /// <reference types="vite/client" />
  /// <reference types="vite-plugin-pwa/client" />
  ```

- **Logo persistence:** stored as base64 in `localStorage` (`median:logoData`) so PDF works offline and across theme toggles.
- **Companies loader:** tries remote → saves to `localStorage` → falls back to `/data/companies.json` when offline/first run.
- **Mobile UX:** the line‑item editor uses a **qty stepper** and shows a **line total** pill; inputs center digits with `text-center tabular-nums`.

---

## 🚑 Troubleshooting

- **TS2307 on images/CSS:** ensure `src/types/static-modules.d.ts` declares `*.png/*.svg/*.css`.
- **“Cannot find module `virtual:pwa-register`”:**

  - `npm i -D vite-plugin-pwa workbox-window`
  - Add `/// <reference types="vite-plugin-pwa/client" />` to `vite-env.d.ts`
  - Restart Vite + editor TS server.

- **Logo missing in PDF (offline):**

  - Ensure logo is base64 (we convert on mount & store in `localStorage`)
  - Keep `cacheBust: false` in `toPng` options; set `useCORS: true`.

- **Companies list empty offline:**

  - Confirm `/public/data/companies.json` exists
  - In `vite.config.ts` workbox: include `json` in `globPatterns` and add `additionalManifestEntries` for the fallback

---

## 📜 License

- **Proprietary (recommended for client repos)** — © Median Ltd. All rights reserved.

---

## 🙌 Credits

Built by **Median** — products that help small businesses **look professional and move fast**.
