# Skyframe Studios

Official portfolio, interactive project scoping planner, and quote enquiry website for **Skyframe Studios** (Mpumalanga, South Africa · Est '26).

Live site: [skyframe-studios.netlify.app](https://skyframe-studios.netlify.app)

## Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Motion & Scroll:** GSAP (ScrollTrigger + custom pointer cursor) and Lenis smooth scroll
- **Enquiries & Hosting:** Formspree quote endpoint and Netlify SPA config (`netlify.toml`)

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

## Project Structure

- `src/App.tsx` — Root application shell with Lenis smooth scroll and GSAP ScrollTrigger orchestration
- `src/data/studioData.ts` — Core services, featured portfolio projects (`Enactus HUB`, `TAG ME`, `TMX Studio`, `Musa Mdaka Portfolio`), and timeline estimator
- `src/components/` — Modular sections (`Navbar`, `HeroSection`, `AboutAndBrandSection`, `ServicesAndPricingSection`, `PortfolioSection`, `ContactSection`, `Footer`, `CustomCursor`)
- `public/assets/aistudio/` — Studio marks and project showcase assets
- `netlify.toml` — Netlify build (`npm run build` -> `dist`) and SPA routing config
