# Tuzla Tour Guide

**Tuzla Tour Guide** is a multilingual travel companion and city-discovery web & mobile application for **Tuzla, Bosnia and Herzegovina**. It combines an interactive 3D tactical map with offline PMTiles vector rendering, GPS-guided **Tuzla Quest** exploration with Supabase QR code verification, multilingual audio guides, local gastronomy, transport and accommodation directories, itinerary planning, and practical travel info.

Built with **React 18**, **TypeScript**, and **Vite 6** as an offline-capable **Progressive Web App (PWA)** and packaged for Android with **Capacitor 8**.

---

## Key Features

### Interactive 3D Map & Offline Engine

- **3D Vector Map**: Powered by MapLibre GL with Geoapify 3D buildings and custom styling.
- **Offline Support**: Local PMTiles vector data and Workbox service-worker precaching for the app shell, maps, and `City Guide` + `QuestQRLocations` gallery imagery. `Food`, `Accommodation`, and `.mp4` videos (such as `MesaSelimovic.mp4`) load when online.
- **Layer Switcher**: Toggle between Geoapify 3D, OpenStreetMap Raster, and Local PMTiles (Offline).
- **Interactive Popups & Bottom Sheet**: Auto-centered POI popups with audio playback, pedestrian routing, search/filter, distance, and travel-time estimates.

### Tuzla Quest — Exploration Game

- **Tactical Compass HUD**: Tilt-compensated compass dial, target POI carousel, and live geodesic distance meter.
- **Illustrated Artistic Map**: Fullscreen interactive map (`QuestMap3.webp`) with 12 hand-drawn medallions aligned to real landmark coordinates.
- **Supabase Guest Sessions**: Anonymous authentication (`auth.signInAnonymously()`) with server-side scan verification via Supabase RPCs.
- **4 Progression Phases**:
  1. **Foundations of Tuzla (Stara čaršija)** — Trg slobode, Stara česma, Kapija, Meša Selimović.
  2. **Bosnian Kingdom & Heritage (Bosansko kraljevstvo)** — Tvrtko Park, Palačinkara kod Bagija, Soni trg.
  3. **Lakes, Waterfalls & Art (Panonski mornar)** — Panonika, Slani slapovi, Slana Banja, Atelje Ismet Mujezinović.
  4. **Grand Finale (Pobjednik Grada soli)** — Bingo City Centar.
- **Interactive Rewards & Media**:
  - Scratch-card modal for the King Tvrtko monument reward (`TvrtkoScratchCardModal.tsx`).
  - Phase completion celebrations and QR-unlocked video playback (streamed when online).
  - Camera-based QR scanner (`html5-qrcode`) with zoom controls and scan history ledger.
- **Quest Proximity Reminder**: Sends a local notification when within 10 meters of an unfinished quest target while the quest screen is open and location/notification permissions are granted (`constants/questNotificationTemplates.ts`).

### Audio Guides & City Utilities

- **Multilingual Audio Player**: Persistent floating audio player bar with per-POI narrations.
- **City Guide & History**: Historical timeline of Tuzla and curated sightseeing highlights.
- **Food & Accommodation**: Local ćevabdžinicas, bakeries, cafes, hotels, and apartment directories.
- **Transport & Quick Tour Info**: Airport transfers (TZL), bus lines, parking zones, taxis, border/customs info, SIM/Wi-Fi, and emergency contacts.
- **Planner & Notes**: 3-day trip planner, personal notebook, sticky notes board, local event calendar, and BAM/EUR converter.

### Adaptive Runtime Policy & Multilingual Support

- **Adaptive Quality (`useQuestRuntimePolicy`)**: Adjusts rendering quality (`saver`, `balanced`, `cinematic`) based on battery and network conditions.
- **4 Languages**: Bosanski (`bs`), English (`en`), Deutsch (`de`), Türkçe (`tr`).

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite 6 |
| **Styling & Motion** | Tailwind CSS 4, Framer Motion, Lucide Icons |
| **Mapping & Geo** | MapLibre GL, PMTiles, `@maplibre/geojson-vt`, Geoapify Routing API |
| **Backend & Auth** | Supabase (`@supabase/supabase-js`, PostgreSQL, Auth, RPCs) |
| **Mobile Runtime** | Capacitor 8 (Android, Geolocation, Camera, Local/Push Notifications, Preferences) |
| **QR Scanner** | `html5-qrcode` |
| **Offline & PWA** | `vite-plugin-pwa`, Workbox |
| **Analytics** | Vercel Analytics, Vercel Speed Insights (opt-in consent) |
| **Containerization** | Docker |

---

## Project Structure

```text
TuzlaTourApp/
├── App.tsx                 # Root app, routing, providers, and quest completion logic
├── constants.tsx           # Static location data, TUZLA_CENTER, dining data
├── constants/              # Quest targets, phases, and notification templates
├── types.ts                # Core TypeScript interfaces
├── types/                  # Additional type definitions
├── vite.config.ts          # Vite & Workbox PWA configuration
├── capacitor.config.ts     # Capacitor Android configuration
├── Dockerfile              # Container build configuration
├── vercel.json             # Vercel deployment configuration
├── package.json            # Dependencies and npm scripts
├── components/             # React UI components, modals, and views
├── contexts/               # React contexts (AudioGuide, GlobalApp)
├── hooks/                  # Custom hooks (geolocation, compass, runtime policy, network)
├── lib/                    # Supabase client, player session, database types
├── utils/                  # Geo helpers, QR matching, PMTiles protocol, map styles
├── public/                 # Static assets (gallery images, audio, maps, policies)
├── android/                # Capacitor Android native project
├── docs/                   # Working documentation & user manual
└── scripts/                # Build and Android sync scripts
```

---

## Getting Started

### Prerequisites

- Node.js 24.12.0+ (see `engines` in `package.json`)
- npm

### Installation & Development

```bash
git clone https://github.com/aisotuzla/TuzlaTourApp.git
cd TuzlaTourApp
npm install
npm run dev
```

### Build & Preview

```bash
npm run build
npm run preview
npm run clean
```

### Android (Capacitor)

```bash
npm run sync:android
npx cap open android
```

### Docker

```bash
docker build -t tuzla-tour-guide .
docker run -p 3000:3000 tuzla-tour-guide
```

---

## Security & Privacy Notes

- **Location & Quest**: Location permission is used for map navigation, proximity reminders, and Quest scan verification requests sent to Supabase RPCs.
- **Guest Sessions**: Playing Tuzla Quest uses Supabase anonymous authentication without requiring email or password.
- **Analytics**: Vercel Analytics and Speed Insights are gated on user consent.
- **Reference Docs**:
  - [Tuzla Quest Game Manual](QUEST_GAME_MANUAL.md)
  - [Korisničko uputstvo i vodič kroz Quest](docs/USER_MANUAL_AND_QUEST_GUIDE.md)
  - [Privatnost po dizajnu i zaštita ličnih podataka BiH](docs/PRIVATNOST_PO_DIZAJNU_I_ZZLP_BIH.md)
  - [Privacy Policy](public/PRIVACY_POLICY.md)
  - [Cookie Policy](COOKIE_POLICY.md)

---

## Contact

Project proposer: **Amir Mulaosmanović** (AISO Tuzla)  
Email: [aisotuzla@proton.me](mailto:aisotuzla@proton.me)  
Location: Tuzla, Bosnia and Herzegovina
