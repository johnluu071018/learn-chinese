// ===== LEARN CHINESE HSK 1 - UPDATE 1.7 (CHINESE VOCABULARY SPEAKING PRACTICE) =====
(function () {
  const SP_STORAGE_KEY = 'hsk1_kids_speaking_practice_v1';

  const SP_TEXT = {
    vi: {
      hubBtn: (done, total) => `🎤 Chinese Vocabulary Speaking Practice (${done}/${total})`,
      modalTitle: '🎤 Chinese Vocabulary Speaking Practice',
      modalSub: 'Nhìn nghĩa Tiếng Việt / Tiếng Anh và đọc ngay tiếng Trung trong 5–10 giây trước khi hết giờ!',
      tabVocab: '📝 Test Từ Vựng (10 câu)',
      tabSentences: '💬 Test Câu Phản Xạ (10 câu)',
      mixCardTitle: '🎲 Bài Test Tổng Hợp Ngẫu Nhiên',
      mixCardSub: 'Trộn 10 từ ngẫu nhiên trong các bài đã học',
      stageTestTitle: (n, title) => `Bài Test ${n}: ${title}`,
      stageTestSub: '10 từ vựng • Thời gian 5–7 giây/câu',
      sentTestTitle: (n) => `Phản Xạ Câu — Bài Test ${n}`,
      sentTestSub: '10 câu giao tiếp • Thời gian 6–10 giây/câu',
      bestScore: (s) => `🏆 Cao nhất: ${s}/10`,
      notTried: 'Chưa làm',
      startBtn: 'Bắt đầu ▶️',
      backListBtn: '⬅️ Chọn bài test',
      qPromptLabel: 'Hãy đọc nhanh bằng tiếng Trung:',
      secUnit: 'giây',
      listeningNow: '🔴 Đang lắng nghe... Hãy đọc to rõ ngay!',
      heardPrefix: 'Máy đang nghe:',
      tapMicStart: '🎙️ Bấm để bật Micro & đếm ngược',
      waitingTapHint: 'iPhone/trình duyệt yêu cầu chạm nhẹ vào nút Micro để bắt đầu câu này.',
      passMsg: (pct) => `🎉 Chính xác ${pct}%! Phản xạ siêu nhanh!`,
      timeoutMsg: '⏰ Hết giờ rồi! Nghe đáp án và nhớ cho lần sau nhé!',
      wrongMsg: (pct) => `💡 Mới đạt ${pct}% (cần ≥ 80%). Nghe lại đáp án nhé!`,
      micUnsupported: '⚠️ Trình duyệt này không hỗ trợ nhận diện giọng nói tiếng Trung (hãy mở bằng Safari trên iPhone hoặc Chrome).',
      btnNextNow: 'Câu tiếp theo ➡️',
      btnSkip: '⏭️ Bỏ qua câu này',
      resultTitleWin: '🏆 PHẢN XẠ SIÊU ĐỈNH!',
      resultTitleGood: '👏 LÀM TỐT LẮM!',
      resultTitleTry: '💪 CỐ LÊN NHÉ!',
      resultReward3: 'Thưởng +3 ⭐ vào túi sao!',
      resultReward1: 'Thưởng +1 ⭐ khích lệ!',
      resultReward0: 'Ôn lại các câu chưa đọc kịp bên dưới rồi thử lại nhé!',
      reviewHeader: 'Chi tiết 10 câu vừa làm (bấm 🔊 để nghe lại):',
      retryTestBtn: '🔄 Làm lại bài này',
      chooseOtherBtn: '📋 Chọn bài test khác',
      noDataErr: 'Đang tải dữ liệu từ vựng, bạn thử mở lại sau 1 giây nhé!'
    },
    en: {
      hubBtn: (done, total) => `🎤 Chinese Vocabulary Speaking Practice (${done}/${total})`,
      modalTitle: '🎤 Chinese Vocabulary Speaking Practice',
      modalSub: 'Read the English / Vietnamese prompt and speak the Chinese answer within 5–10 seconds!',
      tabVocab: '📝 Vocab Tests (10 Qs)',
      tabSentences: '💬 Sentence Tests (10 Qs)',
      mixCardTitle: '🎲 Mixed Learned Words Test',
      mixCardSub: '10 random words from your studied stages',
      stageTestTitle: (n, title) => `Speaking Test ${n}: ${title}`,
      stageTestSub: '10 vocabulary words • 5–7s per word',
      sentTestTitle: (n) => `Sentence Reflex — Test ${n}`,
      sentTestSub: '10 daily sentences • 6–10s per sentence',
      bestScore: (s) => `🏆 Best: ${s}/10`,
      notTried: 'New',
      startBtn: 'Start ▶️',
      backListBtn: '⬅️ All Tests',
      qPromptLabel: 'Speak this in Chinese right now:',
      secUnit: 's',
      listeningNow: '🔴 Listening... Speak clearly now!',
      heardPrefix: 'Hearing:',
      tapMicStart: '🎙️ Tap Mic to Start & Countdown',
      waitingTapHint: 'Your browser needs a quick tap on the Mic button to listen for this question.',
      passMsg: (pct) => `🎉 ${pct}% Accurate! Super fast!`,
      timeoutMsg: "⏰ Time's up! Listen to the answer and remember it!",
      wrongMsg: (pct) => `💡 Reached ${pct}% (need ≥ 80%). Listen to the answer!`,
      micUnsupported: '⚠️ Speech recognition is not supported on this browser (please use Safari on iPhone or Chrome).',
      btnNextNow: 'Next Question ➡️',
      btnSkip: '⏭️ Skip',
      resultTitleWin: '🏆 AMAZING SPEAKING REFLEX!',
      resultTitleGood: '👏 GREAT JOB!',
      resultTitleTry: '💪 KEEP PRACTICING!',
      resultReward3: '+3 ⭐ bonus stars earned!',
      resultReward1: '+1 ⭐ bonus star earned!',
      resultReward0: 'Review the missed items below and try again!',
      reviewHeader: 'Review all 10 questions (tap 🔊 to listen):',
      retryTestBtn: '🔄 Retry Test',
      chooseOtherBtn: '📋 Other Tests',
      noDataErr: 'Vocabulary data is still loading, please try again in a second!'
    }
  };

  const HOMOPHONE_GROUPS = ['他她它', '的得地', '做坐', '在再', '么吗', '两俩'];
  const DIGIT_TO_ZH = {
    '0': '零', '1': '一', '2': '二', '3': '三', '4': '四',
    '5': '五', '6': '六', '7': '七', '8': '八', '9': '九'
  };

  let spState = loadSpState();
  let activeTab = 'vocab'; // 'vocab' | 'sentences'
  let activeView = 'list'; // 'list' | 'play' | 'result'

  // Active test session state
  let currentTestMeta = null;
  let questions = [];
  let qIdx = 0;
  let score = 0;
  let resultsLog = [];

  // Per-question runtime state
  let qResolved = false;
  let countdownTotal = 5;
  let countdownLeft = 5;
  let countdownTimer = null;
  let autoAdvanceTimer = null;
  let activeRec = null;
  let bestScoreThisQ = 0;
  let bestHeardThisQ = '';
  let micRunning = false;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function spt() {
    return SP_TEXT[getLang()] || SP_TEXT.vi;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArr(arr) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function loadSpState() {
    try {
      const raw = localStorage.getItem(SP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.bestScores === 'object') {
          return { bestScores: parsed.bestScores || {} };
        }
      }
    } catch (e) {}
    return { bestScores: {} };
  }

  function saveSpState() {
    localStorage.setItem(SP_STORAGE_KEY, JSON.stringify(spState));
    updateSpeakingHubBtn();
  }

  // ===== TÍNH THỜI GIAN ĐẾM NGƯỢC 5–10 GIÂY THEO ĐỘ DÀI CÂU/TỪ =====
  function cleanZh(str) {
    let s = String(str || '').replace(/10/g, '十');
    s = s.replace(/[0-9]/g, (d) => DIGIT_TO_ZH[d] || d);
    return s.replace(/[^\u4e00-\u9fff]/g, '');
  }

  function calcTimeLimitSeconds(hanzi) {
    const len = Array.from(cleanZh(hanzi)).length;
    if (len <= 2) return 5;
    if (len === 3) return 6;
    if (len === 4) return 7;
    if (len <= 6) return 8;
    if (len <= 8) return 9;
    return 10;
  }

  // ===== CHẤM ĐIỂM GIỌNG ĐỌC TIẾNG TRUNG (0 - 100%) =====
  function isSameChar(a, b) {
    if (a === b) return true;
    for (const grp of HOMOPHONE_GROUPS) {
      if (grp.includes(a) && grp.includes(b)) return true;
    }
    return false;
  }

  function calcSpeechScore(targetZh, transcripts) {
    const target = cleanZh(targetZh);
    if (!target) return { score: 0, heard: '' };

    const tArr = Array.from(target);
    let best = 0;
    let bestHeard = '';

    transcripts.forEach((raw) => {
      const heardClean = cleanZh(raw);
      if (!heardClean) return;
      if (!bestHeard) bestHeard = raw;

      const hArr = Array.from(heardClean);
      const dp = Array.from({ length: tArr.length + 1 }, () => new Array(hArr.length + 1).fill(0));
      for (let i = 0; i <= tArr.length; i++) dp[i][0] = i;
      for (let j = 0; j <= hArr.length; j++) dp[0][j] = j;

      for (let i = 1; i <= tArr.length; i++) {
        for (let j = 1; j <= hArr.length; j++) {
          const cost = isSameChar(tArr[i - 1], hArr[j - 1]) ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
      }

      const maxLen = Math.max(tArr.length, hArr.length);
      let pct = Math.round(((maxLen - dp[tArr.length][hArr.length]) / maxLen) * 100);

      // Nếu người học nói dư 1-2 tiếng đệm nhưng chứa trọn vẹn đáp án đúng
      if (hArr.length > tArr.length) {
        for (let start = 0; start <= hArr.length - tArr.length; start++) {
          let matchAll = true;
          for (let k = 0; k < tArr.length; k++) {
            if (!isSameChar(tArr[k], hArr[start + k])) {
              matchAll = false;
              break;
            }
          }
          if (matchAll) {
            const extra = hArr.length - tArr.length;
            pct = Math.max(pct, extra <= 2 ? 92 : 82);
            break;
          }
        }
      }

      if (pct > best) {
        best = pct;
        bestHeard = raw;
      }
    });

    return { score: Math.min(100, Math.max(0, best)), heard: bestHeard };
  }

  // ===== QUẢN LÝ ÂM THANH, TIMER & MICRO =====
  function clearTimersAndMic() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
    stopMicOnly();
  }

  function stopMicOnly() {
    micRunning = false;
    if (activeRec) {
      try {
        activeRec.onresult = null;
        activeRec.onerror = null;
        activeRec.onend = null;
        activeRec.abort();
      } catch (e) {}
      activeRec = null;
    }
  }

  function speakZhSafe(textOrItem) {
    if (!textOrItem) return;
    if (typeof textOrItem === 'object' && textOrItem._origWord && typeof speakWordChinese === 'function') {
      speakWordChinese(textOrItem._origWord);
      return;
    }
    const str = typeof textOrItem === 'string' ? textOrItem : textOrItem.hanzi;
    if (typeof speakText === 'function') {
      speakText(str, 'zh-CN', 0.82);
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(str);
      u.lang = 'zh-CN';
      u.rate = 0.82;
      window.speechSynthesis.speak(u);
    }
  }

  // ===== TẠO DANH SÁCH BÀI TEST (MỖI BÀI 10 CÂU) =====
  function normalizeWordItem(w) {
    return {
      id: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin || '',
      vi: (w.meaning && w.meaning.vi) || '',
      en: (w.meaning && w.meaning.en) || (w.meaning && w.meaning.vi) || '',
      icon: w.icon || '🌟',
      _origWord: w
    };
  }

  function normalizeSentenceItem(s) {
    return {
      id: s.id,
      hanzi: s.hanzi,
      pinyin: s.pinyin || '',
      vi: s.vi || '',
      en: s.en || s.vi || '',
      icon: s.icon || '💬',
      _origWord: null
    };
  }

  function getVocabTestsList() {
    if (typeof islandsData === 'undefined' || !Array.isArray(islandsData) || !islandsData.length) {
      return [];
    }
    const lang = getLang();
    const list = [];

    // 1. Bài test tổng hợp 10 từ ngẫu nhiên trong các từ đã học
    const learnedSet = new Set();
    if (typeof state !== 'undefined' && state && state.islandsProgress) {
      Object.values(state.islandsProgress).forEach((p) => {
        if (p && Array.isArray(p.learnedIds)) {
          p.learnedIds.forEach((id) => learnedSet.add(id));
        }
      });
    }
    const learnedWords = [];
    islandsData.forEach((isl) => {
      (isl.words || []).forEach((w) => {
        if (learnedSet.has(w.id)) learnedWords.push(normalizeWordItem(w));
      });
    });
    const fallbackWords = (islandsData[0] && islandsData[0].words || []).map(normalizeWordItem);
    const mixPool = learnedWords.length >= 10 ? learnedWords : learnedWords.concat(
      fallbackWords.filter((fw) => !learnedWords.some((lw) => lw.id === fw.id))
    );

    list.push({
      id: 'vocab_mix',
      icon: '🎲',
      title: spt().mixCardTitle,
      sub: spt().mixCardSub,
      buildQuestions: () => shuffleArr(mixPool).slice(0, 10)
    });

    // 2. 15 bài test tương ứng 15 màn HSK 1 (mỗi màn 10 từ)
    islandsData.forEach((isl) => {
      const stageTitle = (isl.title && (isl.title[lang] || isl.title.vi)) || `HSK 1 - ${isl.order}`;
      list.push({
        id: `vocab_stage_${isl.order}`,
        icon: '📝',
        title: spt().stageTestTitle(isl.order, stageTitle),
        sub: spt().stageTestSub,
        buildQuestions: () => shuffleArr((isl.words || []).map(normalizeWordItem)).slice(0, 10)
      });
    });

    return list;
  }

  function getSentenceTestsList() {
    const bank = Array.isArray(window.HSK1_SENTENCES) ? window.HSK1_SENTENCES : [];
    if (bank.length < 10) return [];
    const totalTests = Math.floor(bank.length / 10);
    const list = [];

    for (let i = 0; i < totalTests; i++) {
      const slice = bank.slice(i * 10, i * 10 + 10);
      list.push({
        id: `sent_test_${i + 1}`,
        icon: '💬',
        title: spt().sentTestTitle(i + 1),
        sub: spt().sentTestSub,
        buildQuestions: () => shuffleArr(slice.map(normalizeSentenceItem))
      });
    }
    return list;
  }

  function getCompletedTestsSummary() {
    const vocabTotal = (typeof islandsData !== 'undefined' && Array.isArray(islandsData)) ? islandsData.length + 1 : 16;
    const sentTotal = Array.isArray(window.HSK1_SENTENCES) ? Math.floor(window.HSK1_SENTENCES.length / 10) : 0;
    const total = vocabTotal + sentTotal;
    const passed = Object.values(spState.bestScores).filter((s) => Number(s) >= 8).length;
    return { passed, total };
  }

  // ===== CHÈN CSS =====
  function injectSpeakingStyles() {
    if ($id('update-1-7-sp-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-1-7-sp-styles';
    style.textContent = `
      .sp-hub-bar {
        margin: -8px 0 18px;
      }
      .sp-hub-btn {
        width: 100%;
        border: 2px solid #00F0FF;
        border-radius: 16px;
        padding: 12px 14px;
        background: linear-gradient(135deg, rgba(123, 44, 191, 0.94), rgba(0, 180, 216, 0.92));
        color: #FFFFFF;
        font-size: 0.9rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(0, 240, 255, 0.28);
        transition: transform 0.14s ease;
      }
      .sp-hub-btn:active { transform: scale(0.97); }

      .sp-modal { z-index: 66; }
      .sp-modal-box {
        max-width: 520px;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
      }
      .sp-version-pill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #0077B6;
        background: #E0F7FF;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .sp-sub {
        font-size: 0.84rem;
        font-weight: 700;
        color: #5A467A;
        margin: 0 0 10px;
        line-height: 1.4;
      }
      .sp-tabs {
        display: flex;
        gap: 6px;
        background: #F4EBFF;
        padding: 4px;
        border-radius: 14px;
        margin-bottom: 10px;
      }
      .sp-tab-btn {
        flex: 1;
        border: none;
        background: transparent;
        color: #5A467A;
        font-size: 0.82rem;
        font-weight: 800;
        padding: 9px 6px;
        border-radius: 10px;
        cursor: pointer;
      }
      .sp-tab-btn.active {
        background: #FFFFFF;
        color: #C4126B;
        box-shadow: 0 2px 8px rgba(30, 16, 56, 0.12);
      }
      .sp-test-list {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 9px;
        padding-right: 2px;
      }
      .sp-test-card {
        width: 100%;
        border: 2px solid #E3D2FA;
        background: #FAF7FF;
        border-radius: 16px;
        padding: 12px 13px;
        text-align: left;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .sp-test-card.passed {
        border-color: #00C853;
        background: #F0FFF6;
      }
      .sp-test-card:active { transform: scale(0.98); }
      .sp-test-left { min-width: 0; flex: 1; }
      .sp-test-title {
        font-size: 0.94rem;
        font-weight: 900;
        color: #1E1038;
        margin-bottom: 3px;
      }
      .sp-test-sub {
        font-size: 0.78rem;
        font-weight: 700;
        color: #6B5A8E;
      }
      .sp-test-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 5px;
        flex-shrink: 0;
      }
      .sp-score-pill {
        font-size: 0.74rem;
        font-weight: 900;
        padding: 2px 8px;
        border-radius: 999px;
        background: #EFE4FF;
        color: #7B2CBF;
      }
      .sp-test-card.passed .sp-score-pill {
        background: #D8F8E5;
        color: #008A45;
      }
      .sp-start-tag {
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 0.78rem;
        font-weight: 900;
        padding: 6px 10px;
        border-radius: 10px;
      }

      /* Màn hình làm bài Speaking Test */
      .sp-play-wrap {
        display: flex;
        flex-direction: column;
        overflow-y: auto;
      }
      .sp-play-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      .sp-back-btn {
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #1E1038;
        font-size: 0.8rem;
        font-weight: 800;
        padding: 6px 10px;
        border-radius: 10px;
        cursor: pointer;
      }
      .sp-step-badge {
        font-size: 0.86rem;
        font-weight: 900;
        color: #7B2CBF;
      }
      .sp-q-progress {
        width: 100%;
        height: 8px;
        background: #EFE4FF;
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 12px;
      }
      .sp-q-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #FF2E93, #00F0FF);
        transition: width 0.25s ease;
      }
      .sp-timer-box {
        background: #F8F4FF;
        border: 2px solid #DFCEF7;
        border-radius: 16px;
        padding: 10px 12px;
        margin-bottom: 12px;
      }
      .sp-timer-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 6px;
      }
      .sp-timer-label {
        font-size: 0.8rem;
        font-weight: 800;
        color: #5A467A;
      }
      .sp-timer-sec {
        font-size: 1.15rem;
        font-weight: 900;
        color: #0077B6;
      }
      .sp-timer-sec.urgent { color: #E63946; }
      .sp-timer-track {
        width: 100%;
        height: 12px;
        background: #E5D6FA;
        border-radius: 999px;
        overflow: hidden;
      }
      .sp-timer-bar {
        height: 100%;
        width: 100%;
        background: linear-gradient(90deg, #00C853, #00B4D8);
        transition: width 0.1s linear;
      }
      .sp-timer-bar.warn { background: linear-gradient(90deg, #FFB703, #FB8500); }
      .sp-timer-bar.urgent { background: linear-gradient(90deg, #FF1744, #D90429); }

      .sp-prompt-card {
        background: linear-gradient(155deg, #FFFFFF, #F5EEFF);
        border: 3px solid #FF2E93;
        border-radius: 22px;
        padding: 20px 14px;
        text-align: center;
        margin-bottom: 12px;
        box-shadow: 0 8px 20px rgba(255, 46, 147, 0.15);
      }
      .sp-prompt-hint {
        font-size: 0.8rem;
        font-weight: 800;
        color: #7B2CBF;
        margin-bottom: 6px;
      }
      .sp-prompt-icon {
        font-size: 2.8rem;
        line-height: 1.1;
        margin-bottom: 6px;
      }
      .sp-prompt-text {
        font-size: 1.48rem;
        font-weight: 900;
        color: #1E1038;
        line-height: 1.3;
      }
      .sp-answer-reveal {
        margin-top: 12px;
        padding-top: 10px;
        border-top: 2px dashed #DFCEF7;
      }
      .sp-ans-zh {
        font-size: 1.85rem;
        font-weight: 900;
        color: #008A45;
        line-height: 1.2;
      }
      .sp-ans-zh.missed { color: #C4126B; }
      .sp-ans-py {
        font-size: 0.96rem;
        font-weight: 800;
        color: #5A467A;
        margin-top: 3px;
      }

      .sp-mic-box {
        text-align: center;
        margin-bottom: 8px;
      }
      .sp-mic-btn {
        width: 100%;
        border: none;
        border-radius: 16px;
        padding: 14px;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 1rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 5px 16px rgba(255, 46, 147, 0.35);
      }
      .sp-mic-btn.listening {
        background: linear-gradient(135deg, #FF1744, #FF6D00);
        animation: spPulse 1s infinite;
      }
      @keyframes spPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
      }
      .sp-heard-live {
        margin-top: 8px;
        min-height: 22px;
        font-size: 0.88rem;
        font-weight: 800;
        color: #463269;
      }
      .sp-feedback {
        margin-top: 6px;
        min-height: 24px;
        font-size: 0.94rem;
        font-weight: 900;
        text-align: center;
        line-height: 1.35;
      }
      .sp-play-footer {
        display: flex;
        gap: 8px;
        margin-top: 10px;
      }
      .sp-skip-btn {
        flex: 1;
        border: 1.5px solid #DFCEF7;
        background: #FAF7FF;
        color: #6B5A8E;
        font-size: 0.84rem;
        font-weight: 800;
        padding: 10px;
        border-radius: 12px;
        cursor: pointer;
      }

      /* Màn hình Tổng kết 10 câu */
      .sp-result-wrap {
        overflow-y: auto;
        flex: 1;
        text-align: center;
      }
      .sp-res-emoji { font-size: 3.4rem; }
      .sp-res-title {
        margin: 6px 0 4px;
        font-size: 1.3rem;
        color: #C4126B;
      }
      .sp-res-score {
        font-size: 2rem;
        font-weight: 900;
        color: #1E1038;
        margin: 0 0 4px;
      }
      .sp-res-sub {
        font-size: 0.88rem;
        font-weight: 800;
        color: #008A45;
        margin: 0 0 12px;
      }
      .sp-review-title {
        text-align: left;
        font-size: 0.84rem;
        font-weight: 900;
        color: #7B2CBF;
        margin: 10px 0 8px;
      }
      .sp-review-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
        margin-bottom: 14px;
      }
      .sp-review-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        text-align: left;
        background: #FAF7FF;
        border: 1.5px solid #E3D2FA;
        border-radius: 13px;
        padding: 9px 10px;
      }
      .sp-review-row.ok { border-color: #00C853; background: #F0FFF6; }
      .sp-review-row.fail { border-color: #FF4D6D; background: #FFF2F5; }
      .sp-rev-zh { font-size: 1.05rem; font-weight: 900; color: #1E1038; }
      .sp-rev-meta { font-size: 0.78rem; font-weight: 700; color: #5A467A; }
      .sp-rev-listen {
        border: none;
        background: #E4F7FF;
        color: #0077B6;
        border-radius: 10px;
        padding: 7px 10px;
        font-size: 0.9rem;
        font-weight: 900;
        cursor: pointer;
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== NÚT NGOÀI MÀN HÌNH CHÍNH =====
  function ensureSpeakingHubBtn() {
    if ($id('sp-hub-bar')) return true;
    const islandList = $id('island-list');
    if (!islandList || !islandList.parentNode) return false;

    const bar = document.createElement('div');
    bar.id = 'sp-hub-bar';
    bar.className = 'sp-hub-bar';
    bar.innerHTML = `<button id="btn-open-speaking-practice" class="sp-hub-btn" type="button"></button>`;

    islandList.parentNode.insertBefore(bar, islandList);
    $id('btn-open-speaking-practice').addEventListener('click', openSpeakingModal);
    updateSpeakingHubBtn();
    return true;
  }

  function updateSpeakingHubBtn() {
    const btn = $id('btn-open-speaking-practice');
    if (!btn) return;
    const { passed, total } = getCompletedTestsSummary();
    btn.textContent = spt().hubBtn(passed, total);
  }

  // ===== MODAL CHÍNH =====
  function ensureSpeakingModal() {
    if ($id('modal-speaking-practice')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-speaking-practice';
    modal.className = 'modal sp-modal hidden';
    modal.innerHTML = `
      <div class="modal-content sp-modal-box">
        <div class="modal-header">
          <h2 id="sp-modal-title"></h2>
          <button id="btn-close-sp" class="close-btn" type="button">✕</button>
        </div>
        <div id="sp-body" style="display:flex;flex-direction:column;flex:1;min-height:0;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-sp').addEventListener('click', () => {
      clearTimersAndMic();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      $id('modal-speaking-practice').classList.add('hidden');
    });
  }

  function openSpeakingModal() {
    ensureSpeakingModal();
    activeView = 'list';
    $id('modal-speaking-practice').classList.remove('hidden');
    renderSpeakingView();
  }

  function renderSpeakingView() {
    $id('sp-modal-title').innerHTML = `${spt().modalTitle}<span class="sp-version-pill">v1.7</span>`;
    if (activeView === 'list') {
      renderTestListView();
    } else if (activeView === 'play') {
      renderQuestionView();
    } else {
      renderResultView();
    }
  }

  // ===== MÀN HÌNH 1: DANH SÁCH BÀI TEST =====
  function renderTestListView() {
    clearTimersAndMic();
    const body = $id('sp-body');
    const vocabTests = getVocabTestsList();
    const sentTests = getSentenceTestsList();

    if (!vocabTests.length) {
      body.innerHTML = `<p class="sp-sub">${spt().noDataErr}</p>`;
      return;
    }

    body.innerHTML = `
      <p class="sp-sub">${spt().modalSub}</p>
      <div class="sp-tabs">
        <button id="sp-tab-vocab" class="sp-tab-btn${activeTab === 'vocab' ? ' active' : ''}" type="button">${spt().tabVocab}</button>
        ${sentTests.length ? `<button id="sp-tab-sent" class="sp-tab-btn${activeTab === 'sentences' ? ' active' : ''}" type="button">${spt().tabSentences}</button>` : ''}
      </div>
      <div id="sp-test-list" class="sp-test-list"></div>
    `;

    $id('sp-tab-vocab').addEventListener('click', () => {
      activeTab = 'vocab';
      renderTestListView();
    });
    const tabSent = $id('sp-tab-sent');
    if (tabSent) {
      tabSent.addEventListener('click', () => {
        activeTab = 'sentences';
        renderTestListView();
      });
    }

    const listEl = $id('sp-test-list');
    const items = activeTab === 'sentences' && sentTests.length ? sentTests : vocabTests;

    items.forEach((test) => {
      const best = spState.bestScores[test.id];
      const hasTried = typeof best === 'number';
      const isPassed = hasTried && best >= 8;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sp-test-card' + (isPassed ? ' passed' : '');
      card.innerHTML = `
        <div class="sp-test-left">
          <div class="sp-test-title">${esc(test.title)}</div>
          <div class="sp-test-sub">${esc(test.sub)}</div>
        </div>
        <div class="sp-test-right">
          <span class="sp-score-pill">${hasTried ? spt().bestScore(best) : spt().notTried}</span>
          <span class="sp-start-tag">${spt().startBtn}</span>
        </div>
      `;
      card.addEventListener('click', () => startSpeakingTest(test));
      listEl.appendChild(card);
    });
  }

  // ===== MÀN HÌNH 2: LÀM BÀI TEST PHẢN XẠ (ĐẾM NGƯỢC 5-10S + MICRO) =====
  function startSpeakingTest(testMeta) {
    clearTimersAndMic();
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    const qs = testMeta.buildQuestions();
    if (!qs.length) return;

    currentTestMeta = testMeta;
    questions = qs;
    qIdx = 0;
    score = 0;
    resultsLog = [];
    activeView = 'play';

    renderQuestionView(true);
  }

  function renderQuestionView(autoStartMic = true) {
    clearTimersAndMic();
    const q = questions[qIdx];
    if (!q) {
      finishSpeakingTest();
      return;
    }

    qResolved = false;
    bestScoreThisQ = 0;
    bestHeardThisQ = '';
    countdownTotal = calcTimeLimitSeconds(q.hanzi);
    countdownLeft = countdownTotal;

    const total = questions.length;
    const pct = Math.round(((qIdx + 1) / total) * 100);
    const lang = getLang();
    const promptMeaning = lang === 'en' ? (q.en || q.vi) : (q.vi || q.en);

    const body = $id('sp-body');
    body.innerHTML = `
      <div class="sp-play-wrap">
        <div class="sp-play-top">
          <button id="sp-btn-back-list" class="sp-back-btn" type="button">${spt().backListBtn}</button>
          <span class="sp-step-badge">${qIdx + 1} / ${total} • ⭐ ${score}</span>
        </div>

        <div class="sp-q-progress">
          <div class="sp-q-progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="sp-timer-box">
          <div class="sp-timer-row">
            <span id="sp-timer-label" class="sp-timer-label">${spt().listeningNow}</span>
            <span id="sp-timer-sec" class="sp-timer-sec">${countdownTotal}${spt().secUnit}</span>
          </div>
          <div class="sp-timer-track">
            <div id="sp-timer-bar" class="sp-timer-bar" style="width:100%"></div>
          </div>
        </div>

        <div class="sp-prompt-card">
          <div class="sp-prompt-hint">${spt().qPromptLabel}</div>
          <div class="sp-prompt-icon">${esc(q.icon)}</div>
          <div class="sp-prompt-text">${esc(promptMeaning)}</div>
          <div id="sp-answer-reveal" class="sp-answer-reveal hidden">
            <div id="sp-ans-zh" class="sp-ans-zh">${esc(q.hanzi)}</div>
            <div class="sp-ans-py">${esc(q.pinyin)}</div>
          </div>
        </div>

        <div class="sp-mic-box">
          <button id="sp-btn-mic" class="sp-mic-btn" type="button">${spt().tapMicStart}</button>
          <div id="sp-heard-live" class="sp-heard-live"></div>
          <div id="sp-feedback" class="sp-feedback"></div>
        </div>

        <div class="sp-play-footer">
          <button id="sp-btn-skip" class="sp-skip-btn" type="button">${spt().btnSkip}</button>
          <button id="sp-btn-next-now" class="primary-btn hidden" style="flex:1;padding:10px;" type="button">${spt().btnNextNow}</button>
        </div>
      </div>
    `;

    $id('sp-btn-back-list').addEventListener('click', () => {
      clearTimersAndMic();
      activeView = 'list';
      renderTestListView();
    });

    $id('sp-btn-skip').addEventListener('click', () => {
      if (!qResolved) resolveQuestion(false, true);
    });

    $id('sp-btn-next-now').addEventListener('click', () => {
      clearTimersAndMic();
      qIdx += 1;
      if (qIdx < questions.length) {
        renderQuestionView(true);
      } else {
        finishSpeakingTest();
      }
    });

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      const micBtn = $id('sp-btn-mic');
      micBtn.disabled = true;
      micBtn.style.opacity = '0.45';
      $id('sp-timer-label').textContent = '';
      $id('sp-feedback').textContent = spt().micUnsupported;
      $id('sp-feedback').style.color = '#C4126B';
      return;
    }

    $id('sp-btn-mic').addEventListener('click', () => {
      if (qResolved) return;
      if (!micRunning) {
        beginListeningAndCountdown(q, SpeechRec);
      }
    });

    if (autoStartMic) {
      beginListeningAndCountdown(q, SpeechRec);
    }
  }

  function startCountdownTick() {
    if (countdownTimer) clearInterval(countdownTimer);
    const startTs = Date.now();
    const totalMs = countdownTotal * 1000;

    countdownTimer = setInterval(() => {
      if (qResolved) {
        clearInterval(countdownTimer);
        countdownTimer = null;
        return;
      }
      const elapsed = Date.now() - startTs;
      const remainMs = Math.max(0, totalMs - elapsed);
      countdownLeft = remainMs / 1000;

      const secEl = $id('sp-timer-sec');
      const barEl = $id('sp-timer-bar');
      const ratio = (remainMs / totalMs) * 100;

      if (secEl) {
        secEl.textContent = `${Math.ceil(countdownLeft)}${spt().secUnit}`;
        secEl.classList.toggle('urgent', countdownLeft <= 2.5);
      }
      if (barEl) {
        barEl.style.width = `${ratio}%`;
        barEl.classList.toggle('warn', ratio <= 50 && ratio > 25);
        barEl.classList.toggle('urgent', ratio <= 25);
      }

      if (remainMs <= 0) {
        clearInterval(countdownTimer);
        countdownTimer = null;
        resolveQuestion(false, false);
      }
    }, 100);
  }

  function beginListeningAndCountdown(q, SpeechRec) {
    stopMicOnly();
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    const micBtn = $id('sp-btn-mic');
    const timerLabel = $id('sp-timer-label');
    const fb = $id('sp-feedback');

    try {
      const rec = new SpeechRec();
      activeRec = rec;
      rec.lang = 'zh-CN';
      rec.interimResults = true;
      rec.maxAlternatives = 5;
      rec.continuous = true;

      let startedFlag = false;

      rec.onstart = () => {
        startedFlag = true;
        micRunning = true;
        if (micBtn) {
          micBtn.classList.add('listening');
          micBtn.textContent = spt().listeningNow;
        }
        if (timerLabel) timerLabel.textContent = spt().listeningNow;
        if (fb) fb.textContent = '';
        startCountdownTick();
      };

      rec.onresult = (ev) => {
        if (qResolved) return;
        const candidates = [];
        let latestDisplay = '';

        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const res = ev.results[i];
          for (let j = 0; j < res.length; j++) {
            const tr = (res[j].transcript || '').trim();
            if (tr) {
              candidates.push(tr);
              if (j === 0) latestDisplay = tr;
            }
          }
        }

        // Gộp toàn bộ câu đã nói từ đầu lượt để xử lý câu dài có ngắt hơi
        let fullJoined = '';
        for (let i = 0; i < ev.results.length; i++) {
          if (ev.results[i][0] && ev.results[i][0].transcript) {
            fullJoined += ev.results[i][0].transcript;
          }
        }
        if (fullJoined.trim()) candidates.push(fullJoined.trim());

        const { score: pct, heard } = calcSpeechScore(q.hanzi, candidates);
        if (pct > bestScoreThisQ) {
          bestScoreThisQ = pct;
          bestHeardThisQ = heard;
        }

        const liveEl = $id('sp-heard-live');
        if (liveEl && (latestDisplay || fullJoined)) {
          liveEl.textContent = `${spt().heardPrefix} "${fullJoined.trim() || latestDisplay}" (${pct}%)`;
        }

        if (pct >= 80) {
          resolveQuestion(true, false, pct);
        }
      };

      rec.onerror = (err) => {
        if (qResolved) return;
        const code = err && err.error;
        // Nếu trình duyệt chặn tự bật micro (thường trên iOS khi chuyển câu), tạm dừng đếm ngược để người dùng bấm tay 1 chạm
        if (!startedFlag || code === 'not-allowed' || code === 'service-not-allowed') {
          clearTimersAndMic();
          if (micBtn) {
            micBtn.classList.remove('listening');
            micBtn.textContent = spt().tapMicStart;
          }
          if (timerLabel) timerLabel.textContent = spt().tapMicStart;
          if (fb) {
            fb.textContent = code === 'not-allowed' ? spt().micUnsupported : spt().waitingTapHint;
            fb.style.color = '#D97706';
          }
        }
      };

      rec.onend = () => {
        micRunning = false;
        activeRec = null;
        // Nếu vẫn còn thời gian đếm ngược mà phiên nhận diện tự ngắt sớm, thử bật lại để nghe tiếp
        if (!qResolved && countdownTimer && countdownLeft > 0.8) {
          try {
            beginListeningKeepTimer(q, SpeechRec);
          } catch (e) {}
        }
      };

      rec.start();

      // Dự phòng nếu sau 900ms onstart chưa kích hoạt (chính sách chặn auto-mic trên Safari iOS)
      setTimeout(() => {
        if (!startedFlag && !qResolved && !countdownTimer) {
          stopMicOnly();
          if (micBtn) {
            micBtn.classList.remove('listening');
            micBtn.textContent = spt().tapMicStart;
          }
          if (timerLabel) timerLabel.textContent = spt().tapMicStart;
          if (fb) {
            fb.textContent = spt().waitingTapHint;
            fb.style.color = '#D97706';
          }
        }
      }, 900);
    } catch (e) {
      stopMicOnly();
      if (micBtn) {
        micBtn.classList.remove('listening');
        micBtn.textContent = spt().tapMicStart;
      }
      if (fb) {
        fb.textContent = spt().waitingTapHint;
        fb.style.color = '#D97706';
      }
    }
  }

  function beginListeningKeepTimer(q, SpeechRec) {
    const rec = new SpeechRec();
    activeRec = rec;
    rec.lang = 'zh-CN';
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = true;
    rec.onstart = () => { micRunning = true; };
    rec.onresult = (ev) => {
      if (qResolved) return;
      const candidates = [];
      let fullJoined = '';
      for (let i = 0; i < ev.results.length; i++) {
        if (ev.results[i][0] && ev.results[i][0].transcript) {
          fullJoined += ev.results[i][0].transcript;
        }
        for (let j = 0; j < ev.results[i].length; j++) {
          if (ev.results[i][j].transcript) candidates.push(ev.results[i][j].transcript.trim());
        }
      }
      if (fullJoined.trim()) candidates.push(fullJoined.trim());
      const { score: pct, heard } = calcSpeechScore(q.hanzi, candidates);
      if (pct > bestScoreThisQ) {
        bestScoreThisQ = pct;
        bestHeardThisQ = heard;
      }
      const liveEl = $id('sp-heard-live');
      if (liveEl && fullJoined.trim()) {
        liveEl.textContent = `${spt().heardPrefix} "${fullJoined.trim()}" (${pct}%)`;
      }
      if (pct >= 80) resolveQuestion(true, false, pct);
    };
    rec.onend = () => { micRunning = false; activeRec = null; };
    rec.start();
  }

  function resolveQuestion(passed, wasSkipped, achievedPct = 0) {
    if (qResolved) return;
    qResolved = true;
    clearTimersAndMic();

    const q = questions[qIdx];
    const finalPct = passed ? Math.max(80, achievedPct) : bestScoreThisQ;

    if (passed) score += 1;
    resultsLog.push({
      item: q,
      passed,
      pct: finalPct,
      heard: bestHeardThisQ
    });

    // Hiển thị đáp án Chữ Hán + Pinyin
    const revealEl = $id('sp-answer-reveal');
    const ansZhEl = $id('sp-ans-zh');
    if (revealEl) revealEl.classList.remove('hidden');
    if (ansZhEl) ansZhEl.classList.toggle('missed', !passed);

    const micBtn = $id('sp-btn-mic');
    if (micBtn) {
      micBtn.classList.remove('listening');
      micBtn.disabled = true;
      micBtn.style.opacity = '0.5';
    }

    const skipBtn = $id('sp-btn-skip');
    const nextBtn = $id('sp-btn-next-now');
    if (skipBtn) skipBtn.classList.add('hidden');
    if (nextBtn) nextBtn.classList.remove('hidden');

    const fb = $id('sp-feedback');
    if (passed) {
      if (typeof playSfx === 'function') playSfx('correct');
      if (fb) {
        fb.textContent = spt().passMsg(finalPct);
        fb.style.color = '#008A45';
      }
    } else {
      if (typeof playSfx === 'function') playSfx('wrong');
      if (fb) {
        fb.textContent = (!wasSkipped && bestScoreThisQ > 0)
          ? spt().wrongMsg(bestScoreThisQ)
          : spt().timeoutMsg;
        fb.style.color = '#C4126B';
      }
      // Đọc mẫu tiếng Trung để người học nghe và nhớ ngay
      speakZhSafe(q);
    }

    // Tự động chuyển sang câu tiếp theo
    autoAdvanceTimer = setTimeout(() => {
      qIdx += 1;
      if (qIdx < questions.length) {
        renderQuestionView(true);
      } else {
        finishSpeakingTest();
      }
    }, passed ? 1700 : 2800);
  }

  // ===== MÀN HÌNH 3: KẾT QUẢ & ÔN LẠI =====
  function finishSpeakingTest() {
    clearTimersAndMic();
    activeView = 'result';

    const testId = currentTestMeta && currentTestMeta.id;
    if (testId) {
      const prev = spState.bestScores[testId] || 0;
      if (score > prev) {
        spState.bestScores[testId] = score;
        saveSpState();
      }
    }

    let rewardStars = 0;
    if (score >= 8) rewardStars = 3;
    else if (score >= 5) rewardStars = 1;

    if (rewardStars > 0 && typeof state !== 'undefined' && state) {
      state.totalStars = (state.totalStars || 0) + rewardStars;
      if (typeof saveState === 'function') saveState();
      if (typeof updateHeaderUI === 'function') updateHeaderUI();
      if (typeof touchStudyStreak === 'function') touchStudyStreak();
    }

    if (score >= 8) {
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    }

    renderResultView();
  }

  function renderResultView() {
    const total = questions.length;
    const lang = getLang();

    let emoji = '💪';
    let title = spt().resultTitleTry;
    let rewardText = spt().resultReward0;
    if (score >= 8) {
      emoji = '🏆';
      title = spt().resultTitleWin;
      rewardText = spt().resultReward3;
    } else if (score >= 5) {
      emoji = '👏';
      title = spt().resultTitleGood;
      rewardText = spt().resultReward1;
    }

    const body = $id('sp-body');
    body.innerHTML = `
      <div class="sp-result-wrap">
        <div class="sp-res-emoji">${emoji}</div>
        <h3 class="sp-res-title">${title}</h3>
        <div class="sp-res-score">${score} / ${total}</div>
        <p class="sp-res-sub">${rewardText}</p>

        <div class="result-actions" style="margin-bottom:12px;">
          <button id="sp-btn-retry" class="primary-btn" type="button">${spt().retryTestBtn}</button>
          <button id="sp-btn-all-tests" class="secondary-btn" type="button">${spt().chooseOtherBtn}</button>
        </div>

        <div class="sp-review-title">${spt().reviewHeader}</div>
        <div id="sp-review-list" class="sp-review-list"></div>
      </div>
    `;

    $id('sp-btn-retry').addEventListener('click', () => {
      if (currentTestMeta) startSpeakingTest(currentTestMeta);
    });
    $id('sp-btn-all-tests').addEventListener('click', () => {
      activeView = 'list';
      renderTestListView();
    });

    const revList = $id('sp-review-list');
    resultsLog.forEach((entry) => {
      const it = entry.item;
      const meaningText = lang === 'en' ? (it.en || it.vi) : (it.vi || it.en);
      const row = document.createElement('div');
      row.className = 'sp-review-row ' + (entry.passed ? 'ok' : 'fail');
      row.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div class="sp-rev-zh">${entry.passed ? '✅' : '❌'} ${esc(it.hanzi)} <span style="font-size:0.84rem;color:#C4126B;">(${esc(it.pinyin)})</span></div>
          <div class="sp-rev-meta">${esc(it.icon)} ${esc(meaningText)}${entry.pct > 0 ? ` • ${entry.pct}%` : ''}</div>
        </div>
        <button class="sp-rev-listen" type="button">🔊</button>
      `;
      row.querySelector('.sp-rev-listen').addEventListener('click', () => speakZhSafe(it));
      revList.appendChild(row);
    });
  }

  // ===== KHỞI TẠO =====
  function initSpeakingPracticeAddon() {
    injectSpeakingStyles();

    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensureSpeakingHubBtn() || tries > 55) {
        clearInterval(timer);
      }
    }, 180);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateSpeakingHubBtn();
          if ($id('modal-speaking-practice') && !$id('modal-speaking-practice').classList.contains('hidden')) {
            if (activeView === 'list') renderTestListView();
            else if (activeView === 'result') renderResultView();
          }
        }, 30);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSpeakingPracticeAddon);
  } else {
    initSpeakingPracticeAddon();
  }
})();
