# Reference Format Spec — `abiy-portfolio-seven.vercel.app`

Derived from the deployed site's HTML and compiled CSS (not guesses).
Purpose: rebuild **your** portfolio in this format, still static, no backend, no database.

---

## 0. What the reference actually is (verified)

| Property | Value |
|---|---|
| Stack | Next.js (App Router, Turbopack) + **Tailwind v4** |
| Theme | **Dark only** — no light mode, no theme toggle |
| Accent | `#00ff66` neon green (101 uses) |
| Base bg | `#080808`; hero `#050505`; content sections `#080909` |
| Cards / surfaces | `#0b0e0c`, `#101311`, `#0c100e` |
| Text | `#f5f5f5` primary, white at reduced opacity for secondary |
| Borders | `white/[0.06]` hairlines |
| Glow | `shadow-[0_0_15px_#00ff66]`, `drop-shadow(0 0 25-30px #00ff6640)` |
| Fonts | **No custom webfont** — system `--font-sans` + `--font-mono`; labels are mono, headings are sans `font-black` |
| Container | `max-w-[1500px]`, nav height `54px` mobile / `82px` desktop |
| Radii | `rounded-full` (buttons/badges), `rounded-2xl` (1rem), `rounded-3xl` (1.5rem), `rounded-[32px]` (feature cards) |
| Animation | Only `animate-ping` + `animate-pulse` — **no marquee, no scroll-triggered JS animation** |

**Key takeaway:** the "modern" feel comes from *restraint* — one accent color, mono micro-labels, hairline borders, soft radial glows, oversized type, and lots of negative space. It is not animation-heavy.

---

## 1. Design language to replicate

1. **Mono micro-labels with `//` prefixes.** `// OUR WORK`, `// TECH STACK`, `// CONTACT`, `// FULL STACK DEVELOPER`. Uppercase, `tracking-widest`, 10–12px, accent or muted color. This is the single most recognizable trait — apply it to every section.
2. **Two-tier headings.** Small mono eyebrow above a very large `font-black uppercase` heading with a trailing period: `FEATURED PROJECTS.` / `TECHNOLOGIES I USE.` / `LET'S TALK.`
3. **Hairline structure.** `border-white/[0.06]` dividers rather than heavy cards. Cards are near-black surfaces with 1px borders that light up on hover.
4. **Glow as decoration, not chrome.** Large blurred radial circles at 4% accent opacity behind sections; thin `h-px` accent lines with `shadow` at 30–50% opacity as "circuit" accents; small accent dots with `animate-ping` for availability badges.
5. **Numbered sequences.** Sections and skills are numbered `01 / 02 / 03 / 04` in mono — gives order and a technical feel.
6. **Bilingual type contrast.** Sans-black headline next to tiny mono uppercase label creates the designer/dev aesthetic without a webfont.

---

## 2. Section-by-section anatomy

### 2.1 Nav (absolute, over hero)
- Full-width bar, `h-54px` mobile / `h-82px` desktop, `border-b border-white/[0.06]`, transparent over hero.
- Left: wordmark `Abiy.` (`font-bold tracking-tight`, accent period).
- Center/right: `Home · Projects · Tech Stack · Contact` — small, uppercase-ish, muted → white on hover.
- Far right: `Let's Connect` button (outlined, accent border).
- Mobile: condensed nav; no hamburger mega-menu in the reference.

### 2.2 Hero (`min-h-screen`, bg `#050505`)
Order: availability badge → `HELLO, I'M` → huge name + role → one-line pitch → 3 CTAs → stats row → decorative right-side type stack → scroll cue → "Currently working on" pill.
- Badge: `animate-ping` dot + `AVAILABLE FOR PROJECTS`, mono, accent.
- Headline: `ABIY` + `SOFTWARE DEVELOPER .` at display size, `font-black`, uppercase.
- Pitch: one sentence, muted, max ~2 lines.
- CTAs: **primary** (solid accent, dark text), **secondary** (outlined accent), **tertiary** (`DOWNLOAD CV` with icon).
- Stats: 3 columns — big number + tiny mono caption (`3+ / YEARS LEARNING`, `10+ / PROJECTS BUILT`, `100% / PASSION FOR CODE`).
- Type stack: 3 rotated/mono lines `// FULL STACK DEVELOPER`, `// UI / UX ENTHUSIAST`, `// PROBLEM SOLVER` beside the portrait.
- Scroll cue: `SCROLL DOWN` + animated line/dot.

