const STORAGE_KEY = 'hsk1_kids_pwa_v1';

const STAGE_IMAGES = {
  1: './images/1.jpg',
  2: './images/2.jpg',
  3: './images/3.jpg',
  4: './images/04.jpg',
  5: './images/05.jpg',
  6: './images/06.jpg',
  7: './images/07.jpg',
  8: './images/08.jpg',
  9: './images/09.jpg',
  10: './images/10.png',
  11: './images/11.jpg',
  12: './images/12.jpg',
  13: './images/13.jpg',
  14: './images/14.jpg',
  15: './images/15.jpg'
};

const UI_TEXT = {
  vi: {
    appTitle: 'Học Tiếng Trung',
    mapSubtitle: 'Hoàn thành bài học & kiểm tra để mở khóa nhân vật mới nhé!',
    stagePrefix: 'Màn',
    statusDone: '✅ Hoàn thành',
    statusLocked: '🔒 Chưa mở',
    statusProgress: (done, total) => `📖 Đã học ${done}/${total}`,
    speakZh: '🔊 Nghe tiếng Trung',
    traceBtn: '✏️ Tập tô',
    quizLocked: (done, total) => `🔒 Xem hết thẻ để mở Kiểm tra (${done}/${total})`,
    quizReady: '🎯 Thử thách mở màn mới!',
    quizListenPrompt: '🎧 Nghe và chọn đáp án đúng',
    quizCorrect: '🎉 Chính xác! Giỏi quá!',
    quizWrong: '💡 Gần đúng rồi, nhớ từ này nhé!',
    resultPassTitle: 'Tuyệt vời! Nhân vật mới đã mở!',
    resultAllDoneTitle: 'Xuất sắc! Bé đã chinh phục hết HSK 1!',
    resultFailTitle: 'Gần được rồi! Ôn lại chút rồi thử lại nhé',
    reviewHeader: 'Các từ cần ôn lại:',
    retryBtn: '🔄 Làm lại',
    mapBtn: '🏠 Về Trang Chủ',
    traceDemo: '👀 Xem nét mẫu',
    traceReset: '🔄 Tô lại',
    traceHint: 'Dùng ngón tay hoặc bút tô theo nét mờ nhé!',
    traceDone: '🌟 Giỏi quá! Bé đã tô xong chữ này!',
    traceOffline: 'Cần có mạng để tải dữ liệu nét chữ lần đầu.',
    parentTitle: 'Góc Bố Mẹ',
    parentMath: (a, b) => `Giải phép tính để mở: ${a} + ${b} = ?`,
    parentUnlockBtn: 'Mở',
    parentWrongMath: 'Kết quả chưa đúng, thử lại nhé!',
    parentUnlockAll: '🔓 Mở tất cả màn',
    parentReset: '🗑️ Đặt lại tiến độ',
    parentResetConfirm: 'Bạn có chắc muốn xóa toàn bộ tiến độ và sao của bé không?',
    parentOpened: 'Đang mở',
    parentClosed: 'Đang khóa',
    lockedAlert: 'Bé hãy hoàn thành màn trước để mở khóa nhân vật này nhé!'
  },
  en: {
    appTitle: 'Learn Chinese',
    mapSubtitle: 'Finish the lesson & quiz to unlock the next character!',
    stagePrefix: 'Stage',
    statusDone: '✅ Completed',
    statusLocked: '🔒 Locked',
    statusProgress: (done, total) => `📖 Learned ${done}/${total}`,
    speakZh: '🔊 Listen (Chinese)',
    traceBtn: '✏️ Trace',
    quizLocked: (done, total) => `🔒 View all cards to unlock Quiz (${done}/${total})`,
    quizReady: '🎯 Start Unlock Quiz!',
    quizListenPrompt: '🎧 Listen and pick the match',
    quizCorrect: '🎉 Awesome! Correct!',
    quizWrong: '💡 Almost! Remember this one!',
    resultPassTitle: 'Awesome! New Character Unlocked!',
    resultAllDoneTitle: 'Amazing! You completed all HSK 1!',
    resultFailTitle: "Almost there! Let's review and try again",
    reviewHeader: 'Words to review:',
    retryBtn: '🔄 Try Again',
    mapBtn: '🏠 Home',
    traceDemo: '👀 Watch Demo',
    traceReset: '🔄 Reset',
    traceHint: 'Trace the strokes with your finger or pencil!',
    traceDone: '🌟 Great job! Character completed!',
    traceOffline: 'Internet needed to load stroke data.',
    parentTitle: 'Parent Corner',
    parentMath: (a, b) => `Solve to enter: ${a} + ${b} = ?`,
    parentUnlockBtn: 'Enter',
    parentWrongMath: 'Wrong answer, please try again!',
    parentUnlockAll: '🔓 Unlock All',
    parentReset: '🗑️ Reset Progress',
    parentResetConfirm: 'Are you sure you want to reset all progress and stars?',
    parentOpened: 'Unlocked',
    parentClosed: 'Locked',
    lockedAlert: 'Finish the previous stage to unlock this character!'
  }
};

