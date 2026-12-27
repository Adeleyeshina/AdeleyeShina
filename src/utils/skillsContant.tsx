import {
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiShopify,
  SiWordpress,
  SiWix,
  SiFigma,
  SiExpress,
  SiMongodb,
  SiExpo,
  SiHtml5,
  SiJquery,
  SiBootstrap,
  SiCss3,
  SiPostman,
  SiGo,
  SiPostgresql,
  SiNextdotjs,
  SiPrisma,
  SiPhp,
  SiWoocommerce,
  SiFramer,
} from "react-icons/si";
import { FaCode, FaGitAlt, FaNodeJs, FaReact, FaVial } from "react-icons/fa";
import type { ReactNode } from "react";
import RedisIcon from '../assets/images/redis-logo-svgrepo-com.svg'
import ZustandIcon from '../assets/images/zustand.jpeg'
import ReactQueryIcon from '../assets/images/react-query.png'
import cloudinaryIcon from '../assets/images/cloudinary.png'
import GsapIcon from '../assets/images/gsap.png'

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "Tools" | "CMS";
  icon: ReactNode;
}

export const skills: Skill[] = [
  // Backend
  { name: "Go (Golang)", category: "Backend", icon: <SiGo className="text-cyan-500 text-5xl" /> },
  { name: "Node.js", category: "Backend", icon: <FaNodeJs className="text-green-500 text-5xl" /> },
  { name: "Express.js", category: "Backend", icon: <SiExpress className="text-gray-700 dark:text-gray-300 text-5xl" /> },
  { name: "PostgreSQL", category: "Backend", icon: <SiPostgresql className="text-sky-600 text-5xl" /> },
  { name: "MongoDB", category: "Backend", icon: <SiMongodb className="text-green-700 text-5xl" /> },
  { name: "Prisma", category: "Backend", icon: <SiPrisma className="text-slate-700 dark:text-slate-200 text-5xl" /> },
  { name: "Redis", category: "Backend", icon: <img src={RedisIcon} alt="Redis" className="w-[3rem]" /> },
  { name: "PHP", category: "Backend", icon: <SiPhp className="text-indigo-500 text-5xl" /> },
  { name: "TypeScript", category: "Backend", icon: <SiTypescript className="text-blue-600 text-5xl" /> },

  // Frontend
  { name: "React", category: "Frontend", icon: <FaReact className="text-sky-400 text-5xl" /> },
  { name: "Next.js", category: "Frontend", icon: <SiNextdotjs className="text-primarytext text-5xl" /> },
  { name: "TypeScript", category: "Frontend", icon: <SiTypescript className="text-blue-600 text-5xl" /> },
  { name: "JavaScript", category: "Frontend", icon: <SiJavascript className="text-yellow-400 text-5xl" /> },
  { name: "React Native", category: "Frontend", icon: <FaReact className="text-blue-500 text-5xl" /> },
  { name: "Expo", category: "Frontend", icon: <SiExpo className="text-primary text-5xl" /> },
  { name: "TailwindCSS", category: "Frontend", icon: <SiTailwindcss className="text-cyan-400 text-5xl" /> },
  { name: "Framer Motion", category: "Frontend", icon: <SiFramer className="text-pink-500 text-5xl" /> },
  { name: "GSAP", category: "Frontend", icon: <img src={GsapIcon} alt="GSAP" className="h-[3rem]" /> },
  { name: "HTML5", category: "Frontend", icon: <SiHtml5 className="text-orange-500 text-5xl" /> },
  { name: "CSS3", category: "Frontend", icon: <SiCss3 className="text-blue-500 text-5xl" /> },
  { name: "Bootstrap", category: "Frontend", icon: <SiBootstrap className="text-purple-500 text-5xl" /> },
  { name: "jQuery", category: "Frontend", icon: <SiJquery className="text-blue-600 text-5xl" /> },

  // CMS / Platforms
  { name: "WordPress (Plugins & Elementor)", category: "CMS", icon: <SiWordpress className="text-blue-700 text-5xl" /> },
  { name: "WooCommerce", category: "CMS", icon: <SiWoocommerce className="text-purple-600 text-5xl" /> },
  { name: "Shopify", category: "CMS", icon: <SiShopify className="text-green-600 text-5xl" /> },
  { name: "Wix", category: "CMS", icon: <SiWix className="text-[#0C6EFC] text-5xl" /> },

  // Tools
  { name: "Git & GitHub", category: "Tools", icon: <FaGitAlt className="text-red-500 text-5xl" /> },
  { name: "Unit & Component Testing (React Testing Library, Jest, Vitest, Go Testify)", category: "Tools", icon: <FaVial className="text-emerald-500 text-5xl" /> },
  { name: "Zustand State Management", category: "Tools", icon: <img src={ZustandIcon} alt="Zustand" className="h-[3rem]" /> },
  { name: "TanStack Query (React Query)", category: "Tools", icon: <img src={ReactQueryIcon} alt="TanStack Query" className="h-[3rem]" /> },
  { name: "Postman", category: "Tools", icon: <SiPostman className="text-orange-500 text-5xl" /> },
  { name: "Cloudinary", category: "Tools", icon: <img src={cloudinaryIcon} alt="Cloudinary" className="h-[3rem]" /> },
  { name: "Figma", category: "Tools", icon: <SiFigma className="text-pink-500 text-5xl" /> },
  { name: "VS Code", category: "Tools", icon: <FaCode className="text-blue-500 text-5xl" /> },
];
