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
    link: "https://instagram.com/your-username",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    link: "https://www.facebook.com/your-username",
  },
  {
    name: "Twitter",
    icon: RxTwitterLogo,
    link: "https://x.com/your-username",
  },
  {
    name: "Linkedin",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/your-username",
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
    title: "Project One",
    description:
      "Replace this description with a short summary of your featured project, tech stack, and key highlights.",
    image: "/projects/project-1.svg",
    link: "https://github.com/your-username/project-one",
  },
  {
    title: "Project Two",
    description:
      "Replace this description with a short summary of your second project, architecture, and impact.",
    image: "/projects/project-2.svg",
    link: "https://github.com/your-username/project-two",
  },
  {
    title: "Project Three",
    description:
      "Replace this description with a short summary of your third project, features, and live demo link.",
    image: "/projects/project-3.svg",
    link: "https://github.com/your-username/project-three",
  },
  {
    title: "Project Four",
    description:
      "Replace this description with a short summary of your fourth project or open-source contribution.",
    image: "/projects/project-4.svg",
    link: "https://github.com/your-username/project-four",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "YouTube",
        icon: FaYoutube,
        link: "https://www.youtube.com/@your-username",
      },
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/your-username",
      },
      {
        name: "Discord",
        icon: RxDiscordLogo,
        link: "https://discord.gg/your-invite",
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://instagram.com/your-username",
      },
      {
        name: "Twitter",
        icon: RxTwitterLogo,
        link: "https://x.com/your-username",
      },
      {
        name: "Linkedin",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/your-username",
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Buy me a coffee",
        icon: null,
        link: "https://buymeacoffee.com/your-username",
      },
      {
        name: "Sponsor in GitHub",
        icon: null,
        link: "https://github.com/sponsors/your-username",
      },
      {
        name: "Learning about me",
        icon: null,
        link: "https://github.com/your-username",
      },
      {
        name: "Contact Me",
        icon: null,
        link: "mailto:your-email@example.com",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "/#about-me",
  },
  {
    title: "Skills",
    link: "/#skills",
  },
  {
    title: "Projects",
    link: "/#projects",
  },
] as const;

export const EXPERIENCE = [
  {
    title: "Role or Hackathon Title",
    company: "Organization / Location",
    date: "Month Year",
    description: "Replace with a brief description of your achievement, event, or key contribution.",
    icon: "https://img.icons8.com/color/256/code.png"
  },
  {
    title: "Project or Event Milestone",
    company: "Organization / City",
    date: "Month Year",
    description: "Replace with details about what you built, presented, or collaborated on.",
    icon: "https://img.icons8.com/color/256/rocket.png"
  },
  {
    title: "Design or Engineering Role",
    company: "Company / Community",
    date: "Month Year",
    description: "Replace with responsibilities, technologies used, and outcomes delivered.",
    icon: "https://img.icons8.com/color/256/figma.png"
  },
  {
    title: "Your Degree Title",
    company: "Your University, Location",
    date: "Start Year - Present",
    description: "Replace with your degree program, specialization, and relevant coursework.",
    icon: "https://img.icons8.com/color/256/graduation-cap.png"
  }
] as const;

export const LINKS = {
  sourceCode: "https://github.com/your-username/portfolio",
};

export const AMBASSADOR_ROLES = [
  {
    title: "Community Role Title",
    company: "Organization Name",
    icon: "https://img.icons8.com/color/256/conference-call.png",
    description: "Replace with details about your community leadership, outreach activities, or ambassador program.",
  },
  {
    title: "Student Leadership Role",
    company: "Organization Name",
    icon: "https://img.icons8.com/color/256/megaphone.png",
    description: "Replace with workshops organized, student engagement efforts, or technical events supported.",
  },
  {
    title: "Developer Club Member",
    company: "Community Name",
    icon: "https://img.icons8.com/color/256/developer.png",
    description: "Replace with collaborative projects, hackathons, or peer mentoring initiatives you contributed to.",
  },
] as const;

export const INTERNSHIPS = [
  {
    title: "Cloud Engineering Intern",
    company: "Company Name",
    icon: "https://img.icons8.com/color/256/cloud.png",
    description: "Replace with your internship responsibilities, tools, infrastructure work, and key outcomes.",
  },
  {
    title: "Web Developer Intern",
    company: "Company Name",
    icon: "https://img.icons8.com/color/256/code.png",
    description: "Replace with frontend/backend features, APIs, databases, and projects you shipped during this role.",
  },
  {
    title: "Full Stack Development Intern",
    company: "Company Name",
    icon: "https://img.icons8.com/color/256/source-code.png",
    description: "Replace with end-to-end applications built, technologies used, and engineering practices followed.",
  },
] as const;
