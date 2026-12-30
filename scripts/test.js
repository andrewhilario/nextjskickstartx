// Self-check for the generated login setup. Run with: npm test
const assert = require('assert');
const { authConfig, envLocal } = require('../dist/templates.js');

const secret = () => envLocal().match(/^AUTH_SECRET="(.+)"$/m)[1];
assert.strictEqual(Buffer.from(secret(), 'base64').length, 32);
assert.notStrictEqual(secret(), secret(), 'every app needs its own secret');

assert.match(authConfig, /authorized: \(\{ auth \}\) => !!auth\?\.user/, 'private pages must require a login');
assert.doesNotMatch(authConfig, /\/login/, 'the app has no /login page');

console.log('ok');
