// ===== LEARN CHINESE HSK 1 - UPDATE 2.1 (PARENT WEEKLY STATS & DIFFICULTY CONTROLS) =====
(function () {
  const PRO_SETTINGS_KEY = 'hsk1_kids_parent_pro_v1';

  const PP_TEXT = {
    vi: {
      panelTitle: '📊 Tổng Quan Tuần & Tùy Chỉnh Học Tập',
      toggleOpen: 'Thu gọn ▲',
      toggleClosed: 'Mở rộng ▼',
      chartTitle: 'Hoạt động 7 ngày gần nhất:',
      statDays: 'Ngày học (7 ngày)',
      statDaysVal: (n) => `${n}/7 ngày`,
      statWords: 'Từ HSK 1 đã học',
      statWrite: 'Viết đủ 6/6 lần',
      statTalk: 'Giao tiếp chuẩn',
      controlsTitle: '🎛️ Tùy chỉnh độ khó cho bé:',
      optWarmup: '🎯 Bật Bài test đầu giờ khi mở app',
      optQuizMic: '🎙️ Bật câu thu âm Micro trong Bài kiểm tra mở màn',
      optToneColor: '🌈 Bật tô màu Pinyin theo 4 thanh điệu',
      optRateLabel: '🗣️ Tốc độ giọng đọc tiếng Trung:',
      rateSlow: '🐢 Chậm (0.7x)',
      rateNormal: '👍 Chuẩn (0.85x)',
      rateFast: '⚡ Tự nhiên (1.0x)',
      dayNames: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
      savedHint: '✓ Mọi thay đổi được lưu và áp dụng ngay lập tức.'
    },
    en: {
      panelTitle: '📊 Weekly Summary & Study Controls',
      toggleOpen: 'Hide ▲',
      toggleClosed: 'Show ▼',
      chartTitle: 'Activity in the last 7 days:',
      statDays: 'Active Days (7d)',
      statDaysVal: (n) => `${n}/7 days`,
      statWords: 'HSK 1 Studied',
      statWrite: 'Traced 6/6',
      statTalk: 'Daily Talk OK',
      controlsTitle: '🎛️ Difficulty & Audio Settings:',
      optWarmup: '🎯 Enable Warm-up Quiz on app launch',
      optQuizMic: '🎙️ Enable Mic questions in Stage Unlock Quiz',
      optToneColor: '🌈 Enable 4-Tone Colored Pinyin',
      optRateLabel: '🗣️ Chinese Voice Speed:',
      rateSlow: '🐢 Slow (0.7x)',
      rateNormal: '👍 Normal (0.85x)',
      rateFast: '⚡ Natural (1.0x)',
      dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      savedHint: '✓ Changes save and apply immediately.'
    }
  };

  let settings = loadSettings();
  let panelExpanded = true;
  let wasParentVisible = false;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function pt() {
    return PP_TEXT[getLang()] || PP_TEXT.vi;
  }

  function loadSettings() {
    const defaults = {
      enableWarmup: true,
      enableQuizMic: true,
      enableToneColors: true,
      zhSpeechRate: 0.84
    };
    try {
      const raw = localStorage.getItem(PRO_SETTINGS_KEY);
      if (!raw) return defaults;
      const p = JSON.parse(raw);
      return {
        enableWarmup: p.enableWarmup !== false,
        enableQuizMic: p.enableQuizMic !== false,
        enableToneColors: p.enableToneColors !== false,
        zhSpeechRate: [0.68, 0.84, 1.0].includes(Number(p.zhSpeechRate)) ? Number(p.zhSpeechRate) : 0.84
      };
    } catch (e) {
      return defaults;
    }
  }

  function saveSettings() {
    localStorage.setItem(PRO_SETTINGS_KEY, JSON.stringify(settings));
    applyGlobalSettings();
  }

  // ===== ÁP DỤNG TÙY CHỈNH TOÀN APP =====
  function wrapSpeechRateOnce() {
    if (!('speechSynthesis' in window)) return;
    if (window.speechSynthesis.__u21RateWrapped) return;
    try {
      const proto = Object.getPrototypeOf(window.speechSynthesis);
      const origSpeak = (proto && proto.speak) || window.speechSynthesis.speak;
      if (typeof origSpeak !== 'function') return;

      const wrapped = function (utterance) {
        if (utterance && utterance.lang && utterance.lang.toLowerCase().startsWith('zh')) {
          // Không ghi đè nút 🐢 Nghe chậm riêng biệt (rate <= 0.6)
          if (typeof utterance.rate !== 'number' || utterance.rate > 0.6) {
            utterance.rate = settings.zhSpeechRate || 0.84;
          }
        }
        return origSpeak.call(window.speechSynthesis, utterance);
      };

      window.speechSynthesis.speak = wrapped;
      window.speechSynthesis.__u21RateWrapped = true;
    } catch (e) {}
  }

  function applyGlobalSettings() {
    document.body.classList.toggle('ppro-no-tone-colors', !settings.enableToneColors);
    enforceLiveBehaviors();
  }

  function enforceLiveBehaviors() {
    // 1. Nếu Bố Mẹ tắt Bài test đầu giờ -> tự đóng khung bài test ngay khi xuất hiện
    if (!settings.enableWarmup) {
      const startup = $id('modal-startup-quiz');
      if (startup && !startup.classList.contains('hidden')) {
        startup.classList.add('hidden');
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      }
    }

    // 2. Nếu Bố Mẹ tắt Micro trong bài kiểm tra mở màn -> tự đổi câu nói sang câu chọn đáp án
    if (!settings.enableQuizMic) {
      const aqRoot = $id('adv-quiz-root');
      const fallbackBtn = $id('aq-btn-fallback');
      if (aqRoot && fallbackBtn && !fallbackBtn.dataset.pproSwitched) {
        fallbackBtn.dataset.pproSwitched = '1';
        setTimeout(() => {
          if ($id('aq-btn-fallback')) $id('aq-btn-fallback').click();
        }, 30);
      }
    }
  }

  // ===== TÍNH THỐNG KÊ 7 NGÀY GẦN NHẤT =====
  function getDayKeyFromDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function gatherWeeklyStats() {
    const now = new Date();
    const days = [];
    const dayCounts = {};

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = getDayKeyFromDate(d);
      dayCounts[key] = 0;
      days.push({
        key,
        label: pt().dayNames[d.getDay()],
        isToday: i === 0
      });
    }

    let learnedWords = 0;
    try {
      const raw = localStorage.getItem('hsk1_kids_pwa_v1');
      if (raw) {
        const main = JSON.parse(raw);
        if (Array.isArray(main.studyLogs)) {
          main.studyLogs.forEach((log) => {
            if (!log || !log.timestamp) return;
            const k = getDayKeyFromDate(new Date(log.timestamp));
            if (dayCounts[k] !== undefined) dayCounts[k] += 1;
          });
        }
        const set = new Set();
        if (main.islandsProgress && typeof main.islandsProgress === 'object') {
          Object.values(main.islandsProgress).forEach((p) => {
            if (p && Array.isArray(p.learnedIds)) p.learnedIds.forEach((id) => set.add(id));
          });
        }
        learnedWords = set.size;
      }
    } catch (e) {}

    let writeMastered = 0;
    try {
      const raw = localStorage.getItem('hsk1_kids_writing_v1');
      if (raw) {
        const w = JSON.parse(raw);
        if (w.reps && typeof w.reps === 'object') {
          writeMastered = Object.values(w.reps).filter((n) => Number(n) >= 6).length;
        } else if (w.mastered && typeof w.mastered === 'object') {
          writeMastered = Object.keys(w.mastered).length;
        }
        if (w.mastered && typeof w.mastered === 'object') {
          Object.values(w.mastered).forEach((ts) => {
            const k = getDayKeyFromDate(new Date(ts));
            if (dayCounts[k] !== undefined) dayCounts[k] += 1;
          });
        }
      }
    } catch (e) {}

    let talkMastered = 0;
    try {
      const raw = localStorage.getItem('hsk1_kids_daily_talk_v1');
      if (raw) {
        const dt = JSON.parse(raw);
        if (dt.spoken && typeof dt.spoken === 'object') {
          talkMastered = Object.keys(dt.spoken).length;
          Object.values(dt.spoken).forEach((ts) => {
            const k = getDayKeyFromDate(new Date(ts));
            if (dayCounts[k] !== undefined) dayCounts[k] += 1;
          });
        }
      }
    } catch (e) {}

    const activeDays = days.filter((d) => dayCounts[d.key] > 0).length;
    const maxCount = Math.max(1, ...days.map((d) => dayCounts[d.key]));

    return {
      days: days.map((d) => ({ ...d, count: dayCounts[d.key] })),
      activeDays,
      maxCount,
      learnedWords,
      writeMastered,
      talkMastered
    };
  }

  // ===== CHÈN CSS =====
  function injectParentProStyles() {
    if ($id('update-2-1-ppro-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-2-1-ppro-styles';
    style.textContent = `
      /* Khi tắt Pinyin 4 màu */
      body.ppro-no-tone-colors .py-t1,
      body.ppro-no-tone-colors .py-t2,
      body.ppro-no-tone-colors .py-t3,
      body.ppro-no-tone-colors .py-t4,
      body.ppro-no-tone-colors .py-t5 {
        color: #C4126B !important;
      }
      body.ppro-no-tone-colors #u2-tone-legend {
        display: none !important;
      }

      /* Panel Thống kê & Cài đặt trong Góc Bố Mẹ */
      .ppro-panel {
        background: #FAF7FF;
        border: 2px solid #DFCEF7;
        border-radius: 16px;
        padding: 11px 12px;
        margin-bottom: 12px;
      }
      .ppro-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        cursor: pointer;
      }
      .ppro-title {
        font-size: 0.9rem;
        font-weight: 900;
        color: #1E1038;
      }
      .ppro-toggle-btn {
        border: 1.5px solid #DFCEF7;
        background: #FFFFFF;
        color: #7B2CBF;
        font-size: 0.74rem;
        font-weight: 900;
        padding: 4px 9px;
        border-radius: 999px;
        cursor: pointer;
      }
      .ppro-body {
        margin-top: 10px;
      }
      .ppro-stats-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 7px;
        margin-bottom: 10px;
      }
      .ppro-stat-box {
        background: #FFFFFF;
        border: 1.5px solid #E5D6FA;
        border-radius: 12px;
        padding: 8px 9px;
        text-align: center;
      }
      .ppro-stat-val {
        font-size: 1.05rem;
        font-weight: 900;
        color: #C4126B;
      }
      .ppro-stat-lbl {
        font-size: 0.72rem;
        font-weight: 800;
        color: #5A467A;
        margin-top: 2px;
      }

      /* Biểu đồ cột mini 7 ngày */
      .ppro-chart-title {
        font-size: 0.78rem;
        font-weight: 900;
        color: #5A467A;
        margin-bottom: 6px;
      }
      .ppro-chart {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 6px;
        align-items: end;
        background: #FFFFFF;
        border: 1.5px solid #E5D6FA;
        border-radius: 12px;
        padding: 10px 8px 8px;
        margin-bottom: 12px;
      }
      .ppro-bar-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      .ppro-bar-track {
        width: 100%;
        max-width: 24px;
        height: 46px;
        background: #F2EAFF;
        border-radius: 8px;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
      }
      .ppro-bar-fill {
        width: 100%;
        border-radius: 8px;
        background: linear-gradient(180deg, #00C853, #00B4D8);
        transition: height 0.25s ease;
      }
      .ppro-bar-col.today .ppro-bar-fill {
        background: linear-gradient(180deg, #FF2E93, #9B5DE5);
      }
      .ppro-bar-lbl {
        font-size: 0.7rem;
        font-weight: 800;
        color: #6B5A8E;
      }
      .ppro-bar-col.today .ppro-bar-lbl {
        color: #C4126B;
        font-weight: 900;
      }

      /* Khối Tùy chỉnh độ khó */
      .ppro-ctrl-title {
        font-size: 0.82rem;
        font-weight: 900;
        color: #1E1038;
        margin-bottom: 7px;
      }
      .ppro-switch-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        background: #FFFFFF;
        border: 1.5px solid #E5D6FA;
        border-radius: 11px;
        padding: 8px 10px;
        margin-bottom: 6px;
        cursor: pointer;
        font-size: 0.8rem;
        font-weight: 800;
        color: #463269;
      }
      .ppro-switch-row input {
        width: 18px;
        height: 18px;
        accent-color: #FF2E93;
        flex-shrink: 0;
      }
      .ppro-rate-label {
        font-size: 0.8rem;
        font-weight: 800;
        color: #463269;
        margin: 8px 0 5px;
      }
      .ppro-rate-group {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        margin-bottom: 6px;
      }
      .ppro-rate-btn {
        border: 1.5px solid #DFCEF7;
        background: #FFFFFF;
        color: #5A467A;
        font-size: 0.75rem;
        font-weight: 800;
        padding: 8px 4px;
        border-radius: 10px;
        cursor: pointer;
      }
      .ppro-rate-btn.active {
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        border-color: transparent;
        color: #FFFFFF;
      }
      .ppro-saved-hint {
        font-size: 0.72rem;
        font-weight: 800;
        color: #008A45;
        text-align: center;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureParentProPanel() {
    const parentControls = $id('parent-controls');
    if (!parentControls) return;

    let panel = $id('ppro-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'ppro-panel';
      panel.className = 'ppro-panel';

      const csBar = $id('cs-parent-bar');
      if (csBar && csBar.parentNode === parentControls) {
        parentControls.insertBefore(panel, csBar.nextSibling);
      } else {
        parentControls.insertBefore(panel, parentControls.firstChild);
      }
    }

    renderParentProPanel();
  }

  function renderParentProPanel() {
    const panel = $id('ppro-panel');
    if (!panel) return;

    const st = gatherWeeklyStats();
    const barsHtml = st.days.map((d) => {
      const hPct = d.count > 0 ? Math.max(22, Math.round((d.count / st.maxCount) * 100)) : 0;
      return `
        <div class="ppro-bar-col${d.isToday ? ' today' : ''}" title="${d.count}">
          <div class="ppro-bar-track">
            <div class="ppro-bar-fill" style="height:${hPct}%"></div>
          </div>
          <span class="ppro-bar-lbl">${d.label}</span>
        </div>
      `;
    }).join('');

    panel.innerHTML = `
      <div id="ppro-header" class="ppro-header">
        <span class="ppro-title">${pt().panelTitle}</span>
        <button id="ppro-toggle" class="ppro-toggle-btn" type="button">${panelExpanded ? pt().toggleOpen : pt().toggleClosed}</button>
      </div>
      <div id="ppro-body" class="ppro-body${panelExpanded ? '' : ' hidden'}">
        <div class="ppro-stats-grid">
          <div class="ppro-stat-box">
            <div class="ppro-stat-val">🔥 ${pt().statDaysVal(st.activeDays)}</div>
            <div class="ppro-stat-lbl">${pt().statDays}</div>
          </div>
          <div class="ppro-stat-box">
            <div class="ppro-stat-val">📖 ${st.learnedWords}/150</div>
            <div class="ppro-stat-lbl">${pt().statWords}</div>
          </div>
          <div class="ppro-stat-box">
            <div class="ppro-stat-val">✍️ ${st.writeMastered}</div>
            <div class="ppro-stat-lbl">${pt().statWrite}</div>
          </div>
          <div class="ppro-stat-box">
            <div class="ppro-stat-val">🗣️ ${st.talkMastered}/110</div>
            <div class="ppro-stat-lbl">${pt().statTalk}</div>
          </div>
        </div>

        <div class="ppro-chart-title">${pt().chartTitle}</div>
        <div class="ppro-chart">${barsHtml}</div>

        <div class="ppro-ctrl-title">${pt().controlsTitle}</div>
        <label class="ppro-switch-row">
          <span>${pt().optWarmup}</span>
          <input id="ppro-chk-warmup" type="checkbox" ${settings.enableWarmup ? 'checked' : ''} />
        </label>
        <label class="ppro-switch-row">
          <span>${pt().optQuizMic}</span>
          <input id="ppro-chk-mic" type="checkbox" ${settings.enableQuizMic ? 'checked' : ''} />
        </label>
        <label class="ppro-switch-row">
          <span>${pt().optToneColor}</span>
          <input id="ppro-chk-tone" type="checkbox" ${settings.enableToneColors ? 'checked' : ''} />
        </label>

        <div class="ppro-rate-label">${pt().optRateLabel}</div>
        <div class="ppro-rate-group">
          <button class="ppro-rate-btn${settings.zhSpeechRate === 0.68 ? ' active' : ''}" data-rate="0.68" type="button">${pt().rateSlow}</button>
          <button class="ppro-rate-btn${settings.zhSpeechRate === 0.84 ? ' active' : ''}" data-rate="0.84" type="button">${pt().rateNormal}</button>
          <button class="ppro-rate-btn${settings.zhSpeechRate === 1.0 ? ' active' : ''}" data-rate="1.0" type="button">${pt().rateFast}</button>
        </div>
        <div class="ppro-saved-hint">${pt().savedHint}</div>
      </div>
    `;

    $id('ppro-header').addEventListener('click', () => {
      panelExpanded = !panelExpanded;
      renderParentProPanel();
    });

    $id('ppro-chk-warmup').addEventListener('change', (e) => {
      settings.enableWarmup = !!e.target.checked;
      saveSettings();
    });
    $id('ppro-chk-mic').addEventListener('change', (e) => {
      settings.enableQuizMic = !!e.target.checked;
      saveSettings();
    });
    $id('ppro-chk-tone').addEventListener('change', (e) => {
      settings.enableToneColors = !!e.target.checked;
      saveSettings();
    });

    panel.querySelectorAll('.ppro-rate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        settings.zhSpeechRate = Number(btn.dataset.rate) || 0.84;
        saveSettings();
        renderParentProPanel();
      });
    });
  }

  function checkParentModalOpened() {
    const modal = $id('modal-parent');
    const controls = $id('parent-controls');
    const isNowVisible = !!(
      modal && !modal.classList.contains('hidden') &&
      controls && !controls.classList.contains('hidden')
    );

    if (isNowVisible && !wasParentVisible) {
      ensureParentProPanel();
    }
    wasParentVisible = isNowVisible;
  }

  function initParentProAddon() {
    injectParentProStyles();
    wrapSpeechRateOnce();
    applyGlobalSettings();

    const obs = new MutationObserver(() => {
      enforceLiveBehaviors();
      checkParentModalOpened();
    });

    obs.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true
    });

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          if (wasParentVisible) renderParentProPanel();
        }, 35);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParentProAddon);
  } else {
    initParentProAddon();
  }
})();