let islandsData = [];
let state = loadState();
let currentView = 'map';
let currentIsland = null;
let currentCardIndex = 0;

// Quiz state
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizWrongWords = [];
let quizLockedClick = false;

// Trace modal state
let activeWriter = null;
let currentTraceWord = null;
let currentTraceCharIndex = 0;

// Parent math gate
let parentMathAnswer = 0;

// DOM helpers
const $ = (id) => document.getElementById(id);

function getDefaultState() {
  return {
    lang: 'vi',
    totalStars: 0,
    unlockedIslands: [1],
    islandsProgress: {}
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultState(),
      ...parsed,
      unlockedIslands: Array.isArray(parsed.unlockedIslands) && parsed.unlockedIslands.length
        ? parsed.unlockedIslands
        : [1],
      islandsProgress: parsed.islandsProgress || {}
    };
  } catch (e) {
    return getDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function t() {
  return UI_TEXT[state.lang] || UI_TEXT.vi;
}

function getIslandProgress(islandId) {
  if (!state.islandsProgress[islandId]) {
    state.islandsProgress[islandId] = {
      learnedIds: [],
      completed: false,
      bestScore: 0
    };
  }
  return state.islandsProgress[islandId];
}

function getStageImage(order) {
  return STAGE_IMAGES[order] || null;
}

// ===== PHÁT ÂM (Ưu tiên file mp3 nếu có, tự dùng giọng hệ thống iOS) =====
function speakText(text, langCode = 'zh-CN', rate = 0.85) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = langCode;
  utter.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const prefix = langCode.toLowerCase().split('-')[0];
  const matched =
    voices.find((v) => v.lang.toLowerCase() === langCode.toLowerCase()) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  if (matched) utter.voice = matched;

  window.speechSynthesis.speak(utter);
}

function speakWordChinese(word) {
  if (!word) return;
  if (word.audio) {
    const audio = new Audio(word.audio);
    audio.play().catch(() => speakText(word.hanzi, 'zh-CN', 0.82));
  } else {
    speakText(word.hanzi, 'zh-CN', 0.82);
  }
}

function speakWordMeaning(word) {
  if (!word) return;
  const meaningText = word.meaning[state.lang] || word.meaning.vi;
  const langCode = state.lang === 'en' ? 'en-US' : 'vi-VN';
  speakText(meaningText, langCode, 0.92);
}

// ===== CHUYỂN MÀN HÌNH =====
function showView(viewName) {
  currentView = viewName;
  ['map', 'lesson', 'quiz', 'result'].forEach((v) => {
    $(`view-${v}`).classList.toggle('hidden', v !== viewName);
  });
  $('btn-back').classList.toggle('hidden', viewName === 'map');
  updateHeaderUI();
}

function updateHeaderUI() {
  $('star-count').textContent = state.totalStars;
  $('btn-lang').textContent = state.lang === 'vi' ? '🇻🇳 VI' : '🇬🇧 EN';

  if (currentView === 'map' || !currentIsland) {
    $('header-title').textContent = t().appTitle;
  } else {
    $('header-title').textContent = currentIsland.title[state.lang] || currentIsland.title.vi;
  }
}

