(() => {
  const FEATURES = window.DP_FEATURES;
  const SECTION_SELECTOR = 'section.channel-section, [data-testid="section-renderer"], .top-cell';
  const HOME_PATH_RE = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/?)?$/i;

  for (const feature of FEATURES) {
    if (feature.type === 'hide' && feature.default) {
      document.documentElement.classList.add(`dp-${feature.id}`);
    }
  }

  function headingTextOf(section) {
    const heading = section.querySelector('h1, h2, h3, h4');
    return heading ? heading.textContent.trim().toLowerCase() : '';
  }

  function tagElements() {
    for (const feature of FEATURES) {
      if (feature.type !== 'hide') continue;

      if (feature.match.type === 'heading-prefix') {
        const sections = document.querySelectorAll(SECTION_SELECTOR);
        for (const section of sections) {
          if (section.hasAttribute('data-dp')) continue;
          const text = headingTextOf(section);
          if (text && text.startsWith(feature.match.value)) {
            section.setAttribute('data-dp', feature.marker);
          }
        }
      } else if (feature.match.type === 'selector') {
        const elements = document.querySelectorAll(feature.match.value);
        for (const el of elements) {
          if (el.hasAttribute('data-dp')) continue;
          el.setAttribute('data-dp', feature.marker);
        }
      }
    }
  }

  async function syncFeatureClasses() {
    const ids = FEATURES.filter(f => f.type === 'hide').map(f => f.id);
    if (ids.length === 0) return;
    const settings = await chrome.storage.sync.get(ids);
    for (const feature of FEATURES) {
      if (feature.type !== 'hide') continue;
      const enabled = settings[feature.id] ?? feature.default;
      document.documentElement.classList.toggle(`dp-${feature.id}`, enabled);
    }
  }

  function normalizeTargetPath(raw) {
    let target = (raw ?? '').trim();
    if (!target) return '';
    if (/^https?:/i.test(target)) {
      try {
        const u = new URL(target);
        target = u.pathname + u.search + u.hash;
      } catch {
        return '';
      }
    }
    if (!target.startsWith('/')) target = '/' + target;
    return target;
  }

  async function applyRedirects() {
    const redirects = FEATURES.filter(f => f.type === 'redirect');
    if (redirects.length === 0) return;
    if (!HOME_PATH_RE.test(location.pathname)) return;

    const ids = [];
    for (const f of redirects) {
      ids.push(f.id);
      if (f.target?.id) ids.push(f.target.id);
    }
    const settings = await chrome.storage.sync.get(ids);

    for (const feature of redirects) {
      const enabled = settings[feature.id] ?? feature.default;
      if (!enabled) continue;
      const target = normalizeTargetPath(settings[feature.target.id] ?? feature.target.default);
      if (!target) continue;
      if (HOME_PATH_RE.test(target)) continue;
      if (target === location.pathname + location.search + location.hash) continue;
      location.replace(target);
      return;
    }
  }

  const observer = new MutationObserver(tagElements);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  tagElements();

  syncFeatureClasses();
  applyRedirects();

  const redirectToggleIds = FEATURES.filter(f => f.type === 'redirect').map(f => f.id);
  chrome.storage.onChanged.addListener(changes => {
    syncFeatureClasses();
    if (redirectToggleIds.some(id => id in changes)) {
      applyRedirects();
    }
  });

  let lastPath = location.pathname;
  setInterval(() => {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      applyRedirects();
    }
  }, 400);
})();
