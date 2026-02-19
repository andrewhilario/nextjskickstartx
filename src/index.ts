import { Command } from 'commander';
import prompts from 'prompts';
import chalk from 'chalk';
import ora from 'ora';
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
    layoutTsx,
    pageTsx
} from './templates';

const program = new Command();

program
    .name('create-lumina-app')
    .description('A CLI to scaffold a production-ready Next.js app with Shadcn, Zustand, Query, and Auth')
    .version('0.0.1')
    .argument('[project-directory]', 'Directory to create the application in')
    .option('--pwa', 'Include PWA support')
    .action(async (projectDirectory, options) => {
        let targetDir = projectDirectory;

        if (!targetDir) {
            const response = await prompts({
                type: 'text',
                name: 'projectName',
                message: 'What is the name of your project?',
                initial: 'my-lumina-app',
            });
            targetDir = response.projectName;
        }

        if (!targetDir) {
            console.log(chalk.red('Project name is required!'));
            process.exit(1);
        }

        const projectPath = path.resolve(process.cwd(), targetDir);

        if (fs.existsSync(projectPath)) {
            console.log(chalk.red(`Directory ${targetDir} already exists!`));
            process.exit(1);
        }

        let pwa = options.pwa;

        if (pwa === undefined) {
            const response = await prompts({
                type: 'confirm',
                name: 'pwa',
                message: 'Do you want to include PWA support?',
                initial: false,
            });
            pwa = response.pwa;
        }

        console.log(chalk.blue(`\nCreating a new Lumina app in ${chalk.bold(projectPath)}...\n`));

        await install(projectPath, targetDir, pwa);
    });

async function install(projectPath: string, projectName: string, pwa: boolean) {
    const spinner = ora('Setting up your project...').start();

    try {
        // 1. Create Next.js app
        spinner.text = 'Bootstrapping Next.js app...';

        await execa('npx', [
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

        await execa('npm', ['install', ...dependencies], { cwd: projectPath });



        // ... (in install function)

        // 3. Setup Shadcn UI components.json
        spinner.start('Configuring Shadcn UI...');
        await fs.writeFile(path.join(projectPath, 'components.json'), componentsJson);
        await fs.ensureDir(path.join(projectPath, 'src/lib'));
        await fs.writeFile(path.join(projectPath, 'src/lib/utils.ts'), utilsTs);
        await fs.writeFile(path.join(projectPath, 'src/app/globals.css'), globalsCss);

        // 4. Setup Zustand
        spinner.start('Setting up Zustand store...');
        await fs.ensureDir(path.join(projectPath, 'src/store'));
        await fs.writeFile(path.join(projectPath, 'src/store/index.ts'), zustandStore);

        // 5. Setup Query Provider
        spinner.start('Setting up TanStack Query...');
        await fs.ensureDir(path.join(projectPath, 'src/providers'));
        await fs.writeFile(path.join(projectPath, 'src/providers/query-provider.tsx'), queryProvider);

        // 6. Setup Auth
        spinner.start('Setting up Auth.js...');
        await fs.writeFile(path.join(projectPath, 'src/auth.ts'), authConfig);
        await fs.writeFile(path.join(projectPath, 'src/app/layout.tsx'), layoutTsx); // Wrap provider
        await fs.writeFile(path.join(projectPath, 'src/app/page.tsx'), pageTsx); // Demo content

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
            await fs.writeFile(path.join(projectPath, 'next.config.js'), nextConfig);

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
            await fs.writeFile(path.join(projectPath, 'public/manifest.json'), JSON.stringify(manifest, null, 2));
        }

        spinner.succeed('Configuration complete!');

        console.log(chalk.green('\nRun the following commands to get started:\n'));
        console.log(chalk.cyan(`  cd ${projectName}`));
        console.log(chalk.cyan('  npm run dev'));
    } catch (error) {
        spinner.fail('Failed to create project.');
        console.error(error);
    }
}

program.parse(process.argv);
