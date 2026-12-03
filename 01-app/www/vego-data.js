(function () {
  if (window.VegoData) return;

  var STATIONS = [
    {
      id: 0,
      coords: [20.9697, 105.7784],
      title: "Vựa ve chai Hà Đông",
      address: "123 Đường Hà Huy Tập, Hà Đông, Hà Nội",
      rating: 4.9,
      reviews: 156,
      price: "Giấy 6.000đ/kg",
      distance: "0.2km",
      phone: "024 3555 1234",
      image: "../../../assets/images/locations/station-1.jpg",
      categories: ["Giấy", "Nhựa", "Kim loại"],
      materials: [
        { name: "Giấy vụn", desc: "Giấy báo, carton, sách cũ", unitPrice: 6000, img: "../../../assets/images/giaybaocu.png" },
        { name: "Nhựa", desc: "Chai PET, can nhựa, nhựa cứng", unitPrice: 4000, img: "../../../assets/images/nhua.png" },
        { name: "Kim loại", desc: "Sắt, thép, đồng phế liệu", unitPrice: 12000, img: "../../../assets/images/satvun.png" },
        { name: "Lon nhôm", desc: "Vỏ lon bia, lon nước ngọt", unitPrice: 30000, img: "../../../assets/images/volonbia.png" }
      ]
    },
    {
      id: 1,
      coords: [20.9750, 105.7820],
      title: "Thu mua phế liệu Quang Trung",
      address: "456 Quang Trung, Hà Đông, Hà Nội",
      rating: 4.7,
      reviews: 89,
      price: "Nhựa 4.500đ/kg",
      distance: "0.8km",
      phone: "024 3555 2345",
      image: "../../../assets/images/locations/station-2.jpg",
      categories: ["Nhựa", "Giấy"],
      materials: [
        { name: "Nhựa", desc: "Chai nhựa sạch, thùng nhựa", unitPrice: 4500, img: "../../../assets/images/nhua.png" },
        { name: "Giấy vụn", desc: "Thùng carton, giấy văn phòng", unitPrice: 5500, img: "../../../assets/images/giaybaocu.png" },
        { name: "Lon nhôm", desc: "Vỏ lon các loại", unitPrice: 28000, img: "../../../assets/images/volonbia.png" },
        { name: "Kim loại", desc: "Sắt vụn gia dụng", unitPrice: 10000, img: "../../../assets/images/satvun.png" }
      ]
    },
    {
      id: 2,
      coords: [20.9650, 105.7750],
      title: "Điểm thu gom Eco Hà Nội",
      address: "789 Nguyễn Trãi, Hà Đông, Hà Nội",
      rating: 4.8,
      reviews: 134,
      price: "Kim loại 13.000đ/kg",
      distance: "0.6km",
      phone: "024 3555 3456",
      image: "../../../assets/images/locations/station-3.jpg",
      categories: ["Kim loại", "Nhựa", "Giấy"],
      materials: [
        { name: "Kim loại", desc: "Sắt, thép, đồng, nhôm", unitPrice: 13000, img: "../../../assets/images/satvun.png" },
        { name: "Lon nhôm", desc: "Lon bia, lon nước giải khát", unitPrice: 32000, img: "../../../assets/images/volonbia.png" },
        { name: "Giấy vụn", desc: "Giấy báo, bìa cứng", unitPrice: 5500, img: "../../../assets/images/giaybaocu.png" },
        { name: "Nhựa", desc: "Nhựa tái chế sạch", unitPrice: 4000, img: "../../../assets/images/nhua.png" }
      ]
    },
    {
      id: 3,
      coords: [20.9720, 105.7800],
      title: "VeGo Station Mỗ Lao",
      address: "234 Mỗ Lao, Hà Đông, Hà Nội",
      rating: 4.6,
      reviews: 78,
      price: "Giấy 5.800đ/kg",
      distance: "0.4km",
      phone: "024 3555 4567",
      image: "../../../assets/images/locations/station-4.jpg",
      categories: ["Giấy", "Nhựa"],
      materials: [
        { name: "Giấy vụn", desc: "Carton, sách vở cũ", unitPrice: 5800, img: "../../../assets/images/giaybaocu.png" },
        { name: "Nhựa", desc: "Chai nhựa, ly nhựa", unitPrice: 3800, img: "../../../assets/images/nhua.png" },
        { name: "Lon nhôm", desc: "Lon nhôm ép", unitPrice: 29000, img: "../../../assets/images/volonbia.png" },
        { name: "Kim loại", desc: "Sắt vụn", unitPrice: 11000, img: "../../../assets/images/satvun.png" }
      ]
    },
    {
      id: 4,
      coords: [20.9680, 105.7730],
      title: "Thu gom xanh Văn Quán",
      address: "567 Văn Quán, Hà Đông, Hà Nội",
      rating: 4.5,
      reviews: 92,
      price: "Nhựa 4.200đ/kg",
      distance: "0.7km",
      phone: "024 3555 5678",
      image: "../../../assets/images/locations/station-1.jpg",
      categories: ["Nhựa", "Kim loại"],
      materials: [
        { name: "Nhựa", desc: "Nhựa PP, HDPE, PET", unitPrice: 4200, img: "../../../assets/images/nhua.png" },
        { name: "Kim loại", desc: "Kim loại màu, sắt", unitPrice: 11500, img: "../../../assets/images/satvun.png" },
        { name: "Giấy vụn", desc: "Giấy tổng hợp", unitPrice: 5000, img: "../../../assets/images/giaybaocu.png" },
        { name: "Lon nhôm", desc: "Vỏ lon bia", unitPrice: 28000, img: "../../../assets/images/volonbia.png" }
      ]
    },
    {
      id: 5,
      coords: [20.9770, 105.7850],
      title: "Eco Point Dương Nội",
      address: "890 Dương Nội, Hà Đông, Hà Nội",
      rating: 4.4,
      reviews: 65,
      price: "Kim loại 12.500đ/kg",
      distance: "1.1km",
      phone: "024 3555 6789",
      image: "../../../assets/images/locations/station-2.jpg",
      categories: ["Kim loại", "Giấy"],
      materials: [
        { name: "Kim loại", desc: "Sắt công trình, đồng", unitPrice: 12500, img: "../../../assets/images/satvun.png" },
        { name: "Giấy vụn", desc: "Carton sạch", unitPrice: 5200, img: "../../../assets/images/giaybaocu.png" },
        { name: "Nhựa", desc: "Chai nhựa", unitPrice: 3500, img: "../../../assets/images/nhua.png" },
        { name: "Lon nhôm", desc: "Lon nhôm", unitPrice: 30000, img: "../../../assets/images/volonbia.png" }
      ]
    }
  ];

  function showToast(message, type) {
    var existing = document.getElementById('vegoGlobalToast');
    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'vegoGlobalToast';
      existing.style.cssText = 'position:fixed;bottom:88px;left:50%;transform:translateX(-50%) translateY(16px);background:#0F172A;color:#FFFFFF;padding:11px 18px;border-radius:12px;font-size:13px;font-weight:500;z-index:99999;opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease;max-width:88vw;text-align:center;box-shadow:0 8px 24px rgba(15,23,42,.18);';
      document.body.appendChild(existing);
    }
    existing.style.background = type === 'error' ? '#DC2626' : (type === 'success' ? '#059669' : '#0F172A');
    existing.textContent = message;
    existing.style.opacity = '1';
    existing.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(existing._t);
    existing._t = setTimeout(function () {
      existing.style.opacity = '0';
      existing.style.transform = 'translateX(-50%) translateY(16px)';
    }, 2600);
  }

  function getPoints() {
    var p = parseInt(localStorage.getItem('userPoints') || localStorage.getItem('vePoints') || '100', 10);
    return isNaN(p) ? 100 : p;
  }

  function setPoints(pts) {
    var val = Math.max(0, parseInt(pts, 10) || 0);
    localStorage.setItem('userPoints', String(val));
    localStorage.setItem('vePoints', String(val));
    return val;
  }

  function getVouchers() {
    try { return JSON.parse(localStorage.getItem('vego_my_vouchers') || '[]'); } catch (e) { return []; }
  }

  function addRedeemedVoucher(reward) {
    var list = getVouchers();
    var code = 'VG-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000);
    var entry = {
      id: reward.id,
      name: reward.name,
      image: reward.image,
      points: reward.points,
      code: code,
      redeemedAt: new Date().toLocaleDateString('vi-VN'),
      expiresAt: '31/12/2026'
    };
    list.unshift(entry);
    localStorage.setItem('vego_my_vouchers', JSON.stringify(list));
    return entry;
  }

  function calculateOrderPoints(total, payoutMethod) {
    var amt = Number(total) || 0;
    var pm = String(payoutMethod || '').toLowerCase();
    if (pm.indexOf('vepoint') !== -1) {
      // 1 VePoint = 100d; quy doi toan bo don + 10% thuong (1.000d = 11 VePoints)
      return Math.max(10, Math.round((amt / 100) * 1.1));
    }
    // Tien mat / Chuyen khoan: nhan du tien + tang them 10% gia tri dang VePoints (1.000d = 1 pt)
    return Math.max(5, Math.round(amt / 1000));
  }

  function settleCompletedOrderPoints() {
    try {
      var orders = JSON.parse(localStorage.getItem('vegoOrders') || '[]');
      if (!Array.isArray(orders) || !orders.length) return;
      var currentUser = null;
      try { currentUser = JSON.parse(localStorage.getItem('vego_current_user') || 'null'); } catch (e) {}
      var username = currentUser && currentUser.username ? currentUser.username : null;
      var changed = false;
      var addedPts = 0;

      for (var i = 0; i < orders.length; i++) {
        var o = orders[i];
        if (!o) continue;
        if (username && o.username && o.username !== username && o.username !== 'guest') continue;
        if (String(o.status || '').toLowerCase() === 'completed' && o.pointsAwarded === false) {
          var pts = Number(o.earnedPoints) || calculateOrderPoints(o.total || o.estimatedValue, o.payoutMethod);
          addedPts += pts;
          o.earnedPoints = pts;
          o.pointsAwarded = true;
          changed = true;
        }
      }

      if (changed) {
        if (addedPts > 0) setPoints(getPoints() + addedPts);
        localStorage.setItem('vegoOrders', JSON.stringify(orders));
      }
    } catch (e) {}
  }

  window.addEventListener('vego:sync', settleCompletedOrderPoints);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', settleCompletedOrderPoints);
  } else {
    settleCompletedOrderPoints();
  }

  window.VegoData = {
    stations: STATIONS,
    showToast: showToast,
    getPoints: getPoints,
    setPoints: setPoints,
    getVouchers: getVouchers,
    addRedeemedVoucher: addRedeemedVoucher,
    calculateOrderPoints: calculateOrderPoints,
    settleCompletedOrderPoints: settleCompletedOrderPoints
  };
})();
