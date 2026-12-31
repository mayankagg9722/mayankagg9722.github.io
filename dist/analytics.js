(() => {
  const measurementId = 'G-CBSR1Z2TFC';
  const production = location.origin === 'https://mayankagg9722.github.io';
  const preferenceKey = 'portfolio-analytics';
  const settings = document.getElementById('analytics-settings');
  const disableGoogle = `ga-disable-${measurementId}`;
  let started = false;
  let enabled = false;

  function loadAnalytics() {
    started = true;
    const page = new URL(location.origin + location.pathname);
    const referrer = document.referrer.split(/[?#]/)[0];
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
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      page_title: document.title,
      page_location: page.href,
      page_referrer: referrer,
      content_group: page.pathname.startsWith('/articles/') ? 'Articles' : 'Portfolio',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    tag.addEventListener('error', () => console.warn('Google Analytics could not load.'));
    document.head.appendChild(tag);

    // Manual pageviews keep fragments and unrelated query parameters out of Umami too.
    function sendUmami(name) {
      if (!enabled || !window.umami) return;
      window.umami.track(props => ({ ...props, url: page.href, referrer, name }));
    }

    const umami = document.createElement('script');
    umami.defer = true;
    umami.src = 'https://cloud.umami.is/script.js';
    umami.dataset.websiteId = 'b9aa631c-6eaa-4a97-8aac-1998ec7921ce';
    umami.dataset.autoTrack = 'false';
    umami.addEventListener('load', () => sendUmami());
    umami.addEventListener('error', () => console.warn('Umami Analytics could not load.'));
    document.head.appendChild(umami);

    function track(name) {
      if (!enabled) return;
      window.gtag('event', name);
      sendUmami(name);
    }

    document.addEventListener('click', event => {
      const target = event.target.closest('a, button');
      if (!target) return;
      if (target.matches('a[download][href$=".pdf"]')) track('resume_download_click');
      else if (target.id === 'copy-skill') track('skill_copy_click');
      else if (target.id === 'download-skill') track('skill_download_click');
      else if (target.matches('a[download][href$="incident-evaluation-checklist.md"]')) track('checklist_download_click');
      else if (target.matches('a[href^="https://topmate.io/"]')) track('topmate_click');
      else if (target.matches('.linkedin-share')) track('linkedin_share_click');
      else if (target.matches('.twitter-share')) track('twitter_share_click');
      else if (target.matches('.copy-link')) track('copy_link_click');
      else if (target.matches('figure .expand')) track('illustration_expand');
    });

    if (page.pathname.startsWith('/articles/')) {
      const milestones = [50, 90, 100];
      window.addEventListener('scroll', () => {
        const distance = document.documentElement.scrollHeight - innerHeight;
        if (!enabled || distance <= 0) return;
        const percent = Math.floor((scrollY + 1) * 100 / distance);
        while (milestones.length && percent >= milestones[0]) {
          track(`article_scroll_${milestones.shift()}`);
        }
      }, { passive: true });
    }
  }

  function syncPreference(next) {
    let choice;
    try {
      if (next) localStorage.setItem(preferenceKey, next);
      choice = localStorage.getItem(preferenceKey);
    } catch (error) {
      if (error.name !== 'SecurityError' && error.name !== 'QuotaExceededError') throw error;
      console.warn('Analytics disabled: browser storage is unavailable.', error);
    }

    // Only a missing preference or an explicit opt-in permits analytics.
    const allowed = choice === null || choice === 'granted';
    enabled = production && !settings && allowed;
    if (production) {
      window[disableGoogle] = !enabled;
      if (!allowed && (next === 'denied' || started)) {
        for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
          document.cookie = `${name}=; Max-Age=0; Path=/`;
          document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}`;
        }
      }
      if (enabled && !started) loadAnalytics();
    }

    if (!settings) return;
    const message = settings.querySelector('[role="status"]');
    if (choice === undefined) {
      message.textContent = 'This browser could not access your analytics preference. Your choice was not saved.';
    } else {
      message.textContent = allowed ? 'Analytics is on for this browser.' : 'Analytics is off for this browser.';
    }
    if (!production) message.append(' Preview only: analytics is off here.');
  }

  if (settings) {
    for (const button of settings.querySelectorAll('button')) {
      button.addEventListener('click', () => syncPreference(button.value));
    }
    settings.hidden = false;
  }
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey || event.key === null) syncPreference();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) syncPreference();
  });
  syncPreference();
})();