// ===== MÀN HÌNH 1: DANH SÁCH 15 MÀN CHƠI & NHÂN VẬT =====
function renderMap() {
  showView('map');
  $('map-subtitle').textContent = t().mapSubtitle;

  const container = $('island-list');
  container.innerHTML = '';

  const sorted = [...islandsData].sort((a, b) => a.order - b.order);

  sorted.forEach((island) => {
    const isUnlocked = state.unlockedIslands.includes(island.order);
    const prog = getIslandProgress(island.id);
    const totalWords = island.words.length;
    const learnedCount = prog.learnedIds.length;
    const imgSrc = getStageImage(island.order);

    const card = document.createElement('button');
    card.className = 'island-card';
    if (!isUnlocked) card.classList.add('locked');
    if (prog.completed) card.classList.add('completed');

    let statusText = t().statusLocked;
    if (prog.completed) {
      statusText = t().statusDone;
    } else if (isUnlocked) {
      statusText = t().statusProgress(learnedCount, totalWords);
    }

    const avatarHtml = imgSrc
      ? `
        <div class="char-avatar-wrap">
          <img class="char-avatar" src="${imgSrc}" alt="${island.title.en}" onerror="this.style.display='none'" />
          ${isUnlocked ? '' : '<span class="lock-badge">🔒</span>'}
        </div>
      `
      : (isUnlocked ? island.icon : '🔒');

    card.innerHTML = `
      <span class="island-order">${t().stagePrefix} ${island.order}</span>
      <div class="island-icon">${avatarHtml}</div>
      <div class="island-title">${island.title[state.lang] || island.title.vi}</div>
      <div class="island-status">${statusText}</div>
    `;

    card.addEventListener('click', () => {
      if (!isUnlocked) {
        alert(t().lockedAlert);
        return;
      }
      openLesson(island);
    });

    container.appendChild(card);
  });
}

// ===== MÀN HÌNH 2: HỌC FLASHCARD =====
function openLesson(island) {
  currentIsland = island;
  currentCardIndex = 0;
  showView('lesson');
  renderCurrentCard(true);
}

function renderCurrentCard(autoSpeak = false) {
  if (!currentIsland) return;
  const words = currentIsland.words;
  const word = words[currentCardIndex];
  const prog = getIslandProgress(currentIsland.id);

  if (!prog.learnedIds.includes(word.id)) {
    prog.learnedIds.push(word.id);
    saveState();
  }

  $('card-icon').textContent = word.icon || '🌟';
  $('card-hanzi').textContent = word.hanzi;
  $('card-pinyin').textContent = word.pinyin;
  $('btn-speak-zh').textContent = t().speakZh;
  $('btn-speak-meaning').textContent = word.meaning[state.lang] || word.meaning.vi;

  // Thanh tiến độ
  const pct = Math.round(((currentCardIndex + 1) / words.length) * 100);
  $('lesson-progress-bar').style.width = `${pct}%`;
  $('lesson-progress-text').textContent = `${currentCardIndex + 1} / ${words.length}`;

  // Nút chuyển thẻ
  $('btn-prev').disabled = currentCardIndex === 0;
  $('btn-next').disabled = currentCardIndex === words.length - 1;

  // Nút tập tô nét
  const traceBtn = $('btn-trace');
  traceBtn.textContent = t().traceBtn;
  traceBtn.classList.toggle('hidden', !word.canWrite);

  // Nút mở bài kiểm tra
  const allLearned = prog.learnedIds.length >= words.length;
  const quizBtn = $('btn-start-quiz');
  quizBtn.disabled = !allLearned;
  quizBtn.textContent = allLearned
    ? t().quizReady
    : t().quizLocked(prog.learnedIds.length, words.length);

  if (autoSpeak) {
    speakWordChinese(word);
  }
}

// ===== TẬP TÔ NÉT CHỮ HÁN (HANZI WRITER) =====
function openTraceModal(word) {
  currentTraceWord = word;
  currentTraceCharIndex = 0;
  $('trace-title').textContent = word.hanzi;
  $('trace-pinyin').textContent = word.pinyin;
  $('btn-trace-demo').textContent = t().traceDemo;
  $('btn-trace-reset').textContent = t().traceReset;
  $('modal-trace').classList.remove('hidden');

  renderTraceTabs();
  initHanziWriter();
}

