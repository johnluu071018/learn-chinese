// ===== LEARN CHINESE HSK 1 - UPDATE 1.0 =====
const APP_VERSION = 'Update 1.0';
const STORAGE_KEY = 'hsk1_kids_pwa_v1';
const DEFAULT_PARENT_PIN = '071018';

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
    parentPinPrompt: 'Nhập mật khẩu Bố Mẹ để mở khóa:',
    parentUnlockBtn: 'Mở khóa',
    parentWrongPin: 'Mật khẩu chưa đúng, thử lại nhé!',
    parentUnlockAll: '🔓 Mở tất cả màn',
    parentReset: '🗑️ Đặt lại tiến độ',
    parentResetConfirm: 'Bạn có chắc muốn xóa toàn bộ tiến độ, sao và nhật ký học của bé không?',
    parentOpened: 'Đang mở',
    parentClosed: 'Đang khóa',
    lockedAlert: 'Bé hãy hoàn thành màn trước để mở khóa nhân vật này nhé!',
    tabLogs: '📅 Nhật ký',
    tabMistakes: '⚠️ Từ hay sai',
    tabStages: '🔓 Màn chơi',
    todayLabel: 'Hôm nay',
    yesterdayLabel: 'Hôm qua',
    logEmpty: 'Chưa có lịch sử học nào. Khi bé xem thẻ hoặc làm kiểm tra, nhật ký sẽ tự lưu tại đây.',
    logLessonText: (done, total) => `Học thẻ từ (${done}/${total} từ)`,
    logQuizPass: (score, total) => `Kiểm tra: ${score}/${total} — Đạt 🎉`,
    logQuizFail: (score, total) => `Kiểm tra: ${score}/${total} — Cần ôn lại`,
    logWarmupTitle: 'Bài test đầu giờ',
    logWarmupDone: (tries) => `Hoàn thành 5/5 từ (${tries} lượt trả lời) ⭐`,
    logMissedPrefix: 'Làm sai:',
    clearLogsBtn: '🧹 Xóa nhật ký',
    clearLogsConfirm: 'Bạn muốn xóa danh sách nhật ký cũ? (Tiến độ mở màn và sao của bé vẫn giữ nguyên)',
    mistakesEmpty: 'Tuyệt vời! Hiện chưa có từ nào bé hay làm sai.',
    mistakesHint: 'Bấm vào từng từ để nghe phát âm tiếng Trung và ôn lại cùng bé:',
    missedTimes: (n) => `Sai ${n} lần`,
    markMasteredBtn: '✓ Đã nhớ',
    warmupTitle: '🎯 Thử thách đầu giờ',
    warmupSubtitle: 'Trả lời đúng đủ 5 từ đã học để mở cửa vào app nhé!',
    warmupProgress: (done, total) => `Đã vượt qua: ${done} / ${total}`,
    warmupAudioHint: 'Bấm loa để nghe lại',
    warmupWrongPush: '💡 Nhớ từ này nhé! Câu này sẽ quay lại ở cuối.',
    warmupComplete: '🎉 Tuyệt vời! Cửa đã mở, vào học thôi nào!',
    parentSkipWarmup: '🚪 Bỏ qua bài test đầu giờ (vào app ngay)',
    changePinTitle: '🔑 Đổi mật khẩu Bố Mẹ',
    changePinPlaceholder: 'Nhập mật khẩu mới...',
    changePinBtn: 'Lưu mật khẩu',
    changePinSuccess: 'Đã đổi mật khẩu Bố Mẹ thành công!',
    changePinTooShort: 'Mật khẩu nên có ít nhất 4 ký tự nhé!'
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
    parentPinPrompt: 'Enter Parent Password to unlock:',
    parentUnlockBtn: 'Unlock',
    parentWrongPin: 'Wrong password, please try again!',
    parentUnlockAll: '🔓 Unlock All',
    parentReset: '🗑️ Reset Progress',
    parentResetConfirm: 'Are you sure you want to reset all progress, stars, and study logs?',
    parentOpened: 'Unlocked',
    parentClosed: 'Locked',
    lockedAlert: 'Finish the previous stage to unlock this character!',
    tabLogs: '📅 Study Log',
    tabMistakes: '⚠️ Mistakes',
    tabStages: '🔓 Stages',
    todayLabel: 'Today',
    yesterdayLabel: 'Yesterday',
    logEmpty: 'No study history yet. Lessons and quizzes will appear here automatically.',
    logLessonText: (done, total) => `Studied cards (${done}/${total} words)`,
    logQuizPass: (score, total) => `Quiz: ${score}/${total} — Passed 🎉`,
    logQuizFail: (score, total) => `Quiz: ${score}/${total} — Needs review`,
    logWarmupTitle: 'Warm-up Test',
    logWarmupDone: (tries) => `Completed 5/5 words (${tries} tries) ⭐`,
    logMissedPrefix: 'Missed:',
    clearLogsBtn: '🧹 Clear Logs',
    clearLogsConfirm: 'Clear study history? (Unlocked stages and stars will be kept)',
    mistakesEmpty: 'Awesome! No frequently missed words yet.',
    mistakesHint: 'Tap any word to hear Chinese pronunciation and review together:',
    missedTimes: (n) => `Missed ${n}x`,
    markMasteredBtn: '✓ Got it',
    warmupTitle: '🎯 Warm-up Challenge',
    warmupSubtitle: 'Answer 5 learned words correctly to enter the app!',
    warmupProgress: (done, total) => `Completed: ${done} / ${total}`,
    warmupAudioHint: 'Tap speaker to listen',
    warmupWrongPush: '💡 Remember this one! It will come back at the end.',
    warmupComplete: '🎉 Awesome! Gate unlocked, let’s learn!',
    parentSkipWarmup: '🚪 Skip Warm-up Quiz (Enter App)',
    changePinTitle: '🔑 Change Parent Password',
    changePinPlaceholder: 'New password...',
    changePinBtn: 'Save PIN',
    changePinSuccess: 'Parent password updated!',
    changePinTooShort: 'Password must be at least 4 characters!'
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

