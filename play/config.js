// PROTOTYPE - NOT FOR PRODUCTION
// Question: 카운트다운 동안 "더 가운데로 갈까, 여기서 멈출까"를 고민하다 셔터 순간 굳는 게 재밌는가?
// Date: 2026-12-14
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- 카운트와 사진사 ----
  countSpeed: { value: 0.85, min: 0.4, max: 1.6, step: 0.05 },      // s between "하나", "둘", "셋"
  setupTime: { value: 3.2, min: 1.5, max: 6, step: 0.1 },           // s to walk in before the count starts
  cueLead: { value: 0.5, min: 0.2, max: 1.0, step: 0.05 },          // s the red lamp and the breath show before the real shutter
  fakeCountChance: { value: 0.35, min: 0, max: 1, step: 0.05 },     // "하나, 둘… 잠깐만요!" (scripted on trip 1, random after)
  fastShotChance: { value: 0.3, min: 0, max: 1, step: 0.05 },       // "셋에 찍을게요" then 찰칵 on 둘
  poseChangeChance: { value: 0.5, min: 0, max: 1, step: 0.05 },     // someone shouts "하트로 하자!"
  rampPerTrip: { value: 0.25, min: 0, max: 1, step: 0.05 },         // each finished trip raises the chances and quickens the count

  // ---- 술래 시선 ----
  lookAroundRate: { value: 0.45, min: 0, max: 1, step: 0.05 },      // chance of an extra look-around in a photo
  bossLooks: { value: 2, min: 0, max: 4, step: 1 },                 // look-arounds per photo at the 회식
  lookWarn: { value: 0.5, min: 0.15, max: 1.2, step: 0.05 },        // s of "어디 보자…" before the eyes come up
  lookDur: { value: 1.4, min: 0.5, max: 3, step: 0.1 },             // s the gaze sweeps
  gazeHalfAngle: { value: 0.15, min: 0.05, max: 0.5, step: 0.01 },  // rad, half the photographer's sight cone
  gazeGrace: { value: 0.25, min: 0.05, max: 1, step: 0.05 },        // s of moving in sight before you're caught

  // ---- 나 ----
  walkSpeed: { value: 270, min: 120, max: 500, step: 10 },          // px/s across the scene
  jumpTime: { value: 0.7, min: 0.3, max: 1.2, step: 0.05 },         // s in the air (졸업식)
  jumpHeight: { value: 46, min: 20, max: 90, step: 2 },             // px at the top of a jump

  // ---- 점수 ----
  centerBonus: { value: 1.6, min: 0.6, max: 3, step: 0.1 },         // exponent: higher = only the very centre scores
  mismatchNatural: { value: 0.35, min: 0, max: 1, step: 0.05 },     // 자연스러움 when your pose is not the group's
  awkwardLimit: { value: 3, min: 1, max: 6, step: 1 },              // wrong poses in a trip before 어색함 폭발
  coverGrace: { value: 0.6, min: 0.1, max: 2, step: 0.1 },          // s in front of the 주인공's face before you're caught
  strikesPerTrip: { value: 2, min: 1, max: 5, step: 1 },            // times caught before the trip ends
  gradeExtra: { value: 120, min: 20, max: 400, step: 10 },          // trip total for 엑스트라
  gradeStar: { value: 280, min: 50, max: 500, step: 10 },           // trip total for 숨은 주인공

  // ---- 무한 모드 ----
  endlessLives: { value: 3, min: 1, max: 6, step: 1 },              // 목숨
  photosPerTier: { value: 5, min: 2, max: 10, step: 1 },            // photos before "속도 UP!"
  endlessSpeedUp: { value: 0.09, min: 0, max: 0.25, step: 0.01 },   // count gets this much faster each tier
  endlessMinSpeed: { value: 0.42, min: 0.3, max: 1, step: 0.05 },    // the fastest the count gets (x countSpeed)

  // ---- 장소별 규칙 ----
  panRange: { value: 110, min: 40, max: 200, step: 10 },            // px the 야구장 frame swings either way
  panSpeed: { value: 0.7, min: 0.2, max: 2, step: 0.05 },           // rad/s of that swing
  shakeAmt: { value: 12, min: 0, max: 30, step: 1 },                // px the 지하철 frame shakes
  squeezeAmt: { value: 0.2, min: 0, max: 0.7, step: 0.05 },         // how far "더 붙으세요!" pulls everyone to the middle

  // ---- 돌발 패턴 (한 장 더 · 지각생 · 사진사 이동 · 가로 사진 · 눈 뜨기) ----
  twistChance: { value: 0.3, min: 0, max: 1, step: 0.05 },        // chance a photo carries one twist (x the ramp, up to 1.5x)
  walkShift: { value: 90, min: 30, max: 150, step: 10 },            // px the frame moves when the photographer steps aside
  lateChase: { value: 1.4, min: 0.3, max: 3, step: 0.1 },           // s the latecomer keeps squeezing in front of you

  // ---- 손맛 ----
  dragGain: { value: 1.2, min: 0.5, max: 2.5, step: 0.05 },         // finger travel → walk target (trackpad style)

  // ---- 매일·광고 ----
  dailyTries: { value: 3, min: 1, max: 10, step: 1 },               // 오늘의 사진 tries a day (+1 per rewarded ad)
  adInterstitialGap: { value: 180, min: 0, max: 600, step: 10 },    // s of play between interstitials at least
  adFreePlays: { value: 3, min: 0, max: 20, step: 1 },              // a new player's first runs show no interstitial
  bonusChance: { value: 0.3, min: 0, max: 1, step: 0.05 },          // chance a photo carries a small bonus mission
  bonusPoints: { value: 30, min: 0, max: 100, step: 5 },            // points a bonus mission adds
  dressPoints: { value: 10, min: 0, max: 40, step: 5 },             // points per worn piece that fits the place's dress code
  dressMaxPieces: { value: 4, min: 1, max: 5, step: 1 },            // most pieces that count (hat, top, bottom, hair, prop)

  // ---- 연출·기타 ----
  freezeShow: { value: 0.4, min: 0.1, max: 1.5, step: 0.05 },       // s the scene holds still after the flash
  ghostTries: { value: 3, min: 0, max: 5, step: 1 },               // your own earlier tries shown faintly on 오늘의 사진
  adStandIn: { value: 3, min: 1, max: 30, step: 1 },                // s the ad stand-in screen shows
  // ---- 클라우드 저장 (앱에서만) ----
  cloudSaveEvery: { value: 120, min: 30, max: 600, step: 30 },      // s between uploads of a changed save to the Google account
  cloudBootWait: { value: 6, min: 2, max: 15, step: 1 },            // s the start waits for the cloud check before giving up
};

// Ads in the Android app (admob.js). On from the first internal test (owner 2026-12-15); enabled:false hides every ad button.
// IDs: Google's test IDs until games/photobomb/tools/set-ad-ids.cjs writes the real ones (test turns false then);
// the store build refuses to build with test IDs.
window.AD_CONFIG = {
  enabled: true,
  test: false,
  android: {
    appId: 'ca-app-pub-9447177633539638~7501206052',
    rewarded: 'ca-app-pub-9447177633539638/5992683269',
    interstitial: 'ca-app-pub-9447177633539638/8409615546',
  },
};

// Links a shared score card carries (not tuning values). web: the public game link once it is shared on the web.
window.GAME_LINKS = {
  android: 'https://play.google.com/store/apps/details?id=com.theramgy.photobomb',
  web: 'https://claude.ai/artifact/FwNxnHNfUF7YTbK5doG21G',
};
