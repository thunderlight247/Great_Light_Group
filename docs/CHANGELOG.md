# Great Light Group — Portfolio Changelog

All notable technical and architectural decisions, scope adjustments, and milestone releases will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## 2026-12-12 — Software offers, prices and copy fixes

#### Added
- **Offers and prices** (`src/data/offers.ts`, `OffersSection.tsx`): Starter Website GH₵ 500, Booking Website GH₵ 700, Bookings and Deposits GH₵ 1,500, Custom App or System from GH₵ 2,000; care plans (Basic Care GH₵ 200/month, Care Plus and Growth Care agreed per client), how it works and FAQ. Full version on `/software/services`, short version on `/software`.
- **Client quotes on `/software`** (`ClientQuotes.tsx`) from the real reviews API; hidden when there are none.
- **Reviews in the static HTML** (`src/lib/reviews.ts`): reviews are fetched at build time, so pages no longer open on "Loading reviews…".

#### Changed
- Enquiry form: dropdown lists the offers and care plans; offer buttons preselect their offer; sending opens WhatsApp with the message ready (the form previously sent nothing); no "[Your Name]" placeholders.
- Plainer business-owner wording in the software hero, gateway card, services page and form.
- Services page count now matches what's shown (6 engineering areas, not 12).
- Alba case study: Bolgatanga, Upper East; live link albamedicaldiagnostics.com.

#### Removed
- Unbacked claims: 99.9% uptime, "100% type-safe", "Verified in Production", "zero downtime", HEFRA compliance, "without hallucinations".

---

## [Unreleased] - 2026-10-12

### Phase 6–8: Motion Mastery, Technical Skills & Software/Media Portfolio Elevation
#### Added
- **Tech Skills & Stack Showcase:** Built [`TechSkillsSection.tsx`](src/components/TechSkillsSection.tsx) covering Go, TypeScript, Python, Dart, SQL, Node.js, Next.js (App Router), React 19, Flutter, PostgreSQL 16, Docker, and Gemini AI.
- **Repository Additions:**
  - `SchoolHub` (`https://github.com/thunderlight247/schoolhub.git`)
  - `Dagbani-Hymn` (`https://github.com/thunderlight247/Dagbani-Hymn.git`)
  - `LightEx` (`https://github.com/thunderlight247/LightEx.git` - In Production, Go 1.25, PostgreSQL 16)
  - `E-Commerce Application` (`https://github.com/thunderlight247/ecommerce-app.git`)
- **Video Reel Integrations:** Installed original media reels in `public/media/video/reel-01.mp4` and `public/media/video/reel-02.mp4` from user's WhatsApp video files.
- **Interactive Background:** Interactive particle constellation canvas inspired by React Bits.
- **GSAP Section Pinning:** `PinnedShowcase.tsx` featuring scrubbed perspective reveal and code inspection terminal.

#### Changed
- Updated official direct WhatsApp contact number to **`0594273358`** (`+233594273358`) across all inquiry actions and copy.
- Removed Double-Entry Bank Ledger as requested and placed `LightEx` into the AI & Systems category.
- Updated top navigation and mobile drawer with quick anchors to `#skills`.

#### Verified
- Production build passes cleanly with zero errors (`npm run build`).
- Local server responds `HTTP/1.1 200 OK` at `http://localhost:3001`.

#### Decided
- **Scope Restriction:** Strictly narrowed portfolio scope to **Technology & Software** and **Media & Creative**. Science, agriculture, and other business arms are excluded to maximize signal for prospective clients and career opportunities.
- **Craftsmanship First:** The website must establish visual mastery, intentional motion, and typography before visitors read the copy.
- **Motion Principle:** Animations must reveal work rather than compete with it. Strictly adhere to `prefers-reduced-motion` and GSAP lifecycle garbage cleanup.
- **Brand Logo:** The official existing Great Light Group logo remains unaltered.
- **Technology Stack:** Next.js (App Router) + TypeScript + Tailwind CSS, GSAP + ScrollTrigger, optional synchronized Lenis, Motion (`motion/react`) for lightweight UI transitions, and Lucide React.