// Startup warm-up quiz state
let startupQuizActive = false;
let startupQueue = [];
let startupMasteredCount = 0;
let startupTargetCount = 5;
let startupAttempts = 0;
let startupWrongWordsMap = {};
let startupLockedClick = false;

// Trace modal state
let activeWriter = null;
let currentTraceWord = null;
let currentTraceCharIndex = 0;

// Parent modal state
let activeParentTab = 'logs';

// DOM helpers
const $ = (id) => document.getElementById(id);

function getDefaultState() {
  return {
    lang: 'vi',
    totalStars: 0,
    unlockedIslands: [1],
    islandsProgress: {},
    studyLogs: [],
    mistakeStats: {},
    parentPin: DEFAULT_PARENT_PIN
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
      islandsProgress: parsed.islandsProgress || {},
      studyLogs: Array.isArray(parsed.studyLogs) ? parsed.studyLogs : [],
      mistakeStats: parsed.mistakeStats && typeof parsed.mistakeStats === 'object'
        ? parsed.mistakeStats
        : {},
      parentPin: typeof parsed.parentPin === 'string' && parsed.parentPin.length >= 4
        ? parsed.parentPin
        : DEFAULT_PARENT_PIN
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

function getParentPin() {
  return state.parentPin || DEFAULT_PARENT_PIN;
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

function getAllWordsFlat() {
  const result = [];
  islandsData.forEach((isl) => {
    isl.words.forEach((w) => {
      result.push({ ...w, _stageOrder: isl.order });
    });
  });
  return result;
}

function getLearnedWordsFlat() {
  const learnedSet = new Set();
  Object.values(state.islandsProgress).forEach((prog) => {
    if (Array.isArray(prog.learnedIds)) {
      prog.learnedIds.forEach((id) => learnedSet.add(id));
    }
  });
  return getAllWordsFlat().filter((w) => learnedSet.has(w.id));
}

// ===== GHI NHẬT KÝ HỌC & THỐNG KÊ TỪ HAY SAI =====
function getDateKey(ts) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatTime(ts) {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function formatDateHeading(dateKey) {
  const todayKey = getDateKey(Date.now());
  const yesterdayKey = getDateKey(Date.now() - 86400000);
  const [y, m, day] = dateKey.split('-');
  const shortDate = `${day}/${m}/${y}`;
  if (dateKey === todayKey) return `${t().todayLabel} (${shortDate})`;
  if (dateKey === yesterdayKey) return `${t().yesterdayLabel} (${shortDate})`;
  return shortDate;
}

function recordMistake(word, stageOrder) {
  const now = Date.now();
  if (!state.mistakeStats[word.id]) {
    state.mistakeStats[word.id] = {
      id: word.id,
      hanzi: word.hanzi,
      pinyin: word.pinyin,
      meaning: word.meaning,
      icon: word.icon || '🌟',
      stageOrder: stageOrder || word._stageOrder || '',
      count: 0,
      lastMissed: now
    };
  }
  state.mistakeStats[word.id].count += 1;
  state.mistakeStats[word.id].lastMissed = now;
}

function logLessonActivity(island, learnedCount, totalWords) {
  const now = Date.now();
  const todayKey = getDateKey(now);

  const existingIdx = state.studyLogs.findIndex(
    (entry) =>
      entry.type === 'lesson' &&
      entry.stageOrder === island.order &&
      getDateKey(entry.timestamp) === todayKey
  );

  const entry = {
    timestamp: now,
    type: 'lesson',
    stageOrder: island.order,
    stageTitle: island.title,
    learnedCount,
    totalWords
  };

  if (existingIdx !== -1) {
    state.studyLogs.splice(existingIdx, 1);
  }
  state.studyLogs.unshift(entry);

  if (state.studyLogs.length > 80) {
    state.studyLogs = state.studyLogs.slice(0, 80);
  }
  saveState();
}

function logQuizActivity(island, score, total, passed, wrongWords) {
  const now = Date.now();
  const compactWrong = wrongWords.map((w) => ({
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    icon: w.icon || ''
  }));

  state.studyLogs.unshift({
    timestamp: now,
    type: 'quiz',
    stageOrder: island.order,
    stageTitle: island.title,
    score,
    total,
    passed,
    wrongWords: compactWrong
  });

  if (state.studyLogs.length > 80) {
    state.studyLogs = state.studyLogs.slice(0, 80);
  }

  wrongWords.forEach((w) => recordMistake(w, island.order));
  saveState();
}

function logWarmupActivity(attempts, wrongWordsList) {
  const now = Date.now();
  const compactWrong = wrongWordsList.map((w) => ({
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    icon: w.icon || ''
  }));

  state.studyLogs.unshift({
    timestamp: now,
    type: 'warmup',
    attempts,
    wrongWords: compactWrong
  });

  if (state.studyLogs.length > 80) {
    state.studyLogs = state.studyLogs.slice(0, 80);
  }
  saveState();
}

// ===== PHÁT ÂM =====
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

// ===== BÀI TEST ĐẦU GIỜ (POPUP MỖI LẦN MỞ APP) =====
function ensureStartupQuizModal() {
  if ($('modal-startup-quiz')) return;

  const modal = document.createElement('div');
  modal.id = 'modal-startup-quiz';
  modal.className = 'modal startup-modal hidden';
  modal.innerHTML = `
    <div class="startup-card">
      <div class="startup-topbar">
        <div class="startup-title-wrap">
          <h2 id="startup-title"></h2>
          <p id="startup-subtitle"></p>
        </div>
        <div class="startup-top-actions">
          <button id="btn-startup-lang" class="startup-mini-btn" type="button"></button>
          <button id="btn-startup-parent" class="startup-mini-btn" type="button" aria-label="Parent Corner">⚙️</button>
        </div>
      </div>

      <div id="startup-dots" class="startup-dots"></div>
      <div id="startup-progress" class="startup-progress"></div>

      <div class="startup-question-box">
        <button id="btn-startup-audio" class="quiz-audio-btn startup-audio-btn" type="button">🔊</button>
        <div id="startup-hanzi" class="startup-hanzi"></div>
        <div id="startup-audio-hint" class="startup-audio-hint"></div>
      </div>

      <div id="startup-options" class="quiz-options"></div>
      <div id="startup-feedback" class="quiz-feedback startup-feedback"></div>
    </div>
  `;

  document.body.appendChild(modal);

  $('btn-startup-audio').addEventListener('click', () => {
    if (startupQueue[0]) speakWordChinese(startupQueue[0]);
  });

  $('btn-startup-parent').addEventListener('click', () => {
    openParentModal();
  });

  $('btn-startup-lang').addEventListener('click', () => {
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    saveState();
    updateHeaderUI();
    renderStartupQuizUI();
  });
}

function maybeStartWarmupQuiz() {
  const learnedWords = getLearnedWordsFlat();
  if (learnedWords.length < 5) return;

  // Ưu tiên lấy tối đa 3 từ hay làm sai nằm trong số từ đã học, phần còn lại bốc ngẫu nhiên
  const missedWords = learnedWords
    .filter((w) => state.mistakeStats[w.id] && state.mistakeStats[w.id].count > 0)
    .sort((a, b) => state.mistakeStats[b.id].count - state.mistakeStats[a.id].count);

  const chosen = [];
  const chosenIds = new Set();

  shuffle(missedWords.slice(0, 6))
    .slice(0, 3)
    .forEach((w) => {
      chosen.push(w);
      chosenIds.add(w.id);
    });

  const remainingPool = shuffle(learnedWords.filter((w) => !chosenIds.has(w.id)));
  while (chosen.length < 5 && remainingPool.length > 0) {
    const nextW = remainingPool.shift();
    chosen.push(nextW);
    chosenIds.add(nextW.id);
  }

  startupQuizActive = true;
  startupQueue = shuffle(chosen);
  startupMasteredCount = 0;
  startupTargetCount = startupQueue.length;
  startupAttempts = 0;
  startupWrongWordsMap = {};
  startupLockedClick = false;

  ensureStartupQuizModal();
  $('modal-startup-quiz').classList.remove('hidden');
  renderStartupQuizUI();
}

function renderStartupQuizUI() {
  if (!startupQuizActive || !startupQueue.length) return;

  const word = startupQueue[0];
  startupLockedClick = false;

  $('startup-title').textContent = t().warmupTitle;
  $('startup-subtitle').textContent = t().warmupSubtitle;
  $('btn-startup-lang').textContent = state.lang === 'vi' ? '🇻🇳 VI' : '🇬🇧 EN';
  $('startup-progress').textContent = t().warmupProgress(startupMasteredCount, startupTargetCount);
  $('startup-audio-hint').textContent = t().warmupAudioHint;
  $('startup-hanzi').textContent = word.hanzi;
  $('startup-feedback').textContent = '';

  const dotsWrap = $('startup-dots');
  dotsWrap.innerHTML = '';
  for (let i = 0; i < startupTargetCount; i++) {
    const dot = document.createElement('span');
    dot.className = 'startup-dot' + (i < startupMasteredCount ? ' done' : '');
    dot.textContent = i < startupMasteredCount ? '⭐' : '○';
    dotsWrap.appendChild(dot);
  }

  speakWordChinese(word);

  // Tạo 4 đáp án từ danh sách từ đã học
  const learnedPool = getLearnedWordsFlat().filter((w) => w.id !== word.id);
  const fallbackPool = getAllWordsFlat().filter((w) => w.id !== word.id);
  const sourcePool = learnedPool.length >= 3 ? learnedPool : fallbackPool;
  const distractors = shuffle(sourcePool).slice(0, 3);
  const options = shuffle([word, ...distractors]);

  const optionsWrap = $('startup-options');
  optionsWrap.innerHTML = '';

  options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.type = 'button';
    btn.innerHTML = `
      <span class="opt-icon">${opt.icon || '🌟'}</span>
      <span class="opt-label">${opt.meaning[state.lang] || opt.meaning.vi}</span>
    `;
    btn.addEventListener('click', () => handleStartupAnswer(btn, opt, word));
    optionsWrap.appendChild(btn);
  });
}

function handleStartupAnswer(clickedBtn, chosenWord, correctWord) {
  if (startupLockedClick) return;
  startupLockedClick = true;
  startupAttempts += 1;

  const allBtns = Array.from($('startup-options').querySelectorAll('.quiz-option-btn'));
  allBtns.forEach((b) => (b.disabled = true));

  const currentWord = startupQueue.shift();

  if (chosenWord.id === correctWord.id) {
    clickedBtn.classList.add('correct');
    startupMasteredCount += 1;
    $('startup-feedback').textContent = t().quizCorrect;
    $('startup-feedback').style.color = '#00A859';
  } else {
    clickedBtn.classList.add('wrong');
    startupWrongWordsMap[correctWord.id] = correctWord;
    recordMistake(correctWord, correctWord._stageOrder);
    saveState();

    // Đẩy câu làm sai xuống cuối hàng đợi để ôn lại cho tới khi đúng đủ 5 từ
    startupQueue.push(currentWord);

    $('startup-feedback').textContent = t().warmupWrongPush;
    $('startup-feedback').style.color = '#E63946';

    const correctLabel = correctWord.meaning[state.lang] || correctWord.meaning.vi;
    allBtns.forEach((b) => {
      if (b.querySelector('.opt-label').textContent === correctLabel) {
        b.classList.add('correct');
      }
    });
    speakWordChinese(correctWord);
  }

  setTimeout(() => {
    if (!startupQuizActive) return;

    if (startupQueue.length === 0) {
      finishStartupQuiz();
    } else {
      renderStartupQuizUI();
    }
  }, 1250);
}

function finishStartupQuiz() {
  startupQuizActive = false;
  state.totalStars += 1;
  logWarmupActivity(startupAttempts, Object.values(startupWrongWordsMap));
  updateHeaderUI();

  $('startup-progress').textContent = t().warmupProgress(startupTargetCount, startupTargetCount);
  const dotsWrap = $('startup-dots');
  dotsWrap.innerHTML = '';
  for (let i = 0; i < startupTargetCount; i++) {
    const dot = document.createElement('span');
    dot.className = 'startup-dot done';
    dot.textContent = '⭐';
    dotsWrap.appendChild(dot);
  }

  $('startup-feedback').textContent = t().warmupComplete;
  $('startup-feedback').style.color = '#00A859';

  setTimeout(() => {
    const modal = $('modal-startup-quiz');
    if (modal) modal.classList.add('hidden');
  }, 900);
}

function closeStartupQuizByParent() {
  startupQuizActive = false;
  const modal = $('modal-startup-quiz');
  if (modal) modal.classList.add('hidden');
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

  logLessonActivity(currentIsland, prog.learnedIds.length, words.length);

  $('card-icon').textContent = word.icon || '🌟';
  $('card-hanzi').textContent = word.hanzi;
  $('card-pinyin').textContent = word.pinyin;
  $('btn-speak-zh').textContent = t().speakZh;
  $('btn-speak-meaning').textContent = word.meaning[state.lang] || word.meaning.vi;

  const pct = Math.round(((currentCardIndex + 1) / words.length) * 100);
  $('lesson-progress-bar').style.width = `${pct}%`;
  $('lesson-progress-text').textContent = `${currentCardIndex + 1} / ${words.length}`;

  $('btn-prev').disabled = currentCardIndex === 0;
  $('btn-next').disabled = currentCardIndex === words.length - 1;

  const traceBtn = $('btn-trace');
  traceBtn.textContent = t().traceBtn;
  traceBtn.classList.toggle('hidden', !word.canWrite);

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

// ===== MÀN HÌNH 3: BÀI KIỂM TRA MỞ MÀN (5 CÂU) =====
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

  const allBtns = Array.from($('quiz-options').querySelectorAll('.quiz-option-btn'));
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

  logQuizActivity(currentIsland, quizScore, total, passed, quizWrongWords);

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

// ===== GÓC BỐ MẸ (MẬT KHẨU + NHẬT KÝ + TỪ HAY SAI + QUẢN LÝ MÀN) =====
function injectUpdateStyles() {
  if (document.getElementById('update-1-0-styles')) return;
  const style = document.createElement('style');
  style.id = 'update-1-0-styles';
  style.textContent = `
    .startup-modal {
      z-index: 45;
      background:
        radial-gradient(circle at 20% 20%, rgba(255, 46, 147, 0.3), transparent 45%),
        radial-gradient(circle at 80% 80%, rgba(0, 240, 255, 0.25), transparent 45%),
        rgba(14, 5, 32, 0.94);
    }
    .startup-card {
      width: 100%;
      max-width: 500px;
      max-height: 92vh;
      overflow-y: auto;
      background: linear-gradient(165deg, #FFFFFF 0%, #F5EEFF 100%);
      color: #1E1038;
      border: 3.5px solid #00F0FF;
      border-radius: 28px;
      padding: 18px 16px 20px;
      box-shadow: 0 20px 44px rgba(0, 0, 0, 0.55), 0 0 28px rgba(0, 240, 255, 0.35);
    }
    .startup-topbar {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 10px;
    }
    .startup-title-wrap h2 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 900;
      color: #1E1038;
    }
    .startup-title-wrap p {
      margin: 4px 0 0;
      font-size: 0.88rem;
      font-weight: 700;
      color: #5A467A;
      line-height: 1.3;
    }
    .startup-top-actions {
      display: flex;
      gap: 6px;
      flex-shrink: 0;
    }
    .startup-mini-btn {
      border: 1.5px solid #DFCEF7;
      background: #F4EBFF;
      color: #1E1038;
      border-radius: 12px;
      height: 36px;
      min-width: 36px;
      padding: 0 8px;
      font-size: 0.85rem;
      font-weight: 800;
      cursor: pointer;
    }
    .startup-dots {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin: 8px 0 4px;
    }
    .startup-dot {
      font-size: 1.35rem;
      color: #C7B2E8;
      line-height: 1;
    }
    .startup-dot.done {
      transform: scale(1.1);
    }
    .startup-progress {
      text-align: center;
      font-size: 0.86rem;
      font-weight: 800;
      color: #7B2CBF;
      margin-bottom: 12px;
    }
    .startup-question-box {
      background: #FFFFFF;
      border: 2.5px solid #FF2E93;
      border-radius: 22px;
      padding: 16px 12px;
      text-align: center;
      margin-bottom: 14px;
      box-shadow: 0 6px 16px rgba(255, 46, 147, 0.14);
    }
    .startup-audio-btn {
      width: 66px;
      height: 66px;
      font-size: 1.8rem;
    }
    .startup-hanzi {
      font-size: 2.8rem;
      font-weight: 900;
      color: #1E1038;
      margin-top: 8px;
      line-height: 1.15;
    }
    .startup-audio-hint {
      font-size: 0.8rem;
      font-weight: 700;
      color: #7A689C;
      margin-top: 4px;
    }
    .startup-feedback {
      text-shadow: none;
      font-size: 1.02rem;
      margin-top: 12px;
      min-height: 28px;
    }
    .parent-version-badge {
      font-size: 0.72rem;
      font-weight: 800;
      color: #7B2CBF;
      background: #F4EBFF;
      padding: 3px 9px;
      border-radius: 999px;
      margin-left: 6px;
      vertical-align: middle;
    }
    .parent-skip-btn {
      width: 100%;
      margin-bottom: 12px;
      border: none;
      background: linear-gradient(135deg, #00C853, #00A859);
      color: #FFFFFF;
      font-size: 0.92rem;
      font-weight: 800;
      padding: 12px;
      border-radius: 14px;
      cursor: pointer;
    }
    .parent-tabs {
      display: flex;
      gap: 6px;
      margin-bottom: 14px;
      background: #F4EBFF;
      padding: 5px;
      border-radius: 14px;
    }
    .parent-tab-btn {
      flex: 1;
      border: none;
      background: transparent;
      color: #5A467A;
      font-size: 0.84rem;
      font-weight: 800;
      padding: 9px 6px;
      border-radius: 10px;
      cursor: pointer;
    }
    .parent-tab-btn.active {
      background: #FFFFFF;
      color: #C4126B;
      box-shadow: 0 2px 8px rgba(30, 16, 56, 0.12);
    }
    .parent-empty {
      text-align: center;
      color: #6B5A8E;
      font-weight: 700;
      font-size: 0.92rem;
      padding: 20px 10px;
      background: #F8F4FF;
      border-radius: 14px;
    }
    .log-day-group {
      margin-bottom: 14px;
    }
    .log-day-title {
      font-size: 0.85rem;
      font-weight: 900;
      color: #7B2CBF;
      margin: 0 0 8px 2px;
    }
    .log-card {
      background: #F6F0FF;
      border-radius: 14px;
      padding: 10px 12px;
      margin-bottom: 8px;
      border-left: 4px solid #9B5DE5;
    }
    .log-card.quiz-pass {
      border-left-color: #00C853;
    }
    .log-card.quiz-fail {
      border-left-color: #FF4D6D;
    }
    .log-card.warmup-log {
      border-left-color: #FF9F1C;
    }
    .log-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      font-size: 0.92rem;
      color: #1E1038;
    }
    .log-time {
      font-size: 0.78rem;
      font-weight: 800;
      color: #7A689C;
      background: #FFFFFF;
      padding: 2px 8px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .log-detail {
      font-size: 0.86rem;
      font-weight: 700;
      color: #463269;
      margin-top: 4px;
    }
    .log-missed-line {
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px dashed #D8C5F5;
      font-size: 0.82rem;
      font-weight: 700;
      color: #C4126B;
      line-height: 1.4;
    }
    .mistake-hint {
      font-size: 0.84rem;
      font-weight: 700;
      color: #5A467A;
      margin: 0 0 10px;
    }
    .mistake-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: #FFF3F7;
      border: 1.5px solid #FFD0E0;
      border-radius: 14px;
      padding: 10px 12px;
      margin-bottom: 8px;
    }
    .mistake-word-btn {
      flex: 1;
      border: none;
      background: transparent;
      text-align: left;
      cursor: pointer;
      padding: 0;
      color: #1E1038;
    }
    .mistake-hanzi {
      font-size: 1.05rem;
      font-weight: 900;
    }
    .mistake-meta {
      font-size: 0.82rem;
      font-weight: 700;
      color: #6B5A8E;
      margin-top: 2px;
    }
    .mistake-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
    }
    .mistake-badge {
      background: #FF4D6D;
      color: #FFFFFF;
      font-size: 0.74rem;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .mistake-clear-btn {
      border: none;
      background: #E2F8EB;
      color: #008A45;
      font-size: 0.75rem;
      font-weight: 800;
      padding: 4px 8px;
      border-radius: 8px;
      cursor: pointer;
      white-space: nowrap;
    }
    .log-footer-btn {
      width: 100%;
      margin-top: 6px;
      border: 1.5px solid #E5D4FA;
      background: #FAF6FF;
      color: #6B5A8E;
      font-size: 0.86rem;
      font-weight: 800;
      padding: 10px;
      border-radius: 12px;
      cursor: pointer;
    }
    .pin-change-box {
      margin-top: 14px;
      padding: 12px;
      background: #F6F0FF;
      border-radius: 14px;
    }
    .pin-change-title {
      font-size: 0.86rem;
      font-weight: 800;
      color: #1E1038;
      margin-bottom: 8px;
    }
    .pin-change-row {
      display: flex;
      gap: 8px;
    }
    .pin-change-input {
      flex: 1;
      padding: 9px 10px;
      border: 1.5px solid #D8C5F5;
      border-radius: 10px;
      font-size: 0.95rem;
      font-weight: 700;
      outline: none;
    }
    .pin-change-btn {
      border: none;
      background: #7B2CBF;
      color: #FFFFFF;
      font-size: 0.85rem;
      font-weight: 800;
      padding: 9px 12px;
      border-radius: 10px;
      cursor: pointer;
      white-space: nowrap;
    }
  `;
  document.head.appendChild(style);
}

function ensureParentTabsUI() {
  const controls = $('parent-controls');
  if (!controls || $('parent-tabs')) return;

  const skipBtn = document.createElement('button');
  skipBtn.id = 'btn-skip-warmup';
  skipBtn.className = 'parent-skip-btn hidden';
  skipBtn.type = 'button';
  skipBtn.addEventListener('click', () => {
    closeStartupQuizByParent();
    $('modal-parent').classList.add('hidden');
  });
  controls.insertBefore(skipBtn, controls.firstChild);

  const tabsWrap = document.createElement('div');
  tabsWrap.id = 'parent-tabs';
  tabsWrap.className = 'parent-tabs';
  tabsWrap.innerHTML = `
    <button id="ptab-logs" class="parent-tab-btn" type="button"></button>
    <button id="ptab-mistakes" class="parent-tab-btn" type="button"></button>
    <button id="ptab-stages" class="parent-tab-btn" type="button"></button>
  `;
  controls.insertBefore(tabsWrap, skipBtn.nextSibling);

  const logsPanel = document.createElement('div');
  logsPanel.id = 'parent-panel-logs';
  controls.appendChild(logsPanel);

  const mistakesPanel = document.createElement('div');
  mistakesPanel.id = 'parent-panel-mistakes';
  controls.appendChild(mistakesPanel);

  const pinBox = document.createElement('div');
  pinBox.id = 'parent-pin-box';
  pinBox.className = 'pin-change-box';
  pinBox.innerHTML = `
    <div id="pin-change-title" class="pin-change-title"></div>
    <div class="pin-change-row">
      <input id="pin-new-input" class="pin-change-input" type="password" inputmode="numeric" autocomplete="off" />
      <button id="btn-save-pin" class="pin-change-btn" type="button"></button>
    </div>
  `;
  controls.appendChild(pinBox);

  $('btn-save-pin').addEventListener('click', () => {
    const newPin = $('pin-new-input').value.trim();
    if (newPin.length < 4) {
      alert(t().changePinTooShort);
      return;
    }
    state.parentPin = newPin;
    saveState();
    $('pin-new-input').value = '';
    alert(t().changePinSuccess);
  });

  $('ptab-logs').addEventListener('click', () => switchParentTab('logs'));
  $('ptab-mistakes').addEventListener('click', () => switchParentTab('mistakes'));
  $('ptab-stages').addEventListener('click', () => switchParentTab('stages'));
}

function switchParentTab(tabName) {
  activeParentTab = tabName;
  ensureParentTabsUI();

  const skipBtn = $('btn-skip-warmup');
  skipBtn.textContent = t().parentSkipWarmup;
  skipBtn.classList.toggle('hidden', !startupQuizActive);

  $('ptab-logs').textContent = t().tabLogs;
  $('ptab-mistakes').textContent = t().tabMistakes;
  $('ptab-stages').textContent = t().tabStages;

  $('ptab-logs').classList.toggle('active', tabName === 'logs');
  $('ptab-mistakes').classList.toggle('active', tabName === 'mistakes');
  $('ptab-stages').classList.toggle('active', tabName === 'stages');

  $('pin-change-title').textContent = t().changePinTitle;
  $('pin-new-input').placeholder = t().changePinPlaceholder;
  $('btn-save-pin').textContent = t().changePinBtn;

  const quickBtns = document.querySelector('#parent-controls .parent-quick-btns');
  const stageList = $('parent-island-list');
  const logsPanel = $('parent-panel-logs');
  const mistakesPanel = $('parent-panel-mistakes');
  const pinBox = $('parent-pin-box');

  if (quickBtns) quickBtns.classList.toggle('hidden', tabName !== 'stages');
  if (stageList) stageList.classList.toggle('hidden', tabName !== 'stages');
  if (pinBox) pinBox.classList.toggle('hidden', tabName !== 'stages');
  logsPanel.classList.toggle('hidden', tabName !== 'logs');
  mistakesPanel.classList.toggle('hidden', tabName !== 'mistakes');

  if (tabName === 'logs') renderParentLogs();
  if (tabName === 'mistakes') renderParentMistakes();
  if (tabName === 'stages') renderParentIslandList();
}

function renderParentLogs() {
  const panel = $('parent-panel-logs');
  panel.innerHTML = '';

  if (!state.studyLogs.length) {
    panel.innerHTML = `<div class="parent-empty">${t().logEmpty}</div>`;
    return;
  }

  const grouped = {};
  state.studyLogs.forEach((entry) => {
    const key = getDateKey(entry.timestamp);
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(entry);
  });

  Object.keys(grouped).forEach((dateKey) => {
    const groupEl = document.createElement('div');
    groupEl.className = 'log-day-group';
    groupEl.innerHTML = `<div class="log-day-title">📅 ${formatDateHeading(dateKey)}</div>`;

    grouped[dateKey].forEach((entry) => {
      const card = document.createElement('div');
      card.className = 'log-card';

      let titleText = '';
      let detailHtml = '';
      let missedHtml = '';

      if (entry.type === 'warmup') {
        card.classList.add('warmup-log');
        titleText = `🎯 ${t().logWarmupTitle}`;
        detailHtml = t().logWarmupDone(entry.attempts || 5);
        if (entry.wrongWords && entry.wrongWords.length > 0) {
          const listStr = entry.wrongWords
            .map((w) => `${w.hanzi} (${w.meaning[state.lang] || w.meaning.vi})`)
            .join(', ');
          missedHtml = `<div class="log-missed-line">${t().logMissedPrefix} ${listStr}</div>`;
        }
      } else {
        const stageName = (entry.stageTitle && (entry.stageTitle[state.lang] || entry.stageTitle.vi)) || '';
        titleText = `${t().stagePrefix} ${entry.stageOrder}: ${stageName}`;

        if (entry.type === 'lesson') {
          detailHtml = `📖 ${t().logLessonText(entry.learnedCount || 0, entry.totalWords || 10)}`;
        } else {
          card.classList.add(entry.passed ? 'quiz-pass' : 'quiz-fail');
          detailHtml = entry.passed
            ? `🎯 ${t().logQuizPass(entry.score, entry.total)}`
            : `🎯 ${t().logQuizFail(entry.score, entry.total)}`;

          if (entry.wrongWords && entry.wrongWords.length > 0) {
            const listStr = entry.wrongWords
              .map((w) => `${w.hanzi} (${w.meaning[state.lang] || w.meaning.vi})`)
              .join(', ');
            missedHtml = `<div class="log-missed-line">${t().logMissedPrefix} ${listStr}</div>`;
          }
        }
      }

      card.innerHTML = `
        <div class="log-card-top">
          <span>${titleText}</span>
          <span class="log-time">🕒 ${formatTime(entry.timestamp)}</span>
        </div>
        <div class="log-detail">${detailHtml}</div>
        ${missedHtml}
      `;
      groupEl.appendChild(card);
    });

    panel.appendChild(groupEl);
  });

  const clearBtn = document.createElement('button');
  clearBtn.className = 'log-footer-btn';
  clearBtn.textContent = t().clearLogsBtn;
  clearBtn.addEventListener('click', () => {
    if (!confirm(t().clearLogsConfirm)) return;
    state.studyLogs = [];
    saveState();
    renderParentLogs();
  });
  panel.appendChild(clearBtn);
}

function renderParentMistakes() {
  const panel = $('parent-panel-mistakes');
  panel.innerHTML = '';

  const list = Object.values(state.mistakeStats).sort(
    (a, b) => b.count - a.count || b.lastMissed - a.lastMissed
  );

  if (!list.length) {
    panel.innerHTML = `<div class="parent-empty">${t().mistakesEmpty}</div>`;
    return;
  }

  const hint = document.createElement('p');
  hint.className = 'mistake-hint';
  hint.textContent = t().mistakesHint;
  panel.appendChild(hint);

  list.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'mistake-row';

    const wordBtn = document.createElement('button');
    wordBtn.className = 'mistake-word-btn';
    wordBtn.type = 'button';
    wordBtn.innerHTML = `
      <div class="mistake-hanzi">🔊 ${item.icon || ''} ${item.hanzi} (${item.pinyin})</div>
      <div class="mistake-meta">${item.meaning[state.lang] || item.meaning.vi}${item.stageOrder ? ` • ${t().stagePrefix} ${item.stageOrder}` : ''}</div>
    `;
    wordBtn.addEventListener('click', () => speakWordChinese(item));

    const actions = document.createElement('div');
    actions.className = 'mistake-actions';

    const badge = document.createElement('span');
    badge.className = 'mistake-badge';
    badge.textContent = t().missedTimes(item.count);

    const clearBtn = document.createElement('button');
    clearBtn.className = 'mistake-clear-btn';
    clearBtn.type = 'button';
    clearBtn.textContent = t().markMasteredBtn;
    clearBtn.addEventListener('click', () => {
      delete state.mistakeStats[item.id];
      saveState();
      renderParentMistakes();
    });

    actions.appendChild(badge);
    actions.appendChild(clearBtn);
    row.appendChild(wordBtn);
    row.appendChild(actions);
    panel.appendChild(row);
  });
}

function openParentModal() {
  $('parent-title').innerHTML = `${t().parentTitle} <span class="parent-version-badge">${APP_VERSION}</span>`;
  $('parent-math-q').textContent = t().parentPinPrompt;

  const pwdInput = $('parent-math-input');
  pwdInput.type = 'password';
  pwdInput.inputMode = 'numeric';
  pwdInput.placeholder = '••••••';
  pwdInput.autocomplete = 'off';
  pwdInput.value = '';

  $('btn-parent-unlock').textContent = t().parentUnlockBtn;
  $('btn-unlock-all').textContent = t().parentUnlockAll;
  $('btn-reset-progress').textContent = t().parentReset;

  $('parent-gate').classList.remove('hidden');
  $('parent-controls').classList.add('hidden');
  $('modal-parent').classList.remove('hidden');

  setTimeout(() => pwdInput.focus(), 120);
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

  const handleParentUnlock = () => {
    const val = $('parent-math-input').value.trim();
    if (val === getParentPin()) {
      $('parent-gate').classList.add('hidden');
      $('parent-controls').classList.remove('hidden');
      switchParentTab('logs');
    } else {
      alert(t().parentWrongPin);
      $('parent-math-input').value = '';
      $('parent-math-input').focus();
    }
  };

  $('btn-parent-unlock').addEventListener('click', handleParentUnlock);
  $('parent-math-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleParentUnlock();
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
    const keepPin = state.parentPin;
    state = getDefaultState();
    state.lang = keepLang;
    state.parentPin = keepPin;
    saveState();
    closeStartupQuizByParent();
    switchParentTab(activeParentTab);
    renderMap();
  });
}

// ===== KHỞI ĐỘNG APP =====
async function initApp() {
  injectUpdateStyles();
  bindEvents();
  updateHeaderUI();

  try {
    const res = await fetch('./data/hsk1.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('Không tải được dữ liệu từ vựng');
    islandsData = await res.json();
    renderMap();
    maybeStartWarmupQuiz();
  } catch (err) {
    $('island-list').innerHTML =
      '<p style="grid-column:1/-1;text-align:center;font-weight:700;">Chưa tìm thấy file data/hsk1.json. Hãy kiểm tra lại bước tạo dữ liệu nhé!</p>';
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

initApp();
