import { PROGRAMMATIC_AUTH_URL, COOKIE_NAME, buildAuthUrl } from './lib/constants.js';
import { api } from './lib/compat.js';

api.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message === 'authcode') {
    api.cookies
      .get({ url: PROGRAMMATIC_AUTH_URL, name: COOKIE_NAME })
      .then(cookie => {
        if (cookie?.value) {
          sendResponse({ success: true, code: cookie.value });
        } else {
          sendResponse({ success: false, error: 'Auth cookie not found' });
        }
      })
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true; // keep channel open for async sendResponse
  }

  if (message?.action === 'openAuthTab') {
    api.tabs
      .create({ url: buildAuthUrl() })
      .then(tab => sendResponse({ tabId: tab.id }))
      .catch(err => sendResponse({ error: err.message }));
    return true;
  }
});

// External API so other extensions can retrieve the auth URL or trigger the flow.
if (api.runtime.onMessageExternal) {
  api.runtime.onMessageExternal.addListener((message, _sender, sendResponse) => {
    if (message?.action === 'getAuthUrl') {
      sendResponse({ url: buildAuthUrl() });
      return true;
    }
  });
}
