// PROTOTYPE - NOT FOR PRODUCTION
// Question: 카운트다운 동안 "더 가운데로 갈까, 여기서 멈출까"를 고민하다 셔터 순간 굳는 게 재밌는가?
// Date: 2026-12-15
//
// Real ads in the Android app: Google AdMob through @capacitor-community/admob, reached with Capacitor's bridge.
// Runs only in the app and only when window.AD_CONFIG.enabled (config.js); otherwise Ads keeps no provider,
// so ad buttons hide and interstitials are skipped. Rewards only on a fully watched rewarded ad.
// Consent: Google's UMP form is shown first where the law asks for it (EEA/UK); the settings can reopen it.
// Ads.provider is set only after that, so no ad button shows and no ad is asked for before the player has answered.
(function () {
  const C = window.Capacitor, cfg = window.AD_CONFIG || {};
  const native = !!(C && C.nativePromise && (C.isNativePlatform ? C.isNativePlatform() : C.getPlatform && C.getPlatform() !== 'web'));
  if (!native || !cfg.enabled) return;
  const call = (m, o) => C.nativePromise('AdMob', m, o || {});
  const u = cfg.android || {}, ready = { rewarded: false, interstitial: false }, loading = {};
  let consentOk = true;
  function prep(kind) { // loads the next ad of a kind in the background
    if (ready[kind] || loading[kind]) return loading[kind];
    const p = kind === 'rewarded' ? call('prepareRewardVideoAd', { adId: u.rewarded, isTesting: !!cfg.test })
      : call('prepareInterstitial', { adId: u.interstitial, isTesting: !!cfg.test });
    loading[kind] = p.then(() => { ready[kind] = true; }, e => { ready[kind] = false; console.warn('[ads] load', kind, e && e.message); })
      .finally(() => { loading[kind] = null; });
    return loading[kind];
  }
  const covering = on => window.dispatchEvent(new Event(on ? 'adstart' : 'adend')); // the game pauses its sound
  async function show(kind) {
    if (!ready[kind]) { const p = prep(kind); if (p) await Promise.race([p, new Promise(r => setTimeout(r, 4000))]); }
    if (!ready[kind] || !consentOk) return 'unavailable';
    ready[kind] = false; covering(true);
    try { await call(kind === 'rewarded' ? 'showRewardVideoAd' : 'showInterstitial'); return kind === 'rewarded' ? 'rewarded' : 'shown'; }
    catch (e) { return e && e.code === 'REWARDED_AD_CANCELLED' ? 'cancelled' : 'unavailable'; }
    finally { covering(false); setTimeout(() => prep(kind), 1500); }
  }
  Ads.native = true;
  const provider = (type, placement, done) => { // handed to Ads only once consent is settled: no ad button before that
    show(type).then(r => {
      if (type === 'rewarded' && r === 'unavailable' && window.toast) toast('지금은 광고를 불러올 수 없어요');
      done(r === 'rewarded' || r === 'shown');
    });
  };
  Ads.privacyOptionsNeeded = false;
  Ads.openPrivacyOptions = async () => {
    try {
      await call('showPrivacyOptionsForm'); const i = await call('requestConsentInfo'); consentOk = i.status !== 'REQUIRED';
      Ads.provider = consentOk ? provider : null; if (consentOk) { prep('rewarded'); prep('interstitial'); }
      return true;
    } catch (e) { return false; }
  };
  (async () => {
    try {
      await call('initialize', { initializeForTesting: !!cfg.test, tagForChildDirectedTreatment: false, tagForUnderAgeOfConsent: false, maxAdContentRating: 'Teen' });
      try {
        let info = await call('requestConsentInfo');
        if (info.isConsentFormAvailable && info.status === 'REQUIRED') info = await call('showConsentForm');
        consentOk = info.status !== 'REQUIRED';
        Ads.privacyOptionsNeeded = info.privacyOptionsRequirementStatus === 'REQUIRED';
      } catch (e) { console.warn('[ads] consent', e && e.message); }
      if (consentOk) { Ads.provider = provider; prep('rewarded'); prep('interstitial'); } // refused where consent is required: no ads, no ad buttons
    } catch (e) { console.warn('[ads] init', e && e.message); }
  })();
})();
