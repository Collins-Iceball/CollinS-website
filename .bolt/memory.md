# Project memory

## Product intent & audience

- Official website for CollinS OS, an independently developed operating system by the site owner.
- Five pages: Home, Downloads, About, Community, Support (donations).
- Audience: potential users of a lightweight, independent OS; donors supporting solo development.
- Brand taglines used across the site (e.g. "Light on resources. Big on possibilities.", "A different experience. A different perspective.").
- Site reflects the OS's efficiency philosophy: fast, lightweight, no bloat.

## Brand personality & voice

- Confident, innovative, independent — "serious technology brand, not a generic Linux project."
- Honest and restrained: no fabricated release dates, checksums, donor names, social accounts, or company details; missing data is marked unavailable rather than invented.
- No unsupported claims about performance, compatibility, or specs; avoid empty marketing buzzwords.

## Visual design & UX direction

- Premium dark-gold visual identity built around the supplied CollinS logo/artwork; one cohesive ecosystem across all pages.
- Purposeful, GPU-friendly animations; hover interactions; animated mobile menu; reduced-motion support throughout.
- Donation UI: crypto selector → network selector (e.g. USDT: TRC20/BEP20/ERC20), selected address with one-click copy + confirmation animation, dynamic QR code matching the displayed address, visible network/crypto identification, instructions, and network warning. Not a wall of text.
- Hide unconfigured links (socials) automatically without leaving sections looking incomplete.
- Responsive across large desktop → iPhone; mobile gets its own considered layout, not compressed desktop.

## Decisions, constraints & rationale

- Next.js + React + TypeScript + Tailwind + shadcn/ui + lucide-react icons; QR library for codes.
- First release is published and downloadable: **CollinS Live 0.8.10.1 amd64 ISO**, 2.2 GB, hosted on Internet Archive (`archive.org/download/collins-live-0.8.10.1-amd64/collins-live-0.8.10.1-amd64.iso`), with a companion `.sha256` checksum file linked from the same archive location. Downloads page shows direct download button, version, architecture, file size, verification checklist, and installation steps.
- Hosting provider intentionally removed from all visible Downloads copy and release config (links still point to the archive); no "hosted on" wording remains.
- Release date is intentionally omitted from the Downloads page (owner considers it unnecessary); no "not provided" release-date wording remains.
- Release info, social links, metadata, nav config, wallet addresses, and brand colours centralized in config files (addresses never hardcoded in components, used exactly as supplied).
- Canonical URLs left unset until a production domain is known; metadata uses a local fallback — sitemap and robots.txt exist.
- Site is a donation-address interface only; it never claims to process, receive, or confirm transactions. Disclaimer shown: verify crypto/network before sending; transactions are irreversible.
- Type checking and production build both pass.

## Open questions & assumptions

- Production domain unknown — needed for canonical URLs, OG image URLs, and final SEO metadata.
- SHA-256 checksum value itself not yet supplied in-text; verification relies on the `.sha256` file link.
- Social links (Discord, Telegram, X, Facebook, YouTube, Reddit) awaiting owner input; hidden while unconfigured.
- Assumed Netlify deployment target; local dev and production build commands available in the project setup.