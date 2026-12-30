(() => {
  const measurementId = 'G-CBSR1Z2TFC';
  const production = location.origin === 'https://mayankagg9722.github.io';
  const preferenceKey = 'portfolio-analytics';
  const settings = document.getElementById('analytics-settings');
  let tagRequested = false;

  const panel = document.createElement('section');
  panel.className = 'analytics-choice';
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.innerHTML = `
    <p role="status"></p>
    <div class="analytics-buttons">
      <button type="button" value="denied">Decline analytics</button>
      <button type="button" value="granted">Allow analytics</button>
    </div>
    <button type="button" hidden>Dismiss</button>`;
  const message = panel.querySelector('p');
  const buttons = panel.querySelector('.analytics-buttons');
  const dismiss = panel.lastElementChild;
  if (!settings) {
    panel.id = 'analytics-notice';
    // Leave space for the site's floating controls as the notice wraps or closes.
    new ResizeObserver(() => {
      document.documentElement.style.setProperty('--analytics-notice-height', `${panel.offsetHeight}px`);
    }).observe(panel);
  }
  (settings || document.body).append(panel);

  function loadAnalytics() {
    tagRequested = true;
    const page = new URL(location.origin + location.pathname);
    // Keep campaign attribution without sending section links or unrelated query parameters.
    for (const [key, value] of new URLSearchParams(location.search)) {
      if (['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].includes(key)) {
        page.searchParams.set(key, value);
      }
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      page_title: document.title,
      page_location: page.href,
      page_referrer: document.referrer.split(/[?#]/)[0],
      content_group: page.pathname.startsWith('/articles/') ? 'Articles' : 'Portfolio',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    tag.addEventListener('error', () => console.warn('Google Analytics could not load.'));
    document.head.appendChild(tag);
  }

  function syncPreference(next) {
    let choice;
    try {
      // A failed write must not leave a previous grant in place after withdrawal.
      if (next === 'denied') localStorage.removeItem(preferenceKey);
      if (next) localStorage.setItem(preferenceKey, next);
      choice = localStorage.getItem(preferenceKey);
    } catch (error) {
      if (error.name !== 'SecurityError' && error.name !== 'QuotaExceededError') throw error;
      console.warn('Analytics disabled: browser storage is unavailable.', error);
    }

    const allowed = choice === 'granted';
    const declined = choice === 'denied';
    if (production) {
      // Each open tab applies this flag to its own tag when the saved choice changes.
      window[`ga-disable-${measurementId}`] = !allowed;
      if (!allowed && (next === 'denied' || tagRequested)) {
        for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
          document.cookie = `${name}=; Max-Age=0; Path=/`;
          document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}`;
        }
      }
      if (allowed && !settings && !tagRequested) loadAnalytics();
    }

    panel.hidden = !settings && (allowed || declined);
    buttons.hidden = choice === undefined;
    dismiss.hidden = !!settings || !buttons.hidden;
    if (buttons.hidden) {
      message.textContent = 'Analytics is off. Your browser cannot store this choice. Clear site data to remove any earlier preference.';
    } else if (settings) {
      message.textContent = allowed ? 'You allowed analytics in this browser.'
        : declined ? 'You declined analytics in this browser.' : 'Analytics is off by default.';
    } else {
      message.innerHTML = 'May I use Google Analytics cookies to count visits and see how readers find this site? <a href="/privacy.html">Privacy &amp; Analytics</a>';
    }
    if (!production) message.append(' Preview only: analytics is off here.');
  }

  for (const button of buttons.children) {
    button.addEventListener('click', () => syncPreference(button.value));
  }
  dismiss.addEventListener('click', () => { panel.hidden = true; });
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) syncPreference();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) syncPreference();
  });
  syncPreference();
})();
