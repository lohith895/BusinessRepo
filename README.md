<div align="center">

<img src="public/brand/logo-mark.webp" alt="BusinessRepo Logo" width="110" />

# BusinessRepo

**Turning Ideas into Reality · Your Business, Powered Up.**

An interactive, scroll-choreographed 3D marketing website for **BusinessRepo** — uniting custom business software (POS, ERP, CRM, E-commerce & Digital Growth across 19+ sectors) with end-to-end IT & engineering R&D project development (Web, IoT, AI/ML, Mobile, Data Science, Mechanical CAD & ECE/VLSI).

[![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React_19-087EA4?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js_%2B_R3F-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://r3f.docs.pmnd.rs/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## ✨ Key Features

- **Interactive 3D Geodesic Core (`@react-three/fiber` + `three`)**
  - **Geodesic Wireframe Sphere**: Frequency-3 subdivided icosahedron (`92` instanced chrome ball nodes + `270` instanced metallic struts) with a bottom-to-top X-ray power-on reveal and cumulative mouse-driven 3D rotation.
  - **Dual Gyroscopic Orbit Rings & Core Bolt**: Tilted chrome torus rings with counter-travelling specular glints surrounding an extruded 3D electric-blue lightning bolt that pulses on a 2-second cycle.
  - **Arched 3D Chrome Wordmark**: Extruded bevelled `BUSINESSREPO` `<Text3D>` typography curved above the sphere with a moving specular light sweep.
  - **7 Orbiting Domain Icon Medallions**: Concentric orbital rings with clickable circular icon badges synced in real time with card hovers and HUD selection.
  - **Automatic Fallback & Battery Savings**: Pauses the WebGL render loop when backgrounded (`visibilitychange`) and falls back automatically to a lightweight 2D HTML5 Canvas renderer when WebGL is unavailable or `prefers-reduced-motion` is enabled.

- **Multi-Layered Spatial Atmosphere**
  - Volumetric sapphire aurora light ribbons, masked optical micro-dot constellation, 3D perspective horizon grid floor, cursor-following ambient spotlight, and 1,200 optical-bokeh 3D deep-space stars.

- **Unified Dual-Division Showcase + Mode Switcher**
  - Switch dynamically in the Hero between **`All Offerings`**, **`Business Software`**, and **`Engineering & Academic`**:
    - **Business Solutions (`12` Suites)**: POS & Billing, ERP Systems, CRM & Leads, Inventory & Stock, Accounting & GST, HRMS & Payroll, E-commerce Stores, Business Websites, Mobile Apps, Booking Systems, Dashboards & MIS, and Digital Marketing.
    - **Industries We Serve (`19+` Sectors)**: Dedicated vertical configurations from Retail, Restaurants, Hospitals & Pharmacies to Manufacturing, Jewellery, Real Estate, Construction & Agriculture.
    - **Engineering & Academic R&D (`7` Domains + Cyber-HUD)**: Interactive `HUD Focus` blueprint inspector + 3D perspective-tilt bento cards across Web, IoT, AI/ML, Mobile, Data Science, Mechanical CAD, and ECE/VLSI.

- **Instant WhatsApp & Direct Contact Studio**
  - **Contact Selector Popup (`ContactModal`)**: Clicking any CTA, solution, or industry opens a frosted-glass founder selector (`A. Lohith` or `N. Purna`) with the selected topic pre-attached for 1-tap WhatsApp chat.
  - **Scannable Vector QR Codes**: Server-rendered SVG WhatsApp QR codes (`qrcode`) alongside 1-tap Call, Email, Portfolio, and an **Instant Brief Launcher** form.

---

## 🧱 Tech Stack

| Category | Technology |
| --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack, Cache Components, Static Prerendering) |
| **Language** | TypeScript 5 (Strict, React 19) |
| **Styling & Fonts** | Tailwind CSS v4 (`@theme`), `Unbounded`, `Geist`, `Geist Mono` (`next/font/google`) |
| **3D & WebGL** | `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` |
| **Smooth Scroll & Motion** | `lenis`, `gsap` (`ScrollTrigger`), `motion` |
| **State & Utilities** | `zustand`, `lucide-react`, `qrcode`, `clsx`, `tailwind-merge` |

---

## 🗂️ Project Structure

```text
businessrepo/
├── public/
│   ├── brand/                        # Brand reference assets & circular logo mark
│   │   ├── logo-3d.jpeg
│   │   ├── logo-mark.png
│   │   ├── poster.png
│   │   ├── business-poster.png
│   │   └── logo-fallback.html
│   └── fonts/
│       └── unbounded-black.typeface.json  # Extruded 3D wordmark font
├── src/
│   ├── app/
│   │   ├── globals.css               # Tailwind v4 @theme tokens, glass/chrome & aurora styles
│   │   ├── layout.tsx                # Fonts, SEO/OpenGraph metadata, JSON-LD, Navbar & Modal
│   │   ├── page.tsx                  # Unified single-page experience
│   │   ├── icon.png                  # Browser tab favicon (256x256)
│   │   ├── apple-icon.png            # Apple touch icon (180x180)
│   │   ├── robots.ts                 # Dynamic robots.txt
│   │   └── sitemap.ts                # Dynamic sitemap.xml
│   ├── components/
│   │   ├── providers/
│   │   │   └── SmoothScroll.tsx      # Lenis + GSAP ScrollTrigger synchronization
│   │   ├── sections/
│   │   │   ├── Hero.tsx              # Dual-division mode switcher & hero stage
│   │   │   ├── BusinessSolutions.tsx # 12 customised business software cards
│   │   │   ├── Industries.tsx        # 19+ industry sector cards + brushed-chrome CTA
│   │   │   ├── Services.tsx          # Cyber-Engineering HUD + 7 R&D domain bento cards
│   │   │   ├── Process.tsx           # Scroll-drawn 4-step pipeline (Discuss → Deliver)
│   │   │   ├── Contact.tsx           # Founder QR cards, channels & InquiryBuilder
│   │   │   ├── InquiryBuilder.tsx    # Pre-formatted WhatsApp / Email brief composer
│   │   │   └── Footer.tsx            # Site footer & quick links
│   │   ├── three/
│   │   │   ├── BusinessRepoExperience.tsx # WebGL capability gate & 2D fallback mount
│   │   │   ├── CoreCanvas.tsx        # R3F Canvas, studio lights & scroll CameraRig
│   │   │   ├── GeodesicCoreModel.tsx # Unified 3D logo group + mouse tilt
│   │   │   ├── GeodesicSphere.tsx    # Instanced chrome nodes/struts + mouse spin
│   │   │   ├── OrbitRings.tsx        # Dual tilted chrome rings + travelling glints
│   │   │   ├── Bolt.tsx              # Extruded pulsing lightning bolt + radial glow
│   │   │   ├── ChromeWordmark.tsx    # Arched 3D "BUSINESSREPO" wordmark
│   │   │   ├── ServiceOrbit.tsx      # 7 interactive orbiting domain icon medallions
│   │   │   └── OrbitalSystem.tsx     # Dual-shell bokeh stars & celestial rings
│   │   └── ui/
│   │       ├── SiteBackdrop.tsx      # Aurora beams, horizon grid, scroll bar & cursor aura
│   │       ├── Navbar.tsx            # Floating glass-pill header & scroll-spy
│   │       ├── ContactModal.tsx      # Founder contact picker popup
│   │       ├── ServiceCard.tsx       # 3D perspective-tilt glass card
│   │       ├── ChromeCard.tsx        # Brushed-chrome CTA card
│   │       ├── WhatsAppQR.tsx        # Server-rendered scannable SVG QR component
│   │       └── Loader.tsx            # 2D HTML5 Canvas animated geodesic fallback
│   ├── data/
│   │   └── businessrepo.ts           # Single source of truth for solutions, domains & contacts
│   └── lib/
│       ├── geodesic.ts               # Subdivided icosahedron generator (frequency 3)
│       ├── store.ts                  # Zustand store (scroll, division mode, HUD & modal)
│       └── utils.ts                  # Class merging helper (cn)
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `>= 20.x`
- **npm** (or `pnpm` / `yarn` / `bun`)

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy .env.example to .env if overriding public URLs/contacts
cp .env.example .env

# 3. Start the development server (runs on port 3001)
npm run dev
```

Open **[http://localhost:3001](http://localhost:3001)** in your browser.

### Production Build & Linting

```bash
# Run ESLint checks
npm run lint

# Create an optimized static production build
npm run build

# Serve the production build locally
npm run start
```

---

## ⚙️ Customizing Content & Contacts

All copy, service offerings, industry sectors, and contact details are centralized in **`src/data/businessrepo.ts`**:

- **`BUSINESS_SOLUTIONS`**: Edit or add software suites, descriptions, and tech tags.
- **`INDUSTRIES`**: Update the sectors served and vertical feature highlights.
- **`SERVICES`**: Edit the 7 engineering & academic R&D domains and HUD deliverables.
- **`CONTACTS` & `BRAND`**: Update founder names, roles, phone numbers, WhatsApp links, emails, and portfolio URLs — changes automatically propagate across the Contact cards, QR codes, Footer, Brief Builder, and Contact Selector popup.

---

## ☁️ Deployment (Vercel)

This project is pre-configured for zero-config deployment on **[Vercel](https://vercel.com)**:

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the project in the Vercel Dashboard (Next.js framework preset is detected automatically).
3. Click **Deploy** — all routes (`/`, `/icon.png`, `/apple-icon.png`, `/sitemap.xml`, `/robots.txt`) prerender statically out of the box.

---

## 🛡️ Security & Production Governance

BusinessRepo maintains a complete production security documentation suite in the repository root alongside enforced HTTP security headers (`HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) in `next.config.ts`:

- **[`security-policy.md`](./security-policy.md)** — Security governance, Secure SDLC rules, HTTP header standards, patch SLAs, and responsible disclosure.
- **[`threat-model.md`](./threat-model.md)** — Trust boundary diagram, attacker profiles, attack surface inventory, and STRIDE threat matrix.
- **[`access-control.md`](./access-control.md)** — Zero-auth public tier design, infrastructure RBAC matrix (GitHub/Vercel/DNS), MFA standards, and offboarding SLAs.
- **[`data-protection.md`](./data-protection.md)** — Data classification tiers, Privacy-by-Design zero-storage inquiry flow, secrets rules, and India DPDP Act alignment.
- **[`incident-response.md`](./incident-response.md)** — NIST SP 800-61r2 6-phase lifecycle, `SEV-1`–`SEV-4` SLAs, and instant rollback/containment playbooks.

---

## 📞 Contact

- **A. Lohith** — Software & AI Developer · [Portfolio](https://alohith-portfolio.vercel.app/) · [+91 91219 46531](https://wa.me/919121946531) · `lohi.valli@gmail.com`
- **N. Purna** — Project & Systems Engineer · [+91 90636 16502](https://wa.me/919063616502) · `sai.nakka05@gmail.com`
# BusinessRepo
