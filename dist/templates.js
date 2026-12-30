"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saasLandingPage = exports.blogPage = exports.ecommercePage = exports.adminDashboardPage = exports.defaultPage = exports.layoutTsx = exports.nextConfigBase = exports.envLocal = exports.proxyTs = exports.authRouteHandler = exports.authConfig = exports.queryProvider = exports.zustandStore = exports.postcssConfig = exports.tailwindConfig = exports.globalsCss = exports.utilsTs = exports.componentsJson = void 0;
exports.nextConfigPwa = nextConfigPwa;
exports.manifestJson = manifestJson;
exports.getPageTemplate = getPageTemplate;
exports.readmeTemplate = readmeTemplate;
const crypto_1 = require("crypto");
// ─── Shadcn UI ────────────────────────────────────────────
exports.componentsJson = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}`;
exports.utilsTs = `import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`;
exports.globalsCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;

    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;

    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;

    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;

    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;

    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;

    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
`;
// ─── Tailwind Config (v3, CJS-compatible) ─────────────────
exports.tailwindConfig = `/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
`;
exports.postcssConfig = `/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

module.exports = config;
`;
// ─── State Management ─────────────────────────────────────
exports.zustandStore = `import { create } from 'zustand'

interface AppState {
  count: number
  theme: 'light' | 'dark'
  increment: () => void
  decrement: () => void
  reset: () => void
  toggleTheme: () => void
}

export const useStore = create<AppState>((set) => ({
  count: 0,
  theme: 'light',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  toggleTheme: () => set((state) => ({
    theme: state.theme === 'light' ? 'dark' : 'light',
  })),
}))
`;
// ─── Data Fetching ────────────────────────────────────────
exports.queryProvider = `'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
`;
// ─── Authentication ───────────────────────────────────────
exports.authConfig = `import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

/**
 * Auth.js Configuration
 *
 * This is a starter config using Credentials provider for demo purposes.
 * Replace with your preferred provider(s): Google, GitHub, Discord, etc.
 *
 * @see https://authjs.dev/getting-started/providers
 */
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@example.com" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        // ⚠️  DEMO ONLY — works with npm run dev, never in production. Replace with real authentication logic
        if (
          process.env.NODE_ENV === "development" &&
          credentials?.email === "admin@example.com" &&
          credentials?.password === "password"
        ) {
          return {
            id: "1",
            name: "Admin User",
            email: "admin@example.com",
          }
        }
        return null
      },
    }),
  ],
  callbacks: {
    // Pages matched in proxy.ts need a logged-in user
    authorized: ({ auth }) => !!auth?.user,
  },
})
`;
exports.authRouteHandler = `import { handlers } from "@/auth"

export const { GET, POST } = handlers
`;
exports.proxyTs = `export { auth as proxy } from "@/auth"

export const config = {
  // Define which routes require authentication
  // https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher
  matcher: ["/dashboard/:path*", "/settings/:path*"],
}
`;
// ─── Environment ──────────────────────────────────────────
const envLocal = () => `# Auth.js Secret — unique to this app, keep it private. Use a different one in production.
AUTH_SECRET="${(0, crypto_1.randomBytes)(32).toString('base64')}"

# Auth.js URL — update for production
AUTH_URL="http://localhost:3000"

# Database URL (if using a database adapter)
# DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
`;
exports.envLocal = envLocal;
// ─── Next.js Config ───────────────────────────────────────
exports.nextConfigBase = `/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = nextConfig;
`;
function nextConfigPwa(projectName) {
    return `const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
`;
}
// ─── PWA Manifest ─────────────────────────────────────────
function manifestJson(projectName) {
    return JSON.stringify({
        name: projectName,
        short_name: projectName,
        description: `${projectName} — built with nextjskickstartx`,
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        theme_color: "#0f172a",
        background_color: "#0f172a",
        icons: [
            {
                src: "/icon-192x192.png",
                sizes: "192x192",
                type: "image/png",
                purpose: "any maskable",
            },
            {
                src: "/icon-512x512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "any maskable",
            },
            {
                src: "/favicon.ico",
                sizes: "64x64 32x32 24x24 16x16",
                type: "image/x-icon",
            },
        ],
    }, null, 2);
}
// ─── Layout ───────────────────────────────────────────────
exports.layoutTsx = `import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/providers/query-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kickstart App",
  description: "Built with nextjskickstartx — Next.js, Shadcn UI, Zustand, TanStack Query, Auth.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
`;
function getPageTemplate(template) {
    switch (template) {
        case 'admin': return exports.adminDashboardPage;
        case 'ecommerce': return exports.ecommercePage;
        case 'blog': return exports.blogPage;
        case 'saas': return exports.saasLandingPage;
        case 'default':
        default: return exports.defaultPage;
    }
}
// ─── Default Page ─────────────────────────────────────────
exports.defaultPage = `import { auth } from "@/auth";

const features = [
  {
    title: "Shadcn UI",
    description: "Beautiful, accessible components built on Radix UI and Tailwind CSS.",
    icon: "✦",
    href: "https://ui.shadcn.com",
  },
  {
    title: "Zustand",
    description: "Lightweight state management with a simple, hook-based API.",
    icon: "⚡",
    href: "https://zustand-demo.pmnd.rs",
  },
  {
    title: "TanStack Query",
    description: "Powerful data fetching with caching, background updates, and more.",
    icon: "↻",
    href: "https://tanstack.com/query",
  },
  {
    title: "Auth.js",
    description: "Authentication for Next.js — supports OAuth, credentials, and more.",
    icon: "🔐",
    href: "https://authjs.dev",
  },
];

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          {session ? \`Signed in as \${session.user?.email}\` : "Not signed in"}
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-foreground mb-6">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
            Kickstart
          </span>
        </h1>

        <p className="max-w-2xl text-lg text-muted-foreground mb-10">
          Your production-ready Next.js starter with Shadcn UI, Zustand,
          TanStack Query, and Auth.js — all pre-configured and ready to go.
        </p>

        <div className="flex gap-4">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Read the Docs
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <a
              key={feature.title}
              href={feature.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/20 hover:-translate-y-0.5"
            >
              <div className="mb-3 text-2xl">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Built with{" "}
        <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">
          Next.js
        </a>{" "}
        &{" "}
        <span className="font-medium text-foreground">nextjskickstartx</span>
      </footer>
    </main>
  );
}
`;
// ─── Admin Dashboard Page ─────────────────────────────────
exports.adminDashboardPage = `import { auth } from "@/auth";

const stats = [
  { label: "Total Users", value: "12,487", change: "+12%", icon: "👥" },
  { label: "Revenue", value: "$48,352", change: "+8.2%", icon: "💰" },
  { label: "Orders", value: "1,429", change: "+3.1%", icon: "📦" },
  { label: "Active Now", value: "342", change: "+18%", icon: "🟢" },
];

const recentOrders = [
  { id: "#3210", customer: "Olivia Martin", email: "olivia@email.com", amount: "$316.00", status: "Completed" },
  { id: "#3209", customer: "Jackson Lee", email: "jackson@email.com", amount: "$242.00", status: "Processing" },
  { id: "#3208", customer: "Isabella Nguyen", email: "isabella@email.com", amount: "$837.00", status: "Completed" },
  { id: "#3207", customer: "William Kim", email: "will@email.com", amount: "$124.00", status: "Pending" },
  { id: "#3206", customer: "Sofia Davis", email: "sofia@email.com", amount: "$458.00", status: "Completed" },
];

const navItems = [
  { label: "Dashboard", icon: "📊", active: true },
  { label: "Users", icon: "👥", active: false },
  { label: "Products", icon: "📦", active: false },
  { label: "Analytics", icon: "📈", active: false },
  { label: "Settings", icon: "⚙️", active: false },
];

export default async function Dashboard() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">K</div>
          <span className="font-bold text-lg text-foreground">Kickstart</span>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={\`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors \${
                item.active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }\`}
            >
              <span>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="border-t border-border pt-4 mt-4">
          <div className="flex items-center gap-3 px-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm">
              {session?.user?.name?.[0] || "A"}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">{session?.user?.name || "Admin"}</span>
              <span className="text-xs text-muted-foreground">{session?.user?.email || "admin@example.com"}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, {session?.user?.name || "Admin"}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-accent">
              Export
            </button>
            <button className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90">
              + Add New
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                <span className="text-xl">{stat.icon}</span>
              </div>
              <div className="text-3xl font-bold text-card-foreground">{stat.value}</div>
              <p className="text-sm text-green-600 mt-1">{stat.change} from last month</p>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="rounded-xl border border-border bg-card">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-card-foreground">Recent Orders</h2>
            <p className="text-sm text-muted-foreground mt-1">A list of recent orders from your store.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Order</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Customer</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{order.id}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-foreground">{order.customer}</div>
                      <div className="text-xs text-muted-foreground">{order.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={\`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium \${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : order.status === "Processing"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                      }\`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
`;
// ─── E-Commerce Page ──────────────────────────────────────
exports.ecommercePage = `import { auth } from "@/auth";

const categories = ["All", "Electronics", "Clothing", "Accessories", "Home"];

const products = [
  { name: "Wireless Headphones", price: 99.99, originalPrice: 149.99, image: "🎧", category: "Electronics", rating: 4.8, reviews: 128 },
  { name: "Leather Backpack", price: 79.99, originalPrice: null, image: "🎒", category: "Accessories", rating: 4.6, reviews: 84 },
  { name: "Smart Watch", price: 249.99, originalPrice: 299.99, image: "⌚", category: "Electronics", rating: 4.9, reviews: 256 },
  { name: "Cotton T-Shirt", price: 29.99, originalPrice: null, image: "👕", category: "Clothing", rating: 4.3, reviews: 45 },
  { name: "Running Shoes", price: 129.99, originalPrice: 159.99, image: "👟", category: "Clothing", rating: 4.7, reviews: 189 },
  { name: "Desk Lamp", price: 44.99, originalPrice: null, image: "💡", category: "Home", rating: 4.5, reviews: 67 },
  { name: "Bluetooth Speaker", price: 59.99, originalPrice: 79.99, image: "🔊", category: "Electronics", rating: 4.4, reviews: 93 },
  { name: "Canvas Tote Bag", price: 24.99, originalPrice: null, image: "👜", category: "Accessories", rating: 4.2, reviews: 31 },
];

export default async function Store() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="font-bold text-xl text-foreground">
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Kickstart</span> Store
            </a>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-foreground">Shop</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">New Arrivals</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sale</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground w-64">
              🔍 Search products...
            </div>
            <button className="relative inline-flex items-center justify-center rounded-lg border border-border bg-background p-2 text-sm hover:bg-accent">
              🛒
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">3</span>
            </button>
            <span className="text-sm text-muted-foreground">{session?.user?.name || "Guest"}</span>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block mb-4 rounded-full bg-white/10 px-4 py-1 text-sm font-medium backdrop-blur">
            🎉 Free shipping on orders over $50
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
            New Season,<br />New Deals
          </h1>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">
            Discover our curated collection of premium products at unbeatable prices.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#products" className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-sm font-medium text-slate-900 hover:bg-white/90 transition-colors">
              Shop Now →
            </a>
            <a href="#" className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors">
              View Lookbook
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={\`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors \${
                i === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }\`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <section id="products" className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.name} className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg transition-all hover:-translate-y-0.5">
              <div className="aspect-square bg-muted flex items-center justify-center text-6xl relative">
                {product.image}
                {product.originalPrice && (
                  <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-md">
                    SALE
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">{product.name}</h3>
                <div className="flex items-center gap-1 mt-1 mb-3">
                  <span className="text-yellow-500 text-xs">{"★".repeat(Math.floor(product.rating))}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">\${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">\${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Built with <span className="font-medium text-foreground">nextjskickstartx</span>
      </footer>
    </div>
  );
}
`;
// ─── Blog / Portfolio Page ────────────────────────────────
exports.blogPage = `import { auth } from "@/auth";

const tags = ["All", "React", "Next.js", "TypeScript", "Design", "DevOps"];

const posts = [
  {
    title: "Building Scalable Apps with Next.js 16",
    excerpt: "Learn how to leverage the latest App Router features to build production-grade applications.",
    date: "Feb 15, 2026",
    readTime: "8 min read",
    tag: "Next.js",
    featured: true,
  },
  {
    title: "State Management Patterns with Zustand",
    excerpt: "Simple, fast, and scalable state management — why Zustand is the perfect choice.",
    date: "Feb 10, 2026",
    readTime: "5 min read",
    tag: "React",
    featured: false,
  },
  {
    title: "Authentication Best Practices in 2026",
    excerpt: "A deep dive into Auth.js, OAuth flows, and securing your Next.js application.",
    date: "Feb 5, 2026",
    readTime: "12 min read",
    tag: "TypeScript",
    featured: false,
  },
  {
    title: "Designing Component Libraries with Shadcn",
    excerpt: "How to create consistent, accessible UI components using Shadcn and Tailwind CSS.",
    date: "Jan 28, 2026",
    readTime: "6 min read",
    tag: "Design",
    featured: false,
  },
  {
    title: "CI/CD Pipelines for Next.js Projects",
    excerpt: "Automate your deployment workflow with GitHub Actions and Vercel.",
    date: "Jan 20, 2026",
    readTime: "7 min read",
    tag: "DevOps",
    featured: false,
  },
];

export default async function Blog() {
  const session = await auth();
  const [featuredPost, ...otherPosts] = posts;

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="font-bold text-xl text-foreground">
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Kickstart</span> Blog
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-foreground">Blog</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Portfolio</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </nav>
          <span className="text-sm text-muted-foreground">{session?.user?.name || "Guest"}</span>
        </div>
      </header>

      {/* Hero / About */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-3xl text-white font-bold shrink-0">
            K
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Kickstart Blog</h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Thoughts on web development, design patterns, and building modern
              applications with Next.js and the JavaScript ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="max-w-5xl mx-auto px-6 pb-12">
        <a href="#" className="group block rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg transition-all hover:-translate-y-0.5">
          <div className="p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                Featured
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                {featuredPost.tag}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors">
              {featuredPost.title}
            </h2>
            <p className="text-muted-foreground mb-4 max-w-2xl">{featuredPost.excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{featuredPost.date}</span>
              <span>·</span>
              <span>{featuredPost.readTime}</span>
            </div>
          </div>
        </a>
      </section>

      {/* Tags */}
      <div className="max-w-5xl mx-auto px-6 pb-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tags.map((tag, i) => (
            <button
              key={tag}
              className={\`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors \${
                i === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }\`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Post List */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2">
          {otherPosts.map((post) => (
            <a key={post.title} href="#" className="group rounded-xl border border-border bg-card p-6 hover:shadow-lg transition-all hover:-translate-y-0.5">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground mb-3">
                {post.tag}
              </span>
              <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Built with <span className="font-medium text-foreground">nextjskickstartx</span>
      </footer>
    </div>
  );
}
`;
// ─── SaaS Landing Page ────────────────────────────────────
exports.saasLandingPage = `import { auth } from "@/auth";

const features = [
  { title: "Lightning Fast", description: "Built on Next.js with server-side rendering and edge functions for blazing speed.", icon: "⚡" },
  { title: "Fully Secure", description: "Enterprise-grade authentication with Auth.js, supporting OAuth, SAML, and more.", icon: "🔒" },
  { title: "Analytics Ready", description: "Built-in analytics dashboard with real-time metrics and custom event tracking.", icon: "📊" },
  { title: "Team Collaboration", description: "Invite team members, manage roles, and collaborate in real-time.", icon: "👥" },
  { title: "API First", description: "RESTful APIs out of the box with automatic documentation and rate limiting.", icon: "🔌" },
  { title: "Global CDN", description: "Deploy worldwide with automatic edge caching and zero configuration.", icon: "🌍" },
];

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for side projects and MVPs",
    features: ["Up to 3 projects", "Basic analytics", "Community support", "1 team member"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing teams and businesses",
    features: ["Unlimited projects", "Advanced analytics", "Priority support", "10 team members", "Custom domains", "API access"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For large-scale applications",
    features: ["Everything in Pro", "Unlimited members", "SSO / SAML", "Dedicated support", "SLA guarantee", "Custom contracts"],
    cta: "Contact Sales",
    popular: false,
  },
];

const testimonials = [
  { name: "Sarah Chen", role: "CTO at TechCorp", quote: "Kickstart saved us weeks of setup time. We shipped our MVP in 3 days.", avatar: "SC" },
  { name: "Marcus Johnson", role: "Lead Developer", quote: "The best Next.js starter I've used. Everything just works out of the box.", avatar: "MJ" },
  { name: "Emily Rodriguez", role: "Founder at LaunchPad", quote: "From zero to production in hours, not months. Absolutely game-changing.", avatar: "ER" },
];

export default async function LandingPage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="font-bold text-xl text-foreground">
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Kickstart</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {session ? "Dashboard" : "Sign In"}
            </a>
            <a href="#" className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground mb-8">
            🚀 Now in v2.0 — Faster, smarter, better
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
            Ship your SaaS<br />
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              10x faster
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            The production-ready Next.js starter kit with authentication, payments,
            analytics, and everything you need to launch your SaaS.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#" className="inline-flex items-center rounded-lg bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground shadow-lg hover:bg-primary/90 transition-all hover:shadow-xl">
              Start Building — It&apos;s Free
            </a>
            <a href="#" className="inline-flex items-center rounded-lg border border-border bg-background px-8 py-3.5 text-sm font-medium text-foreground hover:bg-accent transition-colors">
              Live Demo →
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-4">No credit card required · Free tier available</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Everything you need to launch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stop reinventing the wheel. Focus on what makes your product unique.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-all">
              <span className="text-3xl mb-4 block">{feature.icon}</span>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-muted/30 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-muted-foreground">Start free, scale as you grow.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={\`rounded-xl border bg-card p-8 flex flex-col \${
                  plan.popular ? "border-primary shadow-lg ring-1 ring-primary relative" : "border-border"
                }\`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-card-foreground">{plan.name}</h3>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="text-green-500">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className={\`w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors \${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border bg-background text-foreground hover:bg-accent"
                }\`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Loved by developers</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white py-20 px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to launch?</h2>
        <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">
          Join thousands of developers building with Kickstart.
        </p>
        <a href="#" className="inline-flex items-center rounded-lg bg-white px-8 py-3.5 text-sm font-medium text-slate-900 hover:bg-white/90 transition-colors">
          Get Started for Free →
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Built with <span className="font-medium text-foreground">nextjskickstartx</span>
      </footer>
    </div>
  );
}
`;
// ─── README ───────────────────────────────────────────────
function readmeTemplate(projectName, pwa, template) {
    return `# ${projectName}

Built with [nextjskickstartx](https://github.com/drodols12/nextjskickstartx) — a production-ready Next.js starter.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) + [Shadcn UI](https://ui.shadcn.com)
- **State**: [Zustand](https://zustand-demo.pmnd.rs)
- **Data Fetching**: [TanStack Query](https://tanstack.com/query)
- **Auth**: [Auth.js](https://authjs.dev) (NextAuth v5)${pwa ? '\n- **PWA**: [@ducanh2912/next-pwa](https://github.com/nicedayzhu/next-pwa)' : ''}
- **Template**: ${template}

## Getting Started

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

\`\`\`
src/
├── app/
│   ├── api/auth/[...nextauth]/route.ts   # Auth API handler
│   ├── globals.css                        # Tailwind + Shadcn variables
│   ├── layout.tsx                         # Root layout with providers
│   └── page.tsx                           # Home page
├── auth.ts                                # Auth.js configuration
├── proxy.ts                               # Login check for private pages
├── providers/
│   └── query-provider.tsx                 # TanStack Query provider
├── store/
│   └── index.ts                           # Zustand store
└── lib/
    └── utils.ts                           # cn() utility
\`\`\`

## Auth

\`/dashboard\` and \`/settings\` require a login (see \`src/proxy.ts\`).

Demo login, for \`npm run dev\` only: \`admin@example.com\` / \`password\`

> ⚠️ It never works in production. Add real authentication in \`src/auth.ts\` before deploying!

## Adding Shadcn Components

\`\`\`bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
\`\`\`

## Environment Variables

Copy \`.env.local\` and update:
- \`AUTH_SECRET\` — already generated for this app; use a different one in production
- \`AUTH_URL\` — your app URL
${pwa ? '\n## PWA\n\nThis project includes PWA support. The service worker is generated on build.\nEdit `src/app/manifest.json` to customize your app details, and replace the two placeholder icons in `public/`.\n' : ''}
## License

MIT
`;
}
