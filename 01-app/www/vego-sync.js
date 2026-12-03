(function () {
  if (window.__vegoSyncInitialized) return;
  window.__vegoSyncInitialized = true;

  var DEFAULT_LAN_SYNC_URL = 'http://192.168.1.238:3000/api/sync';
  var SYNC_KEYS = [
    'vegoOrders',
    'vego_users',
    'vegoWalletBalance',
    'vegoCommissionRate',
    'vegoTransactions',
    'userPoints',
    'vePoints',
    'conversations'
  ];

  function getSyncEndpoint() {
    var custom = origGetItem.call(localStorage, 'vego_sync_url');
    var url = custom || '';
    if (!url) {
      if (window.location.port === '3000' || (window.location.hostname && window.location.hostname !== 'localhost' && window.location.protocol.indexOf('http') === 0)) {
        url = window.location.origin + '/api/sync';
      } else {
        url = DEFAULT_LAN_SYNC_URL;
      }
    }
    if ((url.indexOf('firebaseio.com') !== -1 || url.indexOf('firebasedatabase.app') !== -1) && url.slice(-5) !== '.json') {
      url = url.replace(/\/+$/, '') + '/vego_sync.json';
    }
    return url;
  }

  var origSetItem = Storage.prototype.setItem;
  var origGetItem = Storage.prototype.getItem;
  var origRemoveItem = Storage.prototype.removeItem;
  var isApplyingRemote = false;
  var lastLocalWrite = {};

  function pushPatch(patchObj) {
    var endpoint = getSyncEndpoint();
    fetch(endpoint, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patchObj)
    }).catch(function () {
      // Silent fallback when server is offline
    });
  }

  function pullFromServer() {
    var endpoint = getSyncEndpoint();
    fetch(endpoint, { method: 'GET', cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || typeof data !== 'object') return;
        var changed = [];
        var now = Date.now();
        isApplyingRemote = true;
        try {
          for (var i = 0; i < SYNC_KEYS.length; i++) {
            var key = SYNC_KEYS[i];
            if (now - (lastLocalWrite[key] || 0) < 6000) continue;
            if (Object.prototype.hasOwnProperty.call(data, key) && data[key] !== null && data[key] !== undefined) {
              var remoteVal = typeof data[key] === 'string' ? data[key] : JSON.stringify(data[key]);
              var localVal = origGetItem.call(localStorage, key);
              if (remoteVal !== localVal) {
                origSetItem.call(localStorage, key, remoteVal);
                changed.push(key);
              }
            }
          }
        } finally {
          isApplyingRemote = false;
        }
        if (changed.length > 0) {
          window.dispatchEvent(new CustomEvent('vego:sync', { detail: changed }));
        }
      })
      .catch(function () {
        // Offline or server not started yet
      });
  }

  Storage.prototype.setItem = function (key, value) {
    origSetItem.apply(this, arguments);
    if (!isApplyingRemote && this === window.localStorage && SYNC_KEYS.indexOf(key) !== -1) {
      lastLocalWrite[key] = Date.now();
      var patch = {};
      patch[key] = String(value);
      pushPatch(patch);
    }
  };

  Storage.prototype.removeItem = function (key) {
    origRemoveItem.apply(this, arguments);
    if (!isApplyingRemote && this === window.localStorage && SYNC_KEYS.indexOf(key) !== -1) {
      lastLocalWrite[key] = Date.now();
      var patch = {};
      patch[key] = null;
      pushPatch(patch);
    }
  };

  window.VegoSync = {
    pull: pullFromServer,
    setUrl: function (newUrl) {
      if (newUrl) origSetItem.call(localStorage, 'vego_sync_url', newUrl);
      else origRemoveItem.call(localStorage, 'vego_sync_url');
      pullFromServer();
    },
    getUrl: getSyncEndpoint
  };

  pullFromServer();
  setInterval(pullFromServer, 3000);

  // Restore opacity & transform when returning via browser/WebView back-forward cache (bfcache)
  window.addEventListener('pageshow', function () {
    if (document.body) {
      document.body.style.opacity = '1';
      document.body.style.transform = 'none';
    }
    var ps = document.querySelector('.phone-screen');
    if (ps) {
      ps.style.opacity = '1';
      ps.style.transform = 'none';
    }
  });
})();
