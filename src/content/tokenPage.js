import { exchangeCodeForToken } from '../lib/tokenExchange.js';
import { api } from '../lib/compat.js';

api.runtime.onMessage.addListener(msg => {
  if (!msg?.success) {
    if (msg?.error) showError(`Could not retrieve auth code: ${msg.error}`);
    return;
  }
  exchangeCodeForToken(msg.code).then(showSuccess).catch(err => showError(err.message));
});

api.runtime.sendMessage('authcode').catch(() => {
  // Background may not be ready yet on first load; the listener above will handle it.
});

function showSuccess(data) {
  const token = data.refresh_token;

  const heading = el('h2', { color: 'green' });
  heading.innerHTML = '<strong>Success!</strong>';

  const tokenText = el('p');
  tokenText.textContent = `Your refresh token is: ${token}`;

  const copyBtn = document.createElement('button');
  copyBtn.textContent = 'Copy to Clipboard';
  copyBtn.addEventListener('click', () =>
    navigator.clipboard.writeText(token).then(() => {
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy to Clipboard'), 2000);
    })
  );

  const notice = el('p');
  notice.innerHTML =
    '<strong>The refresh token will last a long time. You do not have to do this again unless you need another!</strong>';

  document.body.append(heading, tokenText, copyBtn, notice);
}

function showError(message) {
  const notice = el('p', { color: 'red' });
  notice.innerHTML = `<strong>OnHubAuthHelper:</strong> ${message}`;
  document.body.appendChild(notice);
}

function el(tag, styles = {}) {
  const node = document.createElement(tag);
  Object.assign(node.style, styles);
  return node;
}
