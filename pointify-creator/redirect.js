void (async () => {
  const gallery = 'https://github.com/alroy214/Pointify/tree/main/docs/community-cursor-library';
  const alias = /^\?creator=([0-9a-f]{32})$/.exec(window.location.search)?.[1];
  const status = document.getElementById('status');
  const galleryLink = document.querySelector('main a:not(#profile)');
  if (galleryLink) galleryLink.href = gallery;

  if (window.location.pathname !== '/pointify-creator/' || !alias ||
      window.location.search.length !== 41) return;

  status.textContent = 'Checking the public creator profile…';
  try {
    const { fetchPublicCard } = await import('/Pointify/creator/profile.mjs');
    const profile = await fetchPublicCard(alias);
    const handle = /^@([a-z0-9_]{1,40})$/.exec(profile?.name ?? '')?.[1];
    if (handle && profile.name === '@' + handle) {
      const directory = 'docs/community-cursor-library/creators/' + handle;
      const page = await fetch('https://raw.githubusercontent.com/alroy214/Pointify/main/' +
        directory + '/README.md', {
        credentials: 'omit', redirect: 'error', cache: 'no-store', referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(5000)
      });
      if (page.ok && page.headers.get('content-type')?.startsWith('text/plain')) {
        const markdown = await page.text();
        if (markdown.split(/\r?\n/, 1)[0] === '# ' + handle) {
          const url = gallery + '/creators/' + handle;
          const link = document.getElementById('profile');
          link.href = url;
          link.hidden = false;
          status.textContent = 'Opening the public creator profile on GitHub.';
          window.location.replace(url);
          return;
        }
      }
    }
  } catch {
    // Keep the gallery link usable when public profile lookups fail.
  }
  status.textContent = 'This creator does not have an available GitHub profile. You can still browse the public gallery.';
})();
