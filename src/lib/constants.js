export const CLIENT_ID = '936475272427.apps.googleusercontent.com';
export const OAUTH2_SCOPE = 'https://www.google.com/accounts/OAuthLogin';
export const PROGRAMMATIC_AUTH_URL = 'https://accounts.google.com/o/oauth2/programmatic_auth';
export const SERVICE_LOGIN_URL = 'https://accounts.google.com/ServiceLogin/webreauth';
export const TOKEN_URL = 'https://accounts.google.com/o/oauth2/token';
export const COOKIE_NAME = 'oauth_code';
export const DEVICE_NAME = 'google-wifi';
export const REDIRECT_URI = 'urn:ietf:wg:oauth:2.0:oob';

export function buildAuthUrl() {
  const params = new URLSearchParams({
    scope: OAUTH2_SCOPE,
    client_id: CLIENT_ID,
    device_name: DEVICE_NAME,
  });
  return `${PROGRAMMATIC_AUTH_URL}?${params}`;
}
