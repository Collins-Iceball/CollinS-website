# Project memory

## Product intent & audience

- Official website for CollinS OS, an independently developed operating system by the site owner.
- Five pages: Home, Downloads, About, Community, Support (donations).
- Audience: potential users of a lightweight, independent OS; donors supporting solo development.
- Brand taglines used across the site (e.g. "Light on resources. Big on possibilities.", "A different experience. A different perspective.").
- Site must reflect the OS's efficiency philosophy: fast, lightweight, no bloat.

## Brand personality & voice

- Confident, innovative, independent, distinctive — "serious technology brand, not a generic Linux project."
- Honest and restrained: no fabricated ISOs, checksums, release data, donor names, social accounts, or company details. Downloads page presents development status truthfully until a real release exists.
- No unsupported claims about performance, compatibility, or specs; avoid empty marketing buzzwords.

## Visual design & UX direction

- Premium dark-gold visual identity built around the supplied CollinS logo/artwork; one cohesive ecosystem across all pages.
- Purposeful, GPU-friendly animations; hover interactions; animated mobile menu; reduced-motion support throughout.
- Donation UI: crypto selector → network selector (e.g. USDT: TRC20/BEP20/ERC20), selected address with one-click copy + confirmation animation, dynamic QR code matching the displayed address, visible network/crypto identification, instructions, and network warning. Not a wall of text.
- Hide unconfigured links (socials, downloads) automatically without leaving sections looking incomplete.
- Responsive across large desktop → iPhone; mobile gets its own considered layout, not compressed desktop.

## Decisions, constraints & rationale

- Next.js + React + TypeScript + Tailwind + shadcn/ui + lucide-react icons; QR library for codes.
- All wallet addresses centralized in one config file (never hardcoded in components); addresses used exactly as supplied, never modified. Social links, metadata, release info, nav config, and brand colours are also centralized.
- Canonical URLs left unset until a production domain is known; metadata uses a local fallback — sitemap and robots.txt exist.
- Site is a donation-address interface only; it never claims to process, receive, or confirm transactions. Disclaimer shown: always verify crypto/network before sending; transactions are irreversible.
- Build and type checks pass; known gap is the unknown production domain (SEO note only).
- Page-specific titles and meta descriptions implemented for verifiable pages.

## Open questions & assumptions

- Production domain unknown — needed for canonical URLs, OG image URLs, and final SEO metadata.
- Official GitHub repository URL assumed configured; actual public release not yet published — download links intentionally hidden until real release data exists.
- Social links (Discord, Telegram, X, Facebook, YouTube, Reddit) awaiting owner input; hidden while unconfigured.
- Assumed Netlify deployment target; local dev and production build commands available in the project setup.