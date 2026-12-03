# Security Policy — BusinessRepo Web Platform

| Document Control | Details |
| --- | --- |
| **Document ID** | `BR-SEC-POL-001` |
| **Version** | `1.0.0` |
| **Status** | `Production — Enforced` |
| **Classification** | `Public / Engineering Standard` |
| **Effective Date** | `2026-12-02` |
| **Review Cycle** | `Quarterly (or upon major architectural change)` |
| **Security Owners** | `A. Lohith (Software & AI Lead)` · `N. Purna (Systems & Engineering Lead)` |

---

## 1. Purpose & Scope

This Security Policy establishes the mandatory security standards, engineering controls, operational responsibilities, and vulnerability governance for the **BusinessRepo** web platform (`businessrepo.in`) and its associated source code, build pipelines, domain infrastructure, and deployment environments.

### In-Scope Systems
- **Application Frontend & Static Shell**: Next.js 16 App Router (`React 19`, TypeScript), Tailwind CSS v4, and Three.js / WebGL spatial rendering engine.
- **Communication Handoff Layer**: Client-side WhatsApp (`wa.me`) and `mailto:` URI builders (`ContactModal.tsx`, `InquiryBuilder.tsx`) and build-time QR SVG generation (`WhatsAppQR.tsx`).
- **Source & CI/CD Infrastructure**: GitHub source repository, npm dependency graph, and Vercel production/preview edge deployments.
- **DNS & Official Communication Channels**: `businessrepo.in` DNS records and official BusinessRepo email/WhatsApp endpoints.

---

## 2. Security Governance & Responsibilities

| Role | Assigned Personnel | Core Security Responsibilities |
| --- | --- | --- |
| **Application Security Lead** | A. Lohith | Secure SDLC enforcement, dependency auditing, Next.js/React security patching, Vercel deployment governance, code review sign-off. |
| **Systems & Operations Lead** | N. Purna | Domain/DNS integrity, communication channel verification, operational access reviews, incident containment coordination. |
| **Contributors / Developers** | All Engineers | Strict adherence to TypeScript type safety, zero-secret commits, input encoding, peer PR review, and ESLint/build gate compliance. |

---

## 3. Secure Software Development Lifecycle (SSDLC)

1. **Zero-Trust Input & Output Encoding**
   - All user-supplied strings in client forms (`InquiryBuilder.tsx`, `ContactModal.tsx`) MUST pass through `encodeURIComponent()` prior to constructing external `https://wa.me/` or `mailto:` URLs.
   - `dangerouslySetInnerHTML` is restricted strictly to deterministic, server-generated static assets (`JSON.stringify` Schema.org JSON-LD in `src/app/layout.tsx` and build-time `qrcode` SVG output from static constants in `src/components/ui/WhatsAppQR.tsx`). Never pass user-controlled input into `dangerouslySetInnerHTML`.
2. **Type Safety & Static Analysis**
   - TypeScript `strict` mode is mandatory (`noImplicitAny`, strict null checks).
   - Every change MUST pass `npm run lint` (ESLint 9 + React 19 Compiler purity/immutability rules) and `npm run build` prior to production deployment.
3. **External Link Hardening**
   - Every external anchor (`target="_blank"`) MUST include `rel="noopener noreferrer"` to prevent reverse tabnabbing and `window.opener` exploitation.
4. **Supply Chain & Dependency Security**
   - Lockfile (`package-lock.json`) MUST be committed and verified via deterministic `npm ci` in CI/CD.
   - Dependencies are audited regularly with `npm audit`; critical and high-severity CVEs affecting runtime bundles must be patched within defined SLA windows (see Section 6).

---

## 4. Transport & HTTP Security Headers Standard

All production traffic is served exclusively over **HTTPS (TLS 1.2 / TLS 1.3)** via the Vercel Edge Network. The application enforces the following HTTP response headers via `next.config.ts`:

| Header | Enforced Value | Security Objective |
| --- | --- | --- |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enforces HTTPS and prevents SSL-stripping / downgrade attacks. |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing execution attacks. |
| `X-Frame-Options` | `DENY` | Blocks clickjacking and unauthorized `<frame>` / `<iframe>` embedding. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Protects URL path/query confidentiality on cross-origin navigation. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` | Explicitly disables unused sensitive browser hardware APIs. |
| `X-DNS-Prefetch-Control` | `on` | Controlled DNS resolution performance for verified static assets. |

---

## 5. Supported Versions & Patch Cadence

Only the latest `main` production deployment on Vercel is actively supported:

| Component | Version Baseline | Update Cadence |
| --- | --- | --- |
| **Next.js** | `16.4.x+` | Immediate for security advisories; monthly minor updates |
| **React / React DOM** | `19.3.x+` | Immediate for security advisories; monthly minor updates |
| **Three.js & R3F** | `0.187.x+` / `9.x` | Quarterly review |
| **Node.js Runtime** | `20.x / 22.x LTS` | Managed LTS lifecycle on Vercel |

---

## 6. Vulnerability Remediation SLAs

| Severity (CVSS v3.1 / v4.0) | Score Range | Triage SLA | Remediation / Mitigation SLA |
| --- | --- | --- | --- |
| **Critical** | `9.0 – 10.0` | `< 4 hours` | `< 24 hours` (hotfix or instant rollback) |
| **High** | `7.0 – 8.9` | `< 24 hours` | `< 72 hours` |
| **Medium** | `4.0 – 6.9` | `< 3 business days` | `< 14 calendar days` |
| **Low / Informational** | `0.1 – 3.9` | `< 7 business days` | Next scheduled maintenance sprint |

---

## 7. Responsible Vulnerability Disclosure

If you discover a potential security vulnerability affecting **BusinessRepo**:

1. **Report Privately**: Email details to **`lohi.valli@gmail.com`** and **`sai.nakka05@gmail.com`** with the subject line `[SECURITY DISCLOSURE] BusinessRepo`.
2. **Include**: Affected URL/component, step-by-step reproduction proof-of-concept, browser/OS environment, and estimated impact.
3. **Safe Harbor Rules**:
   - Do **not** perform Denial-of-Service (DoS/DDoS), automated volumetric scanning against production, social engineering/phishing against team members, or modification/exfiltration of third-party data.
   - Allow reasonable remediation time (per Section 6) prior to public disclosure.

---

## 8. Compliance & Standards Alignment

- **OWASP Top 10 (2021 / 2025)** & **OWASP ASVS v4.0 Level 1**
- **India Digital Personal Data Protection (DPDP) Act, 2023** & **Information Technology Act, 2000** (Privacy-by-Design zero-persistence architecture)
- **NIST Cybersecurity Framework (CSF 2.0)**

---

## 9. Related Security Documents

- [Threat Model (`threat-model.md`)](./threat-model.md)
- [Access Control Standard (`access-control.md`)](./access-control.md)
- [Data Protection & Privacy Standard (`data-protection.md`)](./data-protection.md)
- [Incident Response Plan (`incident-response.md`)](./incident-response.md)
