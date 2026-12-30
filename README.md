# nextjskickstartx

A CLI to scaffold a **production-ready Next.js app** with Shadcn UI, Zustand, TanStack Query, and Auth.js — all pre-configured and ready to go.

## Installation

### Run directly (no install needed)

```bash
npx nextjskickstartx my-app
```

### Install globally

```bash
npm install -g nextjskickstartx
```

Then use anywhere:

```bash
nextjskickstartx my-app
```

## Starter Templates

Choose a template during setup to get a head start:

| Template | Description |
|----------|-------------|
| 🏠 **Default** | Clean starter with feature overview cards |
| 📊 **Admin Dashboard** | Sidebar navigation, stats cards, data table |
| 🛒 **E-Commerce** | Product grid, cart, hero banner, categories |
| 📝 **Blog / Portfolio** | Featured post, tag filters, post grid |
| 🚀 **SaaS Landing** | Pricing table, testimonials, CTA sections |

You can also pass the template as a flag:

```bash
nextjskickstartx my-app --template admin
nextjskickstartx my-app --template ecommerce
nextjskickstartx my-app --template blog
nextjskickstartx my-app --template saas
```

## What You Get

| Feature | Details |
|---------|---------|
| **Next.js 16** | App Router, TypeScript, ESLint |
| **Shadcn UI** | Pre-configured with CSS variables and `cn()` utility |
| **Zustand** | Global state management store |
| **TanStack Query** | Data fetching with caching & background updates |
| **Auth.js** | NextAuth v5 with credentials provider, route handler, and protected pages |
| **Tailwind CSS v3** | With `tailwindcss-animate` and full Shadcn color system |
| **PWA** *(optional)* | Service worker, manifest, placeholder icons, offline support |

## Usage

### Interactive Mode

```bash
nextjskickstartx
```

You'll be guided through:
1. **Project name** — your app directory
2. **Template** — choose a starter template
3. **PWA support** — adds service worker & manifest
4. **Extras** — select additional features:
   - `API route example` — sample API endpoint

> Use **↑/↓** to navigate, **Space** to toggle options, **Enter** to confirm.

### CLI Flags

```bash
nextjskickstartx my-app --pwa --template admin
```

| Flag | Description |
|------|-------------|
| `--template <name>` | Starter template (`default`, `admin`, `ecommerce`, `blog`, `saas`) |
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
│   │   └── page.tsx          ← template goes here
│   ├── auth.ts
│   ├── proxy.ts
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

**Before you deploy:**

- Add a real login in `src/auth.ts`. The demo login (`admin@example.com` / `password`) only works with `npm run dev`.
- Set a new `AUTH_SECRET` on your host. The one in `.env.local` is generated for your computer only.

## Install Safety

While creating your app, npm install scripts are blocked and package versions published in the last 7 days are skipped. If you already set `before` or `min-release-age` in npm 11.10 or newer, your setting is used instead.

## License

MIT
