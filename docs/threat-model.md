# Threat Model — BusinessRepo Web Platform

| Document Control | Details |
| --- | --- |
| **Document ID** | `BR-SEC-TM-002` |
| **Version** | `1.0.0` |
| **Methodology** | `STRIDE + Attack Surface & Trust Boundary Analysis` |
| **Classification** | `Internal / Production Engineering` |
| **Effective Date** | `2026-12-02` |
| **Owners** | `A. Lohith` · `N. Purna` |

---

## 1. System Architecture Overview

**BusinessRepo** is a statically prerendered Next.js 16 single-page marketing and inquiry launchpad hosted on the Vercel Edge Network. By architectural choice, the platform operates **statelessly with zero backend database and zero user credential storage**, drastically minimizing server-side attack surface (eliminating SQLi, SSRF, broken session management, and database exfiltration vectors).

### Data Flow & Trust Boundaries

```mermaid
flowchart LR
    subgraph TB1["Trust Boundary 1: Untrusted Client Browser"]
        U["Visitor / Prospective Client"]
        DOM["Next.js React 19 UI + WebGL Canvas"]
        FORM["InquiryBuilder / ContactModal (In-Memory State)"]
    end

    subgraph TB2["Trust Boundary 2: Vercel Edge & Build Pipeline"]
        CDN["Vercel Global CDN (TLS 1.3 + Security Headers)"]
        SSG["Static Build Worker (Next.js Prerender + QR SVG)"]
    end

    subgraph TB3["Trust Boundary 3: External Trusted Platforms"]
        WA["WhatsApp Official API (wa.me)"]
        MAIL["Client Mail Handler (mailto:)"]
        GH["GitHub Source Repo + npm Registry"]
    end

    U -->|"HTTPS GET /"| CDN
    CDN -->|"Prerendered HTML/JS/Fonts"| DOM
    SSG -->|"Immutable Static Artifacts"| CDN
    GH -->|"Signed Commits / PR Deploy"| SSG
    U -->|"Types Inquiry Fields"| FORM
    FORM -->|"encodeURIComponent() Redirect"| WA
    FORM -->|"encodeURIComponent() URI"| MAIL
```

---

## 2. Threat Actors Profiled

| Threat Actor | Motivation | Capability | Primary Attack Vectors |
| --- | --- | --- | --- |
| **Opportunistic Automated Bots** | Reconnaissance, spam, DDoS, credential stuffing | Low–Medium | Volumetric HTTP floods, probing `/admin` or `.env` paths, automated scraping. |
| **Supply-Chain / Malicious Package Actor** | Inject client-side malware or crypto-drainers | High | Compromised transitive `npm` packages, typosquatting during development. |
| **Phishing / Brand Impersonator** | Defraud clients by spoofing BusinessRepo contacts or QR codes | Medium | Clickjacking (`<iframe>` overlay), fake lookalike domains, tampered contact numbers if repo compromised. |
| **Client-Side XSS / Injection Attacker** | Execute arbitrary JS in visitor browser | Medium | DOM XSS via crafted URL parameters, unsafe `dangerouslySetInnerHTML`, open redirects. |

---

## 3. Attack Surface Inventory

| Surface Area | Component / File | Exposure | Risk Level | Security Posture |
| --- | --- | --- | --- | --- |
| **Public Edge Routes** | `/`, `/icon.png`, `/apple-icon.png`, `/robots.txt`, `/sitemap.xml` | Public Internet | Low | 100% static prerendered (`○ Static`); zero dynamic server execution at request time. |
| **HTML Injection Sinks** | `src/app/layout.tsx` (JSON-LD), `src/components/ui/WhatsAppQR.tsx` (SVG) | Build-time only | Low | Fed exclusively from static constants in `src/lib/contact.ts` and `src/data/businessrepo.ts`; zero runtime user input reaches `dangerouslySetInnerHTML`. |
| **URI Builders** | `src/components/sections/InquiryBuilder.tsx`, `src/components/ui/ContactModal.tsx` | Client Browser | Low–Medium | Uses `encodeURIComponent()` on message bodies and fixed whitelisted `CONTACTS` URLs (`https://wa.me/91...`). |
| **WebGL 3D Engine** | `src/components/three/*` (Three.js + R3F) | Client GPU | Low | Instanced geometry (`92` nodes, `270` struts), capped `dpr={[1,2]}`, `visibilitychange` loop pause, and 2D/reduced-motion fallback. |
| **CI/CD & Source Control** | GitHub + Vercel + `package-lock.json` | Maintainers Only | Medium | Highest-impact operational target; protected via MFA, lockfile pinning, and Vercel instant rollback. |

