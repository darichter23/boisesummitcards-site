// Cookie-free visit counts through PostHog. See /privacy.html.
(function () {
  if (!/^(www\.)?boisesummitcards\.com$/.test(location.hostname)) return;
  // PostHog's own Do Not Track option is not applied in cookieless mode, so stop here before loading it.
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  function destination(a) {
    var h = a.hostname;
    if (a.protocol === 'mailto:') return 'email';
    if (/(^|\.)ebay\.com$/.test(h)) return /^\/str\//.test(a.pathname) ? 'ebay_store' : 'other';
    if (/(^|\.)collx\.app$/.test(h)) return 'collx';
    if (/(^|\.)tiktok\.com$/.test(h)) return 'tiktok';
    if (h === 'app.boisesummitcards.com') return 'gradeedge';
    return h === location.hostname ? null : 'other';
  }
  var s = document.createElement('script');
  s.src = 'https://us-assets.i.posthog.com/static/array.js';
  s.async = true;
  s.onload = function () {
    if (!window.posthog || !window.posthog.init) return;
    window.posthog.init('phc_ubsQu48MfBBrLwwGqh7GKbfNB9T3MCk99DoNJSsUad7E', {
      api_host: 'https://us.i.posthog.com',
      defaults: '2026-05-30',
      cookieless_mode: 'always',
      person_profiles: 'never',
      autocapture: false,
      capture_pageleave: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_performance: false,
      capture_exceptions: false,
      disable_session_recording: true,
      disable_surveys: true
    });
    window.posthog.register({ site: 'website' });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      var d = a && destination(a);
      if (d) window.posthog.capture('website_link_clicked', { destination: d, from_page: location.pathname }, { send_instantly: true, transport: 'sendBeacon' });
    });
  };
  document.head.appendChild(s);
})();
