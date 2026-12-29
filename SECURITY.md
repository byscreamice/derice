# Security Policy

## Implemented Standards
- **Content Security Policy (CSP):** Enforced via both `index.html` `<meta>` and HTTP headers in `vercel.json` and `public/_headers`. Restricts scripts, frames, objects, and form actions strictly to trusted origins.
- **Transport Security:** `Strict-Transport-Security` (`max-age=63072000; includeSubDomains; preload`) and `upgrade-insecure-requests`.
- **Anti-Clickjacking & MIME Protection:** `X-Frame-Options: DENY`, `frame-ancestors 'none'`, and `X-Content-Type-Options: nosniff`.
- **Privacy & Browser Permissions:** `Referrer-Policy: strict-origin-when-cross-origin` and `Permissions-Policy` disabling camera, microphone, geolocation, payment, and FLoC/interest-cohort APIs.
- **Safe External Navigation:** All `target="_blank"` links include `rel="noopener noreferrer"`.
- **No Exposed Secrets:** Strictly static frontend bundle with zero API keys, zero `dangerouslySetInnerHTML`, and zero third-party tracking scripts.

## Reporting a Vulnerability
If you discover a security issue, please report it via GitHub Security Advisories on this repository instead of opening a public issue.
