// ===== LEARN CHINESE HSK 1-2 - UPDATE 1.9.4 (FULL CLOUD SYNC: HSK 1 + HSK 2 PRACTICE/EXAM + 100 LIFE TOPICS) =====
(function () {
  const FIREBASE_DB_URL = 'https://learn-chinese-12950-default-rtdb.asia-southeast1.firebasedatabase.app';
  const SYNC_META_KEY = 'hsk1_kids_sync_meta_v1';

  const SYNC_KEYS = [
    'hsk1_kids_pwa_v1',
    'hsk1_kids_dict_v1',
    'hsk1_kids_profile_v1',
    'hsk1_kids_writing_v1',
    'hsk1_kids_daily_talk_v1',
    'hsk1_kids_speaking_practice_v1',
    'hsk1_kids_review10_v1',
    'hsk1_kids_exam_v1',
    'hsk1_kids_daily_quests_v1',
    'hsk1_kids_parent_pro_v1',
    'hsk1_kids_podcast_v1',
    'hsk_level_gate_v1',
    'hsk2_kids_lessons_v1',
    'hsk_life_topics_v1',
    'hsk2_kids_practice_v1',
    'hsk2_kids_exam_v1'
  ];

  const CS_TEXT = {
    vi: {
      parentBarTitle: '☁️ Sao lưu & Đồng bộ sang máy khác',
      parentBarSubLinked: (code, time) => `Mã: ${code} • Lưu lần cuối: ${time}`,
      parentBarSubNone: 'Chưa liên kết mã — bấm để bảo vệ sao, HSK 1–2 & 100 Chủ đề',
      parentBarBtn: 'Mở ☁️',
      modalTitle: '☁️ Sao Lưu & Đồng Bộ Đám Mây',
      modalSub: 'Dùng chung 1 Mã Gia Đình để giữ an toàn toàn bộ sao, tiến độ HSK 1 & HSK 2 (bài học, 6 khu Practice, đề thi thử), 100 Chủ đề giao tiếp, từ đã tra & chuyển dữ liệu sang iPhone/iPad khác.',
      codeLabel: 'Mã Gia Đình của bạn (từ 6 ký tự, không dấu):',
      codePh: 'VD: BONG-2026 hoặc KEN0710',
      genCodeBtn: '🎲 Tạo mã ngẫu nhiên',
      copyCodeBtn: '📋 Chép mã',
      copiedToast: '✓ Đã sao chép Mã Gia Đình!',
      btnBackup: '⬆️ Sao lưu máy này lên Mây',
      btnRestore: '⬇️ Tải dữ liệu từ Mây về máy này',
      autoSyncLabel: '🔄 Tự động sao lưu ngầm khi kiếm thêm sao hoặc tiến độ thay đổi',
      localSummaryTitle: '📱 Dữ liệu hiện tại trên máy này:',
      summaryLine: (s) => {
        const parts = [];
        if (s.name) parts.push(`Bé ${s.name}`);
        parts.push(`⭐ ${s.stars} sao`);
        parts.push(`HSK 1: ${s.unlocked}/15 màn (${s.words} từ)`);
        if (s.dictCount > 0) parts.push(`${s.dictCount} từ đã tra`);
        if (s.examPassed > 0) parts.push(`Đậu ${s.examPassed}/5 đề HSK 1`);
        if (s.hsk2Words > 0 || s.hsk2Unlocked > 1 || s.hsk2ExamPassed > 0) {
          parts.push(`HSK 2: ${s.hsk2Unlocked}/15 màn (${s.hsk2Words} từ)${s.hsk2ExamPassed > 0 ? `, đậu ${s.hsk2ExamPassed}/5 đề` : ''}`);
        }
        if (s.topicsSpoken > 0) parts.push(`Topics: ${s.topicsSpoken} câu chuẩn`);
        return parts.join(' • ');
      },
      lastSyncNever: 'Chưa từng sao lưu',
      lastSyncAt: (t) => `☁️ Đã đồng bộ gần nhất: ${t}`,
      errInvalidCode: 'Mã Gia Đình cần có từ 6–32 ký tự (chỉ dùng chữ cái A–Z, số 0–9 và dấu gạch ngang).',
      statusWorking: '⏳ Đang kết nối máy chủ Firebase...',
      backupSuccess: (code) => `🎉 Đã sao lưu toàn bộ dữ liệu thành công với mã "${code}"!`,
      backupErr: '❌ Không thể sao lưu lúc này. Hãy kiểm tra mạng Wi-Fi/4G và mục Rules trên Firebase!',
      warnEmptyOverwrite: (cloudInfo) =>
        `⚠️ CẢNH BÁO: Máy này hiện chưa có tiến độ học, nhưng trên Mây đã có bản sao lưu:\n\n${cloudInfo}\n\nBạn có chắc chắn muốn GHI ĐÈ dữ liệu trống lên Mây không? (Nếu muốn lấy dữ liệu cũ về máy này, hãy bấm Hủy rồi chọn nút "⬇️ Tải dữ liệu từ Mây về máy này").`,
      restoreNotFound: (code) => `Không tìm thấy bản sao lưu nào với mã "${code}". Kiểm tra lại chính tả mã nhé!`,
      restoreErr: '❌ Không thể tải dữ liệu lúc này. Vui lòng kiểm tra kết nối mạng!',
      restoreConfirm: (code, info, timeStr) =>
        `Tìm thấy bản sao lưu của mã "${code}":\n\n${info}\nThời gian lưu: ${timeStr}\n\nTải bản này về sẽ thay thế dữ liệu hiện tại trên máy này và tải lại app. Tiếp tục?`,
      restoreSuccess: '✅ Khôi phục thành công! Đang tải lại app...',
      unlinkBtn: '🔌 Ngắt liên kết mã trên máy này',
      unlinkConfirm: 'Ngắt liên kết mã tự động trên máy này? (Dữ liệu đã lưu trên Mây và trên máy vẫn giữ nguyên)'
    },
    en: {
      parentBarTitle: '☁️ Cloud Backup & Device Sync',
      parentBarSubLinked: (code, time) => `Code: ${code} • Last saved: ${time}`,
      parentBarSubNone: 'Not linked yet — protect HSK 1–2 & 100 Topics progress across devices',
      parentBarBtn: 'Open ☁️',
      modalTitle: '☁️ Cloud Backup & Sync',
      modalSub: 'Use one Family Code to safely back up stars, HSK 1 & HSK 2 progress (lessons, 6 Practice hubs, mock exams), 100 Real-Life Topics, dictionary & transfer data to another iPhone/iPad.',
      codeLabel: 'Your Family Code (6+ letters/numbers):',
      codePh: 'e.g. LILY-2026 or LEO0710',
      genCodeBtn: '🎲 Random Code',
      copyCodeBtn: '📋 Copy',
      copiedToast: '✓ Family Code copied!',
      btnBackup: '⬆️ Back Up This Device to Cloud',
      btnRestore: '⬇️ Restore From Cloud to This Device',
      autoSyncLabel: '🔄 Auto-backup quietly when stars or progress change',
      localSummaryTitle: '📱 Current data on this device:',
      summaryLine: (s) => {
        const parts = [];
        if (s.name) parts.push(s.name);
        parts.push(`⭐ ${s.stars} stars`);
        parts.push(`HSK 1: ${s.unlocked}/15 stages (${s.words} words)`);
        if (s.dictCount > 0) parts.push(`${s.dictCount} searched`);
        if (s.examPassed > 0) parts.push(`Passed ${s.examPassed}/5 HSK 1 exams`);
        if (s.hsk2Words > 0 || s.hsk2Unlocked > 1 || s.hsk2ExamPassed > 0) {
          parts.push(`HSK 2: ${s.hsk2Unlocked}/15 stages (${s.hsk2Words} words)${s.hsk2ExamPassed > 0 ? `, ${s.hsk2ExamPassed}/5 exams` : ''}`);
        }
        if (s.topicsSpoken > 0) parts.push(`Topics: ${s.topicsSpoken} mastered`);
        return parts.join(' • ');
      },
      lastSyncNever: 'Never backed up',
      lastSyncAt: (t) => `☁️ Last synced: ${t}`,
      errInvalidCode: 'Family Code must be 6–32 characters (letters A–Z, numbers 0–9, and hyphens only).',
      statusWorking: '⏳ Connecting to Firebase...',
      backupSuccess: (code) => `🎉 All progress backed up safely under code "${code}"!`,
      backupErr: '❌ Backup failed. Please check internet connection and Firebase Rules!',
      warnEmptyOverwrite: (cloudInfo) =>
        `⚠️ WARNING: This device has no progress yet, while the Cloud already has:\n\n${cloudInfo}\n\nOverwrite the cloud backup anyway? (To download your saved progress instead, tap Cancel and press "Restore From Cloud").`,
      restoreNotFound: (code) => `No backup found for code "${code}". Please double-check the code!`,
      restoreErr: '❌ Could not load cloud backup. Please check your internet connection!',
      restoreConfirm: (code, info, timeStr) =>
        `Cloud backup found for "${code}":\n\n${info}\nSaved at: ${timeStr}\n\nRestoring will replace local progress on this device and reload the app. Continue?`,
      restoreSuccess: '✅ Restored successfully! Reloading app...',
      unlinkBtn: '🔌 Unlink code on this device',
      unlinkConfirm: 'Unlink auto-sync code on this device? (Cloud backup and local progress will remain intact)'
    }
  };

  let syncMeta = loadSyncMeta();
  let isBusy = false;

  const $id = (id) => document.getElementById(id);

  function setTextIfChanged(el, val) {
    if (el && el.textContent !== val) el.textContent = val;
  }

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function ct() {
    return CS_TEXT[getLang()] || CS_TEXT.vi;
  }

  function loadSyncMeta() {
    try {
      const raw = localStorage.getItem(SYNC_META_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          code: typeof parsed.code === 'string' ? parsed.code : '',
          autoSync: parsed.autoSync !== false,
          lastSyncedAt: Number(parsed.lastSyncedAt) || null,
          lastHash: typeof parsed.lastHash === 'string' ? parsed.lastHash : ''
        };
      }
    } catch (e) {}
    return { code: '', autoSync: true, lastSyncedAt: null, lastHash: '' };
  }

  function saveSyncMeta() {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify(syncMeta));
    updateParentSyncBanner();
  }

  function sanitizeCode(raw) {
    return String(raw || '')
      .toUpperCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/Đ/g, 'D')
      .replace(/[^A-Z0-9_-]/g, '')
      .slice(0, 32);
  }

  function generateRandomCode() {
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const digits = '23456789';
    let p1 = '';
    let p2 = '';
    for (let i = 0; i < 3; i++) p1 += letters[Math.floor(Math.random() * letters.length)];
    for (let i = 0; i < 4; i++) p2 += digits[Math.floor(Math.random() * digits.length)];
    return `${p1}-${p2}`;
  }

  function formatDateTime(ts) {
    if (!ts) return ct().lastSyncNever;
    try {
      return new Date(ts).toLocaleString(getLang() === 'en' ? 'en-US' : 'vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (e) {
      return new Date(ts).toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function collectAllLocalData() {
    const bundleObj = {};
    SYNC_KEYS.forEach((k) => {
      const val = localStorage.getItem(k);
      if (val !== null) bundleObj[k] = val;
    });
    return bundleObj;
  }

  function computeSimpleHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36) + '_' + str.length;
  }

  function extractSummaryFromBundleObj(bundleObj) {
    let name = '';
    let stars = 0;
    let unlocked = 1;
    let words = 0;
    let dictCount = 0;
    let examPassed = 0;
    let hsk2Unlocked = 1;
    let hsk2Words = 0;
    let hsk2ExamPassed = 0;
    let hsk2PracticeItems = 0;
    let topicsSpoken = 0;

    try {
      if (bundleObj.hsk1_kids_pwa_v1) {
        const main = JSON.parse(bundleObj.hsk1_kids_pwa_v1);
        stars = Number(main.totalStars) || 0;
        unlocked = Array.isArray(main.unlockedIslands) ? main.unlockedIslands.length : 1;
        const learnedSet = new Set();
        if (main.islandsProgress && typeof main.islandsProgress === 'object') {
          Object.values(main.islandsProgress).forEach((p) => {
            if (p && Array.isArray(p.learnedIds)) p.learnedIds.forEach((id) => learnedSet.add(id));
          });
        }
        words = learnedSet.size;
      }
    } catch (e) {}

    try {
      if (bundleObj.hsk1_kids_profile_v1) {
        const prof = JSON.parse(bundleObj.hsk1_kids_profile_v1);
        if (prof && prof.name) name = prof.name;
      }
    } catch (e) {}

    try {
      if (bundleObj.hsk1_kids_dict_v1) {
        const arr = JSON.parse(bundleObj.hsk1_kids_dict_v1);
        if (Array.isArray(arr)) dictCount = arr.length;
      }
    } catch (e) {}

    try {
      if (bundleObj.hsk1_kids_exam_v1) {
        const ex = JSON.parse(bundleObj.hsk1_kids_exam_v1);
        if (ex && ex.results && typeof ex.results === 'object') {
          examPassed = Object.values(ex.results).filter((r) => r && r.passed).length;
        }
      }
    } catch (e) {}

    try {
      if (bundleObj.hsk2_kids_lessons_v1) {
        const h2 = JSON.parse(bundleObj.hsk2_kids_lessons_v1);
        hsk2Unlocked = Array.isArray(h2.unlocked) && h2.unlocked.length ? h2.unlocked.length : 1;
        const h2Set = new Set();
        if (h2.progress && typeof h2.progress === 'object') {
          Object.values(h2.progress).forEach((p) => {
            if (p && Array.isArray(p.learnedIds)) p.learnedIds.forEach((id) => h2Set.add(id));
          });
        }
        hsk2Words = h2Set.size;
      }
    } catch (e) {}

    try {
      if (bundleObj.hsk2_kids_practice_v1) {
        const hp = JSON.parse(bundleObj.hsk2_kids_practice_v1);
        if (hp && typeof hp === 'object') {
          hsk2PracticeItems =
            Object.keys(hp.writeReps || {}).length +
            Object.keys(hp.talkSpoken || {}).length +
            Object.keys(hp.speakBest || {}).length +
            Object.keys(hp.podListened || {}).length;
        }
      }
    } catch (e) {}

    try {
      if (bundleObj.hsk2_kids_exam_v1) {
        const he = JSON.parse(bundleObj.hsk2_kids_exam_v1);
        if (he && he.examResults && typeof he.examResults === 'object') {
          hsk2ExamPassed = Object.values(he.examResults).filter((r) => r && r.passed).length;
        }
      }
    } catch (e) {}

    try {
      if (bundleObj.hsk_life_topics_v1) {
        const lt = JSON.parse(bundleObj.hsk_life_topics_v1);
        if (lt && lt.spoken && typeof lt.spoken === 'object') {
          topicsSpoken = Object.keys(lt.spoken).length;
        }
      }
    } catch (e) {}

    return {
      name,
      stars,
      unlocked,
      words,
      dictCount,
      examPassed,
      hsk2Unlocked,
      hsk2Words,
      hsk2ExamPassed,
      hsk2PracticeItems,
      topicsSpoken
    };
  }

  function formatSummaryObj(s) {
    return ct().summaryLine({
      name: s.name || '',
      stars: s.stars || 0,
      unlocked: s.unlocked || 1,
      words: s.words || 0,
      dictCount: s.dictCount || 0,
      examPassed: s.examPassed || 0,
      hsk2Unlocked: s.hsk2Unlocked || 1,
      hsk2Words: s.hsk2Words || 0,
      hsk2ExamPassed: s.hsk2ExamPassed || 0,
      topicsSpoken: s.topicsSpoken || 0
    });
  }

  function hasMeaningfulProgress(s) {
    return (
      (s.stars || 0) > 0 ||
      (s.unlocked || 1) > 1 ||
      (s.words || 0) > 0 ||
      (s.examPassed || 0) > 0 ||
      (s.hsk2Unlocked || 1) > 1 ||
      (s.hsk2Words || 0) > 0 ||
      (s.hsk2ExamPassed || 0) > 0 ||
      (s.hsk2PracticeItems || 0) > 0 ||
      (s.topicsSpoken || 0) > 0
    );
  }

  async function fetchCloudRecord(code) {
    const res = await fetch(`${FIREBASE_DB_URL}/backups/${encodeURIComponent(code)}.json?t=${Date.now()}`, {
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  }

  async function pushBackupToCloud(code, silent = false) {
    const bundleObj = collectAllLocalData();
    const bundleStr = JSON.stringify(bundleObj);
    const hash = computeSimpleHash(bundleStr);
    const summary = extractSummaryFromBundleObj(bundleObj);

    if (!silent && !hasMeaningfulProgress(summary)) {
      try {
        const existing = await fetchCloudRecord(code);
        if (existing && typeof existing.bundle === 'string') {
          const cloudSummary = existing.summary || extractSummaryFromBundleObj(JSON.parse(existing.bundle));
          if (hasMeaningfulProgress(cloudSummary)) {
            const ok = confirm(ct().warnEmptyOverwrite(formatSummaryObj(cloudSummary)));
            if (!ok) return { cancelled: true };
          }
        }
      } catch (e) {}
    }

    const payload = {
      updatedAt: Date.now(),
      version: '1.9.4',
      summary,
      bundle: bundleStr
    };

    const res = await fetch(`${FIREBASE_DB_URL}/backups/${encodeURIComponent(code)}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error('PUT failed ' + res.status);

    syncMeta.code = code;
    syncMeta.lastSyncedAt = payload.updatedAt;
    syncMeta.lastHash = hash;
    saveSyncMeta();
    return { ok: true, updatedAt: payload.updatedAt };
  }

  function injectCloudSyncStyles() {
    if ($id('update-1-9-cs-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-1-9-cs-styles';
    style.textContent = `
      .cs-parent-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: linear-gradient(135deg, #EEF9FF, #F4EBFF);
        border: 2px solid #00B4D8;
        border-radius: 16px;
        padding: 10px 12px;
        margin-bottom: 12px;
      }
      .cs-parent-info { min-width: 0; flex: 1; }
      .cs-parent-title { font-size: 0.9rem; font-weight: 900; color: #1E1038; }
      .cs-parent-sub { font-size: 0.76rem; font-weight: 700; color: #5A467A; margin-top: 2px; word-break: break-word; }
      .cs-parent-btn {
        border: none;
        background: linear-gradient(135deg, #00B4D8, #0077B6);
        color: #FFFFFF;
        font-size: 0.84rem;
        font-weight: 900;
        padding: 9px 13px;
        border-radius: 12px;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .cs-modal { z-index: 82; }
      .cs-modal-box { max-width: 480px; max-height: 90vh; overflow-y: auto; }
      .cs-version-pill {
        font-size: 0.7rem; font-weight: 800; color: #0077B6; background: #E0F7FF;
        padding: 2px 8px; border-radius: 999px; margin-left: 6px; vertical-align: middle;
      }
      .cs-sub { font-size: 0.84rem; font-weight: 700; color: #5A467A; margin: 0 0 12px; line-height: 1.4; }
      .cs-summary-card { background: #F7F2FF; border: 1.5px solid #DFCEF7; border-radius: 14px; padding: 10px 12px; margin-bottom: 12px; }
      .cs-summary-title { font-size: 0.78rem; font-weight: 900; color: #7B2CBF; margin-bottom: 4px; }
      .cs-summary-text { font-size: 0.86rem; font-weight: 800; color: #1E1038; line-height: 1.35; }
      .cs-last-sync { font-size: 0.76rem; font-weight: 800; color: #008A45; margin-top: 5px; }
      .cs-label { font-size: 0.84rem; font-weight: 900; color: #1E1038; margin-bottom: 6px; }
      .cs-code-input {
        width: 100%; box-sizing: border-box; padding: 12px 14px; border: 2px solid #D8C5F5;
        border-radius: 14px; font-size: 1.05rem; font-weight: 900; letter-spacing: 0.06em;
        text-transform: uppercase; color: #1E1038; outline: none; margin-bottom: 8px;
      }
      .cs-code-input:focus { border-color: #00B4D8; }
      .cs-code-tools { display: grid; grid-template-columns: 1.2fr 1fr; gap: 8px; margin-bottom: 12px; }
      .cs-tool-btn {
        border: 1.5px solid #DFCEF7; background: #F6F0FF; color: #463269;
        font-size: 0.82rem; font-weight: 800; padding: 9px 8px; border-radius: 11px; cursor: pointer;
      }
      .cs-main-actions { display: flex; flex-direction: column; gap: 9px; margin-bottom: 12px; }
      .cs-act-btn {
        width: 100%; border: none; border-radius: 14px; padding: 13px 14px;
        font-size: 0.92rem; font-weight: 900; color: #FFFFFF; cursor: pointer;
      }
      .cs-act-btn:disabled { opacity: 0.55; cursor: not-allowed; }
      .cs-btn-backup { background: linear-gradient(135deg, #00C853, #00897B); box-shadow: 0 4px 14px rgba(0, 200, 83, 0.28); }
      .cs-btn-restore { background: linear-gradient(135deg, #FF2E93, #9B5DE5); box-shadow: 0 4px 14px rgba(255, 46, 147, 0.28); }
      .cs-toggle-row {
        display: flex; align-items: center; gap: 10px; background: #FAF7FF; border: 1.5px solid #E5D6FA;
        border-radius: 12px; padding: 10px 12px; margin-bottom: 10px; cursor: pointer;
        font-size: 0.82rem; font-weight: 800; color: #463269;
      }
      .cs-toggle-row input { width: 18px; height: 18px; accent-color: #00B4D8; flex-shrink: 0; }
      .cs-status-box { font-size: 0.86rem; font-weight: 800; text-align: center; min-height: 22px; margin-bottom: 8px; line-height: 1.4; }
      .cs-unlink-btn {
        width: 100%; border: 1.5px dashed #E5D4FA; background: transparent; color: #7A689C;
        font-size: 0.8rem; font-weight: 800; padding: 8px; border-radius: 10px; cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureParentSyncBanner() {
    const parentControls = $id('parent-controls');
    if (!parentControls) return;
    if ($id('cs-parent-bar')) {
      updateParentSyncBanner();
      return;
    }

    const bar = document.createElement('div');
    bar.id = 'cs-parent-bar';
    bar.className = 'cs-parent-bar';
    bar.innerHTML = `
      <div class="cs-parent-info">
        <div id="cs-pbar-title" class="cs-parent-title"></div>
        <div id="cs-pbar-sub" class="cs-parent-sub"></div>
      </div>
      <button id="btn-open-cloud-sync" class="cs-parent-btn" type="button"></button>
    `;

    parentControls.insertBefore(bar, parentControls.firstChild);
    $id('btn-open-cloud-sync').addEventListener('click', openCloudSyncModal);
    updateParentSyncBanner();
  }

  function updateParentSyncBanner() {
    const titleEl = $id('cs-pbar-title');
    const subEl = $id('cs-pbar-sub');
    const btnEl = $id('btn-open-cloud-sync');
    if (!titleEl || !subEl || !btnEl) return;

    setTextIfChanged(titleEl, ct().parentBarTitle);
    setTextIfChanged(btnEl, ct().parentBarBtn);
    const subVal = syncMeta.code
      ? ct().parentBarSubLinked(syncMeta.code, formatDateTime(syncMeta.lastSyncedAt))
      : ct().parentBarSubNone;
    setTextIfChanged(subEl, subVal);
  }

  function ensureCloudSyncModal() {
    if ($id('modal-cloud-sync')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-cloud-sync';
    modal.className = 'modal cs-modal hidden';
    modal.innerHTML = `
      <div class="modal-content cs-modal-box">
        <div class="modal-header">
          <h2 id="cs-modal-title"></h2>
          <button id="btn-close-cs" class="close-btn" type="button">✕</button>
        </div>
        <p id="cs-modal-sub" class="cs-sub"></p>

        <div class="cs-summary-card">
          <div id="cs-summary-title" class="cs-summary-title"></div>
          <div id="cs-summary-text" class="cs-summary-text"></div>
          <div id="cs-last-sync" class="cs-last-sync"></div>
        </div>

        <div id="cs-code-label" class="cs-label"></div>
        <input id="cs-code-input" class="cs-code-input" type="text" maxlength="32" autocomplete="off" autocapitalize="characters" spellcheck="false" />

        <div class="cs-code-tools">
          <button id="btn-cs-gen" class="cs-tool-btn" type="button"></button>
          <button id="btn-cs-copy" class="cs-tool-btn" type="button"></button>
        </div>

        <div class="cs-main-actions">
          <button id="btn-cs-backup" class="cs-act-btn cs-btn-backup" type="button"></button>
          <button id="btn-cs-restore" class="cs-act-btn cs-btn-restore" type="button"></button>
        </div>

        <label class="cs-toggle-row">
          <input id="cs-autosync-chk" type="checkbox" />
          <span id="cs-autosync-lbl"></span>
        </label>

        <div id="cs-status" class="cs-status-box"></div>
        <button id="btn-cs-unlink" class="cs-unlink-btn hidden" type="button"></button>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-cs').addEventListener('click', () => $id('modal-cloud-sync').classList.add('hidden'));

    $id('btn-cs-gen').addEventListener('click', () => {
      const code = generateRandomCode();
      $id('cs-code-input').value = code;
      setSyncStatus('', '#463269');
    });

    $id('btn-cs-copy').addEventListener('click', async () => {
      const code = sanitizeCode($id('cs-code-input').value);
      if (!code) return;
      $id('cs-code-input').value = code;
      try {
        await navigator.clipboard.writeText(code);
        setSyncStatus(ct().copiedToast, '#008A45');
      } catch (e) {
        $id('cs-code-input').select();
        document.execCommand('copy');
        setSyncStatus(ct().copiedToast, '#008A45');
      }
    });

    $id('cs-autosync-chk').addEventListener('change', (e) => {
      syncMeta.autoSync = !!e.target.checked;
      saveSyncMeta();
    });

    $id('btn-cs-backup').addEventListener('click', handleManualBackup);
    $id('btn-cs-restore').addEventListener('click', handleManualRestore);
    $id('btn-cs-unlink').addEventListener('click', () => {
      if (!confirm(ct().unlinkConfirm)) return;
      syncMeta.code = '';
      syncMeta.lastSyncedAt = null;
      syncMeta.lastHash = '';
      saveSyncMeta();
      renderCloudSyncModal();
    });
  }

  function setSyncStatus(msg, color = '#463269') {
    const el = $id('cs-status');
    if (!el) return;
    el.textContent = msg;
    el.style.color = color;
  }

  function setBusyUI(busy) {
    isBusy = busy;
    const b1 = $id('btn-cs-backup');
    const b2 = $id('btn-cs-restore');
    if (b1) b1.disabled = busy;
    if (b2) b2.disabled = busy;
  }

  function openCloudSyncModal() {
    ensureCloudSyncModal();
    $id('modal-cloud-sync').classList.remove('hidden');
    renderCloudSyncModal();
  }

  function renderCloudSyncModal() {
    const localSummary = extractSummaryFromBundleObj(collectAllLocalData());

    $id('cs-modal-title').innerHTML = `${ct().modalTitle}<span class="cs-version-pill">v1.9.4</span>`;
    $id('cs-modal-sub').textContent = ct().modalSub;
    $id('cs-summary-title').textContent = ct().localSummaryTitle;
    $id('cs-summary-text').textContent = formatSummaryObj(localSummary);

    const lastEl = $id('cs-last-sync');
    if (syncMeta.code && syncMeta.lastSyncedAt) {
      lastEl.textContent = ct().lastSyncAt(formatDateTime(syncMeta.lastSyncedAt));
      lastEl.style.color = '#008A45';
    } else {
      lastEl.textContent = ct().lastSyncNever;
      lastEl.style.color = '#7A689C';
    }

    $id('cs-code-label').textContent = ct().codeLabel;
    const inp = $id('cs-code-input');
    inp.placeholder = ct().codePh;
    if (!inp.value && syncMeta.code) inp.value = syncMeta.code;

    $id('btn-cs-gen').textContent = ct().genCodeBtn;
    $id('btn-cs-copy').textContent = ct().copyCodeBtn;
    $id('btn-cs-backup').textContent = ct().btnBackup;
    $id('btn-cs-restore').textContent = ct().btnRestore;
    $id('cs-autosync-chk').checked = syncMeta.autoSync;
    $id('cs-autosync-lbl').textContent = ct().autoSyncLabel;

    const unlinkBtn = $id('btn-cs-unlink');
    unlinkBtn.textContent = ct().unlinkBtn;
    unlinkBtn.classList.toggle('hidden', !syncMeta.code);

    setSyncStatus('');
  }

  async function handleManualBackup() {
    if (isBusy) return;
    const code = sanitizeCode($id('cs-code-input').value);
    $id('cs-code-input').value = code;
    if (code.length < 6) {
      setSyncStatus(ct().errInvalidCode, '#C4126B');
      return;
    }

    setBusyUI(true);
    setSyncStatus(ct().statusWorking, '#0077B6');

    try {
      const res = await pushBackupToCloud(code, false);
      if (res && res.cancelled) {
        setSyncStatus('');
      } else {
        if (typeof playSfx === 'function') playSfx('correct');
        renderCloudSyncModal();
        setSyncStatus(ct().backupSuccess(code), '#008A45');
      }
    } catch (err) {
      if (typeof playSfx === 'function') playSfx('wrong');
      setSyncStatus(ct().backupErr, '#C4126B');
    } finally {
      setBusyUI(false);
    }
  }

  async function handleManualRestore() {
    if (isBusy) return;
    const code = sanitizeCode($id('cs-code-input').value);
    $id('cs-code-input').value = code;
    if (code.length < 6) {
      setSyncStatus(ct().errInvalidCode, '#C4126B');
      return;
    }

    setBusyUI(true);
    setSyncStatus(ct().statusWorking, '#0077B6');

    try {
      const record = await fetchCloudRecord(code);
      if (!record || typeof record.bundle !== 'string') {
        setSyncStatus(ct().restoreNotFound(code), '#C4126B');
        return;
      }

      const bundleObj = JSON.parse(record.bundle);
      const cloudSummary = record.summary || extractSummaryFromBundleObj(bundleObj);
      const timeStr = formatDateTime(record.updatedAt);

      const ok = confirm(ct().restoreConfirm(code, formatSummaryObj(cloudSummary), timeStr));
      if (!ok) {
        setSyncStatus('');
        return;
      }

      SYNC_KEYS.forEach((k) => {
        if (typeof bundleObj[k] === 'string') {
          localStorage.setItem(k, bundleObj[k]);
        } else {
          localStorage.removeItem(k);
        }
      });

      syncMeta.code = code;
      syncMeta.lastSyncedAt = record.updatedAt || Date.now();
      syncMeta.lastHash = computeSimpleHash(record.bundle);
      saveSyncMeta();

      if (typeof playSfx === 'function') playSfx('win');
      setSyncStatus(ct().restoreSuccess, '#008A45');

      setTimeout(() => {
        window.location.reload();
      }, 900);
    } catch (err) {
      if (typeof playSfx === 'function') playSfx('wrong');
      setSyncStatus(ct().restoreErr, '#C4126B');
    } finally {
      setBusyUI(false);
    }
  }

  async function tryAutoBackup() {
    if (isBusy || !syncMeta.code || !syncMeta.autoSync || !syncMeta.lastSyncedAt) return;
    const bundleObj = collectAllLocalData();
    const bundleStr = JSON.stringify(bundleObj);
    const hash = computeSimpleHash(bundleStr);
    if (hash === syncMeta.lastHash) return;

    try {
      await pushBackupToCloud(syncMeta.code, true);
    } catch (e) {}
  }

  function initCloudSyncAddon() {
    injectCloudSyncStyles();
    ensureParentSyncBanner();

    // Chỉ theo dõi class của chính #modal-parent (tránh vòng lặp treo máy)
    const parentModal = $id('modal-parent');
    if (parentModal) {
      const obs = new MutationObserver(() => {
        if (!parentModal.classList.contains('hidden')) {
          ensureParentSyncBanner();
        }
      });
      obs.observe(parentModal, { attributes: true, attributeFilter: ['class'] });
    }

    setInterval(tryAutoBackup, 25000);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        tryAutoBackup();
      }
    });

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateParentSyncBanner();
          if ($id('modal-cloud-sync') && !$id('modal-cloud-sync').classList.contains('hidden')) {
            renderCloudSyncModal();
          }
        }, 30);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCloudSyncAddon);
  } else {
    initCloudSyncAddon();
  }
})();
