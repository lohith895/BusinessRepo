# Incident Response Plan (IRP) — BusinessRepo Web Platform

| Document Control | Details |
| --- | --- |
| **Document ID** | `BR-SEC-IRP-005` |
| **Version** | `1.0.0` |
| **Framework** | `NIST SP 800-61 Rev. 2 (Computer Security Incident Handling Guide)` |
| **Classification** | `Internal / Operational Playbook` |
| **Effective Date** | `2026-12-02` |
| **Incident Commanders** | `A. Lohith` (+91 91218 24848) · `N. Purna` (+91 90636 16502) |

---

## 1. Purpose

This Incident Response Plan defines a clear, repeatable operational playbook for detecting, containing, eradicating, and recovering from security incidents or critical vulnerabilities affecting the **BusinessRepo** web platform (`businessrepo.in`), source code, dependencies, domain DNS, or official communication channels.

---

## 2. Incident Response Team (IRT) & Escalation Contacts

| Role | Primary Contact | Backup Contact | Channels |
| --- | --- | --- | --- |
| **Incident Commander (Application, Code & Vercel)** | **A. Lohith** | N. Purna | `+91 91218 24848` · `menacebuilds19@gmail.com` |
| **Operations & Communications Lead (DNS & Client Notice)** | **N. Purna** | A. Lohith | `+91 90636 16502` · `menacebuilds19@gmail.com` |

---

## 3. Severity Classification & Response SLAs

| Severity | Definition & Examples | Initial Response | Containment Target |
| --- | --- | --- | --- |
| **SEV-1 (Critical)** | Live website defacement, malicious JS/supply-chain payload served in production, tampered WhatsApp/QR destination numbers, DNS/domain hijack, or leaked production admin credential. | `< 15 minutes` | `< 1 hour` (Instant Vercel Rollback) |
| **SEV-2 (High)** | Zero-day / Critical CVE in active runtime dependency (`next`, `react`, `three`), sustained L7 DDoS degrading availability, or compromised developer workstation. | `< 2 hours` | `< 12 hours` |
| **SEV-3 (Medium)** | Moderate vulnerability in build/dev dependency, misconfigured HTTP security header, SSL renewal warning, or brand-impersonation phishing page on third-party domain. | `< 24 hours` | `< 72 hours` |
| **SEV-4 (Low)** | Minor UI/CSP warning, non-exploitable lint/audit finding, automated bot probe blocked by CDN. | `< 3 business days` | Next scheduled release |

---

## 4. Six-Phase Incident Response Lifecycle

```mermaid
flowchart LR
    P1["1. Preparation"] --> P2["2. Detection & Triage"]
    P2 --> P3["3. Containment"]
    P3 --> P4["4. Eradication"]
    P4 --> P5["5. Recovery"]
    P5 --> P6["6. Post-Mortem"]
```

### Phase 1: Preparation
- Maintain immutable static deployments on Vercel so any prior known-good deployment can be restored in `< 10 seconds` without waiting for a rebuild.
- Keep MFA and recovery codes stored offline by both Co-Founders.
- Keep `package-lock.json` under version control for rapid dependency diffing.

### Phase 2: Detection & Triage
1. Validate the alert or disclosure report to rule out false positives.
2. Assign a Severity Level (`SEV-1` through `SEV-4`) and open an incident log recording UTC/IST timestamps, affected commit SHA, deployment URL, and observed indicators of compromise (IoCs).

### Phase 3: Containment (Immediate Blast-Radius Reduction)
Execute the matching scenario playbook immediately:

#### Playbook A — Compromised Deployment or Malicious npm Dependency (`SEV-1`)
1. Open **Vercel Dashboard → businessrepo → Deployments**.
2. Locate the last verified clean production deployment and click **Instant Rollback** (restores clean static edge assets globally in seconds).
3. Pause automatic GitHub deployments temporarily in Vercel Project Settings while investigating the repository.

#### Playbook B — Leaked Credential or Compromised GitHub Account (`SEV-1`)
1. Revoke the compromised SSH key, PAT, or Vercel token immediately.
2. Force password reset + active session termination on the affected GitHub/Vercel account.
3. Audit `git log --all --stat` since last known-good commit SHA to verify zero unauthorized changes to `src/lib/contact.ts` (contact numbers/QR URLs) or `src/app/layout.tsx` (script tags).

#### Playbook C — DNS Hijacking or Unauthorized Domain Change (`SEV-1`)
1. Log into the Domain Registrar via MFA-protected owner account and enable Registrar Lock.
2. Restore canonical Vercel `A` (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`) records.
3. Verify SSL/TLS certificate fingerprint issued on `https://businessrepo.in`.

#### Playbook D — Sustained Volumetric Traffic Spike / DDoS (`SEV-2`)
1. Enable **Vercel Attack Challenge Mode / Firewall** in the Vercel Security dashboard to gate automated bot traffic with browser integrity verification.

### Phase 4: Eradication
- Patch the vulnerable dependency (`npm update` / `npm audit fix` or pin safe version override in `package.json`), remove any unauthorized code, and verify clean `git diff` against the known-good baseline.
- Run full verification locally in an isolated clean checkout:
  ```bash
  npm ci
  npm run lint
  npm run build
  ```

### Phase 5: Recovery
1. Re-enable Vercel production deployment promotion and deploy the verified clean commit.
2. Validate production live via `curl -I https://businessrepo.in` (confirming HTTP `200`, TLS certificate validity, and presence of `Strict-Transport-Security`, `X-Frame-Options: DENY`, and `X-Content-Type-Options: nosniff` headers).
3. Test QR codes and WhatsApp redirect links on both founder cards (`+91 91218 24848` and `+91 90636 16502`) to confirm integrity.
4. Monitor Vercel traffic and error logs closely for 48 hours post-recovery.

### Phase 6: Post-Incident Review (Blameless Post-Mortem)
Within **5 business days** of resolving any `SEV-1` or `SEV-2` incident, complete a written Post-Mortem covering:
- **Timeline** (Detection time, Containment time, Recovery time — MTTD & MTTR).
- **Root Cause Analysis (5 Whys)**.
- **What Went Well / What Stalled**.
- **Preventive Action Items** (with concrete code/config changes and due dates) and updates to `threat-model.md` and `security-policy.md`.

---

## 5. Regulatory & Stakeholder Notification

- Because the public BusinessRepo web platform stores zero customer PII on its servers, standard web outages typically involve zero personal data breach exposure.
- However, if an incident compromises off-platform correspondence, domain integrity, or active client project repositories:
  - Affected clients MUST be notified transparently via verified phone/email channels within **24–72 hours** with clear guidance.
  - Applicable statutory reporting obligations under **CERT-In (Indian Computer Emergency Response Team)** directives and the **DPDP Act, 2023** will be evaluated and executed within mandated statutory windows.
