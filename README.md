<div align="center">

<a name="readme-top"></a>

<img src=".github/assets/banner.svg" alt="Space Theme Portfolio Template" width="100%" />

<br />
<br />

[![Next.js](https://img.shields.io/badge/Next.js-16-030014?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.184-7042F8?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge)](LICENSE)
[![Sponsor](https://img.shields.io/badge/Sponsor-dr5t-ea4aaa?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/dr5t)

<p align="center">
  A customizable, space-themed developer portfolio template built with Next.js App Router, Three.js, Framer Motion, and Liquid Metal WebGL shaders.<br />
  Personal data, images, and credentials have been replaced with clean placeholders so you can ship your own portfolio in minutes.
</p>

<p align="center">
  <a href="#preview">Preview</a> &nbsp;·&nbsp;
  <a href="#features">Features</a> &nbsp;·&nbsp;
  <a href="#getting-started">Getting Started</a> &nbsp;·&nbsp;
  <a href="#customization-guide">Customization</a> &nbsp;·&nbsp;
  <a href="#project-structure">Structure</a> &nbsp;·&nbsp;
  <a href="#support-this-project">Sponsor</a>
</p>

</div>

---

<h2 id="preview">
  <img src=".github/assets/icons/monitor.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Preview
</h2>

<p align="center">
  <img src=".github/images/home.png" alt="Home page preview of the Space Theme Portfolio template" width="100%" />
</p>

---

<h2 id="features">
  <img src=".github/assets/icons/sparkles.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Features
</h2>

| Area | Highlights |
| :--- | :--- |
| <img src=".github/assets/icons/sparkles.svg" width="15" height="15" align="absmiddle" alt="" /> **Hero & Space Canvas** | Interactive Three.js starfield, animated meteors, cycling `FlipText` headline, and WebGL Liquid Metal buttons. |
| <img src=".github/assets/icons/compass.svg" width="15" height="15" align="absmiddle" alt="" /> **Driving Timeline (`/explore`)** | Interactive road-trip experience with manual controls (gas, brake, R/N/D gearbox), autopilot tour, engine audio, and finish confetti. |
| <img src=".github/assets/icons/layers.svg" width="15" height="15" align="absmiddle" alt="" /> **Skills & Encryption Lock** | Animated tech stack rows plus an interactive lock reveal panel for social links. |
| <img src=".github/assets/icons/monitor.svg" width="15" height="15" align="absmiddle" alt="" /> **Projects Carousel & Terminal** | Horizontal snap-scroll project showcase, interactive bash-style terminal (`help`, `whoami`, `skills`, `projects`, `experience`), and flip-card GitHub stats. |
| <img src=".github/assets/icons/shield.svg" width="15" height="15" align="absmiddle" alt="" /> **Real-Time Feed & Contact** | Configurable RSS/API marquee feed and a Resend-powered contact modal with validation and server-side HTML escaping. |

---

<h2 id="getting-started">
  <img src=".github/assets/icons/rocket.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Getting Started
</h2>

### Prerequisites

- Node.js 18+ and npm (or yarn)
- Git

### Installation

```bash
git clone https://github.com/dr5t/Shaurya-Portfolio.git
cd Shaurya-Portfolio
npm install --legacy-peer-deps
```

### Environment Variables

Create a `.env.local` file in the project root if you want to enable the contact form:

```env
RESEND_API_KEY=your_resend_api_key
RESEND_TO_EMAIL=your-email@example.com
```

### Run Locally

```bash
npm run dev       # Start development server at http://localhost:3000
npm run build     # Build optimized production bundle
npm run start     # Serve the production build locally
npm run lint      # Run ESLint checks
```

---

<h2 id="customization-guide">
  <img src=".github/assets/icons/sliders.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Customization Guide
</h2>

Replace the placeholder values in these files to personalize the template:

| File / Folder | What to Update |
| :--- | :--- |
| `config/index.ts` | Site title, meta description, keywords, and author info. |
| `constants/index.ts` | Social links, projects, experience timeline, community roles, internships, and footer links. |
| `public/projects/` | Replace `project-1.svg` – `project-4.svg` with your own 16:9 project screenshots. |
| `public/logo.svg` & `app/icon.svg` | Replace with your brand logo and favicon. |
| `public/resume.pdf` | Add your resume PDF and update the download handler in `components/sub/hero-content.tsx`. |
| `components/main/navbar.tsx` & `footer.tsx` | Update your displayed name and copyright line. |
| `components/main/terminal.tsx` | Customize `PortfolioOS`, prompt hostname, and `whoami` output. |
| `components/main/github-stats.tsx` | Set `GITHUB_USERNAME` to enable live GitHub stats and the contribution chart. |
| `components/main/realtime-feed.tsx` | Set `FEED_CONFIG` usernames for GitHub, Medium, Mastodon, CodePen, and Bluesky. |
| `data/feed.json` | Update static feed entries for YouTube, LinkedIn, and other platforms. |
| `components/sub/social-flip-button.tsx` | Update the `CONTACT` flip-tile social URLs and email address. |
| `package.json`, `LICENSE`, `CONTRIBUTING.md` | Update package name, author metadata, and repository links. |

---

<h2 id="interactive-driving-experience">
  <img src=".github/assets/icons/compass.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Interactive Driving Experience
</h2>

The `/explore` route turns your roles and internships into an interactive road simulation:

- **Manual Driving:** Control speed with the virtual gas and brake pedals, keyboard shortcuts (`Space` / `W` and `Shift` / `S`), and an `R` / `N` / `D` gearbox.
- **Autopilot Mode:** Toggle Auto ON to cruise automatically through every checkpoint, pausing for 6 seconds at each stop to reveal details.
- **Dynamic Audio:** Reacts to engine ignition, acceleration RPM, braking, and finish-line celebration.
- **Checkpoints & Finale:** Progress HUD, analog speedometer, expandable stop cards, and a confetti celebration at the finish line.

---

<h2 id="project-structure">
  <img src=".github/assets/icons/folder.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Project Structure
</h2>

<details open>
<summary><strong>View directory tree</strong></summary>

<!--- FOLDER_STRUCTURE_START --->
```bash
portfolio-template/
  |- app/
    |-- actions/
    |-- explore/
    |-- globals.css
    |-- icon.svg
    |-- layout.tsx
    |-- page.tsx
  |- components/
    |-- main/
    |-- sub/
  |- config/
    |-- index.ts
  |- constants/
    |-- countryCodes.json
    |-- countryCodes.ts
    |-- index.ts
  |- data/
    |-- feed.json
  |- lib/
    |-- motion.ts
    |-- utils.ts
  |- public/
  |- .eslintrc.json
  |- .gitignore
  |- .markdownlint.json
  |- create_sound.js
  |- netlify.toml
  |- next.config.js
  |- package-lock.json
  |- package.json
  |- postcss.config.js
  |- tailwind.config.ts
  |- tsconfig.json
```
<!--- FOLDER_STRUCTURE_END --->

</details>

---

<h2 id="tech-stack">
  <img src=".github/assets/icons/layers.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Tech Stack
</h2>

<p>
  <a href="https://nextjs.org/"><img src="https://skillicons.dev/icons?i=nextjs" alt="Next.js" height="44" /></a>
  <a href="https://react.dev/"><img src="https://skillicons.dev/icons?i=react" alt="React" height="44" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://skillicons.dev/icons?i=ts" alt="TypeScript" height="44" /></a>
  <a href="https://tailwindcss.com/"><img src="https://skillicons.dev/icons?i=tailwind" alt="Tailwind CSS" height="44" /></a>
  <a href="https://threejs.org/"><img src="https://skillicons.dev/icons?i=threejs" alt="Three.js" height="44" /></a>
  <a href="https://vercel.com/"><img src="https://skillicons.dev/icons?i=vercel" alt="Vercel" height="44" /></a>
  <a href="https://www.netlify.com/"><img src="https://skillicons.dev/icons?i=netlify" alt="Netlify" height="44" /></a>
</p>

<details>
<summary><strong><img src=".github/assets/icons/package.svg" width="16" height="16" align="absmiddle" alt="" />&nbsp; Dependencies &amp; Acknowledgements</strong></summary>

<!--- DEPENDENCIES_START --->
- [@heroicons/react](https://www.npmjs.com/package/@heroicons/react): ^2.2.0
- [@paper-design/shaders-react](https://www.npmjs.com/package/@paper-design/shaders-react): ^0.0.77
- [@react-three/drei](https://www.npmjs.com/package/@react-three/drei): ^10.7.7
- [@react-three/fiber](https://www.npmjs.com/package/@react-three/fiber): ^9.6.1
- [@types/canvas-confetti](https://www.npmjs.com/package/@types/canvas-confetti): ^1.9.0
- [@types/node](https://www.npmjs.com/package/@types/node): ^25
- [@types/react](https://www.npmjs.com/package/@types/react): 19.2.14
- [@types/react-dom](https://www.npmjs.com/package/@types/react-dom): 19.2.3
- [autoprefixer](https://www.npmjs.com/package/autoprefixer): ^10.5.0
- [canvas-confetti](https://www.npmjs.com/package/canvas-confetti): ^1.9.4
- [clsx](https://www.npmjs.com/package/clsx): ^2.1.1
- [eslint](https://www.npmjs.com/package/eslint): ^9.14.0
- [eslint-config-next](https://www.npmjs.com/package/eslint-config-next): 16.2.4
- [framer-motion](https://www.npmjs.com/package/framer-motion): ^12.38.0
- [lucide-react](https://www.npmjs.com/package/lucide-react): ^1.23.0
- [next](https://www.npmjs.com/package/next): ^16.2.10
- [postcss](https://www.npmjs.com/package/postcss): ^8
- [react](https://www.npmjs.com/package/react): 19.2.5
- [react-dom](https://www.npmjs.com/package/react-dom): 19.2.5
- [react-icons](https://www.npmjs.com/package/react-icons): ^5.6.0
- [react-intersection-observer](https://www.npmjs.com/package/react-intersection-observer): ^10.0.3
- [resend](https://www.npmjs.com/package/resend): ^6.17.1
- [rss-parser](https://www.npmjs.com/package/rss-parser): ^3.13.0
- [tailwind-merge](https://www.npmjs.com/package/tailwind-merge): ^3.5.0
- [tailwindcss](https://www.npmjs.com/package/tailwindcss): ^3.3.0
- [three](https://www.npmjs.com/package/three): ^0.184.0
- [typescript](https://www.npmjs.com/package/typescript): ^6.0.0

<!--- DEPENDENCIES_END --->

</details>

---

<h2 id="deploy">
  <img src=".github/assets/icons/cloud.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Deploy
</h2>

- **Vercel (Recommended):** Import your fork on the [Vercel Platform](https://vercel.com/new), configure `RESEND_API_KEY` and `RESEND_TO_EMAIL` if using the contact form, and deploy. See the [Next.js deployment docs](https://nextjs.org/docs/deployment) for details.
- **Netlify:** Connect your fork to Netlify; `netlify.toml` is already included to skip rebuilds on documentation-only commits.

---

<h2 id="support-this-project">
  <img src=".github/assets/icons/heart.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Support This Project
</h2>

If this template saved you time or helped you ship your portfolio, consider sponsoring its maintenance on GitHub:

<p>
  <a href="https://github.com/sponsors/dr5t">
    <img src="https://img.shields.io/badge/Sponsor_%40dr5t_on_GitHub-181717?style=for-the-badge&logo=githubsponsors&logoColor=ea4aaa" alt="Sponsor @dr5t on GitHub" height="40" />
  </a>
</p>

---

<h2 id="contributing">
  <img src=".github/assets/icons/git-pull-request.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Contributing
</h2>

Contributions, bug reports, and feature ideas are welcome. Please review [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

---

<h2 id="learn-more">
  <img src=".github/assets/icons/book.svg" width="22" height="22" align="absmiddle" alt="" />&nbsp;
  Learn More
</h2>

- [Next.js Documentation](https://nextjs.org/docs) — features, App Router, and API reference
- [Three.js Documentation](https://threejs.org/docs/) — WebGL scenes, cameras, and materials
- [Framer Motion Documentation](https://www.framer.com/motion/) — layout animations and scroll choreography

<br />

<div align="center">
  <a href="#readme-top">
    <img src="https://img.shields.io/badge/Back_to_Top-030014?style=flat-square&logo=nextdotjs&logoColor=06b6d4" alt="Back to top" />
  </a>
</div>
