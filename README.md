# Varshith Julakanti — Personal Portfolio

**Live Site:** [https://varshith-julakanti.vercel.app/](https://varshith-julakanti.vercel.app/)

A six-page minimalist editorial portfolio for **Varshith Julakanti** (AI Engineer · Generative AI · Agentic AI · Machine Learning), built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion.

## Pages

- **`/` — Home**: Interactive sliding hero (`AI Engineer.` / `Builder.` / `Thinker.` / `Explorer.`), graphite portrait illustration, core pillars, featured projects, lab explorations, life highlights, and recent writing.
- **`/work` — Work**: Education (VIT-AP, B.Tech CSE AI & ML), leadership & hackathons, industry simulations (JPMorgan Chase & Co., TCS), verified certifications (AWS, ServiceNow, Oracle OCI), all GitHub projects with detailed case studies (`/work/[slug]`), technical stack, and Resume PDF viewer/download.
- **`/lab` — Lab**: AI experiments, interactive multi-agent pipeline walkthroughs, and ongoing research notes (`/lab/[slug]`).
- **`/writing` — Writing**: Technical engineering articles on LLM inference, prompt engineering interfaces, and stateful agentic applications (`/writing/[slug]`).
- **`/life` — Life**: Personal stories (Mumbai trip, South India trip, VTOPIA & campus activities, chess, coffee, solo bike rides, nature) and a filterable photo journal with lightbox (`/life/[slug]`).
- **`/contact` — Contact**: Direct contact details, social links, and a Zod-validated terminal intake form powered by `/api/contact` and Resend.

## Key Features

- Keyboard-accessible **Command Palette** (`Ctrl + K` / `⌘K`)
- `00% → 100%` editorial preloader and subtle route/scroll transitions (`prefers-reduced-motion` aware)
- Dynamic SEO metadata, JSON-LD `Person` schema, `sitemap.xml`, and `robots.txt`

## Tech Stack

- **Framework**: Next.js 15 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`Geist`, `Instrument Serif`, `Geist Mono`)
- **Animation**: Framer Motion
- **Validation & Email**: Zod + Resend (`/api/contact`)
- **Icons**: Lucide React

## Local Development

```powershell
# Install dependencies
npm.cmd install

# Run development server
npm.cmd run dev

# Or build and run production server
npm.cmd run build
npm.cmd run start
```

### Environment Variables

Create `.env.local` for contact form email delivery:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=varshithjulakanti@gmail.com
```
