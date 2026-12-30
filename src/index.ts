import { Command } from 'commander';
import * as p from '@clack/prompts';
import pc from 'picocolors';
import gradient from 'gradient-string';
import fs from 'fs-extra';
import path from 'path';
import execa from 'execa';
import {
    componentsJson,
    utilsTs,
    globalsCss,
    zustandStore,
    queryProvider,
    authConfig,
    authRouteHandler,
    proxyTs,
    envLocal,
    layoutTsx,
    getPageTemplate,
    tailwindConfig,
    postcssConfig,
    nextConfigBase,
    nextConfigPwa,
    manifestJson,
    readmeTemplate,
    TemplateId,
} from './templates';

// Read version from package.json dynamically
const cliPkg = require('../package.json');

const KICKSTART_GRADIENT = gradient(['#3b82f6', '#8b5cf6', '#d946ef']);

const TEMPLATE_LABELS: Record<TemplateId, string> = {
    default: 'Default',
    admin: 'Admin Dashboard',
    ecommerce: 'E-Commerce',
    blog: 'Blog / Portfolio',
    saas: 'SaaS Landing',
};

const program = new Command();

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
        console.log(`  ${pc.dim(`v${cliPkg.version}`)}  ${pc.dim('—')}  ${pc.dim('Next.js • Shadcn • Zustand • Query • Auth.js')}\n`);

        p.intro(pc.bgCyan(pc.black(' nextjskickstartx ')));

        // ─── Prompts ──────────────────────────────────────
        let targetDir = projectDirectory;

        const answers = await p.group(
            {
                projectName: () => {
                    if (targetDir) return Promise.resolve(targetDir);
                    return p.text({
                        message: 'What is your project name?',
                        placeholder: 'my-kickstart-app',
                        defaultValue: 'my-kickstart-app',
                        validate: (value) => {
                            if (!value) return 'Project name is required';
                            if (/[^a-zA-Z0-9-_.]/.test(value)) return 'Invalid characters in project name';
                        },
                    });
                },
                template: () => {
                    if (options.template) return Promise.resolve(options.template);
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
                    if (options.pwa !== undefined) return Promise.resolve(options.pwa);
                    return p.confirm({
                        message: 'Include PWA support?',
                        initialValue: false,
                    });
                },
                features: () => {
                    p.log.info(pc.dim('Use ↑/↓ to navigate, Space to toggle, Enter to confirm'));
                    return p.multiselect({
                        message: 'Which extras would you like to include?',
                        options: [
                            { value: 'apiExample', label: 'API route example', hint: 'sample API endpoint' },
                        ],
                        required: false,
                    });
                },
            },
            {
                onCancel: () => {
                    p.cancel('Operation cancelled.');
                    process.exit(0);
                },
            }
        );

        targetDir = answers.projectName as string;
        const template = (answers.template || 'default') as TemplateId;
        const pwa = answers.pwa as boolean;
        const features = answers.features as string[];
        const projectPath = path.resolve(process.cwd(), targetDir);

        // ─── Validation ───────────────────────────────────
        if (fs.existsSync(projectPath)) {
            p.cancel(`Directory ${pc.bold(targetDir)} already exists!`);
            process.exit(1);
        }

        p.log.info(`Creating ${pc.cyan(pc.bold(targetDir))} in ${pc.dim(projectPath)}`);
        p.log.info(`Template: ${pc.cyan(TEMPLATE_LABELS[template])}`);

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
    const [major, minor] = (await execa('npm', ['--version'])).stdout.split('.').map(Number);
    if (major > 11 || (major === 11 && minor >= 10)) {
        const { stdout } = await execa('npm', ['config', 'get', 'before', 'min-release-age']);
        if (/=(?!null)/.test(stdout)) return;
    }
    process.env.npm_config_before = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
}

