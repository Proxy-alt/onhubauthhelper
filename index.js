/**
 * OnHubAuthHelper – Programmatic API
 *
 * Works in Node.js 18+ (native fetch) and modern browsers.
 *
 * Quick start (Node.js):
 *   1. node index.js                      → prints the auth URL
 *   2. Visit the URL, log in, copy the code from the page
 *   3. node index.js --code <AUTH_CODE>   → prints your refresh token
 *
 * Importable:
 *   import { getAuthUrl, exchangeCodeForToken } from './index.js';
 */

export { buildAuthUrl as getAuthUrl } from './src/lib/constants.js';
export { exchangeCodeForToken } from './src/lib/tokenExchange.js';
