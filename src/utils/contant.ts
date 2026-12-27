import Nadii from "../assets/images/nadii.png"
import Castle from "../assets/images/castle.png"
import Castledbs from "../assets/images/castle-dbs.png"
import Earnbnb from "../assets/images/earnbnb.png"
import Health from "../assets/images/healthnest.png"
import Truehealth from "../assets/images/truehealth.png"
import MicoSupply from "../assets/images/micosupply.png"
import FitLife from "../assets/images/fitlife.png"
import Amfh from "../assets/images/amfh.png"
import CentralPulse from "../assets/images/centralpulse.png"
import Lightwaves from "../assets/images/lightwaves.png"
import Shiltech from "../assets/images/shiltech.png"
import TbanjApartment from "../assets/images/tbanjapartment.png"
import Geopex from "../assets/images/geopex.png"

export interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
  link: string;
  image?: string;
}

export const techColors: Record<string, string> = {
  React: "bg-blue-500 text-white",
  "React Native": "bg-blue-600 text-white",
  "Next Js": "bg-neutral-900 text-white",
  "Node.js": "bg-green-600 text-white",
  Express: "bg-gray-700 text-white",
  "Express Js": "bg-gray-700 text-white",
  Go: "bg-cyan-700 text-white",
  PostgreSQL: "bg-sky-700 text-white",
  MongoDB: "bg-green-600 text-white",
  Prisma: "bg-slate-800 text-white",
  Redis: "bg-red-600 text-white",
  Typescript: "bg-blue-600 text-white",
  TypeScript: "bg-blue-600 text-white",
  TailwindCSS: "bg-teal-500 text-white",
  "Shadcn ui": "bg-zinc-800 text-white",
  Zustand: "bg-amber-700 text-white",
  "TanStack Query": "bg-rose-600 text-white",
  "TanStack Router": "bg-emerald-700 text-white",
  Recharts: "bg-indigo-600 text-white",
  "React Router Dom": "bg-red-500 text-white",
  GSAP: "bg-indigo-500 text-white",
  Stripe: "bg-purple-500 text-white",
  Paystack: "bg-cyan-600 text-white",
  Firebase: "bg-yellow-400 text-black",
  Leaflet: "bg-green-700 text-white",
  Cloudinary: "bg-blue-700 text-white",
  Nodemailer: "bg-sky-600 text-white",
  Wordpress: "bg-blue-800 text-white",
  WordPress: "bg-blue-800 text-white",
  Elementor: "bg-pink-600 text-white",
  "TagDiv Composer": "bg-rose-700 text-white",
  WooCommerce: "bg-purple-700 text-white",
  Php: "bg-indigo-700 text-white",
  PHP: "bg-indigo-700 text-white",
  Html: "bg-orange-600 text-white",
  HTML: "bg-orange-600 text-white",
  Css: "bg-blue-600 text-white",
  CSS: "bg-blue-600 text-white",
  Javascript: "bg-yellow-500 text-black",
  JavaScript: "bg-yellow-500 text-black",
};

export const navLink = [
  {
    key: 1,
    title: 'Home',
    path: "/"
  },
  {
    key: 2,
    title: 'About',
    path: "/about"
  },
  {
    key: 3,
    title: 'Projects',
    path: "/projects"
  },
  {
    key: 4,
    title: 'Skills',
    path: "/skills"
  },
  {
    key: 5,
    title: 'Contact',
    path: "/contact"
  },
]

