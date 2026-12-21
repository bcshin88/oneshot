// PROTOTYPE - NOT FOR PRODUCTION
// Question: 카운트다운 동안 "더 가운데로 갈까, 여기서 멈출까"를 고민하다 셔터 순간 굳는 게 재밌는가?
// Date: 2026-12-15
//
// Sends a score card (a PNG) with a line of text and the game's link.
// In the app: Capacitor's Filesystem writes the PNG to the cache and Share opens Android's share sheet.
// In a browser: the Web Share API with the file; where that is missing, the PNG downloads and the text is copied.
// Tests can stand in a fake with window.__PHOTOBOMB_SHARE = async ({ text, dataUrl }) => 'shared'.
(function () {
  const C = () => window.Capacitor;
  const isNative = () => { const c = C(); return !!(c && c.nativePromise && (c.isNativePlatform ? c.isNativePlatform() : c.getPlatform && c.getPlatform() !== 'web')); };
  async function nativeShare(text, dataUrl) {
    const c = C(), name = 'photobomb-' + Date.now() + '.png';
    const w = await c.nativePromise('Filesystem', 'writeFile', { path: name, data: dataUrl.split(',')[1], directory: 'CACHE' });
    await c.nativePromise('Share', 'share', { title: 'One Shot', text, files: [w.uri], dialogTitle: '자랑하기' });
    return 'shared';
  }
  async function webShare(text, dataUrl) {
    const blob = await (await fetch(dataUrl)).blob(), file = new File([blob], 'photobomb.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return 'shared'; }
    const a = document.createElement('a'); a.href = dataUrl; a.download = 'photobomb.png'; document.body.appendChild(a); a.click(); a.remove();
    try { await navigator.clipboard.writeText(text); return 'saved+copied'; } catch (_) { return 'saved'; }
  }
  window.ShareOut = {
    isNative,
    /** @returns {Promise<'shared'|'saved+copied'|'saved'|'cancelled'|'failed'>} never throws */
    async card({ text, dataUrl }) {
      try {
        if (window.__PHOTOBOMB_SHARE) return await window.__PHOTOBOMB_SHARE({ text, dataUrl });
        return await (isNative() ? nativeShare(text, dataUrl) : webShare(text, dataUrl));
      } catch (e) { return e && e.name === 'AbortError' ? 'cancelled' : 'failed'; }
    },
  };
})();
