"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const p = __importStar(require("@clack/prompts"));
const picocolors_1 = __importDefault(require("picocolors"));
const gradient_string_1 = __importDefault(require("gradient-string"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
const execa_1 = __importDefault(require("execa"));
const templates_1 = require("./templates");
// Read version from package.json dynamically
const cliPkg = require('../package.json');
const KICKSTART_GRADIENT = (0, gradient_string_1.default)(['#3b82f6', '#8b5cf6', '#d946ef']);
const TEMPLATE_LABELS = {
    default: 'Default',
    admin: 'Admin Dashboard',
    ecommerce: 'E-Commerce',
    blog: 'Blog / Portfolio',
    saas: 'SaaS Landing',
};
const program = new commander_1.Command();
program
    .name('nextjskickstartx')
    .description('Scaffold a production-ready Next.js app with Shadcn, Zustand, Query, and Auth')
    .version(cliPkg.version)
    .argument('[project-directory]', 'Directory to create the application in')
    .option('--pwa', 'Include PWA support')
    .option('--template <template>', 'Starter template (default, admin, ecommerce, blog, saas)')
    .action(async (projectDirectory, options) => {
    // ─── Banner ───────────────────────────────────────
    console.clear();
    console.log('');
    console.log(KICKSTART_GRADIENT(`
  ██╗  ██╗██╗ ██████╗██╗  ██╗███████╗████████╗ █████╗ ██████╗ ████████╗
  ██║ ██╔╝██║██╔════╝██║ ██╔╝██╔════╝╚══██╔══╝██╔══██╗██╔══██╗╚══██╔══╝
  █████╔╝ ██║██║     █████╔╝ ███████╗   ██║   ███████║██████╔╝   ██║   
  ██╔═██╗ ██║██║     ██╔═██╗ ╚════██║   ██║   ██╔══██║██╔══██╗   ██║   
  ██║  ██╗██║╚██████╗██║  ██╗███████║   ██║   ██║  ██║██║  ██║   ██║   
  ╚═╝  ╚═╝╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   
        `));
    console.log(`  ${picocolors_1.default.dim(`v${cliPkg.version}`)}  ${picocolors_1.default.dim('—')}  ${picocolors_1.default.dim('Next.js • Shadcn • Zustand • Query • Auth.js')}\n`);
    p.intro(picocolors_1.default.bgCyan(picocolors_1.default.black(' nextjskickstartx ')));
    // ─── Prompts ──────────────────────────────────────
    let targetDir = projectDirectory;
    const answers = await p.group({
        projectName: () => {
            if (targetDir)
                return Promise.resolve(targetDir);
            return p.text({
                message: 'What is your project name?',
                placeholder: 'my-kickstart-app',
                defaultValue: 'my-kickstart-app',
                validate: (value) => {
                    if (!value)
                        return 'Project name is required';
                    if (/[^a-zA-Z0-9-_.]/.test(value))
                        return 'Invalid characters in project name';
                },
            });
        },
        template: () => {
            if (options.template)
                return Promise.resolve(options.template);
            return p.select({
                message: 'Select a starter template',
                options: [
                    { value: 'default', label: '🏠  Default', hint: 'blank starter with feature overview' },
                    { value: 'admin', label: '📊  Admin Dashboard', hint: 'sidebar, stats cards, data table' },
                    { value: 'ecommerce', label: '🛒  E-Commerce', hint: 'product grid, cart, hero banner' },
                    { value: 'blog', label: '📝  Blog / Portfolio', hint: 'posts, tags, featured article' },
                    { value: 'saas', label: '🚀  SaaS Landing', hint: 'pricing, testimonials, CTA' },
                ],
            });
        },
        pwa: () => {
            if (options.pwa !== undefined)
                return Promise.resolve(options.pwa);
            return p.confirm({
                message: 'Include PWA support?',
                initialValue: false,
            });
        },
        features: () => {
            p.log.info(picocolors_1.default.dim('Use ↑/↓ to navigate, Space to toggle, Enter to confirm'));
            return p.multiselect({
                message: 'Which extras would you like to include?',
                options: [
                    { value: 'apiExample', label: 'API route example', hint: 'sample API endpoint' },
                ],
                required: false,
            });
        },
    }, {
        onCancel: () => {
            p.cancel('Operation cancelled.');
            process.exit(0);
        },
    });
    targetDir = answers.projectName;
    const template = (answers.template || 'default');
    const pwa = answers.pwa;
    const features = answers.features;
    const projectPath = path_1.default.resolve(process.cwd(), targetDir);
    // ─── Validation ───────────────────────────────────
    if (fs_extra_1.default.existsSync(projectPath)) {
        p.cancel(`Directory ${picocolors_1.default.bold(targetDir)} already exists!`);
        process.exit(1);
    }
    p.log.info(`Creating ${picocolors_1.default.cyan(picocolors_1.default.bold(targetDir))} in ${picocolors_1.default.dim(projectPath)}`);
    p.log.info(`Template: ${picocolors_1.default.cyan(TEMPLATE_LABELS[template])}`);
    // ─── Install ──────────────────────────────────────
    await install(projectPath, targetDir, template, pwa, features);
});
// ──────────────────────────────────────────────────────────
// Installation Logic
// ──────────────────────────────────────────────────────────
// Protects against hacked packages: no install scripts, and nothing published in the last 7 days.
// Set as env vars so npm, npx and create-next-app all inherit them.
async function protectInstalls() {
    process.env.npm_config_ignore_scripts = 'true';
    // npm 11.10+ has its own release-age setting, and some versions fail if `before` is also set.
    // If the user has one, keep it.
    const [major, minor] = (await (0, execa_1.default)('npm', ['--version'])).stdout.split('.').map(Number);
    if (major > 11 || (major === 11 && minor >= 10)) {
        const { stdout } = await (0, execa_1.default)('npm', ['config', 'get', 'before', 'min-release-age']);
        if (/=(?!null)/.test(stdout))
            return;
    }
    process.env.npm_config_before = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
}
async function install(projectPath, projectName, template, pwa, features) {
    try {
        // 1. Bootstrap Next.js
        const s1 = p.spinner();
        s1.start('Bootstrapping Next.js app...');
        await protectInstalls();
        const cnaProcess = (0, execa_1.default)('npx', [
            '-y',
            'create-next-app@latest',
            projectName,
            '--typescript',
            '--tailwind',
            '--eslint',
            '--app',
            '--src-dir',
            '--import-alias', '@/*',
            '--use-npm',
            '--no-git',
        ], { cwd: process.cwd(), stdin: 'pipe', stdout: 'pipe', stderr: 'pipe' });
        // Auto-answer the "React Compiler" prompt by sending Enter (No is default)
        if (cnaProcess.stdin) {
            setTimeout(() => {
                try {
                    cnaProcess.stdin.write('\n');
                }
                catch { }
            }, 3000);
            setTimeout(() => {
                try {
                    cnaProcess.stdin.end();
                }
                catch { }
            }, 5000);
        }
        await cnaProcess;
        s1.stop('Next.js app bootstrapped');
        // 2. Downgrade Tailwind to v3 for Shadcn compatibility
        const s2 = p.spinner();
        s2.start('Configuring Tailwind CSS v3...');
        await (0, execa_1.default)('npm', ['uninstall', '@tailwindcss/postcss'], { cwd: projectPath, stdio: 'pipe' });
        await (0, execa_1.default)('npm', ['install', '-D', 'tailwindcss@^3', 'postcss', 'autoprefixer', 'tailwindcss-animate'], { cwd: projectPath, stdio: 'pipe' });
        s2.stop('Tailwind CSS v3 configured');
        // 3. Install project dependencies
        const s3 = p.spinner();
        s3.start('Installing dependencies...');
        const dependencies = [
            'zustand',
            '@tanstack/react-query',
            'next-auth@5.0.0-beta.32',
            'lucide-react',
            'class-variance-authority',
            'clsx',
            'tailwind-merge',
        ];
        if (pwa) {
            dependencies.push('@ducanh2912/next-pwa');
        }
        await (0, execa_1.default)('npm', ['install', ...dependencies], { cwd: projectPath, stdio: 'pipe' });
        s3.stop('Dependencies installed');
        // 4. Write configuration files
        const s4 = p.spinner();
        s4.start('Setting up project configuration...');
        // Remove default next.config.ts from create-next-app (we write our own)
        const defaultNextConfig = path_1.default.join(projectPath, 'next.config.ts');
        if (await fs_extra_1.default.pathExists(defaultNextConfig)) {
            await fs_extra_1.default.remove(defaultNextConfig);
        }
        // Tailwind & PostCSS
        // Remove the default tailwind.config.ts if present
        const defaultTwConfig = path_1.default.join(projectPath, 'tailwind.config.ts');
        if (await fs_extra_1.default.pathExists(defaultTwConfig)) {
            await fs_extra_1.default.remove(defaultTwConfig);
        }
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'tailwind.config.js'), templates_1.tailwindConfig);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'postcss.config.js'), templates_1.postcssConfig);
        // Shadcn UI
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'components.json'), templates_1.componentsJson);
        await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/lib'));
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/lib/utils.ts'), templates_1.utilsTs);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/globals.css'), templates_1.globalsCss);
        // Next.js config
        if (pwa) {
            await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'next.config.js'), (0, templates_1.nextConfigPwa)(projectName));
        }
        else {
            await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'next.config.js'), templates_1.nextConfigBase);
        }
        s4.stop('Configuration complete');
        // 5. Set up Zustand
        const s5 = p.spinner();
        s5.start('Setting up Zustand store...');
        await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/store'));
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/store/index.ts'), templates_1.zustandStore);
        s5.stop('Zustand store ready');
        // 6. Set up TanStack Query
        const s6 = p.spinner();
        s6.start('Setting up TanStack Query...');
        await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/providers'));
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/providers/query-provider.tsx'), templates_1.queryProvider);
        s6.stop('TanStack Query configured');
        // 7. Set up Auth.js
        const s7 = p.spinner();
        s7.start('Setting up Auth.js...');
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/auth.ts'), templates_1.authConfig);
        await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/app/api/auth/[...nextauth]'));
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/api/auth/[...nextauth]/route.ts'), templates_1.authRouteHandler);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/proxy.ts'), templates_1.proxyTs);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, '.env.local'), (0, templates_1.envLocal)());
        s7.stop('Auth.js configured');
        // 8. Write layout & template page
        const s8t = p.spinner();
        s8t.start(`Applying ${TEMPLATE_LABELS[template]} template...`);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/layout.tsx'), templates_1.layoutTsx);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/page.tsx'), (0, templates_1.getPageTemplate)(template));
        s8t.stop(`${TEMPLATE_LABELS[template]} template applied`);
        // 9. PWA specific setup
        if (pwa) {
            const s9 = p.spinner();
            s9.start('Configuring PWA...');
            // Next.js links app/manifest.json to every page
            await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/manifest.json'), (0, templates_1.manifestJson)(projectName));
            await fs_extra_1.default.copy(path_1.default.join(__dirname, '../assets'), path_1.default.join(projectPath, 'public'));
            // Force Webpack for dev & build (next-pwa incompatible with Turbopack)
            const pkgPath = path_1.default.join(projectPath, 'package.json');
            const pkg = await fs_extra_1.default.readJson(pkgPath);
            pkg.scripts.dev = 'next dev --webpack';
            pkg.scripts.build = 'next build --webpack';
            await fs_extra_1.default.writeJson(pkgPath, pkg, { spaces: 2 });
            s9.stop('PWA configured');
        }
        // 10. Generate optional features
        if (features.includes('apiExample')) {
            await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/app/api/hello'));
            await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/api/hello/route.ts'), `import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({ message: "Hello from Kickstart API!" })
}
`);
        }
        // 11. Write README
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'README.md'), (0, templates_1.readmeTemplate)(projectName, pwa, TEMPLATE_LABELS[template]));
        // ─── Done! ───────────────────────────────────────
        const nextSteps = [
            `cd ${projectName}`,
            'npm run dev',
        ];
        p.note(nextSteps.join('\n'), 'Next steps');
        p.outro(`${picocolors_1.default.green('Your Kickstart app is ready!')} ${picocolors_1.default.dim('→')} ${picocolors_1.default.cyan(`http://localhost:3000`)}`);
    }
    catch (error) {
        p.log.error('Failed to create project.');
        if (error.stderr) {
            p.log.error(error.stderr);
        }
        else {
            console.error(error);
        }
        process.exit(1);
    }
}
program.parse(process.argv);