export const projects: ProjectItem[] = [
  {
    title: "NadiiTech Engineering",
    description:
      "Nadii Technology is an engineering website built with the MERN stack that allows users to book engineering services and shop through a mini e-commerce system with features like product listings, cart, and checkout.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Paystack", "TailwindCSS", "Redis", "Nodemailer"],
    link: "https://nadiitechengineering.com/",
    image: Nadii,
  },
  {
    title: "Aktiiv Mind Fashion",
    description:
      "Aktiiv Mind is a full-stack e-commerce fashion store built with the MERN stack that allows users to browse and shop fashion products, add items to cart, and complete secure payments through Paystack integration.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Paystack", "TailwindCSS", "Zustand", "Cloudinary"],
    link: "https://amfh.shop/",
    image: Amfh,
  },
  {
    title: "Geopex Consult & Properties",
    description:
      "Geopex Consult & Properties Limited is a full-stack real estate, surveying, and geospatial services platform built with Next.js and MongoDB, featuring live property search, interactive Leaflet maps, Cloudinary media management, inquiry pipelines, and a custom admin CMS.",
    tech: ["Next Js", "React", "MongoDB", "TypeScript", "TailwindCSS", "Leaflet", "Cloudinary"],
    link: "https://geopexconsult.com/",
    image: Geopex,
  },
  {
    title: "Mico Supply",
    description:
      "Mico Supply is a construction materials e-commerce platform built with Next.js, featuring a user-facing storefront for browsing and purchasing building supplies, as well as an admin panel for managing products, categories, orders, and inventory.",
    tech: ["Next Js", "MongoDB", "Paystack", "TailwindCSS", "Shadcn ui", "Nodemailer", "Zustand", "TypeScript"],
    link: "https://micosupply.com/",
    image: MicoSupply,
  },
  {
    title: "CentralPulse News",
    description:
      "CentralPulse is a news website built with WordPress and TagDiv Composer that delivers articles and updates across politics, business, entertainment, and technology with categorized content sections and responsive design.",
    tech: ["PHP", "WordPress", "TagDiv Composer"],
    link: "https://centralpulse.ng/",
    image: CentralPulse,
  },
  {
    title: "Tbanj Apartment",
    description:
      "Tbanj Apartment is a shortlet rental platform built with React and TypeScript that showcases available properties including apartments, studios, and shared spaces with pricing, availability, amenities, and booking options.",
    tech: ["React", "TailwindCSS", "TypeScript", "Recharts", "React Router Dom"],
    link: "https://tbanjapartment.com/",
    image: TbanjApartment,
  },
  {
    title: "FitLife",
    description:
      "FitLife Silk is a fitness and wellness web application that provides users with personalized workout plans, health tracking, and fitness resources with smooth navigation and responsive design.",
    tech: ["React", "TailwindCSS", "TypeScript", "Recharts", "React Router Dom"],
    link: "https://fitlife-silk.vercel.app/",
    image: FitLife,
  },
  {
    title: "Shiltech Engineering",
    description:
      "Shiltech is a company website built with HTML, CSS, and JavaScript showcasing industrial engineering services, project portfolio, and HSE standards with a Nodemailer inquiry pipeline.",
    tech: ["HTML", "CSS", "JavaScript", "Nodemailer"],
    link: "https://www.shiltech.org/",
    image: Shiltech,
  },
  {
    title: "The Lightwaves Construction",
    description:
      "The Lightwaves Construction is a corporate website showcasing construction services, project delivery, and company values with a Nodemailer quote and contact request flow.",
    tech: ["HTML", "CSS", "JavaScript", "Nodemailer"],
    link: "https://lightwavesconstruction.netlify.app/",
    image: Lightwaves,
  },
  {
    title: "CastleLuxury Shortlet",
    description:
      "CastleLuxury Shortlet is a WordPress website built with Elementor that allows users to browse and search different shortlet apartments, view details, and make bookings seamlessly.",
    tech: ["WordPress", "Elementor"],
    link: "https://castleluxuryshortlet.ng/",
    image: Castle,
  },
  {
    title: "Truehealthpro",
    description:
      "TrueHealthPro is a WordPress website designed to provide a professional online presence for a telemedicine brand, featuring a clean layout, responsive design, and easy content management.",
    tech: ["WordPress", "Elementor"],
    link: "https://truehealthpro.wasmer.app/",
    image: Truehealth,
  },
  {
    title: "Health Nest",
    description:
      "Health Nest is a WordPress website designed to showcase health-related services and resources, featuring a responsive layout, user-friendly navigation, and modern design.",
    tech: ["WordPress", "Elementor"],
    link: "https://healthnesty.wasmer.app/",
    image: Health,
  },
  {
    title: "Castle Agent DBMS",
    description:
      "Agent DBMS – A database management system built with the MERN stack to store and manage agent data, featuring agent registration, data validation, and CRUD operations with a secure backend.",
    tech: ["React", "TailwindCSS", "Express Js", "MongoDB", "TypeScript", "Node.js"],
    link: "https://castle-luxury.vercel.app/",
    image: Castledbs,
  },
  {
    title: "EarnBnB",
    description:
      "EarnBnB is a platform for listing shortlet apartments that connects agents, hosts, and guests, enabling listings, search, bookings, and easy communication.",
    tech: ["WordPress", "Elementor"],
    link: "https://earnbnb.ng/",
    image: Earnbnb,
  },
];

export const experiences = [
  {
    title: "Frontend Developer - OurProperty.ng",
    desc: "Built core modules across the OurProperty.ng SaaS platform, internal operations portal, and public website in Next.js, TypeScript, TanStack Query, and Zustand — covering Rent & Lease Management, Property Sales & Installment workflows, Accounting & PDF financial statements, multi-role RBAC portals, real-time notifications, and the OurProperty.ng redesign.",
  },
  {
    title: "Software Engineer (Fintech & Core Banking) - Mode3 Tech",
    desc: "Engineered Go core banking & mobile wallet backends (Gin, Buffalo, PostgreSQL, Chart of Accounts, Wema ALAT biometric wallets, BVN/NIN facial verification, cashback, loan closure/NPL setup, audit trails, Excel/PDF exports), unit & HTTP integration tests (Go testing, httptest, Testify, go-sqlmock), and React/Mantine operations UIs.",
  },
  {
    title: "Frontend & WordPress Developer (Contract) - MySalesplat / The Growth Hub",
    desc: "Built core multi-pillar web pages for MySalesplat (React 19, TanStack Router, Tailwind v4) and engineered custom WordPress/PHP plugins for The Growth Hub — including a unified Tutor LMS student/mentor portal, flexible multi-tranche payment unlocking, and WooCommerce QR-code event ticketing.",
  },
  {
    title: "WordPress Developer (Contract) - Regia Digital Agency",
    desc: "Developed and customized responsive WordPress websites using Elementor and TagDiv Composer, integrating custom features, plugins, and on-page SEO optimization.",
  },
  {
    title: "Fullstack / WordPress Developer (Contract) - Castle Cluster Limited",
    desc: "Developed and maintained MERN/Next.js applications and WordPress/Elementor platforms across real estate, e-commerce, and healthcare with Paystack/Stripe payments and performance optimization.",
  },
];
