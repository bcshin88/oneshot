// PROTOTYPE - NOT FOR PRODUCTION
// Question: 카운트다운 동안 "더 가운데로 갈까, 여기서 멈출까"를 고민하다 셔터 순간 굳는 게 재밌는가?
// Date: 2026-12-14
//
// The ad layer. The game only ever calls Ads.rewarded() and Ads.interstitial(); this file decides
// whether an ad may show (frequency cap, 광고 제거) and hands it to a provider.
//
// - In the browser the provider is the game's own "광고 자리" stand-in screen (registered at boot).
// - In the app build, set Ads.provider to the native SDK bridge (for example AdMob through
//   Capacitor). It must call done(true) only when a rewarded ad was watched to the end, and
//   done(false) when it was skipped, failed or had no fill: the game then gives no reward.
// - Interstitials are only ever asked for between sessions (trip end, game over), never
//   mid-photo: the brief's Avoid line.
window.Ads = {
  removed: false,              // true after the 광고 제거 purchase (not built yet): interstitials stop
  provider: null,              // (type, placement, done) => void
  lastInterstitial: -Infinity, // game time (s) of the last interstitial
  busy: false,                 // true from the moment an ad is asked for until its callback: the game takes no input then
  placements: {
    continue: { type: 'rewarded', label: '보상형 광고 · 30초 → 이어하기' },
    daily_extra: { type: 'rewarded', label: '보상형 광고 · 30초 → 오늘의 사진 1번 더' },
    trip_end: { type: 'interstitial', label: '전면 광고 · 여행 끝 1회' },
    game_over: { type: 'interstitial', label: '전면 광고 · 무한 모드 끝' },
  },
  /** True when an ad can be asked for at all (the app with ads on, or the browser's stand-in); ad buttons hide otherwise. */
  available() { return !!this.provider; },
  /** Ask for a rewarded ad; done(true) only when it was watched to the end. */
  rewarded(placement, done) {
    if (this.busy) return; // a second tap while the first ad loads: dropped, the first one answers
    if (!this.provider || !this.placements[placement]) { done(false); return; }
    this.busy = true;
    this.provider('rewarded', placement, ok => { this.busy = false; done(!!ok); });
  },
  /** Maybe show an interstitial, at most once every adInterstitialGap seconds; next() always runs. */
  interstitial(placement, now, next) {
    const gap = window.CONFIG && CONFIG.adInterstitialGap ? CONFIG.adInterstitialGap.value : 90;
    if (this.busy) return; // already on its way: the first call's next() runs
    if (this.removed || !this.provider || now - this.lastInterstitial < gap) { next(); return; }
    this.lastInterstitial = now; this.busy = true;
    this.provider('interstitial', placement, () => { this.busy = false; next(); });
  },
};
