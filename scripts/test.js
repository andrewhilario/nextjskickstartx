// Self-check for the generated login and PWA setup. Run with: npm test
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { authConfig, envLocal, manifestJson, proxyTs } = require('../dist/templates.js');

const secret = () => envLocal().match(/^AUTH_SECRET="(.+)"$/m)[1];
assert.strictEqual(Buffer.from(secret(), 'base64').length, 32);
assert.notStrictEqual(secret(), secret(), 'every app needs its own secret');

assert.match(authConfig, /authorized: \(\{ auth \}\) => !!auth\?\.user/, 'private pages must require a login');
assert.doesNotMatch(authConfig, /\/login/, 'the app has no /login page');

assert.match(authConfig, /process\.env\.NODE_ENV === "development" &&\s+credentials\?\.email === "admin@example\.com"/, 'the demo login must not work in production');
assert.match(proxyTs, /export \{ auth as proxy \}/, 'Next.js only runs an export named proxy');

for (const { src } of JSON.parse(manifestJson('app')).icons.filter((i) => i.type === 'image/png')) {
    assert.ok(fs.existsSync(path.join(__dirname, '../assets', src)), `missing PWA icon ${src}`);
}

console.log('ok');
