/* =====================================================================
   KHU VỰC CHỈNH SỬA TÊN & NỘI DUNG THIỆP
   Chỉ cần sửa chữ trong cặp dấu nháy đơn '...' bên dưới,
   cả Trang 1 và Trang 2 sẽ tự động cập nhật đồng bộ!
   ===================================================================== */
const THONG_TIN_THIEP = {
  // --- Tên 2 người ---
  tenNguoiThuNhat: 'Thanh Trúc',
  tenNguoiThuHai:  'Jung Hae In',

  // --- Ngày cưới ---
  ngay: '01',
  thang: '01',
  namDayDu: '2027',    // Trang 1 tự hiển thị: "08 tháng 08, 2026"
  namRutGon: '27',     // Trang 2 góc phải tự hiển thị: 08 / 08 / 26

  // --- Nút mở thiệp Trang 1 ---
  nutMoThiep: 'TAP TO OPEN',

  // --- Chữ Trang 2 ---
  tieuDeNhoTrang2: 'The wedding of',
  dongKinhMoi:     'TRÂN TRỌNG KÍNH MỜI:',
  tenKhachMoi:     'Người tình cũ', // Để trống '' sẽ hiện dòng kẻ trống giống mẫu; hoặc điền tên khách mời vào đây
  loiMoiDong1:     'ĐẾN DỰ BỮA CƠM THÂN MẬT CHUNG VUI',
  loiMoiDong2:     'CÙNG GIA ĐÌNH CHÚNG TÔI',

  // --- Phần thông tin tiệc cưới phía dưới (đổi true -> false nếu muốn ẩn đi) ---
  hienThongTinTiec: true,
  gioVaNgayTiec:    '11:00 | Thứ Sáu, 01.01.2027',
  ngayAmLich:       '(Nhằm ngày 26 tháng 11 năm Bính Ngọ)',
  tenDiaDiem:       'Trung Tâm Tiệc Cưới Capella Parkview',
  diaChi:           '3 Đặng Văn Sâm, Phường Đức Nhuận, TP. Hồ Chí Minh',
  loiCamOn:         'Sự hiện diện của Quý vị là niềm vinh hạnh lớn cho gia đình chúng tôi!'
};

/* ==================== KHÔNG CẦN SỬA CODE PHÍA DƯỚI ==================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Tự dò đuôi ảnh cưới (.png / .jpg / .jpeg / .webp)
  const exts = ['.png', '.jpg', '.jpeg', '.webp'];
  document.querySelectorAll('img.auto-img').forEach((img) => {
    const base = img.getAttribute('data-base');
    if (!base) return;
    let idx = 0;
    img.addEventListener('error', () => {
      idx += 1;
      if (idx < exts.length) {
        img.src = base + exts[idx];
      }
    });
  });

  // 2. Đồng bộ tên & nội dung cho cả 2 trang
  const cfg = THONG_TIN_THIEP;
  document.title = `${cfg.tenNguoiThuNhat} & ${cfg.tenNguoiThuHai} — Thiệp Cưới`;

  document.getElementById('p1-name-1').textContent = cfg.tenNguoiThuNhat;
  document.getElementById('p1-name-2').textContent = cfg.tenNguoiThuHai;
  document.getElementById('p1-date').textContent = `${cfg.ngay} tháng ${cfg.thang}, ${cfg.namDayDu}`;
  document.getElementById('tap-to-open').textContent = cfg.nutMoThiep;

  document.getElementById('p2-wedding-of').textContent = cfg.tieuDeNhoTrang2;
  document.getElementById('p2-name-1').textContent = cfg.tenNguoiThuNhat.toUpperCase();
  document.getElementById('p2-name-2').textContent = cfg.tenNguoiThuHai.toUpperCase();
  document.getElementById('p2-day').textContent = cfg.ngay;
  document.getElementById('p2-month').textContent = cfg.thang;
  document.getElementById('p2-year').textContent = cfg.namRutGon;

  document.getElementById('p2-invite-heading').textContent = cfg.dongKinhMoi;
  document.getElementById('p2-guest-name').textContent = cfg.tenKhachMoi;
  document.getElementById('p2-invite-subtext').innerHTML = `${cfg.loiMoiDong1}<br />${cfg.loiMoiDong2}`;

  const eventBlock = document.getElementById('p2-event-details');
  if (cfg.hienThongTinTiec) {
    document.getElementById('p2-time-main').textContent = cfg.gioVaNgayTiec;
    document.getElementById('p2-time-lunar').textContent = cfg.ngayAmLich;
    document.getElementById('p2-venue-name').textContent = cfg.tenDiaDiem;
    document.getElementById('p2-venue-address').textContent = cfg.diaChi;
    document.getElementById('p2-closing-wish').textContent = cfg.loiCamOn;
  } else {
    eventBlock.style.display = 'none';
  }

  // 3. Nhạc nền tự phát liên tục
  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');
  const iconOn = document.getElementById('icon-sound-on');
  const iconOff = document.getElementById('icon-sound-off');

  let isMusicPlaying = false;
  let userMuted = false;

  function updateMusicIcon() {
    iconOn.style.display = isMusicPlaying ? 'block' : 'none';
    iconOff.style.display = isMusicPlaying ? 'none' : 'block';
  }

  function tryAutoPlay() {
    if (userMuted || isMusicPlaying) return;
    bgMusic.volume = 0.85;
    bgMusic.muted = false;

    const promise = bgMusic.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          isMusicPlaying = true;
          updateMusicIcon();
          removeUnlockListeners();
        })
        .catch(() => {
          isMusicPlaying = false;
          updateMusicIcon();
        });
    }
  }

  tryAutoPlay();
  bgMusic.addEventListener('canplaythrough', tryAutoPlay, { once: true });
  window.addEventListener('load', tryAutoPlay, { once: true });
  document.addEventListener('WeixinJSBridgeReady', tryAutoPlay, false);

  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'mousemove', 'keydown', 'scroll'];
  function unlockHandler() {
    if (!isMusicPlaying && !userMuted) {
      tryAutoPlay();
    }
  }
  function removeUnlockListeners() {
    unlockEvents.forEach((evt) => window.removeEventListener(evt, unlockHandler));
  }
  unlockEvents.forEach((evt) => window.addEventListener(evt, unlockHandler, { passive: true }));

  musicToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isMusicPlaying) {
      bgMusic.pause();
      isMusicPlaying = false;
      userMuted = true;
    } else {
      userMuted = false;
      tryAutoPlay();
    }
    updateMusicIcon();
  });

  // 4. Chuyển từ Trang 1 sang Trang 2 & mở 2 cánh màn hoa tulip
  const page1 = document.getElementById('page-1');
  const page2 = document.getElementById('page-2');
  const openCardArea = document.getElementById('open-card-area');
  const revealStage = document.querySelector('.reveal-stage');
  const waxSeal = document.getElementById('wax-seal');

  let hasOpenedPage2 = false;
  let hasOpenedCurtain = false;

  function openFloralCurtain() {
    if (hasOpenedCurtain) return;
    hasOpenedCurtain = true;
    revealStage.classList.add('opened');
  }

  openCardArea.addEventListener('click', () => {
    if (hasOpenedPage2) return;
    hasOpenedPage2 = true;

    if (!userMuted && !isMusicPlaying) {
      tryAutoPlay();
    }

    page1.classList.add('leaving');

    setTimeout(() => {
      page1.classList.remove('active');
      page2.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'instant' });

      setTimeout(openFloralCurtain, 850);
    }, 600);
  });

  waxSeal.addEventListener('click', openFloralCurtain);
});