import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 35,
    height: 35,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Framer Motion",
    image: "framer.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Stripe",
    image: "stripe.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 25,
    height: 25,
  },
] as const;

export const SOCIALS = [
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://instagram.com/dr.5_t",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    link: "https://www.facebook.com/itzjoker99/",
  },
  {
    name: "Twitter",
    icon: RxTwitterLogo,
    link: "https://x.com/harshu53206",
  },
  {
    name: "Linkedin",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/shaurya-tiwari-a5b940380",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 35,
    height: 35,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 45,
    height: 45,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 45,
    height: 45,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 25,
    height: 25,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 30,
    height: 30,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Graphql",
    image: "graphql.png",
    width: 45,
    height: 45,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "React Native",
    image: "reactnative.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Tauri",
    image: "tauri.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 40,
    height: 40,
  },

  {
    skill_name: "Figma",
    image: "figma.png",
    width: 30,
    height: 30,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Go",
    image: "go.png",
    width: 35,
    height: 35,
  },
] as const;

export const PROJECTS = [
  {
    title: "IT - UTSAV 4.0",
    description:
      'Innovation meets navigation. IT - UTSAV 4.0 is a futuristic technical festival portal featuring an interactive "Launch Sequence" UI, event scheduling, and a professional mission-control aesthetic.',
    image: "/projects/it_utsav_official.png",
    link: "https://it-utsav.vercel.app/",
  },
  {
    title: "VaultX",
    description:
      'A high-security, local-first password manager built with SQLite and Next.js. Implements zero-knowledge encryption and biometric-ready authentication for total credential privacy.',
    image: "/projects/vaultx.png",
    link: "https://vaultx-69534.web.app/",
  },
  {
    title: "Bed Management",
    description:
      'Clinical Horizon: The Horizon of Patient Care. A professional healthcare platform designed to optimize facility workflows with real-time bed tracking, predictive occupancy analytics, and seamless patient flow orchestration.',
    image: "/projects/bed_management_new.png",
    link: "https://bed-mgmt.web.app/",
  },
  {
    title: "AgileSpace",
    description: "A comprehensive project management tool featuring intuitive kanban boards, real-time task tracking, and team analytics to streamline development workflows.",
    image: "/agilespace_project.png",
    link: "https://github.com/dr5t/AgileSpace-Project-management-tool",
  },
  {
    title: "Vibe Social",
    description: "A vibrant, interactive social media application that brings people together with dynamic feeds, personalized profiles, and a beautifully designed modern interface.",
    image: "/vibe_social_project.png",
    link: "https://github.com/dr5t/Vibe--Social",
  },
  {
    title: "Chronos Vault",
    description: "A futuristic digital time capsule. Secure your memories, encrypt personal digital artifacts, and set them to unlock at future milestones.",
    image: "/digital_time_capsule_project.png",
    link: "https://github.com/dr5t/Digital-Time-Capsule",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "YouTube",
        icon: FaYoutube,
        link: "https://youtube.com",
      },
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/dr5t",
      },
      {
        name: "Discord",
        icon: RxDiscordLogo,
        link: "https://discord.gg/mQMcaJy2Xc",
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://instagram.com/dr.5_t",
      },
      {
        name: "Twitter",
        icon: RxTwitterLogo,
        link: "https://x.com/harshu53206",
      },
      {
        name: "Linkedin",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/shaurya-tiwari-a5b940380",
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Buy me a coffee",
        icon: null,
        link: "https://buymeacoffee.com/tiwarishau9",
      },
      {
        name: "Sponsor in GitHub",
        icon: null,
        link: "https://github.com/sponsors/dr5t",
      },
      {
        name: "Learning about me",
        icon: null,
        link: "https://github.com/dr5t",
      },
      {
        name: "Contact Me",
        icon: null,
        link: "mailto:tiwarishaurya395@gmail.com",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/dr5t/portfolio",
};
