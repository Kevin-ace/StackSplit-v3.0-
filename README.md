# StackSplit

**Lock your stack. Split the rest. Stay disciplined.**

A strategic, client-side personal finance allocator built as a **Progressive Web App (PWA)**. StackSplit ensures your non-negotiable, locked obligations — savings, rent, loans, bills — are paid first. Everything left over gets divided among competing priorities using adaptive weight sliders.

Works offline. Installs on any device. No account needed.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔒 **Locked Obligations** | Fixed costs that get paid first. Savings is protected by default — paying yourself first is never an afterthought. |
| 🎛️ **Adaptive Weight Split** | Remaining funds are distributed by relative slider weights. Adjusting one automatically rebalances the rest. |
| 💱 **Multi-Currency Support** | Switch between 13+ currencies (KES, USD, EUR, GBP, NGN, ZAR, and more) with locale-aware formatting. |
| 🔥 **Accountability Streak** | Weekly check-ins track your consistency. Build a streak from "Getting Warm" to "Consistency King". |
| 📄 **PDF Export** | Print-optimized layout strips sliders and buttons for a clean, professional budget worksheet. |
| 📱 **Installable PWA** | Install from any browser to your home screen. Launches fullscreen with its own icon — no browser chrome. |
| ✈️ **Offline-First** | Works without internet. All data stays in your browser's localStorage — nothing leaves your device. |
| 🖥️ **Responsive Bento Grid** | Optimized from ultra-wide desktops to compact mobile screens with fluid CSS grids and touch-friendly controls. |

---

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4
- **Animations:** Motion (Framer Motion)
- **Icons:** Lucide React
- **PWA:** vite-plugin-pwa + Workbox
- **Storage:** Browser localStorage (zero backend)

---

## 🚀 Getting Started

### Prerequisites

[Node.js](https://nodejs.org/) v18 or higher.

### Installation

```bash
git clone https://github.com/Kevin-ace/Budget-Allocator.git
cd Budget-Allocator
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

Outputs optimized static files to `dist/` including the PWA service worker and manifest.

### Preview Production Build

```bash
npm run preview
```

---

## 📱 Installing as an App

StackSplit is a Progressive Web App. To install it:

1. **Desktop (Chrome/Edge):** Click the install icon in the address bar, or use the green "Install" button in the app header.
2. **Android:** Tap "Add to Home Screen" in your browser menu, or use the in-app install button.
3. **iOS (Safari):** Tap the Share button → "Add to Home Screen".

Once installed, StackSplit launches fullscreen with its own icon — like a native app.

---

## 🌍 Deployment

### GitHub Pages (Automated)

Every push to `main` triggers an automatic deployment via GitHub Actions:

1. Go to **Settings → Pages → Source** → select **GitHub Actions**
2. Push to `main`:

```bash
git add .
git commit -m "Deploy StackSplit"
git push origin main
```

3. Watch the deployment in the **Actions** tab.

### Manual Deployment

```bash
npm run deploy
```

This builds and pushes to the `gh-pages` branch using the `gh-pages` package.

---

## 📂 Project Structure

```
├── index.html              # App shell with PWA meta tags
├── vite.config.ts          # Vite + PWA plugin configuration
├── public/
│   └── icons/              # PWA icons (192, 512, apple-touch)
├── src/
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Root component with state management
│   ├── types.ts            # TypeScript types + currency configs
│   ├── index.css           # Global styles + print + PWA standalone
│   ├── hooks/
│   │   └── usePWAInstall.ts    # PWA install prompt hook
│   ├── components/
│   │   ├── Header.tsx          # App header with install + export buttons
│   │   ├── FixedCostsSection.tsx   # Locked obligations panel
│   │   ├── CompetingPrioritiesSection.tsx  # Weighted split panel
│   │   ├── SummarySection.tsx  # Income block + remaining balance
│   │   ├── CheckInSection.tsx  # Weekly streak tracker
│   │   ├── CurrencySelector.tsx    # Currency dropdown
│   │   └── UpdatePrompt.tsx    # PWA update toast
│   └── utils/
│       └── helpers.ts      # Currency formatting, date utils, storage
└── .github/
    └── workflows/
        └── deploy.yml      # GitHub Actions CI/CD
```

---

## 📄 License

Open-source. Free to adapt. Use it to take charge of your capital flow.
