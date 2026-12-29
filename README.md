<a name="readme-top"></a>

# Modern Space Theme Portfolio Template (Next.js & Three.js)

<!-- Add your own hero screenshot here, e.g. ![Portfolio Preview](.github/images/img_main.png) -->

A customizable space-themed developer portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Three.js. All personal details, project images, links, and credentials have been replaced with generic placeholders so you can make it your own.

<!-- Table of Contents -->
<details>

<summary>

# :notebook_with_decorative_cover: Table of Contents

</summary>

- [Folder Structure](#bangbang-folder-structure)
- [Getting Started](#toolbox-getting-started)
- [Customization Checklist](#wrench-customization-checklist)
- [Interactive Driving Experience](#car-interactive-driving-experience)
- [Tech Stack](#gear-tech-stack)
- [Contribute](#raised_hands-contribute)
- [Acknowledgements](#gem-acknowledgements)
- [Learn More](#books-learn-more)
- [Deploy on Vercel](#page_with_curl-deploy-on-vercel)

</details>

## :bangbang: Folder Structure

Here is the folder structure of this app.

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

<br />

## :toolbox: Getting Started

1. Make sure **Git** and **NodeJS** is installed.

2. Clone this repository to your local computer.

3. Open terminal in root directory. Run `npm install --legacy-peer-deps` or `yarn install --legacy-peer-deps`.

4. Configure your environment variables if you want the contact form to work:
   - `RESEND_API_KEY`
   - `RESEND_TO_EMAIL`

5. Now app is fully configured and you can start using this app using `npm run dev` or `yarn dev`.

## :wrench: Customization Checklist

Replace the placeholder values with your own details:

- `config/index.ts` — site title, description, and author metadata.
- `constants/index.ts` — socials, projects, experience, ambassador roles, internships, and footer links.
- `public/projects/` — replace `project-1.svg` through `project-4.svg` with your project screenshots.
- `public/logo.svg` & `app/icon.svg` — replace with your logo and favicon.
- `public/resume.pdf` — add your resume and update the button handler in `components/sub/hero-content.tsx`.
- `components/main/navbar.tsx` & `components/main/footer.tsx` — update display name.
- `components/main/terminal.tsx` — update terminal name and `whoami` output.
- `components/main/github-stats.tsx` — set `GITHUB_USERNAME`.
- `components/main/realtime-feed.tsx` & `data/feed.json` — set `FEED_CONFIG` handles and feed items.
- `components/sub/social-flip-button.tsx` — update social links and email.
- `package.json`, `LICENSE`, `CONTRIBUTING.md`, and `.github/FUNDING.yml` — update repository metadata.

## :car: Interactive Driving Experience

Experience a unique way to explore a timeline! The `/explore` page features a fully interactive driving simulation:

- **Manual Driving**: Take control with a virtual gas pedal, brake, and gearbox (Drive, Neutral, Reverse). The car features custom physics with acceleration, friction, and braking dynamics.
- **Autopilot Mode**: Sit back and relax! The Autopilot will automatically drive you through the timeline, pausing at each checkpoint for 6 seconds to display detailed information before continuing.
- **Dynamic Sound Engine**: Immersive audio that reacts to your driving! Hear the engine roar on startup, the RPMs climb as you accelerate, and brakes squeal when you stop.
- **Checkpoint System**: As you drive along the track, passing checkpoints will unlock descriptions of roles, education, and achievements.
- **Finish Line Fireworks**: A massive confetti explosion awaits you at the end of the journey!

## :gear: Tech Stack

[![React JS](https://skillicons.dev/icons?i=react "React JS")](https://react.dev/ "React JS") [![Next JS](https://skillicons.dev/icons?i=next "Next JS")](https://nextjs.org/ "Next JS") [![Typescript](https://skillicons.dev/icons?i=ts "Typescript")](https://www.typescriptlang.org/ "Typescript") [![Tailwind CSS](https://skillicons.dev/icons?i=tailwind "Tailwind CSS")](https://tailwindcss.com/ "Tailwind CSS") [![Netlify](https://skillicons.dev/icons?i=netlify "Netlify")](https://netlify.app/ "Netlify") [![Three.js](https://skillicons.dev/icons?i=threejs "Three.js")](https://threejs.org/ "Three.js")

## :raised_hands: Contribute

You might encounter some bugs while using this template. You are more than welcome to contribute via pull request. Make sure you follow community guidelines.

## :gem: Acknowledgements

Useful resources and dependencies that are used in Portfolio.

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

## :books: Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## :page_with_curl: Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

<br />
<p align="right">(<a href="#readme-top">back to top</a>)</p>
