// ===== LEARN CHINESE - UPDATE 2.5 (MULTI-LEVEL PROGRESSION GATE: HSK 1 -> HSK 2 -> HSK 3) =====
(function () {
  const GATE_STORAGE_KEY = 'hsk_level_gate_v1';

  const LG_TEXT = {
    vi: {
      lvl1: 'HSK 1',
      lvl2: 'HSK 2',
      lvl3: 'HSK 3',
      checklistTitle: '🏁 Lộ Trình Mở Khóa HSK 2',
      checklistDoneTitle: '🔓 ĐÃ HOÀN THÀNH 6/6 — HSK 2 ĐÃ MỞ!',
      checklistSub: (done) => `Hoàn thành đủ 6/6 mục Practice bên dưới để lên HSK 2 (${done}/6 xong).`,
      checklistUnlockedSub: 'Xuất sắc! Bạn đã hoàn thành toàn bộ yêu cầu HSK 1 và sẵn sàng sang HSK 2!',
      enterHsk2Btn: '🚀 Chuyển sang HSK 2 ngay',
      tWrite: '✍️ Tập Viết Chữ Hán (6/6 lần)',
      tDaily: '🗣️ Luyện Nghe & Đọc Giao Tiếp',
      tSpeak: '🎤 Phản Xạ Nói Từ Vựng & Câu',
      tPodcast: '🎧 Nghe Ôn Tập Podcast',
      tReview: '🧩 10 Bộ Đề Ôn 4 Kỹ Năng',
      tExam: '🎓 Đề Thi Thử Chứng Chỉ HSK 1',
      podBtnLabel: (n, tot) => `🎧 Ôn Tập Dạng Podcast (${n}/${tot})`,
      examBtnLabel: (n, req) => `🎓 Thi Chứng Chỉ HSK 1 (Đạt ${n}/${req} đề)`,
      gateLockedTitle: '🔒 Cổng Lên Cấp Độ HSK 2',
      gateLockedSub: (done) => `Phải hoàn thành đủ 6/6 nhiệm vụ trong tab Luyện tập (Practice) để mở khóa HSK 2. Hiện tại: ${done}/6 mục.`,
      gateGoPracticeBtn: '🎯 Mở Tab Luyện Tập (Practice)',
      gateUnlockedTitle: '🔓 CHÚC MỪNG! ĐÃ MỞ KHÓA HSK 2!',
      gateUnlockedSub: 'Bạn đã vượt qua toàn bộ 6 nhiệm vụ luyện tập & sát hạch HSK 1!',
      gateSwitchHsk2Btn: '🚀 Vào HSK 2 ngay',
      gateCertBtn: '🏅 Chứng Nhận HSK 1',
      lockModalTitle2: '🔒 HSK 2 Đang Bị Khóa',
      lockModalSub2: 'Hoàn thành đủ 6/6 mục Practice của HSK 1 bên dưới để tự động mở khóa HSK 2 (bấm vào từng mục để học ngay):',
      lockModalTitle3: '🔒 HSK 3 Đang Bị Khóa',
      lockModalSub3: 'Hoàn thành toàn bộ 6/6 mục Practice của HSK 2 để mở khóa cấp độ HSK 3.',
      hsk2LessonsTitle: '🌟 HSK 2 — Cấp Độ Sơ Trung Cấp',
      hsk2LessonsSub: 'Chúc mừng bạn đã mở khóa HSK 2! Khu vực này đã sẵn sàng nạp bộ 15 Màn chơi HSK 2 (150 từ mới) ở bản cập nhật tiếp theo.',
      hsk2BackHsk1: '⬅️ Quay lại ôn HSK 1',
      hsk2PracticeTitle: '🎯 Khu Luyện Tập HSK 2 (Mở Khóa HSK 3)',
      hsk2PracticeSub: 'Tương tự HSK 1, bạn cần hoàn thành đủ 6/6 nhiệm vụ Practice của HSK 2 dưới đây để mở khóa HSK 3 (0/6 xong):',
      hsk2Items: [
        { icon: '✍️', title: 'Tập Viết 150 Từ HSK 2 (0/150)', cls: 'lg-h2-green' },
        { icon: '🗣️', title: 'Giao Tiếp Hằng Ngày HSK 2 (0/120)', cls: 'lg-h2-orange' },
        { icon: '🎤', title: 'Speaking Practice HSK 2 (0/23)', cls: 'lg-h2-cyan' },
        { icon: '🎧', title: 'Podcast Ôn Tập HSK 2 (0/150)', cls: 'lg-h2-pink' },
        { icon: '🧩', title: '10 Bộ Đề 4 Kỹ Năng HSK 2 (0/10)', cls: 'lg-h2-blue' },
        { icon: '🎓', title: 'Thi Thử Chứng Chỉ HSK 2 (0/3 đề)', cls: 'lg-h2-red' }
      ],
      hsk2ComingToast: '📦 Dữ liệu bài học & đề HSK 2 sẽ được nạp ở bản cập nhật kế tiếp!',
      hsk3GateTitle: '🔒 Cổng Lên Cấp Độ HSK 3',
      hsk3GateSub: 'Hoàn thành đủ 6/6 mục Practice của HSK 2 để mở khóa HSK 3 (0/6 xong).',
      parentOverrideNote: '🔓 Bố mẹ đã bật chế độ Mở khóa thủ công HSK 2.'
    },
    en: {
      lvl1: 'HSK 1',
      lvl2: 'HSK 2',
      lvl3: 'HSK 3',
      checklistTitle: '🏁 HSK 2 Unlock Checklist',
      checklistDoneTitle: '🔓 ALL 6/6 COMPLETED — HSK 2 UNLOCKED!',
      checklistSub: (done) => `Complete all 6/6 Practice tasks below to unlock HSK 2 (${done}/6 done).`,
      checklistUnlockedSub: 'Awesome! You completed all HSK 1 requirements and unlocked HSK 2!',
      enterHsk2Btn: '🚀 Switch to HSK 2 Now',
      tWrite: '✍️ Writing Practice (6/6 reps)',
      tDaily: '🗣️ Daily Listening & Speaking',
      tSpeak: '🎤 Vocabulary Speaking Practice',
      tPodcast: '🎧 Podcast Audio Review',
      tReview: '🧩 10 Comprehensive 4-Skill Sets',
      tExam: '🎓 HSK 1 Official Mock Exam',
      podBtnLabel: (n, tot) => `🎧 Podcast Audio Review (${n}/${tot})`,
      examBtnLabel: (n, req) => `🎓 HSK 1 Mock Exam (${n}/${req} Passed)`,
      gateLockedTitle: '🔒 HSK 2 Level Gate',
      gateLockedSub: (done) => `Complete all 6/6 tasks in the Practice tab to unlock HSK 2. Progress: ${done}/6 tasks.`,
      gateGoPracticeBtn: '🎯 Go to Practice Hub',
      gateUnlockedTitle: '🔓 CONGRATS! HSK 2 UNLOCKED!',
      gateUnlockedSub: 'You completed all 6 HSK 1 Practice & Exam requirements!',
      gateSwitchHsk2Btn: '🚀 Enter HSK 2',
      gateCertBtn: '🏅 HSK 1 Certificate',
      lockModalTitle2: '🔒 HSK 2 Is Locked',
      lockModalSub2: 'Complete all 6/6 HSK 1 Practice tasks below to unlock HSK 2 (tap any task to jump right in):',
      lockModalTitle3: '🔒 HSK 3 Is Locked',
      lockModalSub3: 'Complete all 6/6 HSK 2 Practice tasks to unlock Level HSK 3.',
      hsk2LessonsTitle: '🌟 HSK 2 — Elementary Level',
      hsk2LessonsSub: 'Congrats on unlocking HSK 2! This space is ready for the 15 HSK 2 Stages (150 new words) in the next content update.',
      hsk2BackHsk1: '⬅️ Back to HSK 1',
      hsk2PracticeTitle: '🎯 HSK 2 Practice Hub (Unlock HSK 3)',
      hsk2PracticeSub: 'Just like HSK 1, complete all 6/6 HSK 2 Practice tasks below to unlock HSK 3 (0/6 done):',
      hsk2Items: [
        { icon: '✍️', title: 'HSK 2 Writing Practice (0/150)', cls: 'lg-h2-green' },
        { icon: '🗣️', title: 'HSK 2 Daily Listening & Speaking (0/120)', cls: 'lg-h2-orange' },
        { icon: '🎤', title: 'HSK 2 Speaking Practice (0/23)', cls: 'lg-h2-cyan' },
        { icon: '🎧', title: 'HSK 2 Podcast Audio Review (0/150)', cls: 'lg-h2-pink' },
        { icon: '🧩', title: 'HSK 2 — 10 4-Skill Sets (0/10)', cls: 'lg-h2-blue' },
        { icon: '🎓', title: 'HSK 2 Mock Exam (0/3 Passed)', cls: 'lg-h2-red' }
      ],
      hsk2ComingToast: '📦 HSK 2 lessons & practice content will be loaded in the next update!',
      hsk3GateTitle: '🔒 HSK 3 Level Gate',
      hsk3GateSub: 'Complete all 6/6 HSK 2 Practice tasks to unlock HSK 3 (0/6 done).',
      parentOverrideNote: '🔓 Parent manual HSK 2 unlock is enabled.'
    }
  };

  let gateStore = loadGateStore();
  let activeLevel = 1; // 1 | 2
  let lastPodTrackedText = '';

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }
  function gt() {
    return LG_TEXT[getLang()] || LG_TEXT.vi;
  }
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadGateStore() {
    try {
      const raw = localStorage.getItem(GATE_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          podcastListenedHsk1: p.podcastListenedHsk1 && typeof p.podcastListenedHsk1 === 'object' ? p.podcastListenedHsk1 : {},
          hsk2UnlockedAt: p.hsk2UnlockedAt || null,
          hsk3UnlockedAt: p.hsk3UnlockedAt || null
        };
      }
    } catch (e) {}
    return { podcastListenedHsk1: {}, hsk2UnlockedAt: null, hsk3UnlockedAt: null };
  }

  function saveGateStore() {
    localStorage.setItem(GATE_STORAGE_KEY, JSON.stringify(gateStore));
  }

  function safeReadJSON(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  // ===== TÍNH TIẾN ĐỘ ĐỦ 6/6 NHIỆM VỤ PRACTICE CỦA HSK 1 =====
  function getHsk1TotalWords() {
    if (typeof islandsData !== 'undefined' && Array.isArray(islandsData) && islandsData.length) {
      let c = 0;
      islandsData.forEach((isl) => { c += (isl.words || []).length; });
      if (c > 0) return c;
    }
    return 150;
  }

  function evaluateHsk1Tasks() {
    const totalWords = getHsk1TotalWords();

    // 1. Writing Practice (6/6 reps cho toàn bộ từ HSK 1)
    let writeDone = 0;
    const wData = safeReadJSON('hsk1_kids_writing_v1');
    if (wData) {
      const doneIds = new Set();
      if (wData.reps && typeof wData.reps === 'object') {
        Object.keys(wData.reps).forEach((id) => {
          if (Number(wData.reps[id]) >= 6) doneIds.add(id);
        });
      }
      if (wData.mastered && typeof wData.mastered === 'object') {
        Object.keys(wData.mastered).forEach((id) => {
          if (!wData.reps || typeof wData.reps[id] !== 'number') doneIds.add(id);
        });
      }
      writeDone = Math.min(totalWords, doneIds.size);
    }

    // 2. Daily Listening & Speaking (110 câu)
    const dailyTotal = 110;
    const dtData = safeReadJSON('hsk1_kids_daily_talk_v1');
    const dailyDone = dtData && dtData.spoken ? Math.min(dailyTotal, Object.keys(dtData.spoken).length) : 0;

    // 3. Vocabulary Speaking Practice (23 bài test: 16 vocab + 7 sentence)
    const speakTotal = (typeof islandsData !== 'undefined' && Array.isArray(islandsData) ? islandsData.length + 1 : 16) +
      (Array.isArray(window.HSK1_SENTENCES) ? Math.floor(window.HSK1_SENTENCES.length / 10) : 7);
    const spData = safeReadJSON('hsk1_kids_speaking_practice_v1');
    const speakDone = spData && spData.bestScores
      ? Math.min(speakTotal, Object.values(spData.bestScores).filter((s) => Number(s) >= 8).length)
      : 0;

    // 4. Podcast Audio Review (150 mục đã phát nghe)
    const podTotal = totalWords;
    const podDone = Math.min(podTotal, Object.keys(gateStore.podcastListenedHsk1 || {}).length);

    // 5. 10 Comprehensive 4-Skill Sets (10 bộ đề đạt >= 16/20)
    const revTotal = 10;
    const revData = safeReadJSON('hsk1_kids_review10_v1');
    const revDone = revData && revData.best
      ? Math.min(revTotal, Object.values(revData.best).filter((s) => Number(s) >= 16).length)
      : 0;

    // 6. HSK 1 Mock Exam (3/5 đề đậu >= 150/200 & mỗi phần >= 60/100)
    const examReq = 3;
    const exData = safeReadJSON('hsk1_kids_exam_v1');
    const examPassed = exData && exData.results
      ? Math.min(examReq, Object.values(exData.results).filter((r) => r && r.passed).length)
      : 0;
    const parentOverride = !!(exData && exData.parentOverride);

    const tasks = [
      { key: 'write', label: gt().tWrite, cur: writeDone, req: totalWords, ok: writeDone >= totalWords, triggerId: 'btn-open-writing-hub' },
      { key: 'daily', label: gt().tDaily, cur: dailyDone, req: dailyTotal, ok: dailyDone >= dailyTotal, triggerId: 'btn-open-daily-talk' },
      { key: 'speak', label: gt().tSpeak, cur: speakDone, req: speakTotal, ok: speakDone >= speakTotal, triggerId: 'btn-open-speaking-practice' },
      { key: 'podcast', label: gt().tPodcast, cur: podDone, req: podTotal, ok: podDone >= podTotal, triggerId: 'btn-open-podcast' },
      { key: 'review', label: gt().tReview, cur: revDone, req: revTotal, ok: revDone >= revTotal, triggerId: 'btn-open-r4' },
      { key: 'exam', label: gt().tExam, cur: examPassed, req: examReq, ok: examPassed >= examReq, triggerId: 'btn-open-hsk1-exam' }
    ];

    const completedCount = tasks.filter((t) => t.ok).length;
    const allCompleted = completedCount === tasks.length;
    const hsk2Unlocked = allCompleted || parentOverride;

    if (allCompleted && !gateStore.hsk2UnlockedAt) {
      gateStore.hsk2UnlockedAt = Date.now();
      saveGateStore();
    }

    return {
      tasks,
      completedCount,
      totalTasks: tasks.length,
      allCompleted,
      parentOverride,
      hsk2Unlocked,
      podDone,
      podTotal,
      examPassed,
      examReq
    };
  }

  // ===== TỰ ĐỘNG GHI NHẬN TỪ ĐÃ NGHE TRONG PODCAST =====
  function trackPodcastPlayback() {
    const podModal = $id('modal-podcast');
    const stageCard = $id('pod-stage-card');
    const hanziEl = $id('pod-now-hanzi');
    if (!podModal || podModal.classList.contains('hidden') || !stageCard || !hanziEl) return;

    const isPlaying = stageCard.classList.contains('is-playing');
    const statusTxt = ($id('pod-status-line') && $id('pod-status-line').textContent) || '';
    const isSpeakingNow = isPlaying || statusTxt.includes('🔊');
    if (!isSpeakingNow) return;

    const hz = (hanziEl.textContent || '').trim();
    if (!hz || hz.length > 30 || !/[\u4e00-\u9fff]/.test(hz)) return;
    if (hz === lastPodTrackedText && gateStore.podcastListenedHsk1[hz]) return;

    lastPodTrackedText = hz;
    if (!gateStore.podcastListenedHsk1[hz]) {
      gateStore.podcastListenedHsk1[hz] = Date.now();
      saveGateStore();
      syncAllGateUI();
    }
  }

  // ===== CHÈN CSS =====
  function injectGateStyles() {
    if ($id('update-2-5-gate-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-2-5-gate-styles';
    style.textContent = `
      /* Ẩn thẻ Cổng HSK 2 cũ của hsk1_exam.js để thay bằng Cổng 6/6 thống nhất */
      #hsk2-gate-card { display: none !important; }

      /* Thanh chuyển cấp độ HSK 1 / HSK 2 / HSK 3 */
      #view-map.nav-tab-games #lg-level-switcher,
      #view-map.nav-tab-dict #lg-level-switcher {
        display: none !important;
      }
      .lg-level-bar {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 7px;
        background: rgba(24, 9, 52, 0.9);
        border: 1.5px solid rgba(0, 240, 255, 0.4);
        border-radius: 16px;
        padding: 5px;
        margin: 0 0 13px;
        box-shadow: 0 5px 16px rgba(0, 0, 0, 0.28);
      }
      .lg-lvl-btn {
        border: none;
        background: transparent;
        color: #B4A5D1;
        font-size: 0.84rem;
        font-weight: 900;
        padding: 9px 6px;
        border-radius: 12px;
        cursor: pointer;
        transition: transform 0.12s ease, background 0.15s ease;
      }
      .lg-lvl-btn:active { transform: scale(0.95); }
      .lg-lvl-btn.active {
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        box-shadow: 0 3px 12px rgba(255, 46, 147, 0.4);
      }
      .lg-lvl-btn.unlocked:not(.active) {
        color: #00E676;
        background: rgba(0, 230, 118, 0.12);
      }

      /* Checklist 6/6 chỉ hiện trong tab Practice khi đang ở HSK 1 */
      #view-map.nav-tab-lessons #lg-hsk1-checklist,
      #view-map.nav-tab-games #lg-hsk1-checklist,
      #view-map.nav-tab-dict #lg-hsk1-checklist {
        display: none !important;
      }
      .lg-check-card {
        background: linear-gradient(145deg, rgba(38, 14, 78, 0.96), rgba(20, 8, 46, 0.98));
        border: 2px solid #FFD166;
        border-radius: 20px;
        padding: 13px 13px;
        margin: 0 0 14px;
        color: #FFFFFF;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.32);
      }
      .lg-check-card.unlocked {
        border-color: #00E676;
      }
      .lg-check-hdr {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 5px;
      }
      .lg-check-title { font-size: 0.94rem; font-weight: 900; color: #FFD166; }
      .lg-check-card.unlocked .lg-check-title { color: #00E676; }
      .lg-check-badge {
        background: #FFD166;
        color: #2B1200;
        font-size: 0.74rem;
        font-weight: 900;
        padding: 3px 9px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .lg-check-card.unlocked .lg-check-badge { background: #00E676; color: #052E16; }
      .lg-check-sub { font-size: 0.78rem; font-weight: 700; color: #D7C7FF; margin: 0 0 9px; line-height: 1.38; }
      .lg-pbar {
        width: 100%;
        height: 9px;
        background: rgba(255, 255, 255, 0.14);
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 10px;
      }
      .lg-pbar-fill {
        height: 100%;
        background: linear-gradient(90deg, #FF2E93, #FFD166, #00E676);
        transition: width 0.25s ease;
      }
      .lg-task-list { display: flex; flex-direction: column; gap: 6px; }
      .lg-task-row {
        width: 100%;
        border: 1.5px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.06);
        border-radius: 12px;
        padding: 8px 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        color: #FFFFFF;
        text-align: left;
        cursor: pointer;
      }
      .lg-task-row.done {
        border-color: rgba(0, 230, 118, 0.65);
        background: rgba(0, 200, 83, 0.18);
      }
      .lg-task-name { font-size: 0.79rem; font-weight: 800; flex: 1; }
      .lg-task-val {
        font-size: 0.74rem;
        font-weight: 900;
        color: #00F0FF;
        background: rgba(0, 240, 255, 0.12);
        padding: 3px 8px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .lg-task-row.done .lg-task-val { color: #00E676; background: rgba(0, 230, 118, 0.22); }
      .lg-enter-btn {
        width: 100%;
        margin-top: 10px;
        border: none;
        border-radius: 14px;
        padding: 12px;
        background: linear-gradient(135deg, #00E676, #00B4D8);
        color: #052E16;
        font-size: 0.92rem;
        font-weight: 900;
        cursor: pointer;
      }

      /* Cổng HSK 2 ở cuối tab Bài học (chỉ hiện ở HSK 1) */
      #view-map.nav-tab-practice #lg-next-level-gate,
      #view-map.nav-tab-games #lg-next-level-gate,
      #view-map.nav-tab-dict #lg-next-level-gate {
        display: none !important;
      }

      /* === CHẾ ĐỘ XEM CẤP ĐỘ HSK 2 === */
      #lg-hsk2-lessons-panel,
      #lg-hsk2-practice-panel {
        display: none;
      }
      #view-map.lg-level-2 #dq-card-wrap,
      #view-map.lg-level-2 #map-subtitle,
      #view-map.lg-level-2 #island-list,
      #view-map.lg-level-2 #lg-next-level-gate,
      #view-map.lg-level-2 #ios-hdr-practice,
      #view-map.lg-level-2 #lg-hsk1-checklist,
      #view-map.lg-level-2 #writing-hub-bar,
      #view-map.lg-level-2 #dt-hub-bar,
      #view-map.lg-level-2 #sp-hub-bar,
      #view-map.lg-level-2 #pod-hub-bar,
      #view-map.lg-level-2 #r4-hub-bar,
      #view-map.lg-level-2 #exam-hub-bar {
        display: none !important;
      }
      #view-map.lg-level-2.nav-tab-lessons #lg-hsk2-lessons-panel {
        display: block !important;
      }
      #view-map.lg-level-2.nav-tab-practice #lg-hsk2-practice-panel {
        display: block !important;
      }

      .lg-h2-hero {
        background: linear-gradient(145deg, rgba(0, 120, 88, 0.92), rgba(32, 14, 72, 0.96));
        border: 2.5px solid #00E676;
        border-radius: 22px;
        padding: 18px 15px;
        color: #FFFFFF;
        text-align: center;
        margin-bottom: 14px;
      }
      .lg-h2-hero h2 { margin: 0 0 6px; font-size: 1.12rem; color: #00E676; }
      .lg-h2-hero p { margin: 0 0 12px; font-size: 0.84rem; font-weight: 700; color: #E2F8EB; line-height: 1.45; }
      .lg-h2-btn {
        width: 100%;
        border-radius: 18px;
        padding: 16px 14px;
        font-size: 0.95rem;
        font-weight: 900;
        color: #FFFFFF;
        cursor: pointer;
        margin-bottom: 11px;
        text-align: center;
      }
      .lg-h2-green { border: 2px solid #00E676; background: linear-gradient(135deg, #00C853, #00897B); }
      .lg-h2-orange { border: 2px solid #FFD166; background: linear-gradient(135deg, #FF6F00, #FF2E93); }
      .lg-h2-cyan { border: 2px solid #00F0FF; background: linear-gradient(135deg, #7B2CBF, #00B4D8); }
      .lg-h2-pink { border: 2px solid #FF77C8; background: linear-gradient(135deg, #9B5DE5, #FF2E93); }
      .lg-h2-blue { border: 2px solid #FFD166; background: linear-gradient(135deg, #0077B6, #7B2CBF); }
      .lg-h2-red { border: 2.5px solid #FFD166; background: linear-gradient(135deg, #D90429, #9B5DE5); }

      /* Modal báo khóa cấp độ */
      .lg-lock-modal { z-index: 86; }
      .lg-lock-box { max-width: 470px; max-height: 88vh; overflow-y: auto; }
      .lg-modal-row {
        width: 100%;
        border: 1.5px solid #E3D2FA;
        background: #FAF7FF;
        border-radius: 13px;
        padding: 9px 11px;
        margin-bottom: 7px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        text-align: left;
        cursor: pointer;
      }
      .lg-modal-row.done { border-color: #00C853; background: #F0FFF6; }
      .lg-modal-row span:first-child { font-size: 0.84rem; font-weight: 800; color: #1E1038; }
      .lg-modal-row span:last-child {
        font-size: 0.78rem;
        font-weight: 900;
        color: #7B2CBF;
        background: #EFE4FF;
        padding: 3px 9px;
        border-radius: 999px;
      }
      .lg-modal-row.done span:last-child { color: #008A45; background: #D8F8E5; }
    `;
    document.head.appendChild(style);
  }

  // ===== TẠO CÁC THÀNH PHẦN GIAO DIỆN =====
  function ensureGateDOM() {
    const viewMap = $id('view-map');
    const islandList = $id('island-list');
    if (!viewMap || !islandList) return false;

    // 1. Thanh chuyển cấp độ HSK 1 | HSK 2 | HSK 3 ở đầu #view-map
    if (!$id('lg-level-switcher')) {
      const bar = document.createElement('div');
      bar.id = 'lg-level-switcher';
      bar.className = 'lg-level-bar';
      bar.innerHTML = `
        <button id="lg-btn-lvl1" class="lg-lvl-btn active" type="button"></button>
        <button id="lg-btn-lvl2" class="lg-lvl-btn" type="button"></button>
        <button id="lg-btn-lvl3" class="lg-lvl-btn" type="button"></button>
      `;
      viewMap.insertBefore(bar, viewMap.firstChild);

      $id('lg-btn-lvl1').addEventListener('click', () => switchLevel(1));
      $id('lg-btn-lvl2').addEventListener('click', () => {
        const evalRes = evaluateHsk1Tasks();
        if (evalRes.hsk2Unlocked) switchLevel(2);
        else openLockModal(2);
      });
      $id('lg-btn-lvl3').addEventListener('click', () => openLockModal(3));
    }

    // 2. Bảng Checklist 6/6 ngay dưới #ios-hdr-practice trong tab Practice
    if (!$id('lg-hsk1-checklist')) {
      const card = document.createElement('div');
      card.id = 'lg-hsk1-checklist';
      card.className = 'lg-check-card';
      const hdrPractice = $id('ios-hdr-practice');
      if (hdrPractice && hdrPractice.parentNode === viewMap) {
        viewMap.insertBefore(card, hdrPractice.nextSibling);
      } else {
        viewMap.insertBefore(card, islandList);
      }
    }

    // 3. Thẻ Cổng HSK 2 thống nhất ở cuối tab Lessons
    if (!$id('lg-next-level-gate')) {
      const gate = document.createElement('div');
      gate.id = 'lg-next-level-gate';
      gate.className = 'hsk2-gate-card';
      viewMap.insertBefore(gate, islandList.nextSibling);
    }

    // 4. Khung hiển thị của Cấp độ HSK 2 (Bài học & 6 mục Practice HSK 2 -> mở HSK 3)
    if (!$id('lg-hsk2-lessons-panel')) {
      const p2L = document.createElement('div');
      p2L.id = 'lg-hsk2-lessons-panel';
      viewMap.appendChild(p2L);
    }
    if (!$id('lg-hsk2-practice-panel')) {
      const p2P = document.createElement('div');
      p2P.id = 'lg-hsk2-practice-panel';
      viewMap.appendChild(p2P);
    }

    return true;
  }

  function switchLevel(lvl) {
    activeLevel = lvl === 2 ? 2 : 1;
    const viewMap = $id('view-map');
    if (viewMap) {
      viewMap.classList.toggle('lg-level-2', activeLevel === 2);
    }
    syncAllGateUI();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function jumpToPracticeTask(triggerId) {
    const modal = $id('modal-lg-lock');
    if (modal) modal.classList.add('hidden');
    if (activeLevel !== 1) switchLevel(1);
    const btn = $id(triggerId);
    if (btn) btn.click();
  }

  function syncAllGateUI() {
    if (!$id('lg-level-switcher')) return;
    const info = evaluateHsk1Tasks();

    // 1. Cập nhật Thanh 3 Cấp Độ
    const b1 = $id('lg-btn-lvl1');
    const b2 = $id('lg-btn-lvl2');
    const b3 = $id('lg-btn-lvl3');
    b1.textContent = `🌟 ${gt().lvl1}`;
    b2.textContent = info.hsk2Unlocked ? `🔓 ${gt().lvl2}` : `🔒 ${gt().lvl2}`;
    b3.textContent = `🔒 ${gt().lvl3}`;

    b1.classList.toggle('active', activeLevel === 1);
    b2.classList.toggle('active', activeLevel === 2);
    b2.classList.toggle('unlocked', info.hsk2Unlocked);

    // 2. Cập nhật Bảng Checklist 6/6 trong tab Practice
    const checkCard = $id('lg-hsk1-checklist');
    if (checkCard) {
      const pct = Math.round((info.completedCount / info.totalTasks) * 100);
      checkCard.classList.toggle('unlocked', info.hsk2Unlocked);

      const rowsHtml = info.tasks.map((t) => `
        <button class="lg-task-row${t.ok ? ' done' : ''}" data-trigger="${t.triggerId}" type="button">
          <span class="lg-task-name">${t.ok ? '✅' : '⏳'} ${esc(t.label)}</span>
          <span class="lg-task-val">${t.cur}/${t.req}</span>
        </button>
      `).join('');

      checkCard.innerHTML = `
        <div class="lg-check-hdr">
          <span class="lg-check-title">${info.hsk2Unlocked ? gt().checklistDoneTitle : gt().checklistTitle}</span>
          <span class="lg-check-badge">${info.completedCount}/${info.totalTasks}</span>
        </div>
        <p class="lg-check-sub">
          ${info.hsk2Unlocked
            ? (info.parentOverride && !info.allCompleted ? gt().parentOverrideNote : gt().checklistUnlockedSub)
            : gt().checklistSub(info.completedCount)}
        </p>
        <div class="lg-pbar"><div class="lg-pbar-fill" style="width:${info.hsk2Unlocked ? 100 : pct}%"></div></div>
        <div class="lg-task-list">${rowsHtml}</div>
        ${info.hsk2Unlocked ? `<button id="lg-chk-go-hsk2" class="lg-enter-btn" type="button">${gt().enterHsk2Btn}</button>` : ''}
      `;

      checkCard.querySelectorAll('.lg-task-row').forEach((r) => {
        r.addEventListener('click', () => jumpToPracticeTask(r.dataset.trigger));
      });
      const go2 = $id('lg-chk-go-hsk2');
      if (go2) go2.addEventListener('click', () => switchLevel(2));
    }

    // 3. Cập nhật nhãn nút Podcast & Exam cho đồng bộ với Checklist 6/6
    const podBtn = $id('btn-open-podcast');
    if (podBtn) {
      const targetTxt = gt().podBtnLabel(info.podDone, info.podTotal);
      if (podBtn.textContent !== targetTxt) podBtn.textContent = targetTxt;
    }
    const examBtn = $id('btn-open-hsk1-exam');
    if (examBtn) {
      const targetTxt = gt().examBtnLabel(info.examPassed, info.examReq);
      if (examBtn.textContent !== targetTxt) examBtn.textContent = targetTxt;
    }

    // 4. Cập nhật Thẻ Cổng HSK 2 ở cuối tab Lessons
    const gate = $id('lg-next-level-gate');
    if (gate) {
      gate.classList.toggle('unlocked', info.hsk2Unlocked);
      gate.innerHTML = info.hsk2Unlocked
        ? `
          <div class="hsk2-gate-title">${gt().gateUnlockedTitle}</div>
          <div class="hsk2-gate-sub">${gt().gateUnlockedSub}</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button id="lg-gate-enter2" class="hsk2-gate-btn" type="button">${gt().gateSwitchHsk2Btn}</button>
            <button id="lg-gate-cert" class="hsk2-gate-btn" style="background:linear-gradient(135deg,#00F0FF,#9B5DE5);color:#FFFFFF;" type="button">${gt().gateCertBtn}</button>
          </div>
        `
        : `
          <div class="hsk2-gate-title">${gt().gateLockedTitle}</div>
          <div class="hsk2-gate-sub">${gt().gateLockedSub(info.completedCount)}</div>
          <button id="lg-gate-go-prac" class="hsk2-gate-btn" type="button">${gt().gateGoPracticeBtn}</button>
        `;

      const enter2 = $id('lg-gate-enter2');
      if (enter2) enter2.addEventListener('click', () => switchLevel(2));
      const certBtn = $id('lg-gate-cert');
      if (certBtn) certBtn.addEventListener('click', () => {
        const oldCert = $id('btn-gate-cert');
        if (oldCert) oldCert.click();
        else $id('btn-open-hsk1-exam')?.click();
      });
      const goPrac = $id('lg-gate-go-prac');
      if (goPrac) goPrac.addEventListener('click', () => {
        const tabBtn = document.querySelector('#ios-bottom-nav .ios-nav-item[data-tab="practice"]');
        if (tabBtn) tabBtn.click();
      });
    }

    // 5. Render khung HSK 2 (Lessons + 6 mục Practice mới để mở HSK 3)
    renderHsk2Panels();
  }

  function renderHsk2Panels() {
    const p2L = $id('lg-hsk2-lessons-panel');
    const p2P = $id('lg-hsk2-practice-panel');
    if (p2L) {
      p2L.innerHTML = `
        <div class="lg-h2-hero">
          <h2>${gt().hsk2LessonsTitle}</h2>
          <p>${gt().hsk2LessonsSub}</p>
          <button id="lg-h2-back1" class="hsk2-gate-btn" type="button">${gt().hsk2BackHsk1}</button>
        </div>
        <div class="hsk2-gate-card">
          <div class="hsk2-gate-title">${gt().hsk3GateTitle}</div>
          <div class="hsk2-gate-sub">${gt().hsk3GateSub}</div>
        </div>
      `;
      $id('lg-h2-back1').addEventListener('click', () => switchLevel(1));
    }

    if (p2P) {
      const itemsHtml = gt().hsk2Items.map((it) => `
        <button class="lg-h2-btn ${it.cls}" type="button">${it.icon} ${esc(it.title)}</button>
      `).join('');

      p2P.innerHTML = `
        <div class="lg-h2-hero" style="text-align:left;padding:15px;">
          <h2 style="font-size:1.04rem;">${gt().hsk2PracticeTitle}</h2>
          <p style="margin-bottom:0;">${gt().hsk2PracticeSub}</p>
        </div>
        <div id="lg-h2-items-wrap">${itemsHtml}</div>
      `;
      p2P.querySelectorAll('.lg-h2-btn').forEach((b) => {
        b.addEventListener('click', () => alert(gt().hsk2ComingToast));
      });
    }
  }

  // ===== MODAL THÔNG BÁO CÁC MỤC CÒN THIẾU KHI BẤM VÀO CẤP ĐỘ ĐANG KHÓA =====
  function ensureLockModal() {
    if ($id('modal-lg-lock')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-lg-lock';
    modal.className = 'modal lg-lock-modal hidden';
    modal.innerHTML = `
      <div class="modal-content lg-lock-box">
        <div class="modal-header">
          <h2 id="lg-lock-title"></h2>
          <button id="btn-close-lg-lock" class="close-btn" type="button">✕</button>
        </div>
        <p id="lg-lock-sub" style="font-size:0.84rem;font-weight:700;color:#5A467A;margin:0 0 12px;line-height:1.45;"></p>
        <div id="lg-lock-body"></div>
      </div>
    `;
    document.body.appendChild(modal);
    $id('btn-close-lg-lock').addEventListener('click', () => $id('modal-lg-lock').classList.add('hidden'));
  }

  function openLockModal(targetLevel) {
    ensureLockModal();
    const body = $id('lg-lock-body');

    if (targetLevel === 2) {
      const info = evaluateHsk1Tasks();
      $id('lg-lock-title').textContent = gt().lockModalTitle2;
      $id('lg-lock-sub').textContent = gt().lockModalSub2;
      body.innerHTML = info.tasks.map((t) => `
        <button class="lg-modal-row${t.ok ? ' done' : ''}" data-trigger="${t.triggerId}" type="button">
          <span>${t.ok ? '✅' : '🔒'} ${esc(t.label)}</span>
          <span>${t.cur}/${t.req}</span>
        </button>
      `).join('');
      body.querySelectorAll('.lg-modal-row').forEach((r) => {
        r.addEventListener('click', () => jumpToPracticeTask(r.dataset.trigger));
      });
    } else {
      $id('lg-lock-title').textContent = gt().lockModalTitle3;
      $id('lg-lock-sub').textContent = gt().lockModalSub3;
      body.innerHTML = gt().hsk2Items.map((it) => `
        <div class="lg-modal-row" style="cursor:default;">
          <span>🔒 ${it.icon} ${esc(it.title)}</span>
          <span>HSK 2</span>
        </div>
      `).join('');
    }

    $id('modal-lg-lock').classList.remove('hidden');
  }

  // ===== API CHUNG CHO CÁC BẢN CẬP NHẬT HSK 2 & HSK 3 SAU NÀY =====
  window.HSK_LEVEL_GATE = {
    getActiveLevel: () => activeLevel,
    getHsk1Progress: evaluateHsk1Tasks,
    isHsk2Unlocked: () => evaluateHsk1Tasks().hsk2Unlocked,
    switchLevel
  };

  // ===== KHỞI TẠO =====
  function initLevelGateAddon() {
    injectGateStyles();

    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensureGateDOM()) {
        syncAllGateUI();
        if (tries > 15) clearInterval(timer);
      } else if (tries > 55) {
        clearInterval(timer);
      }
    }, 180);

    // Liên tục cập nhật tiến độ 6/6 và theo dõi Podcast đang phát
    setInterval(() => {
      trackPodcastPlayback();
      syncAllGateUI();
    }, 1200);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => setTimeout(syncAllGateUI, 50));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLevelGateAddon);
  } else {
    initLevelGateAddon();
  }
})();
