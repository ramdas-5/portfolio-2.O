# Ramdas Hembram — Portfolio

> Personal portfolio of **Ramdas Hembram**, Computer Science student & full-stack developer.  
> Built with React 19, Vite 7, Tailwind CSS v4, GSAP, Framer Motion, Three.js & Lenis smooth scrolling.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## 📖 Table of Contents

- [About the project](#-about-the-project)
- [Tech stack](#-tech-stack)
- [Features](#-features)
- [Project structure](#-project-structure)
- [Getting started](#-getting-started)
- [Available scripts](#-available-scripts)
- [Environment variables](#-environment-variables)
- [Deployment](#-deployment)
- [Sections overview](#-sections-overview)
- [Skills & tools](#-skills--tools)
- [Projects featured](#-projects-featured)
- [Education](#-education)
- [Experience](#-experience)
- [Certifications](#-certifications)
- [Languages](#-languages)
- [Accessibility & performance](#-accessibility--performance)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 👋 About the project

This is a personal portfolio website showcasing my skills, projects, education, professional experience, certifications, and contact information.

The site is a single-page application with smooth section navigation (Lenis), a dark theme, animated section reveals, an interactive 3D hero sculpture (Three.js), an interactive target cursor, scroll-triggered spotlight cards, and a rotating WebGL globe on the contact page.

It is fully responsive, accessible (reduced-motion support, ARIA labels, semantic HTML), and deployed on Vercel.

**Live site:** https://ramdas-hembram.vercel.app (replace with your actual domain)

---

## 🛠 Tech stack

### Core
| Category | Technology | Version | Purpose |
|---|---|---|---|
| Framework | React | 19.1.0 | UI library |
| Build tool | Vite | 7.0.0 | Dev server & bundler |
| Styling | Tailwind CSS | 4.1.11 | Utility-first CSS |
| Language | JavaScript / TypeScript | ES2022 | Application logic |

### Animation & motion
| Library | Version | Purpose |
|---|---|---|
| Framer Motion | 14.4.0 | Layout & entrance animations |
| GSAP | 3.15.0 | Timeline & scroll-triggered animations |
| @gsap/react | 2.1.2 | React GSAP integration |
| Lenis | 1.3.27 | Smooth scrolling |
| motion | 14.6.0 | Motion primitives |

### 3D & visualization
| Library | Version | Purpose |
|---|---|---|
| Three.js | 0.186.1 | 3D graphics |
| @react-three/fiber | 9.8.2 | React renderer for Three.js |
| @types/three | 0.186.0 | Three.js TypeScript types |
| D3.js | 7.9.0 | Data visualization |
| topojson-client | 3.1.0 | TopoJSON geometry |

### UI & icons
| Library | Version | Purpose |
|---|---|---|
| shadcn/ui | — | Accessible UI components |
| lucide-react | 1.60.0 | Icon library |
| @tabler/icons-react | 3.49.0 | Additional icons |
| react-icons | 5.7.0 | Popular icon packs (SI brand icons) |
| clsx | 2.1.1 | Conditional classNames |
| tailwind-merge | 3.7.0 | Tailwind class conflict resolution |

### Dev tooling
| Tool | Version | Purpose |
|---|---|---|
| @vitejs/plugin-react | 4.6.0 | Vite React plugin |
| @tailwindcss/vite | 4.1.11 | Tailwind Vite plugin |
| tsx | 4.23.15 | TypeScript execution |
| esbuild | 0.28.2 | Fast bundling (allowScripts) |

---

## ✨ Features

- **Smooth scrolling** — Lenis-powered glide between anchor sections with reduced-motion support
- **3D hero sculpture** — Interactive Three.js / @react-three/fiber liquid sculpture on the home section
- **Interactive cursor** — Custom target cursor with hover, spin, click, and label effects
- **Scroll-triggered reveals** — Section headings animate into view as you scroll (TextReveal, SplitText, cascade text)
- **Project spotlight cards** — ScrollStack pinned cards with pointer spotlight and grayscale-to-color reveal
- **Rotating logo loop** — Marquee of technology logos with hover pause and scale
- **Education timeline** — Sticky timeline of secondary, diploma, and B.Tech education
- **Experience MacBook** — 3D MacBook experience card with timeline entries docked to the screen
- **Certification wheel** — Interactive WorksWheel for certificates and resume
- **Contact globe** — Wireframe WebGL globe with a marker pinned on Kolkata
- **Dark theme** — Dark-first palette (`#161618` / `#111110`) with accent gradients
- **Responsive** — Mobile-friendly layout with floating dock navigation
- **Accessibility** — `prefers-reduced-motion`, ARIA labels, semantic HTML, scrollbar hidden
- **Contact form** — Web3Forms integration for email submissions

---

## 📁 Project structure

```
portfolio _me/
├── .env.example            # Example environment variables (copy to .env)
├── .gitignore              # Git ignore rules
├── components.json         # shadcn/ui configuration
├── index.html              # Entry HTML with meta tags & favicon
├── package.json            # Dependencies & scripts
├── package-lock.json       # Locked dependency tree
├── tsconfig.json           # TypeScript configuration
├── vite.config.js          # Vite configuration (React + Tailwind plugins)
├── vercel.json             # Vercel deployment config (SPA rewrites)
├── README.md               # This file
├── dist/                   # Production build output
├── node_modules/           # Installed dependencies
├── public/                 # Static assets (if any)
└── src/
    ├── main.jsx            # App entry point (Lenis, StrictMode, root render)
    ├── App.jsx             # Main app — all sections, data, and routing
    ├── index.css           # Tailwind imports + custom theme & animations
    ├── lib/
    │   └── utils.ts        # Utility helpers (cn, etc.)
    └── components/
        ├── assest/         # Images (portraits, certs, logos)
        ├── animated-3d-card.tsx
        ├── bg.tsx            # KineticGrid background canvas
        ├── border-beam.tsx
        ├── CardSpotlight.tsx
        ├── cascade-text.tsx
        ├── ChromaGrid.tsx
        ├── contact-with-globe.tsx
        ├── DomeGallery.tsx
        ├── floating-dock.tsx
        ├── FlowingMenu.tsx
        ├── GooeyNav.tsx
        ├── GradualBlur.tsx
        ├── hover-glow-button.tsx
        ├── image-lightbox.tsx
        ├── Lanyard.tsx
        ├── liquid-sculpture-hero.tsx
        ├── logoloop.tsx
        ├── macbook-experience.tsx
        ├── macbook-scroll.tsx
        ├── marquee.tsx
        ├── ScrollReveal.tsx
        ├── ScrollStack.tsx
        ├── SpecularButton.tsx
        ├── splittext.tsx
        ├── spotlight-card.tsx
        ├── targetcursor.tsx
        ├── techtext.tsx
        ├── text-gradient-scroll.tsx
        ├── tilt-card.tsx
        ├── timeline.tsx
        └── works-wheel.tsx
```

---

## 🚀 Getting started

### Prerequisites

- Node.js 18+ (recommend 20+)
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ramdas-5/portfolio-me.git
cd portfolio-me

# Install dependencies
npm install
# or: pnpm install
# or: yarn install
```

### Environment setup

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Then fill in your values:

```env
# Web3Forms Access Key for contact form submissions
# Obtain your access key at https://web3forms.com
VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here
```

> ⚠️ Never commit your `.env` file. It is gitignored. Only `.env.example` is tracked.

### Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

Hot module replacement is enabled. Images under `src/components/assest/` are excluded from the Vite watcher on Windows to avoid `EBUSY` lock errors when opening them in an image viewer.

---

## 📜 Available scripts

| Script | Command | Description |
|---|---|---|
| `dev` | `vite` | Start the development server with HMR |
| `build` | `vite build` | Build the app for production (output to `dist/`) |
| `preview` | `vite preview` | Serve the production build locally |

Example:

```bash
npm run build     # Production build
npm run preview   # Preview the production build locally
```

---

## 🔐 Environment variables

| Variable | Required | Description | Example |
|---|---|---|---|
| `VITE_WEB3FORMS_ACCESS_KEY` | Yes (for contact form) | Web3Forms access key for the contact form | `abc123-def456...` |

All Vite env variables must be prefixed with `VITE_` to be exposed to the client code.

Get your access key: https://web3forms.com

---

## 🌐 Deployment

### Vercel (recommended)

The project includes a `vercel.json` that rewrites all routes to `index.html` for SPA support:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Deploy steps:

1. Push the code to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Add the `VITE_WEB3FORMS_ACCESS_KEY` environment variable in the Vercel project settings.
4. Deploy. Vercel detects Vite and runs `vite build` automatically.

### Other static hosts

The build output is static HTML/CSS/JS in the `dist/` folder, so it can be hosted on Netlify, GitHub Pages, Cloudflare Pages, Firebase Hosting, or any static file server.

---

## 🗺 Sections overview

| Section ID | Heading | Description |
|---|---|---|
| `home` | Welcome / Ramdas Hembram portfolio | 3D liquid sculpture hero with brand intro |
| `about` | About | Full-stack web developer bio with tilt card portrait |
| `skill` | Skills | Categorized skill cards (Core Languages, Frameworks, Databases, DevOps, etc.) |
| `projects` | Project | ScrollStack spotlight cards for Railvyn, Avarice 2.0, Fleetra |
| `education` | Education | Academic timeline (Secondary → Diploma → B.Tech) |
| `soft-skills` | Soft Skills | FlowingMenu marquee list |
| `experience` | Professional Experience | MacBook 3D experience card (Data Annotator at Pripton Innovation) |
| `certification` | Certification & Resume | WorksWheel for certs + resume link |
| `languages` | Languages | CardSpotlight list (English, Hindi, Bengali) |
| `contact` | Contact | WebGL globe with Kolkata marker + contact form |

---

## 🧰 Skills & tools

### Core Languages
HTML5, CSS3, JavaScript, TypeScript, Python, Java, PHP, Go

### Frameworks & Runtime
React, Next.js, Vite, Node.js, Express.js, NestJS, Django, Flask, FastAPI, Spring Boot

### CSS & UI Libraries
Tailwind CSS, Bootstrap, shadcn/ui, Material UI (MUI)

### Animation & Motion
Framer Motion, GSAP

### Graphics & Visualization
Three.js, WebGL, Canvas API, D3.js

### State Management
Redux Toolkit, Zustand

### Forms & Data Handling
React Hook Form, SQLAlchemy, Django ORM

### Databases
PostgreSQL, MySQL, MongoDB, SQLite

### APIs & Communication
REST API, GraphQL, WebSockets

### Authentication & Security
JWT, OAuth 2.0

### Testing & API Tools
Vitest, Postman, Pytest

### Design & Dev Tools
Figma, Storybook

### DevOps & Deployment
Docker, Kubernetes, Git, GitHub, GitHub Actions

---

## 📂 Projects featured

### Railvyn — Journey-Aware Railway Seat Allocation
Database-first railway coach and journey-aware seat allocation system built with Next.js, React, TypeScript, PostgreSQL, Better Auth and Tailwind CSS. Sells a berth for exactly the leg travelled and protects every allocation with PostgreSQL segment claims, so seats can be resold on adjacent legs but never double-booked on the same stretch.
- **Tags:** Next.js, React, TypeScript, PostgreSQL, Better Auth, Tailwind CSS
- **Live:** https://railvyn.vercel.app/
- **GitHub:** https://github.com/ramdas-5/railvyn

### Avarice 2.0 — Banking Management System
Production-oriented, role-aware banking console with a FastAPI + async SQLAlchemy + PostgreSQL backend and a React + TypeScript frontend. Covers accounts, ledger deposits/withdrawals/transfers, approvals, reversals, loans, cards, term deposits, analytics, audit logs and settings with immutable ledger entries and enforced RBAC.
- **Tags:** FastAPI, PostgreSQL, React, TypeScript, SQLAlchemy, Tailwind CSS
- **Live:** https://avarice-six.vercel.app/
- **GitHub:** https://github.com/ramdas-5/Avarice

### Fleetra — Smart Bus & Transport Management System
Professional transport operations platform built with pure PHP, MySQL, Bootstrap 5, and vanilla JavaScript. No frameworks, no build step — runs directly on XAMPP.
- **Tags:** PHP, MySQL, Bootstrap 5, JavaScript
- **Live:** https://fleetra.xo.je
- **GitHub:** https://github.com/ramdas-5/Fleetra

---

## 🎓 Education

| Period | Institution | Detail |
|---|---|---|
| 2022 – 2023 | Monirampore Swami Mahadevananda Vidyatan, Monirampore | Secondary Education — 58.42% |
| 2023 – 2026 | Kingston Polytechnic College, Barasat | Diploma in Computer Science & Technology — OGPA 8 |
| 2026 – Present | Brainware University | B.Tech in Computer Science & Engineering |

---

## 💼 Experience

**Data Annotator** — Full-time  
Pripton Innovation

- Analyzed & labeled data sets for AI model training, ensuring strict adherence to guidelines.
- Maintained high accuracy and consistency in data annotation for quality assurance.
- Collaborated with team members to manage workflow and meet project deadlines.
- Contributed to systematic documentation and reporting of data quality metrics.

---

## 🏆 Certifications

- Mern Stack
- Advanced Python
- Networking basics
- Resume (Cloudinary-hosted PDF)

---

## 🌍 Languages

| Language | Proficiency |
|---|---|
| English | Intermediate |
| Hindi | Fluent |
| Bengali | Native |

---

## ♿ Accessibility & performance

- **Reduced motion:** Respects `prefers-reduced-motion`; CSS animations are throttled to `0.01ms` and Lenis smooth scrolling is disabled.
- **Scrollbar:** Hidden across browsers while preserving wheel/touch/keyboard scrolling.
- **ARIA:** Custom cursor, marquees, logo loop, and sections carry `aria-label` attributes.
- **Semantic HTML:** Uses `<header>`, `<main>`, `<section>`, `<article>`, `<nav>` landmarks.
- **Performance:** Vite build with esbuild; images lazy-loaded where applicable; WebGL contexts reused to avoid context exhaustion.

---

## 🤝 Contributing

This is a personal portfolio, so contributions are not actively sought. However, if you spot a bug or have a suggestion:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m "feat: your message"`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a pull request.

Please follow the existing code style (Tailwind classes, `.jsx`/`.tsx` conventions, no comments unless necessary).

---

## 📝 Blog (Neon + Vercel)

The site has a private blog backed by **Neon Postgres**, with serverless API routes in `api/` and an owner-only admin console.

| Route | What it does |
| --- | --- |
| `/blog` | Public list of published posts |
| `/blog/:slug` | A single published post |
| `/admin` | Owner login + posts + visitor log (device, IP, location, page) |

### Visitor log

Every page view is recorded via `POST /api/visit` into the `site_visits` table (created automatically with the other tables). The **Visitors** tab in `/admin` reads it through admin-only `GET /api/visits` and shows:

- IP address and user agent (from request headers)
- Device type, browser and OS (parsed from the user agent)
- Approximate city / region / country / coordinates (from Vercel's edge geo headers in production)
- Page visited, referrer, language, timezone, screen and viewport size
- Total visits, unique visitors, last 24 hours and device/page breakdowns

`DELETE /api/visits` clears the log. Visitor IDs are anonymous random values kept in `localStorage`; no tracking cookies are set.

### 1. Create the Neon database

1. Create a project at [neon.tech](https://neon.tech).
2. From **Connect**, copy the **pooled** connection string.
3. You do not need to run SQL manually — the `posts` table is created automatically on the first API request.

### 2. Environment variables

Add these to `.env` locally **and** to Vercel → Project → Settings → Environment Variables:

```env
DATABASE_URL=postgresql://...        # Neon pooled connection string
ADMIN_EMAIL=you@example.com          # the only account allowed to log in
ADMIN_PASSWORD=change-me             # use a strong password
SESSION_SECRET=...                   # long random string that signs the login cookie
CLOUDINARY_CLOUD_NAME=...            # optional, for image upload
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

Generate a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

If Cloudinary is not configured, image uploads still work: the browser compresses the file and the API stores it in the `blog_images` table, serving it from `/api/images/:id`. When Cloudinary keys are present, uploads go to Cloudinary instead for CDN delivery, and Neon only stores the URLs. You can always paste an image URL as well.

### 3. Development

`npm run dev` serves both Vite and the `/api` routes (via a small middleware in `vite.config.js`), so no second process is needed.

### 4. Deploy

`vercel.json` rewrites `/blog`, `/blog/*` and `/admin` to the SPA, and every file in `api/` becomes a Vercel serverless function. The admin session is an HttpOnly, signed cookie; write access is checked on the server for every request.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 📫 Contact

- **Name:** Ramdas Hembram
- **Role:** Computer Science student & Full-stack Developer
- **Email:** via the contact form on the site (Web3Forms)
- **GitHub:** https://github.com/ramdas-5
- **LinkedIn:** linkedin.com/in/dev-ramdas-
- **Location:** Kolkata, West Bengal, India

---

> Built with ❤️ using React, Vite, Tailwind CSS, GSAP, Framer Motion, and Three.js.
