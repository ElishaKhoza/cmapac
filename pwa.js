(function () {
  if (!('serviceWorker' in navigator)) return;
  var script = document.currentScript;
  if (!script) return;
  var swUrl = new URL('sw.js', script.src).href;
  navigator.serviceWorker.register(swUrl).catch(function () {});
})();