async function install(
    projectPath: string,
    projectName: string,
    template: TemplateId,
    pwa: boolean,
    features: string[]
) {
    try {
        // 1. Bootstrap Next.js
        const s1 = p.spinner();
        s1.start('Bootstrapping Next.js app...');

        await protectInstalls();

        const cnaProcess = execa('npx', [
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
                try { cnaProcess.stdin!.write('\n'); } catch { }
            }, 3000);
            setTimeout(() => {
                try { cnaProcess.stdin!.end(); } catch { }
            }, 5000);
        }

        await cnaProcess;

        s1.stop('Next.js app bootstrapped');

        // 2. Downgrade Tailwind to v3 for Shadcn compatibility
        const s2 = p.spinner();
        s2.start('Configuring Tailwind CSS v3...');

        await execa('npm', ['uninstall', '@tailwindcss/postcss'], { cwd: projectPath, stdio: 'pipe' });
        await execa('npm', ['install', '-D', 'tailwindcss@^3', 'postcss', 'autoprefixer', 'tailwindcss-animate'], { cwd: projectPath, stdio: 'pipe' });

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

        await execa('npm', ['install', ...dependencies], { cwd: projectPath, stdio: 'pipe' });

        s3.stop('Dependencies installed');

        // 4. Write configuration files
        const s4 = p.spinner();
        s4.start('Setting up project configuration...');

        // Remove default next.config.ts from create-next-app (we write our own)
        const defaultNextConfig = path.join(projectPath, 'next.config.ts');
        if (await fs.pathExists(defaultNextConfig)) {
            await fs.remove(defaultNextConfig);
        }

        // Tailwind & PostCSS
        // Remove the default tailwind.config.ts if present
        const defaultTwConfig = path.join(projectPath, 'tailwind.config.ts');
        if (await fs.pathExists(defaultTwConfig)) {
            await fs.remove(defaultTwConfig);
        }
        await fs.writeFile(path.join(projectPath, 'tailwind.config.js'), tailwindConfig);
        await fs.writeFile(path.join(projectPath, 'postcss.config.js'), postcssConfig);

        // Shadcn UI
        await fs.writeFile(path.join(projectPath, 'components.json'), componentsJson);
        await fs.ensureDir(path.join(projectPath, 'src/lib'));
        await fs.writeFile(path.join(projectPath, 'src/lib/utils.ts'), utilsTs);
        await fs.writeFile(path.join(projectPath, 'src/app/globals.css'), globalsCss);

        // Next.js config
        if (pwa) {
            await fs.writeFile(path.join(projectPath, 'next.config.js'), nextConfigPwa(projectName));
        } else {
            await fs.writeFile(path.join(projectPath, 'next.config.js'), nextConfigBase);
        }

        s4.stop('Configuration complete');

        // 5. Set up Zustand
        const s5 = p.spinner();
        s5.start('Setting up Zustand store...');

        await fs.ensureDir(path.join(projectPath, 'src/store'));
        await fs.writeFile(path.join(projectPath, 'src/store/index.ts'), zustandStore);

        s5.stop('Zustand store ready');

        // 6. Set up TanStack Query
        const s6 = p.spinner();
        s6.start('Setting up TanStack Query...');

        await fs.ensureDir(path.join(projectPath, 'src/providers'));
        await fs.writeFile(path.join(projectPath, 'src/providers/query-provider.tsx'), queryProvider);

        s6.stop('TanStack Query configured');

        // 7. Set up Auth.js
        const s7 = p.spinner();
        s7.start('Setting up Auth.js...');

        await fs.writeFile(path.join(projectPath, 'src/auth.ts'), authConfig);
        await fs.ensureDir(path.join(projectPath, 'src/app/api/auth/[...nextauth]'));
        await fs.writeFile(
            path.join(projectPath, 'src/app/api/auth/[...nextauth]/route.ts'),
            authRouteHandler
        );
        await fs.writeFile(path.join(projectPath, 'src/proxy.ts'), proxyTs);
        await fs.writeFile(path.join(projectPath, '.env.local'), envLocal());

        s7.stop('Auth.js configured');

        // 8. Write layout & template page
        const s8t = p.spinner();
        s8t.start(`Applying ${TEMPLATE_LABELS[template]} template...`);

        await fs.writeFile(path.join(projectPath, 'src/app/layout.tsx'), layoutTsx);
        await fs.writeFile(path.join(projectPath, 'src/app/page.tsx'), getPageTemplate(template));

        s8t.stop(`${TEMPLATE_LABELS[template]} template applied`);

        // 9. PWA specific setup
        if (pwa) {
            const s9 = p.spinner();
            s9.start('Configuring PWA...');

            // Next.js links app/manifest.json to every page
            await fs.writeFile(
                path.join(projectPath, 'src/app/manifest.json'),
                manifestJson(projectName)
            );
            await fs.copy(path.join(__dirname, '../assets'), path.join(projectPath, 'public'));

            // Force Webpack for dev & build (next-pwa incompatible with Turbopack)
            const pkgPath = path.join(projectPath, 'package.json');
            const pkg = await fs.readJson(pkgPath);
            pkg.scripts.dev = 'next dev --webpack';
            pkg.scripts.build = 'next build --webpack';
            await fs.writeJson(pkgPath, pkg, { spaces: 2 });

            s9.stop('PWA configured');
        }

        // 10. Generate optional features
        if (features.includes('apiExample')) {
            await fs.ensureDir(path.join(projectPath, 'src/app/api/hello'));
            await fs.writeFile(
                path.join(projectPath, 'src/app/api/hello/route.ts'),
                `import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({ message: "Hello from Kickstart API!" })
}
`
            );
        }

        // 11. Write README
        await fs.writeFile(
            path.join(projectPath, 'README.md'),
            readmeTemplate(projectName, pwa, TEMPLATE_LABELS[template])
        );

        // ─── Done! ───────────────────────────────────────
        const nextSteps = [
            `cd ${projectName}`,
            'npm run dev',
        ];

        p.note(nextSteps.join('\n'), 'Next steps');

        p.outro(
            `${pc.green('Your Kickstart app is ready!')} ${pc.dim('→')} ${pc.cyan(`http://localhost:3000`)}`
        );

    } catch (error: any) {
        p.log.error('Failed to create project.');
        if (error.stderr) {
            p.log.error(error.stderr);
        } else {
            console.error(error);
        }
        process.exit(1);
    }
}

program.parse(process.argv);
