"use strict";
// ─── Shadcn UI ────────────────────────────────────────────
Object.defineProperty(exports, "__esModule", { value: true });
exports.pageTsx = exports.layoutTsx = exports.nextConfigBase = exports.envLocal = exports.middlewareTs = exports.authRouteHandler = exports.authConfig = exports.queryProvider = exports.zustandStore = exports.postcssConfig = exports.tailwindConfig = exports.globalsCss = exports.utilsTs = exports.componentsJson = void 0;
exports.nextConfigPwa = nextConfigPwa;
exports.manifestJson = manifestJson;
exports.readmeTemplate = readmeTemplate;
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
        // ⚠️  DEMO ONLY — replace with real authentication logic
        if (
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
  pages: {
    signIn: "/login",
  },
})
`;
exports.authRouteHandler = `import { handlers } from "@/auth"

export const { GET, POST } = handlers
`;
exports.middlewareTs = `export { auth as middleware } from "@/auth"

export const config = {
  // Define which routes require authentication
  // https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
  matcher: ["/dashboard/:path*", "/settings/:path*"],
}
`;
// ─── Environment ──────────────────────────────────────────
exports.envLocal = `# Auth.js Secret — generate with: npx auth secret
AUTH_SECRET="CHANGE_ME_GENERATE_WITH_npx_auth_secret"

# Auth.js URL — update for production
AUTH_URL="http://localhost:3000"

# Database URL (if using a database adapter)
# DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
`;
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
        description: `${projectName} — built with create-lumina-app`,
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
  title: "Lumina App",
  description: "Built with create-lumina-app — Next.js, Shadcn UI, Zustand, TanStack Query, Auth.js",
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
// ─── Demo Page ────────────────────────────────────────────
exports.pageTsx = `import { auth } from "@/auth";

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
            Lumina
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
        <a
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground hover:underline"
        >
          Next.js
        </a>{" "}
        &{" "}
        <span className="font-medium text-foreground">create-lumina-app</span>
      </footer>
    </main>
  );
}
`;
// ─── README ───────────────────────────────────────────────
function readmeTemplate(projectName, pwa) {
    return `# ${projectName}

Built with [create-lumina-app](https://github.com/your-username/create-lumina-app) — a production-ready Next.js starter.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) + [Shadcn UI](https://ui.shadcn.com)
- **State**: [Zustand](https://zustand-demo.pmnd.rs)
- **Data Fetching**: [TanStack Query](https://tanstack.com/query)
- **Auth**: [Auth.js](https://authjs.dev) (NextAuth v5)${pwa ? '\n- **PWA**: [@ducanh2912/next-pwa](https://github.com/nicedayzhu/next-pwa)' : ''}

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
├── middleware.ts                          # Auth middleware
├── providers/
│   └── query-provider.tsx                 # TanStack Query provider
├── store/
│   └── index.ts                           # Zustand store
└── lib/
    └── utils.ts                           # cn() utility
\`\`\`

## Auth

Default demo credentials: \`admin@example.com\` / \`password\`

> ⚠️ Replace with real authentication before deploying!

## Adding Shadcn Components

\`\`\`bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
\`\`\`

## Environment Variables

Copy \`.env.local\` and update:
- \`AUTH_SECRET\` — run \`npx auth secret\` to generate
- \`AUTH_URL\` — your app URL
${pwa ? '\n## PWA\n\nThis project includes PWA support. The service worker is generated on build.\nEdit `public/manifest.json` to customize your app details.\n' : ''}
## License

MIT
`;
}
