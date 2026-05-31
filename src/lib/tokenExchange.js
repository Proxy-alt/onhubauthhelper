import { CLIENT_ID, TOKEN_URL, REDIRECT_URI } from './constants.js';

/**
 * Exchange an OAuth2 authorization code for tokens.
 * Works in both browser (extension content script) and Node.js 18+.
 *
 * @param {string} authCode  The authorization code from the OAuth2 flow.
 * @returns {Promise<{access_token: string, refresh_token: string, token_type: string}>}
 */
export async function exchangeCodeForToken(authCode) {
  const body = new URLSearchParams({
    client_id: CLIENT_ID,
    code: authCode,
    grant_type: 'authorization_code',
    redirect_uri: REDIRECT_URI,
  });

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Token exchange failed (${response.status}): ${text}`);
  }

  return response.json();
}
