# Data Protection & Privacy Standard — BusinessRepo Web Platform

| Document Control | Details |
| --- | --- |
| **Document ID** | `BR-SEC-DP-004` |
| **Version** | `1.0.0` |
| **Architecture** | `Privacy-by-Design · Zero Server-Side PII Persistence` |
| **Classification** | `Public / Compliance & Engineering` |
| **Effective Date** | `2026-12-02` |
| **Owners** | `A. Lohith` · `N. Purna` |

---

## 1. Core Principle: Privacy-by-Design & Data Minimization

**BusinessRepo** is engineered around strict **Data Minimization**. Unlike traditional agency websites that store visitor leads in vulnerable web databases or ship form submissions through unencrypted third-party webhooks, the BusinessRepo web application **collects, stores, and retains zero Personal Identifiable Information (PII) on its web servers**.

---

## 2. Data Classification Matrix

| Tier | Classification | Examples in BusinessRepo Context | Storage & Handling Rules |
| --- | --- | --- | --- |
| **Tier 0** | **Public** | Marketing copy, service descriptions, public founder business phone numbers (`+91 91218 24848`, `+91 90636 16502`), public business emails, brand logos, 3D geometries. | Version-controlled in `src/lib/contact.ts` and `src/data/businessrepo.ts` and `public/`; served via HTTPS CDN with integrity caching. |
| **Tier 1** | **Internal** | Deployment logs, build metrics, non-PII aggregate edge traffic metrics, architectural documentation. | Retained within Vercel dashboard under MFA-protected founder accounts; auto-purged per platform retention window. |
| **Tier 2** | **Confidential (Client Inquiry Data)** | Visitor name, college/business name, phone number, and project requirements typed into `InquiryBuilder.tsx`. | **Ephemeral Browser Memory Only** during composition; transmitted directly by the user's own device via end-to-end encrypted WhatsApp (`wa.me`) or their local mail client (`mailto:`). Never persisted on BusinessRepo web servers. |
| **Tier 3** | **Restricted (Secrets & Keys)** | Vercel deployment tokens, GitHub SSH/PAT credentials, domain registrar credentials, mailbox passwords. | Stored exclusively in hardware-backed OS keychains / Vercel Encrypted Secrets; strictly banned from Git repositories. |

---

## 3. Lifecycle of User Information

### 3.1 Browser State & Storage Hygiene
- **Zero Tracking Cookies**: The application sets **zero** first-party or third-party advertising, tracking, or profiling cookies.
- **In-Memory React State**: Form fields inside `src/components/sections/InquiryBuilder.tsx` (`name`, `org`, `topic`, `notes`) exist solely in volatile React `useState` memory and are cleared immediately upon tab closure or refresh. They are never written to `localStorage`, `IndexedDB`, or external analytics payloads.
- **Direct Client-Initiated Handoff**:
  - When a user clicks **Launch on WhatsApp** or selects a contact in `ContactModal.tsx`, the browser opens `https://wa.me/<number>?text=<encoded_message>`. The message is only sent when the user explicitly presses Send inside their own WhatsApp application (protected by WhatsApp's Signal-protocol end-to-end encryption).
  - When a user clicks **Send via Email**, the browser triggers a local `mailto:` intent in the user's own email client.

### 3.2 Post-Handoff Client Project Data (Off-Web)
Once a prospective client engages BusinessRepo for a Business Software build or Academic R&D project:
- Client source code, ERP/POS schemas, and academic theses are stored in **private, per-client access-controlled repositories** — never in public repositories unless explicitly requested by the client.
- Client credentials or sample business datasets shared for ERP/POS setup are sanitized, never used in public demos, and purged upon project handover and sign-off.

---

## 4. Cryptographic Standards

| Control Layer | Standard Enforced | Implementation |
| --- | --- | --- |
| **Data in Transit (Web)** | `TLS 1.3` (fallback `TLS 1.2` strong AEAD ciphers only) | Automated certificate provisioning & renewal via Vercel Edge + HSTS (`max-age=63072000; includeSubDomains; preload`). |
| **Data in Transit (Messaging)** | Signal Protocol E2EE (WhatsApp) / STARTTLS (SMTP) | Native WhatsApp & Google Mail transport encryption. |
| **Secrets at Rest (CI/CD)** | `AES-256-GCM` | Vercel Encrypted Environment Variables. |

---

## 5. Secrets Management Rules

1. **Repository Ban**: `.gitignore` enforces exclusion of `.env`, `.env.local`, `.env.*.local`, `.vercel`, and private key files (`*.pem`, `*.key`).
2. **Next.js Client/Server Boundary Rule**:
   - In Next.js, any environment variable prefixed with `NEXT_PUBLIC_` is inlined into the public client JavaScript bundle at build time.
   - **Rule**: NEVER prefix API keys, database URLs, webhook secrets, or signing tokens with `NEXT_PUBLIC_`.
3. **Secret Leakage Remediation**: If a secret is ever accidentally committed to Git, removing it in a subsequent commit is **insufficient** — the secret MUST be immediately revoked/rotated at the provider within 15 minutes (see `incident-response.md`).

---

## 6. Regulatory & Privacy Rights Alignment (India DPDP Act 2023)

Under India's **Digital Personal Data Protection Act, 2023 (DPDP Act)**:
- **Consent**: Visitors initiate contact voluntarily and explicitly by launching their own WhatsApp or Email client.
- **Right to Erasure / Correction**: Clients who have shared contact details or project briefs via WhatsApp or Email may request correction or deletion of their correspondence and project records at any time by contacting `menacebuilds19@gmail.com` (processed within 7 business days).
