#!/usr/bin/env node
/**
 * OnHubAuthHelper CLI
 *
 *   Step 1:  node cli.js
 *            → Prints the Google OAuth URL. Open it in a browser and sign in.
 *
 *   Step 2:  node cli.js --code <AUTH_CODE>
 *            → Exchanges the auth code for tokens and prints your refresh token.
 */

import { getAuthUrl, exchangeCodeForToken } from './index.js';

const codeIdx = process.argv.indexOf('--code');

if (codeIdx !== -1 && process.argv[codeIdx + 1]) {
  const code = process.argv[codeIdx + 1];
  console.log('Exchanging code for token…');
  exchangeCodeForToken(code)
    .then(data => {
      console.log('\nRefresh token:', data.refresh_token);
      console.log('Access token: ', data.access_token);
    })
    .catch(err => {
      console.error('Error:', err.message);
      process.exit(1);
    });
} else {
  console.log('Step 1 – Open this URL in your browser and sign in:\n');
  console.log(' ', getAuthUrl());
  console.log('\nStep 2 – Copy the auth code, then run:\n');
  console.log('  node cli.js --code <AUTH_CODE>');
}
