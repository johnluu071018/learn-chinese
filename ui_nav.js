// ===== LEARN CHINESE HSK 1 - UPDATE 1.8 (IOS BOTTOM TAB BAR NAVIGATION) =====
(function () {
  const NAV_TEXT = {
    vi: {
      tabLessons: 'Bài học',
      tabPractice: 'Luyện tập',
      tabGames: 'Trò chơi',
      tabDict: 'Từ điển',
      tabRank: 'Xếp hạng',
      hdrPracticeTitle: '🎯 Khu Luyện Tập 4 Kỹ Năng',
      hdrPracticeSub: 'Luyện viết chữ Hán, nghe đọc giao tiếp hằng ngày và phản xạ nói tiếng Trung.',
      hdrGamesTitle: '🎮 Khu Trò Chơi & Đổi Quà',
      hdrGamesSub: 'Chơi game ôn từ vựng để kiếm thêm sao, mở thẻ K-Pop và đổi phần thưởng thật!',
      hdrDictTitle: '📖 Từ Điển & Sổ Từ Của Bé',
      hdrDictSub: 'Tra nhanh 150 từ HSK 1 (offline) hoặc dịch mọi từ mới bên ngoài để nghe đọc và tập tô.',
      dictTipText: '💡 Mẹo: Mọi từ mới tra online hoặc bấm nghe trong từ điển sẽ tự gom vào "Từ đã tra" để bé học Flashcard và làm trắc nghiệm lại.'
    },
    en: {
      tabLessons: 'Lessons',
      tabPractice: 'Practice',
      tabGames: 'Games',
      tabDict: 'Dict',
      tabRank: 'Rank',
      hdrPracticeTitle: '🎯 4-Skill Practice Hub',
      hdrPracticeSub: 'Practice Hanzi writing, everyday conversations, and speaking reflexes.',
      hdrGamesTitle: '🎮 Arcade & Reward Shop',
      hdrGamesSub: 'Play fun games to earn bonus stars, collect photocards, and redeem real rewards!',
      hdrDictTitle: '📖 Dictionary & Word Bank',
      hdrDictSub: 'Search 150 HSK 1 words offline or translate any new word online to listen and trace.',
      dictTipText: '💡 Tip: New words you translate online are automatically saved in "Searched Words" for flashcard and quiz review.'
    }
  };

  let activeTab = 'lessons'; // 'lessons' | 'practice' | 'games' | 'dict'
  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function nt() {
    return NAV_TEXT[getLang()] || NAV_TEXT.vi;
  }

  function injectNavStyles() {
    if ($id('update-1-8-nav-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-1-8-nav-styles';
    style.textContent = `
      /* Tạo khoảng trống đáy để thanh menu không che mất Màn 15 */
      #view-map {
        padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px)) !important;
      }

      /* Tiêu đề gọn cho từng tab */
      .ios-tab-header {
        display: none;
        background: linear-gradient(135deg, rgba(45, 17, 89, 0.9), rgba(26, 8, 54, 0.94));
        border: 2px solid rgba(0, 240, 255, 0.45);
        border-radius: 20px;
        padding: 14px 16px;
        margin-bottom: 16px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
      }
      .ios-tab-header h2 {
        margin: 0 0 4px;
        font-size: 1.08rem;
        font-weight: 900;
        color: #FFFFFF;
      }
      .ios-tab-header p {
        margin: 0;
        font-size: 0.82rem;
        font-weight: 700;
        color: #D7C7FF;
        line-height: 1.4;
      }
      .ios-dict-tip {
        display: none;
        background: rgba(255, 255, 255, 0.08);
        border: 1.5px dashed rgba(0, 240, 255, 0.45);
        border-radius: 16px;
        padding: 13px 14px;
        margin-top: 4px;
        font-size: 0.82rem;
        font-weight: 700;
        color: #E3D7FF;
        line-height: 1.45;
      }

      /* === TAB 1: BÀI HỌC (15 MÀN) === */
      #view-map.nav-tab-lessons #arcade-hub,
      #view-map.nav-tab-lessons #dict-hub-bar,
      #view-map.nav-tab-lessons #writing-hub-bar,
      #view-map.nav-tab-lessons #dt-hub-bar,
      #view-map.nav-tab-lessons #sp-hub-bar {
        display: none !important;
      }

      /* === TAB 2: LUYỆN TẬP (VIẾT + GIAO TIẾP + SPEAKING) === */
      #view-map.nav-tab-practice #profile-rank-bar,
      #view-map.nav-tab-practice #map-subtitle,
      #view-map.nav-tab-practice #island-list,
      #view-map.nav-tab-practice #arcade-hub,
      #view-map.nav-tab-practice #dict-hub-bar {
        display: none !important;
      }
      #view-map.nav-tab-practice #ios-hdr-practice {
        display: block !important;
      }
      #view-map.nav-tab-practice #writing-hub-bar,
      #view-map.nav-tab-practice #dt-hub-bar,
      #view-map.nav-tab-practice #sp-hub-bar {
        display: block !important;
        margin: 0 0 14px !important;
      }
      #view-map.nav-tab-practice #writing-hub-bar button,
      #view-map.nav-tab-practice #dt-hub-bar button,
      #view-map.nav-tab-practice #sp-hub-bar button {
        padding: 18px 16px !important;
        font-size: 0.98rem !important;
        border-radius: 20px !important;
      }

      /* === TAB 3: TRÒ CHƠI & ĐỔI QUÀ === */
      #view-map.nav-tab-games #profile-rank-bar,
      #view-map.nav-tab-games #map-subtitle,
      #view-map.nav-tab-games #island-list,
      #view-map.nav-tab-games #dict-hub-bar,
      #view-map.nav-tab-games #writing-hub-bar,
      #view-map.nav-tab-games #dt-hub-bar,
      #view-map.nav-tab-games #sp-hub-bar {
        display: none !important;
      }
      #view-map.nav-tab-games #ios-hdr-games {
        display: block !important;
      }
      #view-map.nav-tab-games #arcade-hub {
        display: grid !important;
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 12px !important;
        margin: 0 0 16px !important;
      }
      #view-map.nav-tab-games #arcade-hub button {
        min-height: 112px !important;
        padding: 16px 12px !important;
        border-radius: 20px !important;
        font-size: 0.96rem !important;
      }

      /* === TAB 4: TỪ ĐIỂN === */
      #view-map.nav-tab-dict #profile-rank-bar,
      #view-map.nav-tab-dict #map-subtitle,
      #view-map.nav-tab-dict #island-list,
      #view-map.nav-tab-dict #arcade-hub,
      #view-map.nav-tab-dict #writing-hub-bar,
      #view-map.nav-tab-dict #dt-hub-bar,
      #view-map.nav-tab-dict #sp-hub-bar {
        display: none !important;
      }
      #view-map.nav-tab-dict #ios-hdr-dict,
      #view-map.nav-tab-dict #ios-dict-tip {
        display: block !important;
      }
      #view-map.nav-tab-dict #dict-hub-bar {
        display: grid !important;
        grid-template-columns: 1fr !important;
        gap: 12px !important;
        margin: 0 0 14px !important;
      }
      #view-map.nav-tab-dict #dict-hub-bar button {
        padding: 18px 16px !important;
        font-size: 0.98rem !important;
        border-radius: 20px !important;
      }

      /* === THANH MENU ĐÁY CHUẨN IOS === */
      .ios-bottom-nav {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 30;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        align-items: center;
        background: rgba(24, 9, 52, 0.94);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border-top: 1.5px solid rgba(0, 240, 255, 0.35);
        padding: 8px 6px calc(8px + env(safe-area-inset-bottom, 0px));
        box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.45);
        transition: transform 0.2s ease, opacity 0.2s ease;
      }
      .ios-bottom-nav.ios-nav-hidden {
        transform: translateY(115%);
        opacity: 0;
        pointer-events: none;
      }
      .ios-nav-item {
        border: none;
        background: transparent;
        color: #A99AC9;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 5px 2px;
        border-radius: 14px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.12s ease, color 0.15s ease, background 0.15s ease;
      }
      .ios-nav-item:active {
        transform: scale(0.92);
      }
      .ios-nav-icon {
        font-size: 1.35rem;
        line-height: 1;
      }
      .ios-nav-label {
        font-size: 0.69rem;
        font-weight: 800;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .ios-nav-item.active {
        color: #00F0FF;
        background: rgba(255, 46, 147, 0.2);
      }
      .ios-nav-item.active .ios-nav-label {
        color: #FFFFFF;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureSectionHeaders() {
    const viewMap = $id('view-map');
    if (!viewMap || $id('ios-hdr-practice')) return;

    const firstChild = viewMap.firstChild;

    const hdrPractice = document.createElement('div');
    hdrPractice.id = 'ios-hdr-practice';
    hdrPractice.className = 'ios-tab-header';
    hdrPractice.innerHTML = `<h2 id="ios-hdr-practice-t"></h2><p id="ios-hdr-practice-s"></p>`;

    const hdrGames = document.createElement('div');
    hdrGames.id = 'ios-hdr-games';
    hdrGames.className = 'ios-tab-header';
    hdrGames.innerHTML = `<h2 id="ios-hdr-games-t"></h2><p id="ios-hdr-games-s"></p>`;

    const hdrDict = document.createElement('div');
    hdrDict.id = 'ios-hdr-dict';
    hdrDict.className = 'ios-tab-header';
    hdrDict.innerHTML = `<h2 id="ios-hdr-dict-t"></h2><p id="ios-hdr-dict-s"></p>`;

    viewMap.insertBefore(hdrPractice, firstChild);
    viewMap.insertBefore(hdrGames, firstChild);
    viewMap.insertBefore(hdrDict, firstChild);

    const dictTip = document.createElement('div');
    dictTip.id = 'ios-dict-tip';
    dictTip.className = 'ios-dict-tip';
    viewMap.appendChild(dictTip);
  }

  function ensureBottomNav() {
    if ($id('ios-bottom-nav')) return;
    const nav = document.createElement('nav');
    nav.id = 'ios-bottom-nav';
    nav.className = 'ios-bottom-nav';
    nav.setAttribute('aria-label', 'Main Navigation');

    nav.innerHTML = `
      <button class="ios-nav-item" data-tab="lessons" type="button">
        <span class="ios-nav-icon">🏠</span>
        <span class="ios-nav-label" id="nav-lbl-lessons"></span>
      </button>
      <button class="ios-nav-item" data-tab="practice" type="button">
        <span class="ios-nav-icon">🎯</span>
        <span class="ios-nav-label" id="nav-lbl-practice"></span>
      </button>
      <button class="ios-nav-item" data-tab="games" type="button">
        <span class="ios-nav-icon">🎮</span>
        <span class="ios-nav-label" id="nav-lbl-games"></span>
      </button>
      <button class="ios-nav-item" data-tab="dict" type="button">
        <span class="ios-nav-icon">📖</span>
        <span class="ios-nav-label" id="nav-lbl-dict"></span>
      </button>
      <button class="ios-nav-item" data-tab="rank" type="button">
        <span class="ios-nav-icon">🏆</span>
        <span class="ios-nav-label" id="nav-lbl-rank"></span>
      </button>
    `;

    document.body.appendChild(nav);

    nav.querySelectorAll('.ios-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (tab === 'rank') {
          const rankTrigger = $id('prb-rank-btn');
          if (rankTrigger) rankTrigger.click();
          return;
        }
        setActiveTab(tab);
      });
    });
  }

  function updateNavTexts() {
    const t = nt();
    const map = [
      ['nav-lbl-lessons', t.tabLessons],
      ['nav-lbl-practice', t.tabPractice],
      ['nav-lbl-games', t.tabGames],
      ['nav-lbl-dict', t.tabDict],
      ['nav-lbl-rank', t.tabRank],
      ['ios-hdr-practice-t', t.hdrPracticeTitle],
      ['ios-hdr-practice-s', t.hdrPracticeSub],
      ['ios-hdr-games-t', t.hdrGamesTitle],
      ['ios-hdr-games-s', t.hdrGamesSub],
      ['ios-hdr-dict-t', t.hdrDictTitle],
      ['ios-hdr-dict-s', t.hdrDictSub],
      ['ios-dict-tip', t.dictTipText]
    ];
    map.forEach(([id, text]) => {
      const el = $id(id);
      if (el) el.textContent = text;
    });
  }

  function setActiveTab(tab) {
    activeTab = tab;
    const viewMap = $id('view-map');
    if (viewMap) {
      viewMap.classList.remove('nav-tab-lessons', 'nav-tab-practice', 'nav-tab-games', 'nav-tab-dict');
      viewMap.classList.add(`nav-tab-${tab}`);
    }

    const nav = $id('ios-bottom-nav');
    if (nav) {
      nav.querySelectorAll('.ios-nav-item').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
      });
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncNavVisibility() {
    const nav = $id('ios-bottom-nav');
    const viewMap = $id('view-map');
    if (!nav || !viewMap) return;

    const mapHidden = viewMap.classList.contains('hidden');
    const anyModalOpen = !!document.querySelector('.modal:not(.hidden)');
    const shouldHide = mapHidden || anyModalOpen;

    nav.classList.toggle('ios-nav-hidden', shouldHide);
  }

  function initBottomNavAddon() {
    injectNavStyles();
    ensureSectionHeaders();
    ensureBottomNav();
    updateNavTexts();
    setActiveTab('lessons');
    syncNavVisibility();

    // Tự động ẩn/hiện thanh menu khi chuyển màn hình học hoặc mở/đóng bất kỳ modal nào
    const observer = new MutationObserver((mutations) => {
      const nav = $id('ios-bottom-nav');
      for (const m of mutations) {
        if (m.target === nav) continue;
        syncNavVisibility();
        break;
      }
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true
    });

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(updateNavTexts, 30);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBottomNavAddon);
  } else {
    initBottomNavAddon();
  }
})();
