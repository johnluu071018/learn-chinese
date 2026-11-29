// ===== LEARN CHINESE HSK 1 - UPDATE 1.4.1 (WRITING HUB: 6 REPS & PREV/NEXT NAV) =====
(function () {
  const WRITING_KEY = 'hsk1_kids_writing_v1';
  const REPS_PER_WORD = 6;

  const W_TEXT = {
    vi: {
      hubBtn: (done, total) => `✍️ Tập Viết Chữ Đã Học (${done}/${total})`,
      modalTitle: '✍️ Khu Luyện Viết Chữ Hán',
      progressLabel: (done, total) => `Đã viết đủ 6/6 lần: ${done} / ${total} từ đã học`,
      challengeBtn: '⚡ Thử thách viết 5 từ (+2 ⭐)',
      filterAll: 'Tất cả',
      filterTodo: 'Chưa xong',
      filterDone: 'Đủ 6/6 ✅',
      stageAll: 'Tất cả các màn',
      stagePrefix: 'Màn',
      emptyFilter: 'Không có từ nào trong mục lọc này!',
      starterHint: 'Bé chưa học từ mới nào — hệ thống mở sẵn từ của Màn 1 để bé tập viết trước nhé!',
      practiceTitle: '✍️ Tập Viết Chữ Hán',
      challengeTitle: (cur, total) => `⚡ Thử Thách (${cur}/${total})`,
      repProgress: (cur, total, done) => `Lần viết ${cur}/${total} • Đã xong ${done}/${total}`,
      repModeTrace: 'Nét mẫu rõ',
      repModeMemory: 'Nét mờ thử trí nhớ',
      prevWordBtn: '◀️ Từ trước',
      nextWordBtn: 'Từ tiếp ▶️',
      wordPos: (cur, total) => `Từ ${cur} / ${total}`,
      demoBtn: '👀 Xem mẫu',
      resetBtn: '🔄 Tô lại',
      listenBtn: '🔊 Nghe',
      hintStroke: 'Dùng ngón tay tô theo nét chữ trên màn hình nhé!',
      hintStrokeMemory: 'Lần nâng cao (nét mờ): Bé tự nhớ thứ tự nét nhé!',
      charDoneNext: '🌟 Đúng rồi! Chuyển sang chữ tiếp theo...',
      repDoneNext: (done, total) => `⭐ Giỏi quá! Xong lần ${done}/${total}, viết tiếp lần ${done + 1} nào!`,
      wordDoneAll: '🎉 Xuất sắc! Bé đã tập viết đủ 6/6 lần từ này!',
      nextChallengeBtn: 'Sang từ tiếp theo ▶️',
      finishChallengeBtn: '🏆 Nhận +2 ⭐ thưởng!',
      loadErr: 'Chữ này chưa tải được dữ liệu nét viết (cần có mạng lần đầu).',
      winTitle: '🏆 SIÊU ĐỈNH! HOÀN THÀNH 5 TỪ!',
      winSub: 'Bé được thưởng +2 ⭐ vào túi sao!',
      winAgain: '⚡ Viết tiếp 5 từ mới',
      winClose: 'Đóng lại'
    },
    en: {
      hubBtn: (done, total) => `✍️ Writing Practice (${done}/${total})`,
      modalTitle: '✍️ Hanzi Writing Hub',
      progressLabel: (done, total) => `Completed 6/6 reps: ${done} / ${total} learned words`,
      challengeBtn: '⚡ 5-Word Writing Challenge (+2 ⭐)',
      filterAll: 'All',
      filterTodo: 'In Progress',
      filterDone: 'Done 6/6 ✅',
      stageAll: 'All Stages',
      stagePrefix: 'Stage',
      emptyFilter: 'No words match this filter!',
      starterHint: 'No words studied yet — Stage 1 words are ready for you to practice!',
      practiceTitle: '✍️ Trace Character',
      challengeTitle: (cur, total) => `⚡ Challenge (${cur}/${total})`,
      repProgress: (cur, total, done) => `Practice ${cur}/${total} • Done ${done}/${total}`,
      repModeTrace: 'Clear Guide',
      repModeMemory: 'Faint Guide',
      prevWordBtn: '◀️ Prev',
      nextWordBtn: 'Next ▶️',
      wordPos: (cur, total) => `Word ${cur} / ${total}`,
      demoBtn: '👀 Demo',
      resetBtn: '🔄 Reset',
      listenBtn: '🔊 Listen',
      hintStroke: 'Trace the strokes with your finger or pencil!',
      hintStrokeMemory: 'Memory round (faint guide): Try tracing from memory!',
      charDoneNext: '🌟 Great! Moving to the next character...',
      repDoneNext: (done, total) => `⭐ Awesome! Finished ${done}/${total}, let's do #${done + 1}!`,
      wordDoneAll: '🎉 Amazing! You completed all 6/6 practices for this word!',
      nextChallengeBtn: 'Next Word ▶️',
      finishChallengeBtn: '🏆 Claim +2 ⭐ Reward!',
      loadErr: 'Could not load stroke data (internet required on first load).',
      winTitle: '🏆 AWESOME! 5 WORDS COMPLETED!',
      winSub: 'You earned +2 ⭐ bonus stars!',
      winAgain: '⚡ Practice 5 More Words',
      winClose: 'Close'
    }
  };

  let writingState = loadWritingState();
  let activeFilter = 'all';
  let activeStageFilter = 'all';

  // Trạng thái phiên tập viết
  let wMode = 'list'; // 'list' | 'challenge'
  let wQueue = [];
  let wWordIdx = 0;
  let wRepIdx = 0; // 0..5 (6 lần viết)
  let wCharIdx = 0;
  let wWriter = null;
  let wAutoTimer = null;
  let wChallengeDoneIds = new Set();

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function wt() {
    return W_TEXT[getLang()] || W_TEXT.vi;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function extractHanziChars(str) {
    return Array.from(String(str || '')).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
  }

  function loadWritingState() {
    try {
      const raw = localStorage.getItem(WRITING_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mastered: parsed.mastered && typeof parsed.mastered === 'object' ? parsed.mastered : {},
          reps: parsed.reps && typeof parsed.reps === 'object' ? parsed.reps : {}
        };
      }
    } catch (e) {}
    return { mastered: {}, reps: {} };
  }

  function saveWritingState() {
    localStorage.setItem(WRITING_KEY, JSON.stringify(writingState));
    updateWritingHubButton();
  }

  function getWordRepsDone(wordId) {
    if (typeof writingState.reps[wordId] === 'number') {
      return Math.min(REPS_PER_WORD, Math.max(0, writingState.reps[wordId]));
    }
    return writingState.mastered[wordId] ? REPS_PER_WORD : 0;
  }

  function isWordMastered(wordId) {
    return getWordRepsDone(wordId) >= REPS_PER_WORD;
  }

  function clearPendingTimer() {
    if (wAutoTimer) {
      clearTimeout(wAutoTimer);
      wAutoTimer = null;
    }
  }

  function getLearnedTraceableWords() {
    if (typeof islandsData === 'undefined' || !Array.isArray(islandsData)) {
      return { words: [], isStarter: false };
    }

    const learnedSet = new Set();
    if (typeof state !== 'undefined' && state && state.islandsProgress) {
      Object.values(state.islandsProgress).forEach((p) => {
        if (p && Array.isArray(p.learnedIds)) {
          p.learnedIds.forEach((id) => learnedSet.add(id));
        }
      });
    }

    const result = [];
    islandsData.forEach((isl) => {
      (isl.words || []).forEach((w) => {
        if (learnedSet.has(w.id) && extractHanziChars(w.hanzi).length > 0) {
          result.push({ ...w, _stageOrder: isl.order, _stageTitle: isl.title });
        }
      });
    });

    if (result.length > 0) return { words: result, isStarter: false };

    const stage1 = islandsData.find((i) => i.order === 1);
    const starter = stage1
      ? (stage1.words || [])
          .filter((w) => extractHanziChars(w.hanzi).length > 0)
          .map((w) => ({ ...w, _stageOrder: 1, _stageTitle: stage1.title }))
      : [];
    return { words: starter, isStarter: true };
  }

  function speakSafe(word) {
    if (typeof speakWordChinese === 'function') {
      speakWordChinese(word);
    } else if ('speechSynthesis' in window && word && word.hanzi) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word.hanzi);
      u.lang = 'zh-CN';
      u.rate = 0.82;
      window.speechSynthesis.speak(u);
    }
  }

  function shuffleArr(arr) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function injectWritingStyles() {
    const old = $id('update-1-4-writing-styles');
    if (old) old.remove();

    const style = document.createElement('style');
    style.id = 'update-1-4-writing-styles';
    style.textContent = `
      .writing-hub-bar {
        margin: -8px 0 18px;
      }
      .writing-hub-btn {
        width: 100%;
        border: 2px solid #00E676;
        border-radius: 16px;
        padding: 12px 14px;
        background: linear-gradient(135deg, rgba(0, 200, 83, 0.88), rgba(0, 137, 123, 0.94));
        color: #FFFFFF;
        font-size: 0.92rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(0, 230, 118, 0.3);
        transition: transform 0.14s ease;
      }
      .writing-hub-btn:active { transform: scale(0.97); }

      .writing-modal { z-index: 62; }
      .writing-pad-modal { z-index: 96; }
      .writing-modal-box {
        max-width: 500px;
        max-height: 88vh;
        display: flex;
        flex-direction: column;
      }
      .w-version-pill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #008A45;
        background: #E2F8EB;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .w-progress-bar-wrap {
        width: 100%;
        height: 10px;
        background: #EFE4FF;
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 6px;
      }
      .w-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #00C853, #00F0FF);
        transition: width 0.25s ease;
      }
      .w-progress-text {
        font-size: 0.82rem;
        font-weight: 800;
        color: #463269;
        text-align: center;
        margin-bottom: 10px;
      }
      .w-challenge-btn {
        width: 100%;
        border: none;
        border-radius: 14px;
        padding: 12px;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 0.92rem;
        font-weight: 900;
        cursor: pointer;
        margin-bottom: 10px;
        box-shadow: 0 4px 14px rgba(255, 46, 147, 0.3);
      }
      .w-filters-row {
        display: flex;
        gap: 6px;
        margin-bottom: 8px;
      }
      .w-chip {
        flex: 1;
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #5A467A;
        font-size: 0.8rem;
        font-weight: 800;
        padding: 7px 6px;
        border-radius: 10px;
        cursor: pointer;
      }
      .w-chip.active {
        background: #1E1038;
        border-color: #1E1038;
        color: #FFFFFF;
      }
      .w-stage-select {
        width: 100%;
        padding: 8px 10px;
        border: 1.5px solid #DFCEF7;
        border-radius: 10px;
        font-size: 0.84rem;
        font-weight: 800;
        color: #1E1038;
        background: #FFFFFF;
        margin-bottom: 10px;
      }
      .w-starter-hint {
        font-size: 0.8rem;
        font-weight: 700;
        color: #7B2CBF;
        background: #F7F1FF;
        padding: 8px 10px;
        border-radius: 10px;
        margin-bottom: 10px;
        text-align: center;
      }
      .w-word-grid {
        overflow-y: auto;
        flex: 1;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
        padding-right: 2px;
      }
      .w-word-card {
        border: 2px solid #E3D2FA;
        background: #FAF7FF;
        border-radius: 16px;
        padding: 10px 8px;
        text-align: center;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        position: relative;
      }
      .w-word-card.mastered {
        border-color: #00C853;
        background: #F0FFF6;
      }
      .w-card-stage {
        position: absolute;
        top: 6px;
        left: 7px;
        font-size: 0.68rem;
        font-weight: 800;
        color: #7A689C;
      }
      .w-card-rep-badge {
        position: absolute;
        top: 5px;
        right: 7px;
        font-size: 0.7rem;
        font-weight: 900;
        color: #7B2CBF;
        background: #EFE4FF;
        padding: 1px 6px;
        border-radius: 999px;
      }
      .w-word-card.mastered .w-card-rep-badge {
        color: #008A45;
        background: #D8F8E5;
      }
      .w-card-hanzi {
        font-size: 1.85rem;
        font-weight: 900;
        color: #1E1038;
        margin-top: 12px;
        line-height: 1.1;
      }
      .w-card-pinyin {
        font-size: 0.8rem;
        font-weight: 800;
        color: #C4126B;
      }
      .w-card-meaning {
        font-size: 0.82rem;
        font-weight: 700;
        color: #463269;
      }
      .w-empty {
        grid-column: 1 / -1;
        text-align: center;
        color: #6B5A8E;
        font-weight: 700;
        padding: 20px 10px;
      }

      /* Khung Tập Tô 6 Lượt & Điều Hướng Trái/Phải */
      .wpad-box {
        max-width: 440px;
        max-height: 92vh;
        overflow-y: auto;
        text-align: center;
      }
      .wpad-nav-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
      }
      .wpad-nav-btn {
        border: 2px solid #D8C5F5;
        background: linear-gradient(135deg, #F8F3FF, #EFE4FF);
        color: #1E1038;
        font-size: 0.84rem;
        font-weight: 900;
        padding: 8px 12px;
        border-radius: 12px;
        cursor: pointer;
        transition: transform 0.12s ease;
      }
      .wpad-nav-btn:active:not(:disabled) { transform: scale(0.95); }
      .wpad-nav-btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
      .wpad-nav-pos {
        font-size: 0.84rem;
        font-weight: 900;
        color: #7B2CBF;
      }

      .wpad-word-info {
        background: #F6F0FF;
        border-radius: 16px;
        padding: 9px 12px;
        margin-bottom: 10px;
      }
      .wpad-hanzi-full {
        font-size: 1.5rem;
        font-weight: 900;
        color: #1E1038;
      }
      .wpad-meaning-line {
        font-size: 0.86rem;
        font-weight: 800;
        color: #5A467A;
        margin-top: 2px;
      }

      /* Thanh 6 lần tập viết */
      .wpad-rep-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.78rem;
        font-weight: 800;
        color: #5A467A;
        margin-bottom: 6px;
      }
      .wpad-rep-mode {
        background: #EFE4FF;
        color: #7B2CBF;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 0.72rem;
      }
      .wpad-rep-mode.memory {
        background: #FFF0F7;
        color: #C4126B;
      }
      .wpad-rep-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 6px;
        margin-bottom: 10px;
      }
      .wpad-rep-slot {
        height: 36px;
        border: 2px solid #DFCEF7;
        background: #FAF7FF;
        border-radius: 10px;
        font-size: 0.86rem;
        font-weight: 900;
        color: #6B5A8E;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.12s ease, border-color 0.15s ease;
      }
      .wpad-rep-slot.done {
        border-color: #00C853;
        background: #E2F8EB;
        color: #008A45;
      }
      .wpad-rep-slot.active {
        border-color: #FF2E93;
        background: #FFF0F7;
        color: #C4126B;
        transform: scale(1.06);
        box-shadow: 0 2px 8px rgba(255, 46, 147, 0.28);
      }

      .wpad-tabs {
        display: flex;
        justify-content: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .wpad-tab-btn {
        min-width: 42px;
        height: 42px;
        border: 2px solid #D8C5F5;
        background: #FFFFFF;
        border-radius: 12px;
        font-size: 1.3rem;
        font-weight: 900;
        color: #1E1038;
        cursor: pointer;
      }
      .wpad-tab-btn.active {
        border-color: #FF2E93;
        background: #FFF0F7;
        color: #C4126B;
      }
      .wpad-tab-btn.done {
        border-color: #00C853;
        background: #E2F8EB;
      }

      .wpad-canvas-wrap {
        width: 230px;
        height: 230px;
        margin: 0 auto 8px;
        background: #FFFFFF;
        border: 3px solid #9B5DE5;
        border-radius: 20px;
        position: relative;
        overflow: hidden;
        box-shadow: inset 0 0 18px rgba(155, 93, 229, 0.12);
        background-image:
          linear-gradient(to right, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%),
          linear-gradient(to bottom, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%);
      }
      .wpad-status {
        font-size: 0.86rem;
        font-weight: 800;
        color: #463269;
        min-height: 24px;
        margin: 0 0 10px;
        line-height: 1.35;
      }
      .wpad-actions {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 6px;
        margin-bottom: 8px;
      }
      .wpad-act-btn {
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #1E1038;
        font-size: 0.8rem;
        font-weight: 800;
        padding: 9px 6px;
        border-radius: 12px;
        cursor: pointer;
      }
      .wpad-win-box { padding: 14px 6px; }
      .wpad-win-emoji { font-size: 4rem; }
      .wpad-win-box h3 { margin: 8px 0 4px; color: #C4126B; font-size: 1.25rem; }
      .wpad-win-box p { margin: 0 0 16px; color: #463269; font-weight: 800; }
    `;
    document.head.appendChild(style);
  }

  function ensureWritingHubButton() {
    if ($id('writing-hub-bar')) return true;
    const islandList = $id('island-list');
    if (!islandList || !islandList.parentNode) return false;

    const bar = document.createElement('div');
    bar.id = 'writing-hub-bar';
    bar.className = 'writing-hub-bar';
    bar.innerHTML = `<button id="btn-open-writing-hub" class="writing-hub-btn" type="button"></button>`;

    islandList.parentNode.insertBefore(bar, islandList);
    $id('btn-open-writing-hub').addEventListener('click', openWritingHubModal);
    updateWritingHubButton();
    return true;
  }

  function updateWritingHubButton() {
    const btn = $id('btn-open-writing-hub');
    if (!btn) return;
    const { words } = getLearnedTraceableWords();
    const doneCount = words.filter((w) => isWordMastered(w.id)).length;
    btn.textContent = wt().hubBtn(doneCount, words.length);
  }

  function ensureWritingHubModal() {
    if ($id('modal-writing-hub')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-writing-hub';
    modal.className = 'modal writing-modal hidden';
    modal.innerHTML = `
      <div class="modal-content writing-modal-box">
        <div class="modal-header">
          <h2 id="whub-title"></h2>
          <button id="btn-close-whub" class="close-btn" type="button">✕</button>
        </div>
        <div class="w-progress-bar-wrap">
          <div id="whub-progress-fill" class="w-progress-fill" style="width:0%"></div>
        </div>
        <div id="whub-progress-text" class="w-progress-text"></div>
        <button id="btn-w-challenge" class="w-challenge-btn" type="button"></button>
        <div id="whub-starter-hint" class="w-starter-hint hidden"></div>
        <div class="w-filters-row">
          <button id="wf-all" class="w-chip" type="button"></button>
          <button id="wf-todo" class="w-chip" type="button"></button>
          <button id="wf-done" class="w-chip" type="button"></button>
        </div>
        <select id="wf-stage-select" class="w-stage-select"></select>
        <div id="whub-word-grid" class="w-word-grid"></div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-whub').addEventListener('click', () => $id('modal-writing-hub').classList.add('hidden'));
    $id('wf-all').addEventListener('click', () => { activeFilter = 'all'; renderWritingHub(); });
    $id('wf-todo').addEventListener('click', () => { activeFilter = 'todo'; renderWritingHub(); });
    $id('wf-done').addEventListener('click', () => { activeFilter = 'done'; renderWritingHub(); });
    $id('wf-stage-select').addEventListener('change', (e) => {
      activeStageFilter = e.target.value;
      renderWritingHub();
    });
    $id('btn-w-challenge').addEventListener('click', startWritingChallenge);
  }

  function openWritingHubModal() {
    ensureWritingHubModal();
    ensureWritingPadModal();
    $id('modal-writing-hub').classList.remove('hidden');
    renderWritingHub();
  }

  function renderWritingHub() {
    const { words, isStarter } = getLearnedTraceableWords();
    const doneCount = words.filter((w) => isWordMastered(w.id)).length;
    const pct = words.length ? Math.round((doneCount / words.length) * 100) : 0;

    $id('whub-title').innerHTML = `${wt().modalTitle}<span class="w-version-pill">v1.4.1</span>`;
    $id('whub-progress-fill').style.width = `${pct}%`;
    $id('whub-progress-text').textContent = wt().progressLabel(doneCount, words.length);
    $id('btn-w-challenge').textContent = wt().challengeBtn;

    const starterEl = $id('whub-starter-hint');
    starterEl.textContent = wt().starterHint;
    starterEl.classList.toggle('hidden', !isStarter);

    $id('wf-all').textContent = wt().filterAll;
    $id('wf-todo').textContent = wt().filterTodo;
    $id('wf-done').textContent = wt().filterDone;
    $id('wf-all').classList.toggle('active', activeFilter === 'all');
    $id('wf-todo').classList.toggle('active', activeFilter === 'todo');
    $id('wf-done').classList.toggle('active', activeFilter === 'done');

    const stagesPresent = [...new Set(words.map((w) => w._stageOrder))].sort((a, b) => a - b);
    const select = $id('wf-stage-select');
    const prevVal = activeStageFilter;
    select.innerHTML = `<option value="all">${wt().stageAll}</option>`;
    stagesPresent.forEach((stNum) => {
      const opt = document.createElement('option');
      opt.value = String(stNum);
      opt.textContent = `${wt().stagePrefix} ${stNum}`;
      select.appendChild(opt);
    });
    select.value = stagesPresent.map(String).includes(prevVal) ? prevVal : 'all';
    activeStageFilter = select.value;

    const filtered = words.filter((w) => {
      const isDone = isWordMastered(w.id);
      if (activeFilter === 'todo' && isDone) return false;
      if (activeFilter === 'done' && !isDone) return false;
      if (activeStageFilter !== 'all' && String(w._stageOrder) !== activeStageFilter) return false;
      return true;
    });

    const grid = $id('whub-word-grid');
    grid.innerHTML = '';

    if (!filtered.length) {
      grid.innerHTML = `<div class="w-empty">${wt().emptyFilter}</div>`;
      return;
    }

    const lang = getLang();
    filtered.forEach((w, idx) => {
      const repsDone = getWordRepsDone(w.id);
      const isDone = repsDone >= REPS_PER_WORD;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'w-word-card' + (isDone ? ' mastered' : '');
      card.innerHTML = `
        <span class="w-card-stage">${wt().stagePrefix} ${w._stageOrder}</span>
        <span class="w-card-rep-badge">${isDone ? '✅ 6/6' : `${repsDone}/6`}</span>
        <div class="w-card-hanzi">${esc(w.hanzi)}</div>
        <div class="w-card-pinyin">${esc(w.pinyin || '')}</div>
        <div class="w-card-meaning">${esc(w.icon || '')} ${esc((w.meaning && (w.meaning[lang] || w.meaning.vi)) || '')}</div>
      `;
      card.addEventListener('click', () => startWordListPractice(filtered, idx));
      grid.appendChild(card);
    });
  }

  // ===== KHUNG TẬP TÔ 6 LẦN + NÚT ◀️ / ▶️ =====
  function ensureWritingPadModal() {
    if ($id('modal-writing-pad')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-writing-pad';
    modal.className = 'modal writing-pad-modal hidden';
    modal.innerHTML = `
      <div class="modal-content wpad-box">
        <div class="modal-header">
          <h2 id="wpad-title"></h2>
          <button id="btn-close-wpad" class="close-btn" type="button">✕</button>
        </div>

        <div id="wpad-active-area">
          <div class="wpad-nav-bar">
            <button id="btn-wpad-prev-word" class="wpad-nav-btn" type="button"></button>
            <span id="wpad-nav-pos" class="wpad-nav-pos"></span>
            <button id="btn-wpad-next-word" class="wpad-nav-btn" type="button"></button>
          </div>

          <div class="wpad-word-info">
            <div id="wpad-hanzi-full" class="wpad-hanzi-full"></div>
            <div id="wpad-meaning-line" class="wpad-meaning-line"></div>
          </div>

          <div class="wpad-rep-header">
            <span id="wpad-rep-text"></span>
            <span id="wpad-rep-mode" class="wpad-rep-mode"></span>
          </div>
          <div id="wpad-rep-grid" class="wpad-rep-grid"></div>

          <div id="wpad-char-tabs" class="wpad-tabs"></div>
          <div id="wpad-writer-box" class="wpad-canvas-wrap"></div>
          <p id="wpad-status" class="wpad-status"></p>

          <div class="wpad-actions">
            <button id="btn-wpad-listen" class="wpad-act-btn" type="button"></button>
            <button id="btn-wpad-demo" class="wpad-act-btn" type="button"></button>
            <button id="btn-wpad-reset" class="wpad-act-btn" type="button"></button>
          </div>

          <button id="btn-wpad-cta" class="primary-btn full-btn hidden" type="button"></button>
        </div>

        <div id="wpad-win-area" class="wpad-win-box hidden">
          <div class="wpad-win-emoji">🏆</div>
          <h3 id="wpad-win-title"></h3>
          <p id="wpad-win-sub"></p>
          <div class="result-actions">
            <button id="btn-wpad-again" class="primary-btn" type="button"></button>
            <button id="btn-wpad-done" class="secondary-btn" type="button"></button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-wpad').addEventListener('click', () => {
      clearPendingTimer();
      $id('modal-writing-pad').classList.add('hidden');
    });
    $id('btn-wpad-done').addEventListener('click', () => {
      clearPendingTimer();
      $id('modal-writing-pad').classList.add('hidden');
    });
    $id('btn-wpad-again').addEventListener('click', startWritingChallenge);

    $id('btn-wpad-prev-word').addEventListener('click', () => navigateWordBy(-1));
    $id('btn-wpad-next-word').addEventListener('click', () => navigateWordBy(1));

    $id('btn-wpad-listen').addEventListener('click', () => {
      if (wQueue[wWordIdx]) speakSafe(wQueue[wWordIdx]);
    });
    $id('btn-wpad-demo').addEventListener('click', () => {
      if (!wWriter) return;
      wWriter.animateCharacter({ onComplete: () => beginStrokeQuiz() });
    });
    $id('btn-wpad-reset').addEventListener('click', () => {
      clearPendingTimer();
      mountCurrentCharacter();
    });

    $id('btn-wpad-cta').addEventListener('click', () => {
      clearPendingTimer();
      if (wMode === 'challenge' && wChallengeDoneIds.size >= wQueue.length) {
        finishWritingChallenge();
      } else if (wWordIdx + 1 < wQueue.length) {
        navigateWordBy(1);
      }
    });
  }

  function pickInitialRepForWord(word) {
    const done = getWordRepsDone(word.id);
    return done < REPS_PER_WORD ? done : 0;
  }

  function startWordListPractice(wordsList, startIdx) {
    ensureWritingPadModal();
    clearPendingTimer();
    wMode = 'list';
    wQueue = [...wordsList];
    wWordIdx = Math.max(0, Math.min(startIdx, wQueue.length - 1));
    wRepIdx = pickInitialRepForWord(wQueue[wWordIdx]);
    wCharIdx = 0;
    $id('modal-writing-pad').classList.remove('hidden');
    renderWritingPadWord();
  }

  function startWritingChallenge() {
    ensureWritingPadModal();
    clearPendingTimer();
    const { words } = getLearnedTraceableWords();
    if (!words.length) return;

    const todo = shuffleArr(words.filter((w) => !isWordMastered(w.id)));
    const done = shuffleArr(words.filter((w) => isWordMastered(w.id)));
    const picked = todo.concat(done).slice(0, Math.min(5, words.length));

    wMode = 'challenge';
    wQueue = picked;
    wWordIdx = 0;
    wChallengeDoneIds = new Set();
    wRepIdx = pickInitialRepForWord(wQueue[0]);
    wCharIdx = 0;
    $id('modal-writing-pad').classList.remove('hidden');
    renderWritingPadWord();
  }

  function navigateWordBy(delta) {
    const nextIdx = wWordIdx + delta;
    if (nextIdx < 0 || nextIdx >= wQueue.length) return;
    clearPendingTimer();
    wWordIdx = nextIdx;
    wRepIdx = pickInitialRepForWord(wQueue[wWordIdx]);
    wCharIdx = 0;
    renderWritingPadWord();
  }

  function renderWritingPadWord() {
    const word = wQueue[wWordIdx];
    if (!word) return;

    $id('wpad-active-area').classList.remove('hidden');
    $id('wpad-win-area').classList.add('hidden');

    $id('wpad-title').textContent = wMode === 'challenge'
      ? wt().challengeTitle(wWordIdx + 1, wQueue.length)
      : wt().practiceTitle;

    // Cập nhật nút ◀️ / ▶️
    const prevBtn = $id('btn-wpad-prev-word');
    const nextBtn = $id('btn-wpad-next-word');
    prevBtn.textContent = wt().prevWordBtn;
    nextBtn.textContent = wt().nextWordBtn;
    prevBtn.disabled = wWordIdx <= 0;
    nextBtn.disabled = wWordIdx >= wQueue.length - 1;
    $id('wpad-nav-pos').textContent = wt().wordPos(wWordIdx + 1, wQueue.length);

    const lang = getLang();
    const meaningStr = (word.meaning && (word.meaning[lang] || word.meaning.vi)) || '';
    $id('wpad-hanzi-full').textContent = `${word.icon || '✍️'} ${word.hanzi} (${word.pinyin || ''})`;
    $id('wpad-meaning-line').textContent = meaningStr;

    $id('btn-wpad-listen').textContent = wt().listenBtn;
    $id('btn-wpad-demo').textContent = wt().demoBtn;
    $id('btn-wpad-reset').textContent = wt().resetBtn;
    updateBottomCtaButton();

    speakSafe(word);
    renderRepSlots();
    renderCharTabs();
    mountCurrentCharacter();
  }

  function renderRepSlots() {
    const word = wQueue[wWordIdx];
    if (!word) return;
    const repsDone = getWordRepsDone(word.id);

    $id('wpad-rep-text').textContent = wt().repProgress(wRepIdx + 1, REPS_PER_WORD, repsDone);

    const isMemoryRound = wRepIdx >= 4;
    const modeEl = $id('wpad-rep-mode');
    modeEl.textContent = isMemoryRound ? wt().repModeMemory : wt().repModeTrace;
    modeEl.classList.toggle('memory', isMemoryRound);

    const grid = $id('wpad-rep-grid');
    grid.innerHTML = '';

    for (let i = 0; i < REPS_PER_WORD; i++) {
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'wpad-rep-slot';
      const isSlotDone = i < repsDone;
      if (isSlotDone) slot.classList.add('done');
      if (i === wRepIdx) slot.classList.add('active');
      slot.textContent = isSlotDone ? '✅' : String(i + 1);
      slot.addEventListener('click', () => {
        clearPendingTimer();
        wRepIdx = i;
        wCharIdx = 0;
        renderRepSlots();
        renderCharTabs();
        mountCurrentCharacter();
      });
      grid.appendChild(slot);
    }
  }

  function renderCharTabs() {
    const word = wQueue[wWordIdx];
    const chars = extractHanziChars(word.hanzi);
    const tabs = $id('wpad-char-tabs');
    tabs.innerHTML = '';

    if (chars.length <= 1) {
      tabs.classList.add('hidden');
      return;
    }
    tabs.classList.remove('hidden');

    chars.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wpad-tab-btn';
      if (idx === wCharIdx) btn.classList.add('active');
      if (idx < wCharIdx) btn.classList.add('done');
      btn.textContent = ch;
      btn.addEventListener('click', () => {
        clearPendingTimer();
        wCharIdx = idx;
        renderCharTabs();
        mountCurrentCharacter();
      });
      tabs.appendChild(btn);
    });
  }

  function updateBottomCtaButton() {
    const cta = $id('btn-wpad-cta');
    const word = wQueue[wWordIdx];
    if (!cta || !word) return;

    if (wMode === 'challenge' && wChallengeDoneIds.size >= wQueue.length) {
      cta.textContent = wt().finishChallengeBtn;
      cta.classList.remove('hidden');
      return;
    }

    if (isWordMastered(word.id) && wWordIdx + 1 < wQueue.length) {
      cta.textContent = wt().nextChallengeBtn;
      cta.classList.remove('hidden');
      return;
    }

    cta.classList.add('hidden');
  }

  function mountCurrentCharacter() {
    const word = wQueue[wWordIdx];
    if (!word) return;
    const chars = extractHanziChars(word.hanzi);
    const ch = chars[wCharIdx] || chars[0];
    const target = $id('wpad-writer-box');
    target.innerHTML = '';

    if (typeof HanziWriter === 'undefined') {
      $id('wpad-status').textContent = wt().loadErr;
      return;
    }

    const isMemoryRound = wRepIdx >= 4;
    $id('wpad-status').textContent = isMemoryRound ? wt().hintStrokeMemory : wt().hintStroke;
    $id('wpad-status').style.color = '#463269';

    wWriter = HanziWriter.create('wpad-writer-box', ch, {
      width: 230,
      height: 230,
      padding: 14,
      showOutline: true,
      showCharacter: false,
      strokeColor: '#1E1038',
      outlineColor: isMemoryRound ? '#EFE9FA' : '#D6C7F7',
      drawingColor: '#FF2E93',
      drawingWidth: 22,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      onLoadCharDataError: () => {
        $id('wpad-status').textContent = wt().loadErr;
        $id('wpad-status').style.color = '#E63946';
      }
    });

    beginStrokeQuiz();
  }

  function beginStrokeQuiz() {
    if (!wWriter) return;
    wWriter.quiz({
      onComplete: () => {
        const word = wQueue[wWordIdx];
        if (!word) return;
        const chars = extractHanziChars(word.hanzi);
        if (typeof playSfx === 'function') playSfx('correct');

        // Nếu từ có nhiều chữ Hán, tự chuyển sang chữ tiếp theo trong cùng 1 lần viết
        if (wCharIdx + 1 < chars.length) {
          $id('wpad-status').textContent = wt().charDoneNext;
          $id('wpad-status').style.color = '#00A859';
          clearPendingTimer();
          wAutoTimer = setTimeout(() => {
            wCharIdx += 1;
            renderCharTabs();
            mountCurrentCharacter();
          }, 600);
          return;
        }

        // Hoàn thành xong 1 lần viết trọn vẹn từ
        const prevReps = getWordRepsDone(word.id);
        const newReps = Math.min(REPS_PER_WORD, Math.max(prevReps, wRepIdx + 1));
        writingState.reps[word.id] = newReps;

        if (newReps >= REPS_PER_WORD) {
          writingState.mastered[word.id] = Date.now();
          if (wMode === 'challenge') {
            wChallengeDoneIds.add(word.id);
          }
        }
        saveWritingState();
        renderRepSlots();
        if ($id('modal-writing-hub') && !$id('modal-writing-hub').classList.contains('hidden')) {
          renderWritingHub();
        }

        speakSafe(word);

        // Chưa hết 6 lần -> tự chuyển sang lần tiếp theo
        if (wRepIdx + 1 < REPS_PER_WORD) {
          $id('wpad-status').textContent = wt().repDoneNext(wRepIdx + 1, REPS_PER_WORD);
          $id('wpad-status').style.color = '#00A859';
          clearPendingTimer();
          wAutoTimer = setTimeout(() => {
            wRepIdx += 1;
            wCharIdx = 0;
            renderRepSlots();
            renderCharTabs();
            mountCurrentCharacter();
          }, 750);
          return;
        }

        // Đã hoàn thành lần 6/6
        $id('wpad-status').textContent = wt().wordDoneAll;
        $id('wpad-status').style.color = '#00A859';
        updateBottomCtaButton();
      }
    });
  }

  function finishWritingChallenge() {
    clearPendingTimer();
    $id('wpad-active-area').classList.add('hidden');
    $id('wpad-win-area').classList.remove('hidden');
    $id('wpad-win-title').textContent = wt().winTitle;
    $id('wpad-win-sub').textContent = wt().winSub;
    $id('btn-wpad-again').textContent = wt().winAgain;
    $id('btn-wpad-done').textContent = wt().winClose;

    if (typeof state !== 'undefined' && state) {
      state.totalStars = (state.totalStars || 0) + 2;
      if (typeof pushStudyLog === 'function') {
        pushStudyLog({
          timestamp: Date.now(),
          type: 'memory',
          moves: 5
        });
      }
      if (typeof saveState === 'function') saveState();
      if (typeof updateHeaderUI === 'function') updateHeaderUI();
      if (typeof touchStudyStreak === 'function') touchStudyStreak();
    }
    if (typeof playSfx === 'function') playSfx('win');
    if (typeof launchFireworks === 'function') launchFireworks();
  }

  function initWritingAddon() {
    injectWritingStyles();

    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensureWritingHubButton() || tries > 50) {
        clearInterval(timer);
      }
    }, 180);

    setInterval(updateWritingHubButton, 3500);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateWritingHubButton();
          if ($id('modal-writing-hub') && !$id('modal-writing-hub').classList.contains('hidden')) {
            renderWritingHub();
          }
          if ($id('modal-writing-pad') && !$id('modal-writing-pad').classList.contains('hidden')) {
            renderWritingPadWord();
          }
        }, 30);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWritingAddon);
  } else {
    initWritingAddon();
  }
})();
