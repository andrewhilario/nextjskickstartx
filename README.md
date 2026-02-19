# create-lumina-app

A CLI to scaffold a **production-ready Next.js app** with Shadcn UI, Zustand, TanStack Query, and Auth.js — all pre-configured and ready to go.

## Quick Start

```bash
npx create-lumina-app my-app
cd my-app
npm run dev
```

## What You Get

| Feature | Details |
|---------|---------|
| **Next.js 16** | App Router, TypeScript, ESLint |
| **Shadcn UI** | Pre-configured with CSS variables and `cn()` utility |
| **Zustand** | Global state management store |
| **TanStack Query** | Data fetching with caching & background updates |
| **Auth.js** | NextAuth v5 with credentials provider, route handler, and middleware |
| **Tailwind CSS v3** | With `tailwindcss-animate` and full Shadcn color system |
| **PWA** *(optional)* | Service worker, manifest, offline support |

## Usage

### Interactive Mode

```bash
npx create-lumina-app
```

You'll be guided through:
1. **Project name** — your app directory
2. **PWA support** — adds service worker & manifest
3. **Extras** — auth pages, dark mode toggle, API route example

### CLI Flags

```bash
npx create-lumina-app my-app --pwa
```

| Flag | Description |
|------|-------------|
| `--pwa` | Include PWA support |
| `--version` | Show CLI version |
| `--help` | Show help |

## Generated Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── api/auth/[...nextauth]/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── auth.ts
│   ├── middleware.ts
│   ├── lib/utils.ts
│   ├── providers/query-provider.tsx
│   └── store/index.ts
├── .env.local
├── components.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── README.md
```

## After Scaffolding

**Add Shadcn components:**

```bash
npx shadcn@latest add button card input
```

**Generate an auth secret:**

```bash
npx auth secret
```

Then update `AUTH_SECRET` in `.env.local`.

## License

MIT