### 2.3 Featured Projects (`min-h-screen`, `py-32`)
- Header: `// OUR WORK` + `FEATURED PROJECTS.` + one-line intro.
- Each project is a **full-width horizontal card**, not a small grid tile:
  - Left: preview browser chrome with project screenshot, hover reveals `OPEN DEMO` pill (`rounded-full`, `backdrop-blur`, accent border); a `LIVE PROJECT` tag.
  - Right: `01` mono index, category eyebrow (`FOOD DELIVERY PLATFORM`), `###` title, 2–3 line description, tech pills, `View Project →` link.
  - Hover: outer `-inset-3` blurred accent glow at 5% + border brighten.
- Alternating or consistent left/right stacking; each row separated by generous space.

### 2.4 Inline CTA band
- Small block: `Have an idea in mind?` + `Let's build something amazing together.` + `Get In Touch` button. No card chrome — just centered type on the section bg.

### 2.5 Tech Stack (`py-36`)
- Header: `// TECH STACK` + `TECHNOLOGIES I USE.` + intro.
- Two lead cards: **CURRENT FOCUS — Full-Stack Development** (description) and **BUILD STATUS — 24+ Technologies explored** (big number).
- Three/four **category cards**, each: index `01`, title, one-line subtitle, then skill rows:
  - Monogram tile (`N`, `R`, `TS`, `TW`) → name → level label (`Advanced`) → **percentage bar** (`92%`) with accent fill.
- Closing: `Additional Tools` chip grid (VS Code, Figma, Postman, npm, ESLint, Prettier, Vercel, GitHub, Chrome DevTools, Cloudinary) + a mono footer line (`Always learning. Always building.`).

### 2.6 Contact (`py-36`)
- Header: `// CONTACT` + `LET'S TALK.` + intro.
- **Two-panel layout:**
  - Left (primary card, `rounded-[32px]`): `LET'S BUILD SOMETHING GREAT.`, paragraph, `AVAILABLE FOR WORK` badge, `Start a Conversation` button.
  - Right: `CONTACT DETAILS` + list rows (Phone, Telegram, Instagram, GitHub, LinkedIn) — each icon + label + value, hover accent.
- Meta row: `Based In / Bahir Dar, Ethiopia`, `Response / Usually within 24h`, `Open To / Freelance & Projects`.
- Social icon row + footer: `Thanks for stopping by` / `Designed & built with passion .`

**Important:** the reference has **no contact form and no EmailJS**. Contact is plain detail cards + `tel:` link. That removes your hardcoded-key problem entirely.

---

## 3. Mapping the reference onto YOUR portfolio

### 3.1 Content mapping