function renderTraceTabs() {
  const chars = Array.from(currentTraceWord.hanzi);
  const tabs = $('trace-char-tabs');
  tabs.innerHTML = '';

  if (chars.length <= 1) {
    tabs.classList.add('hidden');
    return;
  }

  tabs.classList.remove('hidden');
  chars.forEach((ch, idx) => {
    const btn = document.createElement('button');
    btn.className = 'trace-tab-btn' + (idx === currentTraceCharIndex ? ' active' : '');
    btn.textContent = ch;
    btn.addEventListener('click', () => {
      currentTraceCharIndex = idx;
      renderTraceTabs();
      initHanziWriter();
    });
    tabs.appendChild(btn);
  });
}

function initHanziWriter() {
  const target = $('hanzi-writer-target');
  target.innerHTML = '';
  const chars = Array.from(currentTraceWord.hanzi);
  const char = chars[currentTraceCharIndex] || chars[0];

  if (typeof HanziWriter === 'undefined') {
    $('trace-status').textContent = t().traceOffline;
    return;
  }

  $('trace-status').textContent = t().traceHint;

  activeWriter = HanziWriter.create('hanzi-writer-target', char, {
    width: 240,
    height: 240,
    padding: 12,
    showOutline: true,
    showCharacter: false,
    strokeColor: '#1E1038',
    outlineColor: '#D6C7F7',
    drawingColor: '#FF2E93',
    drawingWidth: 22,
    showHintAfterMisses: 2,
    highlightOnComplete: true
  });

  startTraceQuiz();
}

function startTraceQuiz() {
  if (!activeWriter) return;
  $('trace-status').textContent = t().traceHint;
  activeWriter.quiz({
    onComplete: () => {
      $('trace-status').textContent = t().traceDone;
      speakWordChinese(currentTraceWord);
    }
  });
}

// ===== MÀN HÌNH 3: BÀI KIỂM TRA NHỎ (5 CÂU) =====
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  if (!currentIsland) return;
  const words = currentIsland.words;
  const count = Math.min(5, words.length);
  quizQuestions = shuffle(words).slice(0, count);
  quizIndex = 0;
  quizScore = 0;
  quizWrongWords = [];
  quizLockedClick = false;

  showView('quiz');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const word = quizQuestions[quizIndex];
  const total = quizQuestions.length;
  quizLockedClick = false;

  $('quiz-progress-text').textContent = `${quizIndex + 1} / ${total}`;
  $('quiz-feedback').textContent = '';

  const showHanzi = quizIndex % 2 === 1;
  $('quiz-question-text').textContent = showHanzi ? word.hanzi : t().quizListenPrompt;
  $('quiz-question-text').style.fontSize = showHanzi ? '2.8rem' : '1.15rem';

  speakWordChinese(word);

  const distractors = shuffle(
    currentIsland.words.filter((w) => w.id !== word.id)
  ).slice(0, 3);
  const options = shuffle([word, ...distractors]);

  const optionsWrap = $('quiz-options');
  optionsWrap.innerHTML = '';

  options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.innerHTML = `
      <span class="opt-icon">${opt.icon || '🌟'}</span>
      <span class="opt-label">${opt.meaning[state.lang] || opt.meaning.vi}</span>
      ${showHanzi ? '' : `<span class="opt-sub">${opt.hanzi}</span>`}
    `;

    btn.addEventListener('click', () => handleQuizAnswer(btn, opt, word));
    optionsWrap.appendChild(btn);
  });
}

function handleQuizAnswer(clickedBtn, chosenWord, correctWord) {
  if (quizLockedClick) return;
  quizLockedClick = true;

  const allBtns = Array.from(document.querySelectorAll('.quiz-option-btn'));
  allBtns.forEach((b) => (b.disabled = true));

  if (chosenWord.id === correctWord.id) {
    clickedBtn.classList.add('correct');
    quizScore += 1;
    $('quiz-feedback').textContent = t().quizCorrect;
    $('quiz-feedback').style.color = '#00E676';
  } else {
    clickedBtn.classList.add('wrong');
    quizWrongWords.push(correctWord);
    $('quiz-feedback').textContent = t().quizWrong;
    $('quiz-feedback').style.color = '#FF4D6D';

    const correctLabel = correctWord.meaning[state.lang] || correctWord.meaning.vi;
    allBtns.forEach((b) => {
      if (b.querySelector('.opt-label').textContent === correctLabel) {
        b.classList.add('correct');
      }
    });
    speakWordChinese(correctWord);
  }

  setTimeout(() => {
    quizIndex += 1;
    if (quizIndex < quizQuestions.length) {
      renderQuizQuestion();
    } else {
      showQuizResult();
    }
  }, 1250);
}

