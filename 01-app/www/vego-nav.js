(function () {
  window.renderVegoBottomNav = function (activeTab) {
    var host = document.querySelector('.bottom-nav');
    if (!host) return;

    var tabs = [
      {
        id: 'home',
        label: 'Trang chủ',
        url: '../Home/home-map.html',
        svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
      },
      {
        id: 'activity',
        label: 'Hoạt động',
        url: '../Activity/activity.html',
        svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>'
      },
      {
        id: 'camera',
        isCenter: true,
        url: '../Camera/ScanMaterial.html',
        svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>'
      },
      {
        id: 'rewards',
        label: 'Ưu đãi',
        url: '../Rewards/RewardsScreen.html',
        svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>'
      },
      {
        id: 'profile',
        label: 'Tài khoản',
        url: '../Profile/account.html',
        svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
      }
    ];

    host.style.cssText = 'position:fixed;bottom:0;left:0;right:0;height:68px;background:#FFFFFF;border-top:1px solid #E2E8F0;display:flex;align-items:center;justify-content:space-around;padding:0 6px;z-index:40;';
    if (window.innerWidth >= 769) {
      host.style.position = 'absolute';
    }

    host.innerHTML = tabs.map(function (t) {
      if (t.isCenter) {
        return '<button type="button" class="vego-fab-scan" data-url="' + t.url + '" aria-label="Quét phế liệu" style="width:52px;height:52px;border-radius:16px;background:#059669;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 16px rgba(5,150,105,0.28);transform:translateY(-10px);">' + t.svg + '</button>';
      }
      var isAct = t.id === activeTab;
      var color = isAct ? '#059669' : '#64748B';
      return '<div class="nav-item' + (isAct ? ' active' : '') + '" data-url="' + t.url + '" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:' + color + ';padding:6px 0;">' +
        '<div class="nav-icon" style="display:flex;align-items:center;justify-content:center;color:' + color + ';">' + t.svg + '</div>' +
        '<div class="nav-label" style="font-size:11px;font-weight:' + (isAct ? '600' : '500') + ';color:' + color + ';">' + t.label + '</div>' +
      '</div>';
    }).join('');

    host.querySelectorAll('[data-url]').forEach(function (el) {
      el.addEventListener('click', function () {
        var target = el.getAttribute('data-url');
        if (!target) return;
        if (el.classList.contains('active')) return;
        window.location.href = target;
      });
    });
  };
})();