| Reference | Yours |
|---|---|
| `Abiy.` wordmark | `Abaynew.` (keep your crimson `A` if you keep crimson) |
| `SOFTWARE DEVELOPER` | `SOFTWARE ENGINEERING STUDENT` |
| `3+ YEARS LEARNING` | `3rd YEAR` or your actual year |
| `10+ PROJECTS BUILT` | `2+ PROJECTS BUILT` (accurate — don't inflate) |
| `100% PASSION FOR CODE` | keep or replace with `100%` something honest |
| `// FULL STACK DEVELOPER` stack | `// FULL STACK LEARNER`, `// UI / UX CURIOUS`, `// PROBLEM SOLVER` |
| `DOWNLOAD CV` | keep the button; add a CV PDF to `/public` or omit until you have one |
| 3 featured projects | your 2 (Smart School System, Cultural Clothing E-commerce) + optionally a 3rd |
| Category `FOOD DELIVERY PLATFORM` | `SCHOOL MANAGEMENT SYSTEM`, `E-COMMERCE CONCEPT` |
| Tech stack % bars | **your real levels** — do not copy 90% figures |
| `24+ Technologies explored` | your real count from `skills.js` |
| Contact details list | your real phone/Telegram/Instagram/GitHub/LinkedIn |
| `Based In / Response / Open To` | `Bahir Dar, Ethiopia` / `Usually within 24h` / `Internships & Projects` |

### 3.2 Skill rows need levels — add them to data
Current `skills.js` is `{ category, skills: ["React", ...] }`. The reference format needs a level and a value per skill:

```js
{ name: 'React', short: 'R', level: 'Advanced', value: 85 }
```
Suggested new shape:
```js
export const skillGroups = [
  {
    title: 'Frontend',
    subtitle: 'Interfaces that feel fast and intuitive.',
    items: [
      { name: 'React', short: 'R', level: 'Intermediate', value: 75 },
      ...
    ],
  },
  ...
]
```
Keep your 5 existing categories (Languages, Frontend, Backend, Database, Tools) — the reference uses 4 + an "Additional Tools" chip row, and your 5th maps perfectly to that chip row.

### 3.3 Project data needs a category + index
Reference cards show a category eyebrow and `01/02/03`. Add to `projects.js`:
```js
category: 'School Management System',
```
and derive the index from array position. Your existing `status`, `statusNote`, `technologies`, `image` all fit the card. `githubUrl` / `liveUrl` finally get used as the `View Project` target — but you can also render them as disabled/"Coming soon" until they exist.

---

## 4. Accent color — **decided: blue**

| Option | Effect |
|---|---|
| **A. Adopt `#00ff66`** | Faithful to the reference format. But it loses your crimson identity and every portfolio in this style uses neon green. |
| **B. Keep crimson `#ff2a4b`** | Same structure, type scale, mono labels, hairlines, glow system — your identity intact. Recommended. |
| C. Muted/electric blue or violet | Also works; still one accent only. |

**Chosen: option B/blue.** The site keeps the reference's *format* but uses `--color-accent: #3b82f6` with a `#080a0d` base. Because the palette lives in five `@theme` tokens in `src/index.css`, switching to crimson or any other hue is a one-line change.

Implemented accents: `#3b82f6` (accent), `#8fbcff` (soft), `#080a0d` (bg), `#05070a` (deep), `#0b0e13` (surface), `#10141b` (surface-2), `#ffffff12` (line), `#f2f5f9` (ink).

---

## 5. What changes vs. your current site

**Keep:** section identity (Hero/About/Skills/Projects/Contact), data-file pattern, Tailwind v4, glow aesthetic, `App.jsx` shell.

**Change:**
1. **Nav:** floating pill capsule → full-width top bar with hairline border and `Let's Connect` CTA.
2. **Hero:** two-column portrait hero → left-aligned giant type with stats row, badges, scroll cue; portrait becomes a smaller decorative element (or the monogram stack from the reference).
3. **Project cards:** 2-up grid of small cards → **full-width horizontal rows** with numbered index, category, screenshot browser chrome, hover glow.
4. **Skills:** pill lists → category cards with numbered index, subtitle, and skill rows with level + progress bar.
5. **Contact:** modal + EmailJS form → two-panel detail cards with `tel:`/social links. **Deletes the EmailJS dependency and the key exposure.**
6. **Theme:** light/dark toggle → dark-only. Removes `App.jsx` theme logic, the flash problem, and every `dark:` variant (huge simplification: ~half the classnames).
7. **Typography:** add mono micro-labels everywhere; headings become uppercase `font-black` with trailing period.
8. **Section chrome:** alternating `bg-slate-100`/dark blocks → one near-black base with `#050505`/`#080909` variation and hairline dividers.

**Delete:** `@emailjs/browser` dependency, theme toggle, modal, status-badge bug forever, `glow-crimson` duplicates (replaced by the token set).

---

## 6. Proposed new component set

```
src/
├── App.jsx                    ← dark-only shell, no theme state
├── index.css                  ← tokens + mono label utility + glow utilities
├── components/
│   ├── Nav.jsx                ← top bar + Let's Connect
│   ├── Hero.jsx               ← type-led hero, stats, scroll cue
│   ├── About.jsx              ← shortened bio + fact row (keep, restyle)
│   ├── Projects.jsx           ← section header + rows
│   ├── ProjectRow.jsx         ← replaces ProjectCard (horizontal, numbered)
│   ├── CTABand.jsx            ← "Have an idea in mind?"
│   ├── TechStack.jsx          ← replaces Skills.jsx
│   ├── SkillGroupCard.jsx     ← index + subtitle + skill rows
│   ├── SkillRow.jsx           ← monogram + name + level + bar
│   ├── Contact.jsx            ← two panels + detail list + meta row
│   └── Footer.jsx             ← thanks line + socials
└── data/
    ├── projects.js            ← + category
    ├── skills.js              ← + short/level/value
    └── site.js                ← NEW: name, role, stats, links, contact details
```

`src/data/site.js` is the important addition — every repeated string (name, role, email, phone, socials, stats, availability text) lives in one file instead of being typed into components.

---

## 7. Build order (for our sessions)

| # | Task | Depends on |
|---|---|---|
| 1 | Cleanup from `UPDATE_PLAN.md` (dead files, unused deps) | — |
| 2 | `index.css`: tokens (`--color-accent`, `--color-bg`, `--color-surface`, `--color-line`, `--color-muted`), mono label utility, glow utilities, dark-only base | 1 |
| 3 | `site.js` + reshape `projects.js` / `skills.js` | 1 |
| 4 | `Nav.jsx` + `App.jsx` dark-only shell | 2, 3 |
| 5 | `Hero.jsx` (badge, display type, stats, CTA set, scroll cue, decorative stack) | 2, 3 |
| 6 | `Projects.jsx` + `ProjectRow.jsx` (numbered rows, browser chrome, hover glow) | 2, 3 |
| 7 | `CTABand.jsx` | 2 |
| 8 | `TechStack.jsx` + `SkillGroupCard.jsx` + `SkillRow.jsx` (level bars) | 2, 3 |
| 9 | `Contact.jsx` (two panels, detail list, meta row) — remove EmailJS | 2, 3 |
| 10 | `Footer.jsx` + `About.jsx` restyle | 2, 3 |
| 11 | Mobile pass at 375px, focus states, reduced-motion, meta/OG tags | all |

---

## 8. Assets you need to supply

- `public/images/profile.jpg` — your photo (currently `/images/profile-photo.jpg`, exists).
- `public/images/projects/smart-school.png` — exists.
- `public/images/projects/cultural-ecommerce.png` — **missing**; needed for the reference's preview-card treatment.
- `public/cv.pdf` — optional, for the DOWNLOAD CV button.
- Real URLs for GitHub, LinkedIn, Telegram/phone if you want the contact list filled.
- Honest skill levels (reference-style percentages are self-reported; keep them defensible).

---

## 9. Definition of done for this format

- [ ] Dark-only, single accent token, zero hardcoded hexes in components.
- [ ] Every section opens with a mono `// LABEL` eyebrow.
- [ ] Headings uppercase `font-black` with trailing period, responsive display scale.
- [ ] Hairline borders + radial glow décor, no solid mid-grey blocks.
- [ ] Project list renders as full-width numbered rows with working links or explicit "Coming soon".
- [ ] Skills show level + bar from real data.
- [ ] Contact is detail cards with `tel:`/social links; no EmailJS, no keys in source.
- [ ] Nav collapses cleanly at 375px; all interactive elements keyboard-reachable.
- [ ] `npm run build` passes.
