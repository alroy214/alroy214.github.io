const alias = /^\?creator=([0-9a-f]{32})$/.exec(window.location.search)?.[1];
if (window.location.pathname === '/pointify-creator/' && alias) {
  const url = 'https://github.com/alroy214/Pointify/tree/main/docs/community-creator-previews/' + alias;
  const link = document.getElementById('profile');
  link.href = url;
  link.hidden = false;
  document.getElementById('status').textContent = 'Opening the public creator profile on GitHub.';
  window.location.replace(url);
}
