import { FaCode, FaMobileAlt, FaServer, FaShoppingCart } from "react-icons/fa";
import { SiWordpress, SiShopify } from "react-icons/si";
import type { ReactNode } from "react";

export interface Service {
  key: string;
  title: string;
  desc: string;
  icon: ReactNode;
}

export const services: Service[] = [
  {
    key: "web-dev",
    title: "Fullstack, SaaS & Technical SEO",
    desc: "Building scalable SaaS web apps with Next.js, React, TypeScript, TanStack Query, dynamic XML sitemaps, JSON-LD schema, and OpenGraph SEO.",
    icon: <FaCode className="text-brand text-5xl" />,
  },
  {
    key: "backend-dev",
    title: "Backend & Fintech APIs",
    desc: "Architecting RESTful services, KYC/wallet integrations, and reporting pipelines in Go, Node.js, PostgreSQL, MongoDB, and Redis.",
    icon: <FaServer className="text-brand text-5xl" />,
  },
  {
    key: "wordpress",
    title: "WordPress & Custom Plugins",
    desc: "Building sites with Elementor & TagDiv Composer plus custom PHP plugins: unified LMS portals, tranche installment payments, and WooCommerce QR-code ticketing.",
    icon: <SiWordpress className="text-blue-600 text-5xl" />,
  },
  {
    key: "ecommerce",
    title: "E-Commerce & POS Systems",
    desc: "Custom storefronts, inventory/POS dashboards, and secure payment flows with Paystack, Stripe, and Shopify.",
    icon: <FaShoppingCart className="text-brand text-5xl" />,
  },
  {
    key: "mobile-dev",
    title: "Mobile Development",
    desc: "Cross-platform mobile apps built with React Native and Expo with smooth native integrations.",
    icon: <FaMobileAlt className="text-brand text-5xl" />,
  },
  {
    key: "shopify",
    title: "Shopify & CMS Solutions",
    desc: "High-converting Shopify stores and Wix sites with custom themes, third-party apps, and SEO optimization.",
    icon: <SiShopify className="text-green-600 text-5xl" />,
  },
];