// ===== MÀN HÌNH 4: KẾT QUẢ & MỞ KHÓA NHÂN VẬT MỚI =====
function showQuizResult() {
  showView('result');
  const total = quizQuestions.length;
  const passScore = Math.min(currentIsland.passScore || 4, total);
  const passed = quizScore >= passScore;
  const prog = getIslandProgress(currentIsland.id);

  $('result-score').textContent = `${quizScore} / ${total}`;
  $('btn-result-retry').textContent = t().retryBtn;
  $('btn-result-map').textContent = t().mapBtn;

  if (passed) {
    const firstComplete = !prog.completed;
    prog.completed = true;
    prog.bestScore = Math.max(prog.bestScore, quizScore);
    state.totalStars += firstComplete ? 3 : 1;

    const nextOrder = currentIsland.order + 1;
    const hasNext = islandsData.some((isl) => isl.order === nextOrder);
    if (hasNext && !state.unlockedIslands.includes(nextOrder)) {
      state.unlockedIslands.push(nextOrder);
    }
    saveState();
    updateHeaderUI();

    const nextImg = hasNext ? getStageImage(nextOrder) : null;
    if (nextImg) {
      $('result-icon').innerHTML = `<img class="char-avatar" style="width:110px;height:110px;" src="${nextImg}" alt="New Character" />`;
    } else {
      $('result-icon').textContent = '🏆';
    }
    $('result-title').textContent = hasNext ? t().resultPassTitle : t().resultAllDoneTitle;
  } else {
    $('result-icon').textContent = '💪';
    $('result-title').textContent = t().resultFailTitle;
  }

  const reviewBox = $('result-review');
  if (quizWrongWords.length > 0) {
    reviewBox.classList.remove('hidden');
    reviewBox.innerHTML = `<div style="font-weight:800;margin-bottom:6px;">${t().reviewHeader}</div>`;
    quizWrongWords.forEach((w) => {
      const row = document.createElement('div');
      row.className = 'review-item';
      row.innerHTML = `
        <span>${w.icon || ''} ${w.hanzi} (${w.pinyin})</span>
        <span>${w.meaning[state.lang] || w.meaning.vi}</span>
      `;
      row.style.cursor = 'pointer';
      row.addEventListener('click', () => speakWordChinese(w));
      reviewBox.appendChild(row);
    });
  } else {
    reviewBox.classList.add('hidden');
  }
}

// ===== GÓC BỐ MẸ =====
function openParentModal() {
  const a = Math.floor(Math.random() * 6) + 6;
  const b = Math.floor(Math.random() * 6) + 5;
  parentMathAnswer = a + b;

  $('parent-title').textContent = t().parentTitle;
  $('parent-math-q').textContent = t().parentMath(a, b);
  $('parent-math-input').value = '';
  $('btn-parent-unlock').textContent = t().parentUnlockBtn;
  $('btn-unlock-all').textContent = t().parentUnlockAll;
  $('btn-reset-progress').textContent = t().parentReset;

  $('parent-gate').classList.remove('hidden');
  $('parent-controls').classList.add('hidden');
  $('modal-parent').classList.remove('hidden');
}

function renderParentIslandList() {
  const list = $('parent-island-list');
  list.innerHTML = '';

  const sorted = [...islandsData].sort((a, b) => a.order - b.order);
  sorted.forEach((island) => {
    const isUnlocked = state.unlockedIslands.includes(island.order);
    const row = document.createElement('div');
    row.className = 'parent-island-row';
    row.innerHTML = `
      <span>${island.icon} ${island.order}. ${island.title[state.lang] || island.title.vi}</span>
      <button class="parent-toggle-btn">${isUnlocked ? t().parentOpened : t().parentClosed}</button>
    `;

    row.querySelector('button').addEventListener('click', () => {
      if (isUnlocked) {
        if (island.order === 1) return;
        state.unlockedIslands = state.unlockedIslands.filter((o) => o !== island.order);
      } else {
        state.unlockedIslands.push(island.order);
      }
      saveState();
      renderParentIslandList();
      if (currentView === 'map') renderMap();
    });

    list.appendChild(row);
  });
}

