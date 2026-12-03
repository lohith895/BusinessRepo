# Access Control Standard — BusinessRepo Web Platform

| Document Control | Details |
| --- | --- |
| **Document ID** | `BR-SEC-AC-003` |
| **Version** | `1.0.0` |
| **Principle** | `Least Privilege (PoLP) & Zero-Trust Infrastructure` |
| **Classification** | `Internal / Operations Governance` |
| **Effective Date** | `2026-12-02` |
| **Owners** | `A. Lohith` · `N. Purna` |

---

## 1. Overview & Architectural Access Model

Access control for **BusinessRepo** is governed across two distinct planes:

1. **Application Plane (Public Web Tier)**: Designed intentionally as a **public, unauthenticated static web experience**. There are no public login endpoints, admin routes (`/admin`), password databases, or session tokens exposed on `businessrepo.in`, eliminating credential-stuffing, brute-force, and broken-authentication vulnerabilities at the application layer.
2. **Infrastructure & Control Plane**: Strictly restricted to verified co-founders and authorized engineering personnel governing source code (GitHub), cloud hosting/CDN (Vercel), domain/DNS registrar (`businessrepo.in`), and official communication endpoints (WhatsApp Business & Mailboxes).

---

## 2. Role-Based Access Control (RBAC) Matrix

| System / Asset | Owner / Admin (`Co-Founders`) | Maintainer / Developer (Future Hire) | CI/CD Service Agent (`Vercel Bot`) | Public Visitor |
| --- | --- | --- | --- | --- |
| **Public Web App (`businessrepo.in`)** | Read / Test | Read / Test | Deploy Static Output | Read Only (`HTTPS GET`) |
| **GitHub `main` Branch** | Merge via PR / Admin | Submit Pull Request Only (No Direct Push) | Read-Only Clone | None (Private Repo) |
| **GitHub Feature Branches** | Read / Write / Delete | Read / Write | Read-Only Clone | None |
| **Vercel Production Environment** | Full Control + Rollback | View Logs / Preview Deploys Only | Automated Build & Promote | None |
| **Vercel Environment Variables** | Create / Rotate / Delete | No Production Secret Read | Inject at Build Time | None |
| **Domain Registrar & DNS (`businessrepo.in`)** | Full Control (MFA Hardware/TOTP) | None | Automated SSL (Let's Encrypt) | Public DNS Lookup |
| **Official Mailboxes & WhatsApp Lines** | Individual Assigned Line + 2FA | None | None | Inbound Messaging Only |

---

## 3. Authentication & Identity Standards

### 3.1 Human Operator Authentication
- **Multi-Factor Authentication (MFA)**: Hardware security keys (Passkeys / WebAuthn) or TOTP authenticator apps are **mandatory** on 100% of GitHub, Vercel, Domain Registrar, and Google Workspace/Gmail accounts. SMS-based 2FA is prohibited where TOTP/Passkeys are supported.
- **Git Commit & SSH Hygiene**:
  - Developers authenticate to GitHub via **Ed25519 SSH keys** (`ssh-keygen -t ed25519`) protected by passphrases or short-lived fine-grained Personal Access Tokens (PATs).
  - Classic unscoped GitHub PATs are prohibited.
- **WhatsApp Two-Step Verification**: Both official WhatsApp contact numbers (`+91 91218 24848` and `+91 90636 16502`) MUST maintain WhatsApp 6-digit Two-Step Verification PINs enabled with verified recovery email addresses to prevent SIM-swap hijacking.

### 3.2 Machine-to-Machine Authentication
- **GitHub ↔ Vercel Integration**: Uses the official scoped Vercel GitHub App integration limited strictly to the `businessrepo` repository (never granted organization-wide wildcard repository access).
- **Zero Hardcoded Credentials**: No tokens, API keys, or webhooks may exist in `src/`, `public/`, `next.config.ts`, or Git history.

---

## 4. Source Control & Deployment Gateways

1. **Branch Protection (`main`)**
   - Direct force-pushes (`git push --force`) to `main` are prohibited.
   - Production deployments trigger exclusively from verified merges into `main`.
   - Preview deployments generated on feature branches use isolated `.vercel.app` preview URLs and never touch production aliases until build (`next build`) and lint (`eslint`) checks succeed.
2. **Environment Segregation**
   - `Development`: Local developer workstation (`localhost:3001`), isolated from production analytics/domains.
   - `Preview`: Ephemeral per-branch Vercel preview URLs for QA review.
   - `Production`: `https://businessrepo.in` — immutable static build artifacts promoted atomically.

---

## 5. Access Provisioning, Review & Offboarding

1. **Onboarding**: Access is granted only upon explicit approval by both Co-Founders (`A. Lohith` and `N. Purna`), scoped to the lowest role required (e.g., GitHub `Write` on feature branches without Vercel Production admin).
2. **Quarterly Access Audit**: Every 90 days, the Co-Founders review:
   - Active GitHub collaborators, SSH keys, and authorized OAuth/GitHub Apps.
   - Active Vercel team members and deployment tokens.
   - Domain registrar DNS records (`A`, `CNAME`, `TXT`, `CAA`, `MX`, `SPF`, `DKIM`, `DMARC`).
3. **Immediate Offboarding (< 1 Hour SLA)**: When any contractor or team member concludes an engagement:
   - Revoke GitHub repository access and Vercel team membership immediately.
   - Rotate any shared preview secrets or webhook URLs the individual accessed.

---

## 6. Future Authenticated Portal Baseline (Pre-Approved Standard)

If BusinessRepo introduces a **Client Project Tracking Portal** or **Admin CMS** in a future phase, the following controls are mandatory prior to launch:
- Stateless signed session tokens (`HttpOnly`, `Secure`, `SameSite=Lax`, short TTL) or OAuth 2.0 / OIDC via vetted identity providers.
- Constant-time cryptographic comparisons (`crypto.timingSafeEqual`) and Argon2id / bcrypt password hashing (cost factor >= 12).
- Rate limiting on all authentication endpoints (max 5 attempts / 15 minutes per IP + account).
- Explicit server-side authorization checks inside every Next.js Server Action and Route Handler (never relying solely on client UI or middleware).
