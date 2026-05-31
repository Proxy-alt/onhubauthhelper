const container = document.getElementById('view_container');

if (container) {
  const notice = document.createElement('p');
  notice.textContent =
    'Please note that this is a one-time process when using the OnHub API. ' +
    'You do not need more than one refresh token and only need to sign in once.';
  notice.style.color = 'orange';
  container.appendChild(notice);

  // Hide the notice while the sign-in flow navigates, then restore it.
  const signInBtn = document.querySelector(
    '.VfPpkd-LgbsSe.VfPpkd-LgbsSe-OWXEXe-k8QpJ'
  );
  if (signInBtn) {
    signInBtn.addEventListener('click', () => {
      notice.remove();
      setTimeout(() => container.appendChild(notice), 1000);
    });
  }
}
