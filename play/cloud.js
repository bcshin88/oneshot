// PROTOTYPE - NOT FOR PRODUCTION
// Question: 카운트다운 동안 "더 가운데로 갈까, 여기서 멈출까"를 고민하다 셔터 순간 굳는 게 재밌는가?
// Date: 2026-12-14
//
// Cloud save through Google Play Games (owner request 2026-12-14). The save follows the player's Google
// account: a new phone gets the album back, a friend cannot take it, and the developer keeps nothing.
// The native side is games/photobomb/android/.../CloudSavePlugin.java, reached through Capacitor's bridge.
// Off in the browser and until the Play Games project id is in the Android strings (status().on is false then).
// Tests can stand in a fake with window.__PHOTOBOMB_CLOUD = { status, signIn, save, load, board: { status, submit, show } }.
(function () {
  const native = () => {
    const C = window.Capacitor;
    if (!C || !C.nativePromise || !(C.isNativePlatform ? C.isNativePlatform() : C.getPlatform && C.getPlatform() !== 'web')) return null;
    const call = m => o => C.nativePromise('CloudSave', m, o || {});
    return { status: call('status'), signIn: call('signIn'), save: call('save'), load: call('load') };
  };
  const impl = () => window.__PHOTOBOMB_CLOUD || native();
  const nativeBoard = () => {
    const n = native(); if (!n) return null; const C = window.Capacitor;
    const call = m => o => C.nativePromise('Leaderboard', m, o || {});
    return { status: call('status'), submit: call('submit'), show: call('show') };
  };
  const boardImpl = () => (window.__PHOTOBOMB_CLOUD && window.__PHOTOBOMB_CLOUD.board) || nativeBoard();
  // Leaderboards through Google Play Games (owner request 2026-12-15): daily, endless, trip. Each is on only when
  // its id from Play Console is in the Android strings; status() says which.
  window.Board = {
    /** @returns {Promise<{on: boolean, boards: {daily: boolean, endless: boolean, trip: boolean}}>} never throws */
    async status() {
      const c = boardImpl(), off = { on: false, boards: { daily: false, endless: false, trip: false } }; if (!c) return off;
      try { const r = await c.status(); const b = r.boards || {}; return { on: !!r.on, boards: { daily: !!b.daily, endless: !!b.endless, trip: !!b.trip } }; } catch (e) { return off; }
    },
    /** Sends a score to one board ('daily' | 'endless' | 'trip'); Play Games keeps each player's best. */
    async submit(key, score) { const c = boardImpl(); if (!c) return false; try { await c.submit({ key, score: Math.max(0, Math.round(score)) }); return true; } catch (e) { return false; } },
    /** Opens Play Games' own ranking screen for one board, or 'all'. */
    async show(key) { const c = boardImpl(); if (!c) return false; try { await c.show({ key }); return true; } catch (e) { return false; } },
  };
  window.Cloud = {
    /** @returns {Promise<{on: boolean, signedIn: boolean}>} never throws */
    async status() {
      const c = impl(); if (!c) return { on: false, signedIn: false };
      try { const r = await c.status(); return { on: !!r.on, signedIn: !!r.signedIn }; } catch (e) { return { on: false, signedIn: false }; }
    },
    /** Opens the Play Games sign-in. @returns {Promise<boolean>} signed in */
    async signIn() {
      const c = impl(); if (!c) return false;
      try { return !!(await c.signIn()).signedIn; } catch (e) { return false; }
    },
    /** Writes the save JSON. @returns {Promise<boolean>} */
    async save(data, note) {
      const c = impl(); if (!c) return false;
      try { await c.save({ data, note: note || '' }); return true; } catch (e) { return false; }
    },
    /** Reads the slot and says whether that worked, so "could not read" never looks like "nothing saved yet".
     *  @returns {Promise<{ok: boolean, data: string|null}>} never throws */
    async read() {
      const c = impl(); if (!c) return { ok: false, data: null };
      try { const r = await c.load(); return { ok: true, data: r && typeof r.data === 'string' && r.data ? r.data : null }; } catch (e) { return { ok: false, data: null }; }
    },
    /** @returns {Promise<string|null>} the cloud save JSON, null when there is none or it cannot be read */
    async load() {
      const c = impl(); if (!c) return null;
      try { const r = await c.load(); return r && typeof r.data === 'string' && r.data ? r.data : null; } catch (e) { return null; }
    },
  };
})();
