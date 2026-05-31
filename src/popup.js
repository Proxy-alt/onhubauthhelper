import { buildAuthUrl } from './lib/constants.js';
import { api } from './lib/compat.js';

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('openlogin');

  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Loading…';
    try {
      await api.tabs.create({ url: buildAuthUrl() });
    } finally {
      btn.disabled = false;
      btn.textContent = 'Open Consent Page';
    }
  });
});
