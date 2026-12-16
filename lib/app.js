/* The AI Trail Game — makes the site installable as an app on iPhone, Android and computers. */
(function () {
  var secure = location.protocol === 'https:' || location.hostname === 'localhost';
  if ('serviceWorker' in navigator && secure) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  /* "Get the app" box on the home page: shows the right steps for this device */
  var box = document.getElementById('getApp');
  if (!box) return;

  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) { box.classList.add('hidden'); return; }

  var ua = navigator.userAgent;
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var iosNotSafari = isIOS && /CriOS|FxiOS|EdgiOS/.test(ua);

  function show(id) { var el = document.getElementById(id); if (el) el.classList.remove('hidden'); }
  if (isIOS) show(iosNotSafari ? 'appIosOther' : 'appIos');
  else if (isAndroid) show('appAndroid');
  else show('appDesktop');

  var installBtn = document.getElementById('installBtn');
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (installBtn) installBtn.classList.remove('hidden');
  });
  if (installBtn) installBtn.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; installBtn.classList.add('hidden'); });
  });
  window.addEventListener('appinstalled', function () { box.classList.add('hidden'); });
})();
