(function () {
  'use strict';

  function start() {
    if (window.EscapeEngine && typeof window.EscapeEngine.init === 'function') {
      window.EscapeEngine.init();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