---

## 4. STRIDE Threat Matrix & Mitigations

| ID | STRIDE Category | Threat Scenario | Likelihood | Impact | Risk | Implemented Mitigation |
| --- | --- | --- | --- | --- | --- | --- |
| **TM-01** | **Spoofing** | Attacker embeds `businessrepo.in` inside a malicious `<iframe>` and overlays fake payment/WhatsApp QR codes (Clickjacking). | Medium | High | **Medium** | `X-Frame-Options: DENY` header enforced globally in `next.config.ts`. |
| **TM-02** | **Tampering** | Unauthorized modification of founder phone numbers or QR destinations (`CONTACTS` in `businessrepo.ts`) via compromised GitHub account or npm dependency. | Low | Critical | **Medium** | Mandatory GitHub 2FA, protected `main` branch, locked `package-lock.json`, and server-side build-time QR generation directly from `CONTACTS`. |
| **TM-03** | **Tampering / XSS** | DOM-based Cross-Site Scripting via user-entered fields in `InquiryBuilder.tsx` or URL query manipulation. | Low | High | **Low** | React 19 automatic JSX escaping for all rendered state; `encodeURIComponent()` applied to all `wa.me` and `mailto:` parameters; no `eval()` or dynamic user HTML sinks. |
| **TM-04** | **Repudiation** | Disputed deployment or unauthorized config change in production. | Low | Medium | **Low** | Immutable Git commit history + Vercel deployment audit logs linking every production build to an exact commit SHA. |
| **TM-05** | **Information Disclosure** | Accidental exposure of API keys, `.env` secrets, or internal configuration in client JavaScript bundles. | Low | High | **Low** | `.gitignore` blocks `.env*`; zero secret keys required by public client; no sensitive variables prefixed with `NEXT_PUBLIC_`. |
| **TM-06** | **Information Disclosure** | Reverse tabnabbing when opening external WhatsApp or Portfolio tabs (`window.opener` hijack). | Medium | Medium | **Low** | All external links enforce `target="_blank" rel="noopener noreferrer"`. |
| **TM-07** | **Denial of Service (DoS)** | Volumetric HTTP Layer-7 flood against `businessrepo.in` or client-side GPU exhaustion on low-end mobile devices. | Medium | Medium | **Low** | Vercel Anycast CDN absorbs L3/L4/L7 floods on cached static assets; WebGL scene uses `THREE.InstancedMesh`, pauses when tab is hidden, and honors `prefers-reduced-motion`. |
| **TM-08** | **Elevation of Privilege** | Compromised dev dependency (`eslint`, `gltf-transform`, etc.) executing code during local/CI build. | Low | High | **Medium** | Separate `devDependencies` from runtime bundle, run `npm audit` prior to releases, and restrict Vercel build environment variables to minimum scope. |

---

## 5. Residual Risks & Future Architecture Triggers

The current residual risk posture is **Low**. A mandatory **Threat Model Re-Evaluation** MUST be triggered before introducing any of the following features in future releases:
1. Server Actions, API Route Handlers (`/api/*`), or server-side database persistence (PostgreSQL / MongoDB / Supabase).
2. Customer authentication, admin CMS portals, or session cookies.
3. File upload endpoints (e.g., uploading IEEE PDFs or business requirement attachments).
4. Online payment gateway integrations (Razorpay / Stripe).
