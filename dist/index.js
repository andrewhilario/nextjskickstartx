"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const prompts_1 = __importDefault(require("prompts"));
const chalk_1 = __importDefault(require("chalk"));
const ora_1 = __importDefault(require("ora"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const path_1 = __importDefault(require("path"));
const execa_1 = __importDefault(require("execa"));
const templates_1 = require("./templates");
const program = new commander_1.Command();
program
    .name('create-lumina-app')
    .description('A CLI to scaffold a production-ready Next.js app with Shadcn, Zustand, Query, and Auth')
    .version('0.0.1')
    .argument('[project-directory]', 'Directory to create the application in')
    .option('--pwa', 'Include PWA support')
    .action(async (projectDirectory, options) => {
    let targetDir = projectDirectory;
    if (!targetDir) {
        const response = await (0, prompts_1.default)({
            type: 'text',
            name: 'projectName',
            message: 'What is the name of your project?',
            initial: 'my-lumina-app',
        });
        targetDir = response.projectName;
    }
    if (!targetDir) {
        console.log(chalk_1.default.red('Project name is required!'));
        process.exit(1);
    }
    const projectPath = path_1.default.resolve(process.cwd(), targetDir);
    if (fs_extra_1.default.existsSync(projectPath)) {
        console.log(chalk_1.default.red(`Directory ${targetDir} already exists!`));
        process.exit(1);
    }
    let pwa = options.pwa;
    if (pwa === undefined) {
        const response = await (0, prompts_1.default)({
            type: 'confirm',
            name: 'pwa',
            message: 'Do you want to include PWA support?',
            initial: false,
        });
        pwa = response.pwa;
    }
    console.log(chalk_1.default.blue(`\nCreating a new Lumina app in ${chalk_1.default.bold(projectPath)}...\n`));
    await install(projectPath, targetDir, pwa);
});
async function install(projectPath, projectName, pwa) {
    const spinner = (0, ora_1.default)('Setting up your project...').start();
    try {
        // 1. Create Next.js app
        spinner.text = 'Bootstrapping Next.js app...';
        await (0, execa_1.default)('npx', [
            'create-next-app@latest',
            projectName,
            '--typescript',
            '--tailwind',
            '--eslint',
            '--app',
            '--src-dir',
            '--import-alias',
            '@/*',
            '--use-npm',
            '--no-git' // We'll init git at the end
        ], { stdio: 'inherit' });
        spinner.succeed('Next.js app created!');
        spinner.start('Installing additional dependencies (Shadcn, Zustand, Query, Auth)...');
        // 2. Install dependencies
        const dependencies = [
            // State Management
            'zustand',
            // Data Fetching
            '@tanstack/react-query',
            // Auth
            'next-auth@beta',
            // Icons
            'lucide-react',
            // Shadcn Utils
            'class-variance-authority',
            'clsx',
            'tailwind-merge',
        ];
        if (pwa) {
            dependencies.push('@ducanh2912/next-pwa');
        }
        await (0, execa_1.default)('npm', ['install', ...dependencies], { cwd: projectPath });
        // ... (in install function)
        // 3. Setup Shadcn UI components.json
        spinner.start('Configuring Shadcn UI...');
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'components.json'), templates_1.componentsJson);
        await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/lib'));
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/lib/utils.ts'), templates_1.utilsTs);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/globals.css'), templates_1.globalsCss);
        // 4. Setup Zustand
        spinner.start('Setting up Zustand store...');
        await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/store'));
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/store/index.ts'), templates_1.zustandStore);
        // 5. Setup Query Provider
        spinner.start('Setting up TanStack Query...');
        await fs_extra_1.default.ensureDir(path_1.default.join(projectPath, 'src/providers'));
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/providers/query-provider.tsx'), templates_1.queryProvider);
        // 6. Setup Auth
        spinner.start('Setting up Auth.js...');
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/auth.ts'), templates_1.authConfig);
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/layout.tsx'), templates_1.layoutTsx); // Wrap provider
        await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'src/app/page.tsx'), templates_1.pageTsx); // Demo content
        // 7. PWA Setup (if selected)
        if (pwa) {
            spinner.start('Configuring PWA...');
            // Create next.config.js with PWA
            const nextConfig = `/** @type {import('next').NextConfig} */
const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
});

const nextConfig = {};

module.exports = withPWA(nextConfig);
`;
            await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'next.config.js'), nextConfig);
            // Create manifest.json
            const manifest = {
                name: projectName,
                short_name: projectName,
                icons: [
                    {
                        src: "/favicon.ico",
                        sizes: "64x64 32x32 24x24 16x16",
                        type: "image/x-icon"
                    }
                ],
                theme_color: "#FFFFFF",
                background_color: "#FFFFFF",
                display: "standalone",
                orientation: "portrait"
            };
            await fs_extra_1.default.writeFile(path_1.default.join(projectPath, 'public/manifest.json'), JSON.stringify(manifest, null, 2));
        }
        spinner.succeed('Configuration complete!');
        console.log(chalk_1.default.green('\nRun the following commands to get started:\n'));
        console.log(chalk_1.default.cyan(`  cd ${projectName}`));
        console.log(chalk_1.default.cyan('  npm run dev'));
    }
    catch (error) {
        spinner.fail('Failed to create project.');
        console.error(error);
    }
}
program.parse(process.argv);
