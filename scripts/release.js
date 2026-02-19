#!/usr/bin/env node

/**
 * release.js — Auto-increment version, build, and publish to npm
 *
 * Usage:
 *   node scripts/release.js          → patch bump (0.0.1 → 0.0.2)
 *   node scripts/release.js minor    → minor bump (0.0.1 → 0.1.0)
 *   node scripts/release.js major    → major bump (0.0.1 → 1.0.0)
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PKG_PATH = path.join(ROOT, 'package.json');

// ─── Helpers ─────────────────────────────────────────────
function run(cmd) {
    console.log(`\n  ▸ ${cmd}`);
    execSync(cmd, { cwd: ROOT, stdio: 'inherit' });
}

function readPkg() {
    return JSON.parse(fs.readFileSync(PKG_PATH, 'utf-8'));
}

function bumpVersion(version, type) {
    const [major, minor, patch] = version.split('.').map(Number);
    switch (type) {
        case 'major': return `${major + 1}.0.0`;
        case 'minor': return `${major}.${minor + 1}.0`;
        case 'patch':
        default: return `${major}.${minor}.${patch + 1}`;
    }
}

// ─── Main ────────────────────────────────────────────────
const bumpType = process.argv[2] || 'patch';

if (!['patch', 'minor', 'major'].includes(bumpType)) {
    console.error(`\n  ✖ Invalid bump type: "${bumpType}". Use: patch | minor | major\n`);
    process.exit(1);
}

const pkg = readPkg();
const oldVersion = pkg.version;
const newVersion = bumpVersion(oldVersion, bumpType);

console.log(`\n  📦 ${pkg.name}`);
console.log(`  📌 ${oldVersion} → ${newVersion} (${bumpType})\n`);
console.log('  ─────────────────────────────────────');

// 1. Build
console.log('\n  [1/5] Building...');
run('npm run build');

// 2. Update version in package.json
console.log('\n  [2/5] Bumping version...');
pkg.version = newVersion;
fs.writeFileSync(PKG_PATH, JSON.stringify(pkg, null, 4) + '\n');
console.log(`\n  ▸ Updated package.json to ${newVersion}`);

// 3. Git commit & tag
console.log('\n  [3/5] Committing & tagging...');
try {
    run('git add -A');
    run(`git commit -m "release: v${newVersion}"`);
    run(`git tag v${newVersion}`);
} catch {
    console.log('  ⚠ Git commit/tag skipped (no git repo or no changes)');
}

// 4. Push to remote
console.log('\n  [4/5] Pushing to remote...');
try {
    run('git push --follow-tags');
} catch {
    console.log('  ⚠ Git push skipped (no remote configured)');
}

// 5. Publish to npm
console.log('\n  [5/5] Publishing to npm...');
run('npm publish');

console.log(`\n  ✅ Successfully released v${newVersion}!`);
console.log(`  🔗 https://www.npmjs.com/package/${pkg.name}\n`);