// ===== GẮN SỰ KIỆN NÚT BẤM =====
function bindEvents() {
  $('btn-back').addEventListener('click', () => {
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (currentView === 'quiz' || currentView === 'result') {
      openLesson(currentIsland);
    } else {
      renderMap();
    }
  });

  $('btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    saveState();
    updateHeaderUI();
    if (currentView === 'map') renderMap();
    if (currentView === 'lesson') renderCurrentCard(false);
    if (currentView === 'quiz') renderQuizQuestion();
    if (currentView === 'result') {
      $('btn-result-retry').textContent = t().retryBtn;
      $('btn-result-map').textContent = t().mapBtn;
    }
  });

  $('card-hanzi').addEventListener('click', () => {
    speakWordChinese(currentIsland.words[currentCardIndex]);
  });

  $('btn-speak-zh').addEventListener('click', () => {
    speakWordChinese(currentIsland.words[currentCardIndex]);
  });

  $('btn-speak-meaning').addEventListener('click', () => {
    speakWordMeaning(currentIsland.words[currentCardIndex]);
  });

  $('btn-prev').addEventListener('click', () => {
    if (currentCardIndex > 0) {
      currentCardIndex -= 1;
      renderCurrentCard(true);
    }
  });

  $('btn-next').addEventListener('click', () => {
    if (currentCardIndex < currentIsland.words.length - 1) {
      currentCardIndex += 1;
      renderCurrentCard(true);
    }
  });

  $('btn-trace').addEventListener('click', () => {
    openTraceModal(currentIsland.words[currentCardIndex]);
  });

  $('btn-close-trace').addEventListener('click', () => {
    $('modal-trace').classList.add('hidden');
  });

  $('btn-trace-demo').addEventListener('click', () => {
    if (!activeWriter) return;
    activeWriter.animateCharacter({
      onComplete: () => startTraceQuiz()
    });
  });

  $('btn-trace-reset').addEventListener('click', () => {
    initHanziWriter();
  });

  $('btn-start-quiz').addEventListener('click', () => startQuiz());

  $('btn-quiz-audio').addEventListener('click', () => {
    if (quizQuestions[quizIndex]) {
      speakWordChinese(quizQuestions[quizIndex]);
    }
  });

  $('btn-result-retry').addEventListener('click', () => startQuiz());
  $('btn-result-map').addEventListener('click', () => renderMap());

  // Góc Bố Mẹ
  $('btn-parent').addEventListener('click', openParentModal);
  $('btn-close-parent').addEventListener('click', () => {
    $('modal-parent').classList.add('hidden');
  });

  $('btn-parent-unlock').addEventListener('click', () => {
    const val = parseInt($('parent-math-input').value, 10);
    if (val === parentMathAnswer) {
      $('parent-gate').classList.add('hidden');
      $('parent-controls').classList.remove('hidden');
      renderParentIslandList();
    } else {
      alert(t().parentWrongMath);
    }
  });

  $('btn-unlock-all').addEventListener('click', () => {
    state.unlockedIslands = islandsData.map((isl) => isl.order);
    saveState();
    renderParentIslandList();
    if (currentView === 'map') renderMap();
  });

  $('btn-reset-progress').addEventListener('click', () => {
    if (!confirm(t().parentResetConfirm)) return;
    const keepLang = state.lang;
    state = getDefaultState();
    state.lang = keepLang;
    saveState();
    renderParentIslandList();
    renderMap();
  });
}

// ===== KHỞI ĐỘNG APP =====
async function initApp() {
  bindEvents();
  updateHeaderUI();

  try {
    const res = await fetch('./data/hsk1.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('Không tải được dữ liệu từ vựng');
    islandsData = await res.json();
    renderMap();
  } catch (err) {
    $('island-list').innerHTML =
      '<p style="grid-column:1/-1;text-align:center;font-weight:700;">Chưa tìm thấy file data/hsk1.json. Hãy kiểm tra lại bước tạo dữ liệu nhé!</p>';
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

initApp();
