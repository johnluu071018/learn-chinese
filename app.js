// ===== LEARN CHINESE HSK 1 - UPDATE 1.1 =====
const APP_VERSION = 'Update 1.1';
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

const BOSS_ROSTER = [
  { icon: '👹', vi: 'Quái Vật Bóng Tối', en: 'Shadow Demon' },
  { icon: '👾', vi: 'Bóng Ma Neon', en: 'Neon Phantom' },
  { icon: '🐉', vi: 'Rồng Khói Tím', en: 'Purple Smoke Dragon' }
];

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
    parentResetConfirm: 'Bạn có chắc muốn xóa toàn bộ tiến độ, sao, phiếu quà và nhật ký học của bé không?',
    parentOpened: 'Đang mở',
    parentClosed: 'Đang khóa',
    lockedAlert: 'Bé hãy hoàn thành màn trước để mở khóa nhân vật này nhé!',
    tabLogs: '📅 Nhật ký',
    tabMistakes: '⚠️ Hay sai',
    tabRewards: '🎁 Quà',
    tabStages: '🔓 Màn chơi',
    todayLabel: 'Hôm nay',
    yesterdayLabel: 'Hôm qua',
    logEmpty: 'Chưa có lịch sử học nào. Khi bé học thẻ, chơi game hoặc làm kiểm tra, nhật ký sẽ tự lưu tại đây.',
    logLessonText: (done, total) => `Học thẻ từ (${done}/${total} từ)`,
    logQuizPass: (score, total) => `Kiểm tra: ${score}/${total} — Đạt 🎉`,
    logQuizFail: (score, total) => `Kiểm tra: ${score}/${total} — Cần ôn lại`,
    logWarmupTitle: 'Bài test đầu giờ',
    logWarmupDone: (tries) => `Hoàn thành 5/5 từ (${tries} lượt trả lời) ⭐`,
    logBossTitle: 'Đánh Boss Bóng Tối',
    logBossWin: (bossName) => `Hạ gục ${bossName} (+3 ⭐) ⚔️`,
    logMemoryTitle: 'Lật Thẻ Ghép Cặp',
    logMemoryWin: (moves) => `Ghép xong 4 cặp trong ${moves} lượt (+2 ⭐) 🃏`,
    logRedeemTitle: 'Đổi Quà Cửa Hàng',
    logRedeemText: (name, cost) => `Đã đổi "${name}" (-${cost} ⭐) 🎁`,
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
    changePinTooShort: 'Mật khẩu nên có ít nhất 4 ký tự nhé!',
    // Update 1.1 - Hub & 5 tính năng mới
    hubBoss: 'Đánh Boss',
    hubMemory: 'Lật Thẻ',
    hubShop: 'Đổi Quà',
    hubAlbum: 'Sổ Thẻ',
    streakTooltip: (n) => `Chuỗi ${n} ngày học liên tiếp`,
    shopTitle: '🎁 Cửa Hàng Đổi Sao',
    shopStarsLabel: (n) => `Bé đang có: ⭐ ${n} sao`,
    shopRedeemBtn: 'Đổi ngay',
    shopNeedMore: (n) => `Cần thêm ${n} ⭐`,
    shopConfirm: (name, cost) => `Bé muốn dùng ${cost} ⭐ để đổi "${name}" không?`,
    shopMyVouchers: '🎟️ Phiếu Quà Đang Có (bấm để khoe Bố Mẹ)',
    voucherHeader: '✨ PHIẾU NHẬN THƯỞNG ✨',
    voucherSub: 'Mang phiếu này đưa cho Bố Mẹ nhận quà nhé!',
    voucherClose: 'Cất vào túi',
    parentVouchersTitle: '🎟️ Phiếu bé vừa đổi (chờ trao quà)',
    parentNoVouchers: 'Chưa có phiếu quà nào đang chờ trao.',
    parentGiveGiftBtn: '✓ Đã trao quà',
    parentRewardsTitle: '🎁 Danh sách phần thưởng trong Cửa hàng',
    parentAddRewardTitle: '➕ Thêm phần thưởng mới',
    parentRewardNamePh: 'Tên quà (VD: Đi công viên)...',
    parentRewardCostPh: 'Số sao',
    parentRewardAddBtn: 'Thêm quà',
    parentRewardInvalid: 'Vui lòng nhập tên quà và số sao lớn hơn 0!',
    bossTitle: '⚔️ Đánh Boss Bóng Tối',
    bossSubtitle: 'Chọn đúng nghĩa để bắn tia sáng trừ máu Boss nhé!',
    bossHitText: '⚡ Trúng đích! Boss mất 1 máu!',
    bossMissText: '🛡️ Hụt rồi! Nghe lại từ này nhé!',
    bossWinTitle: '💥 CHIẾN THẮNG! BOSS ĐÃ BỊ HẠ GỤC!',
    bossWinSub: 'Bé nhận được +3 ⭐ thưởng!',
    bossPlayAgain: '⚔️ Đánh tiếp',
    memoryTitle: '🃏 Lật Thẻ Ghép Cặp',
    memorySubtitle: 'Tìm cặp Chữ Hán và Nghĩa giống nhau nhé!',
    memoryMoves: (n) => `Số lượt lật: ${n}`,
    memoryPairs: (done, total) => `Đã ghép: ${done}/${total}`,
    memoryWinTitle: '🎉 Giỏi quá! Bé đã ghép xong hết rồi!',
    memoryWinSub: 'Thưởng +2 ⭐ cho trí nhớ siêu đỉnh!',
    memoryNewGame: '🔄 Ván mới',
    albumTitle: '✨ Sổ Sưu Tầm Thẻ K-Pop',
    albumSub: (unlocked, total) => `Đã sưu tầm ${unlocked} / ${total} nhân vật`,
    albumLockedHint: (order) => `Hoàn thành Màn ${order - 1} để mở khóa thẻ bài này!`,
    albumStatusDone: '⭐ Đã chinh phục màn này',
    albumStatusUnlocked: '✨ Nhân vật đã mở khóa'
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
    parentResetConfirm: 'Are you sure you want to reset all progress, stars, vouchers, and logs?',
    parentOpened: 'Unlocked',
    parentClosed: 'Locked',
    lockedAlert: 'Finish the previous stage to unlock this character!',
    tabLogs: '📅 Log',
    tabMistakes: '⚠️ Mistakes',
    tabRewards: '🎁 Shop',
    tabStages: '🔓 Stages',
    todayLabel: 'Today',
    yesterdayLabel: 'Yesterday',
    logEmpty: 'No study history yet. Lessons, games, and quizzes will appear here automatically.',
    logLessonText: (done, total) => `Studied cards (${done}/${total} words)`,
    logQuizPass: (score, total) => `Quiz: ${score}/${total} — Passed 🎉`,
    logQuizFail: (score, total) => `Quiz: ${score}/${total} — Needs review`,
    logWarmupTitle: 'Warm-up Test',
    logWarmupDone: (tries) => `Completed 5/5 words (${tries} tries) ⭐`,
    logBossTitle: 'Boss Battle',
    logBossWin: (bossName) => `Defeated ${bossName} (+3 ⭐) ⚔️`,
    logMemoryTitle: 'Memory Match',
    logMemoryWin: (moves) => `Matched 4 pairs in ${moves} flips (+2 ⭐) 🃏`,
    logRedeemTitle: 'Star Shop',
    logRedeemText: (name, cost) => `Redeemed "${name}" (-${cost} ⭐) 🎁`,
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
    changePinTooShort: 'Password must be at least 4 characters!',
    hubBoss: 'Boss Fight',
    hubMemory: 'Memory',
    hubShop: 'Star Shop',
    hubAlbum: 'Photocards',
    streakTooltip: (n) => `${n}-day study streak`,
    shopTitle: '🎁 Star Reward Shop',
    shopStarsLabel: (n) => `Your Stars: ⭐ ${n}`,
    shopRedeemBtn: 'Redeem',
    shopNeedMore: (n) => `Need ${n} more ⭐`,
    shopConfirm: (name, cost) => `Use ${cost} ⭐ to redeem "${name}"?`,
    shopMyVouchers: '🎟️ Your Reward Tickets (tap to show Parents)',
    voucherHeader: '✨ REWARD VOUCHER ✨',
    voucherSub: 'Show this glowing ticket to Mom or Dad!',
    voucherClose: 'Keep in Bag',
    parentVouchersTitle: '🎟️ Redeemed Tickets (Pending)',
    parentNoVouchers: 'No pending reward tickets.',
    parentGiveGiftBtn: '✓ Mark Given',
    parentRewardsTitle: '🎁 Shop Rewards List',
    parentAddRewardTitle: '➕ Add New Reward',
    parentRewardNamePh: 'Reward name (e.g. Ice cream)...',
    parentRewardCostPh: 'Stars',
    parentRewardAddBtn: 'Add',
    parentRewardInvalid: 'Please enter a reward name and stars greater than 0!',
    bossTitle: '⚔️ Boss Battle',
    bossSubtitle: 'Pick the right answer to blast the Shadow Boss!',
    bossHitText: '⚡ Direct hit! Boss -1 HP!',
    bossMissText: '🛡️ Missed! Listen carefully!',
    bossWinTitle: '💥 VICTORY! BOSS DEFEATED!',
    bossWinSub: 'You earned +3 ⭐ bonus stars!',
    bossPlayAgain: '⚔️ Fight Again',
    memoryTitle: '🃏 Memory Match',
    memorySubtitle: 'Match the Chinese word with its meaning!',
    memoryMoves: (n) => `Flips: ${n}`,
    memoryPairs: (done, total) => `Matched: ${done}/${total}`,
    memoryWinTitle: '🎉 Awesome! All pairs matched!',
    memoryWinSub: '+2 ⭐ bonus for super memory!',
    memoryNewGame: '🔄 Play Again',
    albumTitle: '✨ K-Pop Photocard Album',
    albumSub: (unlocked, total) => `Collected ${unlocked} / ${total} characters`,
    albumLockedHint: (order) => `Complete Stage ${order - 1} to unlock this photocard!`,
    albumStatusDone: '⭐ Stage Mastered',
    albumStatusUnlocked: '✨ Character Unlocked'
  }
};

function getDefaultRewards() {
  return [
    { id: 'rw_1', icon: '🌟', cost: 10, title: { vi: '1 Sticker xinh', en: '1 Cute Sticker' } },
    { id: 'rw_2', icon: '🍿', cost: 30, title: { vi: 'Chọn món ăn vặt', en: 'Pick a Snack' } },
    { id: 'rw_3', icon: '🎬', cost: 50, title: { vi: '15 phút xem phim', en: '15 Min Movie Time' } }
  ];
}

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

// Boss Battle state
let bossCurrent = null;
let bossHp = 5;
let bossMaxHp = 5;
let bossWordPool = [];
let bossActiveWord = null;
let bossLocked = false;

// Memory Match state
let memoryCards = [];
let memoryFlipped = [];
let memoryMatchedIds = new Set();
let memoryMoves = 0;
let memoryLocked = false;

// Trace modal state
let activeWriter = null;
let currentTraceWord = null;
let currentTraceCharIndex = 0;

// Parent modal state
let activeParentTab = 'logs';

// Web Audio context (lazily initialized on first tap)
let audioCtx = null;

// DOM helpers
const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getDefaultState() {
  return {
    lang: 'vi',
    totalStars: 0,
    unlockedIslands: [1],
    islandsProgress: {},
    studyLogs: [],
    mistakeStats: {},
    parentPin: DEFAULT_PARENT_PIN,
    streak: { count: 0, lastDate: null },
    rewards: getDefaultRewards(),
    vouchers: []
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
        : DEFAULT_PARENT_PIN,
      streak: parsed.streak && typeof parsed.streak === 'object'
        ? { count: parsed.streak.count || 0, lastDate: parsed.streak.lastDate || null }
        : { count: 0, lastDate: null },
      rewards: Array.isArray(parsed.rewards) && parsed.rewards.length
        ? parsed.rewards
        : getDefaultRewards(),
      vouchers: Array.isArray(parsed.vouchers) ? parsed.vouchers : []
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

function getLatestHeroImage() {
  const maxUnlocked = Math.max(...state.unlockedIslands, 1);
  return getStageImage(maxUnlocked) || STAGE_IMAGES[1];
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

function getPlayableWords(minCount = 5) {
  const learned = getLearnedWordsFlat();
  if (learned.length >= minCount) return learned;
  const stage1 = islandsData.find((i) => i.order === 1);
  return stage1 ? stage1.words.map((w) => ({ ...w, _stageOrder: 1 })) : getAllWordsFlat().slice(0, 10);
}

function getRewardLabel(rw) {
  if (!rw) return '';
  if (typeof rw.title === 'string') return rw.title;
  return rw.title[state.lang] || rw.title.vi || rw.title.en || '';
}

// ===== ÂM THANH GAME (WEB AUDIO API - KHÔNG CẦN FILE MP3) =====
function getAudioContext() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  } catch (e) {
    return null;
  }
}

function playTone(ctx, freq, startOffset, duration, type = 'sine', volume = 0.16, endFreq = null) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime + startOffset;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playSfx(kind) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (kind === 'correct') {
      playTone(ctx, 880, 0, 0.12, 'triangle', 0.18);
      playTone(ctx, 1318.5, 0.09, 0.22, 'triangle', 0.18);
    } else if (kind === 'wrong') {
      playTone(ctx, 290, 0, 0.22, 'sine', 0.18, 155);
    } else if (kind === 'hit') {
      playTone(ctx, 980, 0, 0.14, 'sawtooth', 0.12, 220);
      playTone(ctx, 1480, 0.05, 0.12, 'triangle', 0.14);
    } else if (kind === 'flip') {
      playTone(ctx, 560, 0, 0.06, 'sine', 0.11, 760);
    } else if (kind === 'win') {
      playTone(ctx, 523.25, 0.0, 0.14, 'triangle', 0.18);
      playTone(ctx, 659.25, 0.11, 0.14, 'triangle', 0.18);
      playTone(ctx, 783.99, 0.22, 0.14, 'triangle', 0.18);
      playTone(ctx, 1046.5, 0.33, 0.38, 'triangle', 0.22);
    } else if (kind === 'voucher') {
      [659, 880, 1174, 1568].forEach((f, idx) => {
        playTone(ctx, f, idx * 0.08, 0.22, 'sine', 0.16);
      });
    }
  } catch (e) {}
}

// ===== PHÁO HOA NEON =====
function launchFireworks() {
  const existing = $('neon-fireworks-canvas');
  if (existing) existing.remove();

  const canvas = document.createElement('canvas');
  canvas.id = 'neon-fireworks-canvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;';
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const colors = ['#FF2E93', '#00F0FF', '#FFD166', '#9B5DE5', '#00E676', '#FFFFFF'];
  const particles = [];

  const createBurst = (cx, cy, count) => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const speed = 2.2 + Math.random() * 6.2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 3 + Math.random() * 4.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.014 + Math.random() * 0.015
      });
    }
  };

  createBurst(w * 0.5, h * 0.35, 38);
  setTimeout(() => createBurst(w * 0.28, h * 0.42, 28), 220);
  setTimeout(() => createBurst(w * 0.72, h * 0.32, 28), 420);

  let frameCount = 0;
  function animate() {
    frameCount += 1;
    ctx.clearRect(0, 0, w, h);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.vx *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    if (particles.length > 0 || frameCount < 45) {
      requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  }
  requestAnimationFrame(animate);
}

// ===== CHUỖI NGÀY HỌC LIÊN TIẾP (STREAK) =====
function getDateKey(ts) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getVisibleStreakCount() {
  if (!state.streak || !state.streak.lastDate) return 0;
  const todayKey = getDateKey(Date.now());
  const yesterdayKey = getDateKey(Date.now() - 86400000);
  if (state.streak.lastDate === todayKey || state.streak.lastDate === yesterdayKey) {
    return state.streak.count || 0;
  }
  return 0;
}

function touchStudyStreak() {
  const todayKey = getDateKey(Date.now());
  const yesterdayKey = getDateKey(Date.now() - 86400000);
  if (!state.streak) state.streak = { count: 0, lastDate: null };

  if (state.streak.lastDate === todayKey) {
    if (!state.streak.count) state.streak.count = 1;
  } else if (state.streak.lastDate === yesterdayKey) {
    state.streak.count = (state.streak.count || 0) + 1;
    state.streak.lastDate = todayKey;
  } else {
    state.streak.count = 1;
    state.streak.lastDate = todayKey;
  }
  saveState();
  updateHeaderUI();
}

// ===== GHI NHẬT KÝ HỌC & THỐNG KÊ TỪ HAY SAI =====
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

function pushStudyLog(entry) {
  state.studyLogs.unshift(entry);
  if (state.studyLogs.length > 100) {
    state.studyLogs = state.studyLogs.slice(0, 100);
  }
  saveState();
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

  if (existingIdx !== -1) state.studyLogs.splice(existingIdx, 1);
  pushStudyLog(entry);
  touchStudyStreak();
}

function logQuizActivity(island, score, total, passed, wrongWords) {
  const compactWrong = wrongWords.map((w) => ({
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    icon: w.icon || ''
  }));

  wrongWords.forEach((w) => recordMistake(w, island.order));
  pushStudyLog({
    timestamp: Date.now(),
    type: 'quiz',
    stageOrder: island.order,
    stageTitle: island.title,
    score,
    total,
    passed,
    wrongWords: compactWrong
  });
  touchStudyStreak();
}

function logWarmupActivity(attempts, wrongWordsList) {
  const compactWrong = wrongWordsList.map((w) => ({
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    icon: w.icon || ''
  }));

  pushStudyLog({
    timestamp: Date.now(),
    type: 'warmup',
    attempts,
    wrongWords: compactWrong
  });
  touchStudyStreak();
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

// ===== CHUYỂN MÀN HÌNH & HEADER =====
function showView(viewName) {
  currentView = viewName;
  ['map', 'lesson', 'quiz', 'result'].forEach((v) => {
    $(`view-${v}`).classList.toggle('hidden', v !== viewName);
  });
  $('btn-back').classList.toggle('hidden', viewName === 'map');
  updateHeaderUI();
}

function ensureStreakBadgeUI() {
  if ($('streak-badge')) return;
  const starEl = $('star-count');
  const starBadge = starEl ? starEl.closest('.star-badge') : null;
  if (!starBadge || !starBadge.parentNode) return;

  const badge = document.createElement('span');
  badge.id = 'streak-badge';
  badge.className = 'streak-badge';
  badge.textContent = '🔥 0';
  starBadge.parentNode.insertBefore(badge, starBadge);
}

function updateHeaderUI() {
  ensureStreakBadgeUI();
  const streakCount = getVisibleStreakCount();
  const streakBadge = $('streak-badge');
  if (streakBadge) {
    streakBadge.textContent = `🔥 ${streakCount}`;
    streakBadge.title = t().streakTooltip(streakCount);
  }

  $('star-count').textContent = state.totalStars;
  $('btn-lang').textContent = state.lang === 'vi' ? '🇻🇳 VI' : '🇬🇧 EN';

  if (currentView === 'map' || !currentIsland) {
    $('header-title').textContent = t().appTitle;
  } else {
    $('header-title').textContent = currentIsland.title[state.lang] || currentIsland.title.vi;
  }
}

// ===== THANH TIỆN ÍCH GAME (ĐÁNH BOSS / LẬT THẺ / ĐỔI QUÀ / SỔ THẺ) =====
function ensureArcadeHubUI() {
  if ($('arcade-hub')) return;
  const islandList = $('island-list');
  if (!islandList || !islandList.parentNode) return;

  const hub = document.createElement('div');
  hub.id = 'arcade-hub';
  hub.className = 'arcade-hub';
  hub.innerHTML = `
    <button id="hub-btn-boss" class="hub-btn hub-boss" type="button">
      <span class="hub-emoji">⚔️</span>
      <span id="hub-lbl-boss" class="hub-label"></span>
    </button>
    <button id="hub-btn-memory" class="hub-btn hub-memory" type="button">
      <span class="hub-emoji">🃏</span>
      <span id="hub-lbl-memory" class="hub-label"></span>
    </button>
    <button id="hub-btn-shop" class="hub-btn hub-shop" type="button">
      <span class="hub-emoji">🎁</span>
      <span id="hub-lbl-shop" class="hub-label"></span>
    </button>
    <button id="hub-btn-album" class="hub-btn hub-album" type="button">
      <span class="hub-emoji">✨</span>
      <span id="hub-lbl-album" class="hub-label"></span>
    </button>
  `;
  islandList.parentNode.insertBefore(hub, islandList);

  $('hub-btn-boss').addEventListener('click', openBossModal);
  $('hub-btn-memory').addEventListener('click', openMemoryModal);
  $('hub-btn-shop').addEventListener('click', openShopModal);
  $('hub-btn-album').addEventListener('click', openAlbumModal);
}

function updateArcadeHubLabels() {
  ensureArcadeHubUI();
  $('hub-lbl-boss').textContent = t().hubBoss;
  $('hub-lbl-memory').textContent = t().hubMemory;
  $('hub-lbl-shop').textContent = t().hubShop;
  $('hub-lbl-album').textContent = t().hubAlbum;
}

// ===== 1. CỬA HÀNG ĐỔI SAO & PHIẾU NHẬN THƯỞNG =====
function ensureShopModal() {
  if ($('modal-shop')) return;
  const modal = document.createElement('div');
  modal.id = 'modal-shop';
  modal.className = 'modal hidden';
  modal.innerHTML = `
    <div class="modal-content shop-modal-box">
      <div class="modal-header">
        <h2 id="shop-title"></h2>
        <button id="btn-close-shop" class="close-btn" type="button">✕</button>
      </div>
      <div id="shop-stars-banner" class="shop-stars-banner"></div>
      <div id="shop-list" class="shop-list"></div>
      <div id="shop-vouchers-section" class="shop-vouchers-section hidden">
        <div id="shop-vouchers-heading" class="shop-vouchers-heading"></div>
        <div id="shop-vouchers-list" class="shop-vouchers-list"></div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  $('btn-close-shop').addEventListener('click', () => $('modal-shop').classList.add('hidden'));
}

function ensureVoucherModal() {
  if ($('modal-voucher')) return;
  const modal = document.createElement('div');
  modal.id = 'modal-voucher';
  modal.className = 'modal voucher-modal hidden';
  modal.innerHTML = `
    <div class="voucher-ticket">
      <div id="voucher-header" class="voucher-header"></div>
      <div id="voucher-emoji" class="voucher-emoji">🎁</div>
      <div id="voucher-name" class="voucher-name"></div>
      <div id="voucher-meta" class="voucher-meta"></div>
      <div id="voucher-sub" class="voucher-sub"></div>
      <button id="btn-close-voucher" class="primary-btn full-btn" type="button"></button>
    </div>
  `;
  document.body.appendChild(modal);
  $('btn-close-voucher').addEventListener('click', () => $('modal-voucher').classList.add('hidden'));
}

function showVoucherTicket(voucher) {
  ensureVoucherModal();
  $('voucher-header').textContent = t().voucherHeader;
  $('voucher-emoji').textContent = voucher.icon || '🎁';
  $('voucher-name').textContent = getRewardLabel(voucher);
  const d = new Date(voucher.timestamp);
  const dateStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} • ${formatTime(voucher.timestamp)}`;
  $('voucher-meta').textContent = `⭐ -${voucher.cost} • ${dateStr}`;
  $('voucher-sub').textContent = t().voucherSub;
  $('btn-close-voucher').textContent = t().voucherClose;
  $('modal-voucher').classList.remove('hidden');
}

function openShopModal() {
  ensureShopModal();
  renderShopModal();
  $('modal-shop').classList.remove('hidden');
}

function renderShopModal() {
  $('shop-title').textContent = t().shopTitle;
  $('shop-stars-banner').textContent = t().shopStarsLabel(state.totalStars);

  const list = $('shop-list');
  list.innerHTML = '';

  state.rewards.forEach((rw) => {
    const canAfford = state.totalStars >= rw.cost;
    const label = getRewardLabel(rw);

    const card = document.createElement('div');
    card.className = 'shop-item';
    card.innerHTML = `
      <div class="shop-item-left">
        <span class="shop-item-icon">${escapeHtml(rw.icon || '🎁')}</span>
        <div>
          <div class="shop-item-name">${escapeHtml(label)}</div>
          <div class="shop-item-cost">⭐ ${rw.cost}</div>
        </div>
      </div>
      <button class="shop-redeem-btn" type="button" ${canAfford ? '' : 'disabled'}>
        ${canAfford ? t().shopRedeemBtn : t().shopNeedMore(rw.cost - state.totalStars)}
      </button>
    `;

    card.querySelector('button').addEventListener('click', () => {
      if (state.totalStars < rw.cost) return;
      if (!confirm(t().shopConfirm(label, rw.cost))) return;

      state.totalStars -= rw.cost;
      const voucher = {
        id: 'vc_' + Date.now(),
        icon: rw.icon || '🎁',
        title: rw.title,
        cost: rw.cost,
        timestamp: Date.now(),
        used: false
      };
      state.vouchers.unshift(voucher);
      pushStudyLog({
        timestamp: voucher.timestamp,
        type: 'redeem',
        rewardTitle: rw.title,
        cost: rw.cost
      });
      updateHeaderUI();
      renderShopModal();
      playSfx('voucher');
      launchFireworks();
      showVoucherTicket(voucher);
    });

    list.appendChild(card);
  });

  const activeVouchers = state.vouchers.filter((v) => !v.used);
  const vSection = $('shop-vouchers-section');
  const vList = $('shop-vouchers-list');
  if (activeVouchers.length > 0) {
    vSection.classList.remove('hidden');
    $('shop-vouchers-heading').textContent = t().shopMyVouchers;
    vList.innerHTML = '';
    activeVouchers.forEach((vc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-voucher-btn';
      btn.innerHTML = `<span>🎟️ ${escapeHtml(vc.icon || '🎁')} ${escapeHtml(getRewardLabel(vc))}</span><span>▶</span>`;
      btn.addEventListener('click', () => showVoucherTicket(vc));
      vList.appendChild(btn);
    });
  } else {
    vSection.classList.add('hidden');
  }
}

// ===== 2. CHẾ ĐỘ ĐÁNH BOSS BÓNG TỐI =====
function ensureBossModal() {
  if ($('modal-boss')) return;
  const modal = document.createElement('div');
  modal.id = 'modal-boss';
  modal.className = 'modal boss-modal hidden';
  modal.innerHTML = `
    <div class="modal-content boss-arena-box">
      <div class="modal-header">
        <h2 id="boss-title"></h2>
        <button id="btn-close-boss" class="close-btn" type="button">✕</button>
      </div>
      <div id="boss-stage-area" class="boss-stage-area">
        <div class="boss-fighters">
          <div class="boss-hero-side">
            <img id="boss-hero-img" class="boss-hero-img" src="" alt="Hero" />
          </div>
          <div id="boss-beam" class="boss-beam">⚡</div>
          <div id="boss-enemy-side" class="boss-enemy-side">
            <div id="boss-enemy-icon" class="boss-enemy-icon">👹</div>
            <div id="boss-enemy-name" class="boss-enemy-name"></div>
          </div>
        </div>
        <div class="boss-hp-wrap">
          <div id="boss-hp-fill" class="boss-hp-fill"></div>
        </div>
        <div id="boss-hp-text" class="boss-hp-text"></div>
      </div>

      <div id="boss-battle-body">
        <div class="boss-q-box">
          <button id="btn-boss-audio" class="quiz-audio-btn startup-audio-btn" type="button">🔊</button>
          <div id="boss-hanzi" class="startup-hanzi"></div>
        </div>
        <div id="boss-options" class="quiz-options"></div>
        <div id="boss-feedback" class="quiz-feedback startup-feedback"></div>
      </div>

      <div id="boss-win-body" class="boss-win-body hidden">
        <div class="boss-win-emoji">🏆</div>
        <h3 id="boss-win-title"></h3>
        <p id="boss-win-sub"></p>
        <div class="result-actions">
          <button id="btn-boss-again" class="secondary-btn" type="button"></button>
          <button id="btn-boss-home" class="primary-btn" type="button"></button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  $('btn-close-boss').addEventListener('click', () => $('modal-boss').classList.add('hidden'));
  $('btn-boss-home').addEventListener('click', () => $('modal-boss').classList.add('hidden'));
  $('btn-boss-again').addEventListener('click', startBossFight);
  $('btn-boss-audio').addEventListener('click', () => {
    if (bossActiveWord) speakWordChinese(bossActiveWord);
  });
}

function openBossModal() {
  ensureBossModal();
  $('modal-boss').classList.remove('hidden');
  startBossFight();
}

function startBossFight() {
  bossCurrent = BOSS_ROSTER[Math.floor(Math.random() * BOSS_ROSTER.length)];
  bossMaxHp = 5;
  bossHp = bossMaxHp;
  bossWordPool = shuffle(getPlayableWords(5));
  bossLocked = false;

  $('boss-title').textContent = t().bossTitle;
  $('boss-hero-img').src = getLatestHeroImage();
  $('boss-enemy-icon').textContent = bossCurrent.icon;
  $('boss-enemy-name').textContent = bossCurrent[state.lang] || bossCurrent.vi;
  $('boss-battle-body').classList.remove('hidden');
  $('boss-win-body').classList.add('hidden');

  updateBossHpUI();
  renderBossTurn();
}

function updateBossHpUI() {
  const pct = Math.max(0, Math.round((bossHp / bossMaxHp) * 100));
  $('boss-hp-fill').style.width = `${pct}%`;
  $('boss-hp-text').textContent = `HP: ${'❤️'.repeat(bossHp)}${'🖤'.repeat(bossMaxHp - bossHp)}`;
}

function renderBossTurn() {
  bossLocked = false;
  if (!bossWordPool.length) {
    bossWordPool = shuffle(getPlayableWords(5));
  }
  bossActiveWord = bossWordPool.shift();

  $('boss-hanzi').textContent = bossActiveWord.hanzi;
  $('boss-feedback').textContent = '';
  speakWordChinese(bossActiveWord);

  const pool = getPlayableWords(5).filter((w) => w.id !== bossActiveWord.id);
  const distractors = shuffle(pool).slice(0, 3);
  const options = shuffle([bossActiveWord, ...distractors]);

  const wrap = $('boss-options');
  wrap.innerHTML = '';

  options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option-btn';
    btn.innerHTML = `
      <span class="opt-icon">${opt.icon || '🌟'}</span>
      <span class="opt-label">${opt.meaning[state.lang] || opt.meaning.vi}</span>
    `;
    btn.addEventListener('click', () => handleBossAnswer(btn, opt));
    wrap.appendChild(btn);
  });
}

function handleBossAnswer(clickedBtn, chosenWord) {
  if (bossLocked) return;
  bossLocked = true;

  const allBtns = Array.from($('boss-options').querySelectorAll('.quiz-option-btn'));
  allBtns.forEach((b) => (b.disabled = true));

  if (chosenWord.id === bossActiveWord.id) {
    clickedBtn.classList.add('correct');
    bossHp -= 1;
    playSfx('hit');
    updateBossHpUI();

    const beam = $('boss-beam');
    const enemy = $('boss-enemy-side');
    beam.classList.add('fire');
    enemy.classList.add('shake');
    setTimeout(() => {
      beam.classList.remove('fire');
      enemy.classList.remove('shake');
    }, 450);

    $('boss-feedback').textContent = t().bossHitText;
    $('boss-feedback').style.color = '#00A859';
  } else {
    clickedBtn.classList.add('wrong');
    playSfx('wrong');
    recordMistake(bossActiveWord, bossActiveWord._stageOrder);
    saveState();
    bossWordPool.push(bossActiveWord);

    $('boss-feedback').textContent = t().bossMissText;
    $('boss-feedback').style.color = '#E63946';

    const correctLabel = bossActiveWord.meaning[state.lang] || bossActiveWord.meaning.vi;
    allBtns.forEach((b) => {
      if (b.querySelector('.opt-label').textContent === correctLabel) {
        b.classList.add('correct');
      }
    });
    speakWordChinese(bossActiveWord);
  }

  setTimeout(() => {
    if (bossHp <= 0) {
      finishBossFight();
    } else {
      renderBossTurn();
    }
  }, 1100);
}

function finishBossFight() {
  $('boss-enemy-icon').textContent = '💥';
  $('boss-battle-body').classList.add('hidden');
  $('boss-win-body').classList.remove('hidden');
  $('boss-win-title').textContent = t().bossWinTitle;
  $('boss-win-sub').textContent = t().bossWinSub;
  $('btn-boss-again').textContent = t().bossPlayAgain;
  $('btn-boss-home').textContent = t().mapBtn;

  state.totalStars += 3;
  pushStudyLog({
    timestamp: Date.now(),
    type: 'boss',
    bossName: bossCurrent
  });
  touchStudyStreak();
  playSfx('win');
  launchFireworks();
}

// ===== 3. MINI-GAME LẬT THẺ GHÉP CẶP (MEMORY MATCH) =====
function ensureMemoryModal() {
  if ($('modal-memory')) return;
  const modal = document.createElement('div');
  modal.id = 'modal-memory';
  modal.className = 'modal hidden';
  modal.innerHTML = `
    <div class="modal-content memory-modal-box">
      <div class="modal-header">
        <h2 id="memory-title"></h2>
        <button id="btn-close-memory" class="close-btn" type="button">✕</button>
      </div>
      <div class="memory-stats">
        <span id="memory-pairs"></span>
        <span id="memory-moves"></span>
      </div>
      <div id="memory-grid" class="memory-grid"></div>
      <div id="memory-win-banner" class="memory-win-banner hidden">
        <div id="memory-win-title" class="memory-win-title"></div>
        <div id="memory-win-sub" class="memory-win-sub"></div>
        <button id="btn-memory-new" class="primary-btn full-btn" type="button"></button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  $('btn-close-memory').addEventListener('click', () => $('modal-memory').classList.add('hidden'));
  $('btn-memory-new').addEventListener('click', startMemoryGame);
}

function openMemoryModal() {
  ensureMemoryModal();
  $('modal-memory').classList.remove('hidden');
  startMemoryGame();
}

function startMemoryGame() {
  const chosen = shuffle(getPlayableWords(4)).slice(0, 4);
  const deck = [];
  chosen.forEach((w) => {
    deck.push({ key: `${w.id}_zh`, word: w, kind: 'zh' });
    deck.push({ key: `${w.id}_mn`, word: w, kind: 'meaning' });
  });

  memoryCards = shuffle(deck);
  memoryFlipped = [];
  memoryMatchedIds = new Set();
  memoryMoves = 0;
  memoryLocked = false;

  $('memory-title').textContent = t().memoryTitle;
  $('memory-win-banner').classList.add('hidden');
  renderMemoryGrid();
}

function renderMemoryGrid() {
  $('memory-pairs').textContent = t().memoryPairs(memoryMatchedIds.size, 4);
  $('memory-moves').textContent = t().memoryMoves(memoryMoves);

  const grid = $('memory-grid');
  grid.innerHTML = '';

  memoryCards.forEach((card, idx) => {
    const isMatched = memoryMatchedIds.has(card.word.id);
    const isFlipped = isMatched || memoryFlipped.includes(idx);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mem-card';
    if (isFlipped) btn.classList.add('flipped');
    if (isMatched) btn.classList.add('matched');

    if (isFlipped) {
      if (card.kind === 'zh') {
        btn.innerHTML = `
          <span class="mem-hanzi">${card.word.hanzi}</span>
          <span class="mem-pinyin">${card.word.pinyin}</span>
        `;
      } else {
        btn.innerHTML = `
          <span class="mem-icon">${card.word.icon || '🌟'}</span>
          <span class="mem-meaning">${card.word.meaning[state.lang] || card.word.meaning.vi}</span>
        `;
      }
    } else {
      btn.innerHTML = `<span class="mem-back">✨</span>`;
    }

    btn.addEventListener('click', () => handleMemoryFlip(idx));
    grid.appendChild(btn);
  });
}

function handleMemoryFlip(idx) {
  if (memoryLocked) return;
  const card = memoryCards[idx];
  if (memoryMatchedIds.has(card.word.id) || memoryFlipped.includes(idx)) return;

  playSfx('flip');
  if (card.kind === 'zh') {
    speakWordChinese(card.word);
  }

  memoryFlipped.push(idx);
  renderMemoryGrid();

  if (memoryFlipped.length === 2) {
    memoryMoves += 1;
    memoryLocked = true;
    const [i1, i2] = memoryFlipped;
    const c1 = memoryCards[i1];
    const c2 = memoryCards[i2];

    if (c1.word.id === c2.word.id) {
      playSfx('correct');
      memoryMatchedIds.add(c1.word.id);
      memoryFlipped = [];
      memoryLocked = false;
      renderMemoryGrid();

      if (memoryMatchedIds.size === 4) {
        finishMemoryGame();
      }
    } else {
      setTimeout(() => {
        playSfx('wrong');
        memoryFlipped = [];
        memoryLocked = false;
        renderMemoryGrid();
      }, 850);
    }
  }
}

function finishMemoryGame() {
  state.totalStars += 2;
  pushStudyLog({
    timestamp: Date.now(),
    type: 'memory',
    moves: memoryMoves
  });
  touchStudyStreak();
  playSfx('win');
  launchFireworks();

  $('memory-win-title').textContent = t().memoryWinTitle;
  $('memory-win-sub').textContent = t().memoryWinSub;
  $('btn-memory-new').textContent = t().memoryNewGame;
  $('memory-win-banner').classList.remove('hidden');
}

// ===== 4. SỔ SƯU TẦM THẺ NHÂN VẬT K-POP (PHOTOCARD ALBUM) =====
function ensureAlbumModal() {
  if ($('modal-album')) return;
  const modal = document.createElement('div');
  modal.id = 'modal-album';
  modal.className = 'modal hidden';
  modal.innerHTML = `
    <div class="modal-content album-modal-box">
      <div class="modal-header">
        <h2 id="album-title"></h2>
        <button id="btn-close-album" class="close-btn" type="button">✕</button>
      </div>
      <div id="album-sub" class="album-sub"></div>
      <div id="album-grid" class="album-grid"></div>
    </div>
  `;
  document.body.appendChild(modal);
  $('btn-close-album').addEventListener('click', () => $('modal-album').classList.add('hidden'));
}

function ensurePhotocardZoomModal() {
  if ($('modal-photocard')) return;
  const modal = document.createElement('div');
  modal.id = 'modal-photocard';
  modal.className = 'modal photocard-modal hidden';
  modal.innerHTML = `
    <div class="holo-card-wrap">
      <div class="holo-photocard">
        <div class="holo-shine"></div>
        <div id="holo-badge" class="holo-badge"></div>
        <img id="holo-img" class="holo-img" src="" alt="Photocard" />
        <div id="holo-title" class="holo-title"></div>
        <div id="holo-status" class="holo-status"></div>
      </div>
      <button id="btn-close-photocard" class="primary-btn full-btn" type="button" style="margin-top:14px;">✕</button>
    </div>
  `;
  document.body.appendChild(modal);
  $('btn-close-photocard').addEventListener('click', () => $('modal-photocard').classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
}

function openAlbumModal() {
  ensureAlbumModal();
  ensurePhotocardZoomModal();

  const sorted = [...islandsData].sort((a, b) => a.order - b.order);
  const unlockedCount = sorted.filter((isl) => state.unlockedIslands.includes(isl.order)).length;

  $('album-title').textContent = t().albumTitle;
  $('album-sub').textContent = t().albumSub(unlockedCount, sorted.length);

  const grid = $('album-grid');
  grid.innerHTML = '';

  sorted.forEach((isl) => {
    const isUnlocked = state.unlockedIslands.includes(isl.order);
    const prog = getIslandProgress(isl.id);
    const imgSrc = getStageImage(isl.order);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'album-card' + (isUnlocked ? ' unlocked' : ' locked');
    card.innerHTML = `
      <div class="album-img-wrap">
        <img src="${imgSrc}" alt="${escapeHtml(isl.title.en)}" />
        ${isUnlocked ? '' : '<span class="album-lock">🔒</span>'}
      </div>
      <div class="album-card-num">${t().stagePrefix} ${isl.order}</div>
      <div class="album-card-name">${escapeHtml(isl.title[state.lang] || isl.title.vi)}</div>
    `;

    card.addEventListener('click', () => {
      if (!isUnlocked) {
        playSfx('wrong');
        alert(t().albumLockedHint(isl.order));
        return;
      }
      playSfx('voucher');
      $('holo-badge').textContent = `★ ${t().stagePrefix.toUpperCase()} ${isl.order} ★`;
      $('holo-img').src = imgSrc;
      $('holo-title').textContent = isl.title[state.lang] || isl.title.vi;
      $('holo-status').textContent = prog.completed ? t().albumStatusDone : t().albumStatusUnlocked;
      $('modal-photocard').classList.remove('hidden');
    });

    grid.appendChild(card);
  });

  $('modal-album').classList.remove('hidden');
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
    playSfx('correct');
    $('startup-feedback').textContent = t().quizCorrect;
    $('startup-feedback').style.color = '#00A859';
  } else {
    clickedBtn.classList.add('wrong');
    playSfx('wrong');
    startupWrongWordsMap[correctWord.id] = correctWord;
    recordMistake(correctWord, correctWord._stageOrder);
    saveState();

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
  playSfx('win');
  launchFireworks();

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
  }, 1100);
}

function closeStartupQuizByParent() {
  startupQuizActive = false;
  const modal = $('modal-startup-quiz');
  if (modal) modal.classList.add('hidden');
}

// ===== MÀN HÌNH 1: DANH SÁCH 15 MÀN CHƠI & NHÂN VẬT =====
function renderMap() {
  showView('map');
  updateArcadeHubLabels();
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
          <img class="char-avatar" src="${imgSrc}" alt="${escapeHtml(island.title.en)}" onerror="this.style.display='none'" />
          ${isUnlocked ? '' : '<span class="lock-badge">🔒</span>'}
        </div>
      `
      : (isUnlocked ? island.icon : '🔒');

    card.innerHTML = `
      <span class="island-order">${t().stagePrefix} ${island.order}</span>
      <div class="island-icon">${avatarHtml}</div>
      <div class="island-title">${escapeHtml(island.title[state.lang] || island.title.vi)}</div>
      <div class="island-status">${statusText}</div>
    `;

    card.addEventListener('click', () => {
      if (!isUnlocked) {
        playSfx('wrong');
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
      playSfx('correct');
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
    playSfx('correct');
    $('quiz-feedback').textContent = t().quizCorrect;
    $('quiz-feedback').style.color = '#00E676';
  } else {
    clickedBtn.classList.add('wrong');
    playSfx('wrong');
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
    playSfx('win');
    launchFireworks();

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

// ===== GÓC BỐ MẸ (NHẬT KÝ + TỪ HAY SAI + QUÀ ĐỔI SAO + MÀN CHƠI) =====
function injectUpdateStyles() {
  if (document.getElementById('update-1-1-styles')) return;
  const style = document.createElement('style');
  style.id = 'update-1-1-styles';
  style.textContent = `
    .streak-badge {
      background: linear-gradient(135deg, #FF595E, #FF9F1C);
      color: #FFFFFF;
      font-weight: 900;
      font-size: 0.9rem;
      padding: 6px 10px;
      border-radius: 999px;
      box-shadow: 0 0 12px rgba(255, 89, 94, 0.55);
      display: inline-flex;
      align-items: center;
      gap: 3px;
      white-space: nowrap;
    }
    .arcade-hub {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin: 0 0 20px;
    }
    .hub-btn {
      border: 2px solid rgba(255, 255, 255, 0.22);
      border-radius: 18px;
      padding: 10px 6px;
      color: #FFFFFF;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      font-weight: 900;
      transition: transform 0.14s ease;
    }
    .hub-btn:active { transform: scale(0.94); }
    .hub-emoji { font-size: 1.55rem; line-height: 1.1; }
    .hub-label { font-size: 0.78rem; line-height: 1.15; text-align: center; }
    .hub-boss {
      background: linear-gradient(145deg, rgba(255, 46, 147, 0.85), rgba(130, 11, 111, 0.92));
      border-color: #FF77C8;
      box-shadow: 0 4px 14px rgba(255, 46, 147, 0.35);
    }
    .hub-memory {
      background: linear-gradient(145deg, rgba(0, 180, 216, 0.85), rgba(0, 102, 166, 0.92));
      border-color: #00F0FF;
      box-shadow: 0 4px 14px rgba(0, 240, 255, 0.3);
    }
    .hub-shop {
      background: linear-gradient(145deg, rgba(255, 179, 0, 0.92), rgba(217, 119, 6, 0.95));
      border-color: #FFD166;
      color: #2B1200;
      box-shadow: 0 4px 14px rgba(255, 209, 102, 0.35);
    }
    .hub-album {
      background: linear-gradient(145deg, rgba(155, 93, 229, 0.88), rgba(86, 28, 168, 0.94));
      border-color: #D6A8FF;
      box-shadow: 0 4px 14px rgba(155, 93, 229, 0.35);
    }

    /* Cửa hàng Đổi Sao & Phiếu Quà */
    .shop-stars-banner {
      background: linear-gradient(135deg, #FFD166, #FF9F1C);
      color: #2B1200;
      text-align: center;
      font-weight: 900;
      font-size: 1.05rem;
      padding: 10px 14px;
      border-radius: 16px;
      margin-bottom: 14px;
    }
    .shop-list { display: flex; flex-direction: column; gap: 10px; }
    .shop-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: #F7F1FF;
      border: 2px solid #E3D2FA;
      border-radius: 16px;
      padding: 12px;
    }
    .shop-item-left { display: flex; align-items: center; gap: 10px; }
    .shop-item-icon { font-size: 2rem; }
    .shop-item-name { font-weight: 900; font-size: 0.98rem; color: #1E1038; }
    .shop-item-cost { font-weight: 800; font-size: 0.88rem; color: #D97706; margin-top: 2px; }
    .shop-redeem-btn {
      border: none;
      background: linear-gradient(135deg, #FF2E93, #9B5DE5);
      color: #FFFFFF;
      font-weight: 900;
      font-size: 0.84rem;
      padding: 10px 12px;
      border-radius: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    .shop-redeem-btn:disabled {
      background: #E2D8F2;
      color: #8474A6;
      cursor: not-allowed;
    }
    .shop-vouchers-section { margin-top: 16px; padding-top: 14px; border-top: 2px dashed #DFCEF7; }
    .shop-vouchers-heading { font-weight: 900; font-size: 0.9rem; color: #7B2CBF; margin-bottom: 8px; }
    .shop-vouchers-list { display: flex; flex-direction: column; gap: 8px; }
    .mini-voucher-btn {
      border: 2px solid #FFD166;
      background: #FFF9E6;
      color: #2B1200;
      border-radius: 14px;
      padding: 10px 12px;
      font-weight: 800;
      font-size: 0.9rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    }
    .voucher-modal { z-index: 70; }
    .voucher-ticket {
      width: 100%;
      max-width: 360px;
      background: linear-gradient(155deg, #250B47 0%, #48137A 50%, #190B36 100%);
      color: #FFFFFF;
      border: 4px solid #FFD166;
      border-radius: 28px;
      padding: 26px 20px;
      text-align: center;
      box-shadow: 0 0 36px rgba(255, 209, 102, 0.75), 0 18px 40px rgba(0, 0, 0, 0.6);
    }
    .voucher-header {
      font-size: 1rem;
      font-weight: 900;
      letter-spacing: 1px;
      color: #FFD166;
      margin-bottom: 12px;
    }
    .voucher-emoji { font-size: 4.2rem; line-height: 1.1; margin: 6px 0; }
    .voucher-name { font-size: 1.45rem; font-weight: 900; color: #00F0FF; margin: 6px 0; }
    .voucher-meta { font-size: 0.9rem; font-weight: 800; color: #FFD166; margin-bottom: 10px; }
    .voucher-sub { font-size: 0.92rem; font-weight: 700; color: #EADCFB; margin-bottom: 18px; }

    /* Đánh Boss */
    .boss-arena-box { max-width: 480px; }
    .boss-stage-area {
      background: linear-gradient(155deg, #1A0836, #2F1059);
      border-radius: 20px;
      padding: 14px;
      margin-bottom: 14px;
      color: #FFFFFF;
    }
    .boss-fighters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 12px;
    }
    .boss-hero-img {
      width: 68px;
      height: 68px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #00F0FF;
      box-shadow: 0 0 14px rgba(0, 240, 255, 0.65);
    }
    .boss-beam {
      flex: 1;
      text-align: center;
      font-size: 1.8rem;
      opacity: 0.18;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    .boss-beam.fire {
      opacity: 1;
      transform: scale(1.65);
      text-shadow: 0 0 18px #00F0FF;
    }
    .boss-enemy-side { text-align: center; transition: transform 0.15s ease; }
    .boss-enemy-side.shake { animation: bossShake 0.38s ease; }
    @keyframes bossShake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-8px) rotate(-6deg); }
      75% { transform: translateX(8px) rotate(6deg); }
    }
    .boss-enemy-icon { font-size: 3.1rem; line-height: 1.05; }
    .boss-enemy-name { font-size: 0.78rem; font-weight: 800; color: #FF77C8; margin-top: 2px; }
    .boss-hp-wrap {
      width: 100%;
      height: 14px;
      background: rgba(255, 255, 255, 0.18);
      border-radius: 999px;
      overflow: hidden;
    }
    .boss-hp-fill {
      height: 100%;
      width: 100%;
      background: linear-gradient(90deg, #FF2E93, #FF9F1C);
      transition: width 0.25s ease;
    }
    .boss-hp-text { text-align: center; font-size: 0.85rem; font-weight: 800; margin-top: 6px; }
    .boss-q-box {
      text-align: center;
      background: #F6F0FF;
      border: 2px solid #D8C5F5;
      border-radius: 18px;
      padding: 12px;
      margin-bottom: 12px;
    }
    .boss-win-body { text-align: center; padding: 14px 6px; }
    .boss-win-emoji { font-size: 4rem; }
    .boss-win-body h3 { margin: 8px 0 6px; color: #C4126B; font-size: 1.25rem; }
    .boss-win-body p { margin: 0 0 16px; font-weight: 800; color: #463269; }

    /* Lật Thẻ Ghép Cặp */
    .memory-modal-box { max-width: 480px; }
    .memory-stats {
      display: flex;
      justify-content: space-between;
      font-weight: 800;
      font-size: 0.9rem;
      color: #6B5A8E;
      background: #F4EBFF;
      padding: 8px 14px;
      border-radius: 12px;
      margin-bottom: 12px;
    }
    .memory-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    @media (min-width: 480px) {
      .memory-grid { grid-template-columns: repeat(4, 1fr); }
    }
    .mem-card {
      min-height: 98px;
      border-radius: 16px;
      border: 2.5px solid #9B5DE5;
      background: linear-gradient(145deg, #2D1159, #1A0836);
      color: #FFFFFF;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 8px 6px;
      gap: 3px;
      transition: transform 0.16s ease;
    }
    .mem-card:active { transform: scale(0.95); }
    .mem-card.flipped {
      background: #FFFFFF;
      border-color: #FF2E93;
      color: #1E1038;
    }
    .mem-card.matched {
      background: #DCFFE9;
      border-color: #00C853;
      box-shadow: 0 0 12px rgba(0, 200, 83, 0.35);
    }
    .mem-back { font-size: 1.9rem; }
    .mem-hanzi { font-size: 1.75rem; font-weight: 900; line-height: 1.1; }
    .mem-pinyin { font-size: 0.8rem; font-weight: 800; color: #C4126B; }
    .mem-icon { font-size: 1.9rem; line-height: 1.1; }
    .mem-meaning { font-size: 0.85rem; font-weight: 800; text-align: center; }
    .memory-win-banner {
      margin-top: 14px;
      background: #F4EBFF;
      border: 2px solid #00C853;
      border-radius: 16px;
      padding: 14px;
      text-align: center;
    }
    .memory-win-title { font-weight: 900; font-size: 1.05rem; color: #008A45; }
    .memory-win-sub { font-weight: 800; font-size: 0.9rem; color: #463269; margin: 4px 0 10px; }

    /* Sổ Sưu Tầm Thẻ K-Pop */
    .album-modal-box { max-width: 500px; }
    .album-sub {
      text-align: center;
      font-weight: 800;
      font-size: 0.92rem;
      color: #7B2CBF;
      margin-bottom: 12px;
    }
    .album-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .album-card {
      border: 2px solid #D8C5F5;
      background: #F8F4FF;
      border-radius: 16px;
      padding: 8px 6px;
      cursor: pointer;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    .album-card.unlocked {
      border-color: #FF2E93;
      background: linear-gradient(160deg, #FFF5FB, #F3EAFF);
      box-shadow: 0 4px 12px rgba(255, 46, 147, 0.2);
    }
    .album-img-wrap { position: relative; width: 68px; height: 68px; }
    .album-img-wrap img {
      width: 68px;
      height: 68px;
      border-radius: 14px;
      object-fit: cover;
      border: 2px solid #00F0FF;
    }
    .album-card.locked img {
      filter: grayscale(100%) brightness(0.35);
      border-color: #C7B8E0;
    }
    .album-lock {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
    }
    .album-card-num { font-size: 0.72rem; font-weight: 900; color: #C4126B; }
    .album-card-name { font-size: 0.76rem; font-weight: 800; color: #1E1038; line-height: 1.2; }
    .photocard-modal { z-index: 75; }
    .holo-card-wrap { width: 100%; max-width: 310px; }
    .holo-photocard {
      position: relative;
      overflow: hidden;
      background: linear-gradient(145deg, #2B0B57, #61128A 55%, #16225C);
      border: 4px solid #00F0FF;
      border-radius: 26px;
      padding: 20px 18px;
      text-align: center;
      color: #FFFFFF;
      box-shadow: 0 0 34px rgba(0, 240, 255, 0.65), 0 0 18px rgba(255, 46, 147, 0.6);
    }
    .holo-shine {
      position: absolute;
      inset: -50%;
      background: linear-gradient(120deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%);
      animation: holoSweep 2.6s infinite linear;
      pointer-events: none;
    }
    @keyframes holoSweep {
      0% { transform: translateX(-60%) rotate(15deg); }
      100% { transform: translateX(60%) rotate(15deg); }
    }
    .holo-badge {
      display: inline-block;
      background: linear-gradient(90deg, #FF2E93, #FFD166);
      color: #2B1200;
      font-weight: 900;
      font-size: 0.8rem;
      padding: 4px 12px;
      border-radius: 999px;
      margin-bottom: 12px;
    }
    .holo-img {
      width: 210px;
      height: 210px;
      border-radius: 20px;
      object-fit: cover;
      border: 3px solid #FFD166;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
    }
    .holo-title { font-size: 1.35rem; font-weight: 900; margin-top: 12px; }
    .holo-status { font-size: 0.88rem; font-weight: 800; color: #00F0FF; margin-top: 4px; }

    /* Bài test đầu giờ & Góc Bố Mẹ */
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
    .startup-topbar { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 10px; }
    .startup-title-wrap h2 { margin: 0; font-size: 1.25rem; font-weight: 900; color: #1E1038; }
    .startup-title-wrap p { margin: 4px 0 0; font-size: 0.88rem; font-weight: 700; color: #5A467A; line-height: 1.3; }
    .startup-top-actions { display: flex; gap: 6px; flex-shrink: 0; }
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
    .startup-dots { display: flex; justify-content: center; gap: 10px; margin: 8px 0 4px; }
    .startup-dot { font-size: 1.35rem; color: #C7B2E8; line-height: 1; }
    .startup-dot.done { transform: scale(1.1); }
    .startup-progress { text-align: center; font-size: 0.86rem; font-weight: 800; color: #7B2CBF; margin-bottom: 12px; }
    .startup-question-box {
      background: #FFFFFF;
      border: 2.5px solid #FF2E93;
      border-radius: 22px;
      padding: 16px 12px;
      text-align: center;
      margin-bottom: 14px;
      box-shadow: 0 6px 16px rgba(255, 46, 147, 0.14);
    }
    .startup-audio-btn { width: 66px; height: 66px; font-size: 1.8rem; }
    .startup-hanzi { font-size: 2.8rem; font-weight: 900; color: #1E1038; margin-top: 8px; line-height: 1.15; }
    .startup-audio-hint { font-size: 0.8rem; font-weight: 700; color: #7A689C; margin-top: 4px; }
    .startup-feedback { text-shadow: none; font-size: 1.02rem; margin-top: 12px; min-height: 28px; }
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
      gap: 4px;
      margin-bottom: 14px;
      background: #F4EBFF;
      padding: 4px;
      border-radius: 14px;
    }
    .parent-tab-btn {
      flex: 1;
      border: none;
      background: transparent;
      color: #5A467A;
      font-size: 0.78rem;
      font-weight: 800;
      padding: 8px 4px;
      border-radius: 10px;
      cursor: pointer;
      white-space: nowrap;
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
      font-size: 0.9rem;
      padding: 16px 10px;
      background: #F8F4FF;
      border-radius: 14px;
    }
    .parent-sec-title { font-size: 0.86rem; font-weight: 900; color: #7B2CBF; margin: 12px 0 8px; }
    .parent-sec-title:first-child { margin-top: 0; }
    .log-day-group { margin-bottom: 14px; }
    .log-day-title { font-size: 0.85rem; font-weight: 900; color: #7B2CBF; margin: 0 0 8px 2px; }
    .log-card {
      background: #F6F0FF;
      border-radius: 14px;
      padding: 10px 12px;
      margin-bottom: 8px;
      border-left: 4px solid #9B5DE5;
    }
    .log-card.quiz-pass { border-left-color: #00C853; }
    .log-card.quiz-fail { border-left-color: #FF4D6D; }
    .log-card.warmup-log { border-left-color: #FF9F1C; }
    .log-card.game-log { border-left-color: #00B4D8; }
    .log-card.redeem-log { border-left-color: #FFD166; }
    .log-card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-weight: 800; font-size: 0.9rem; color: #1E1038; }
    .log-time { font-size: 0.76rem; font-weight: 800; color: #7A689C; background: #FFFFFF; padding: 2px 8px; border-radius: 999px; white-space: nowrap; }
    .log-detail { font-size: 0.84rem; font-weight: 700; color: #463269; margin-top: 4px; }
    .log-missed-line { margin-top: 6px; padding-top: 6px; border-top: 1px dashed #D8C5F5; font-size: 0.8rem; font-weight: 700; color: #C4126B; line-height: 1.4; }
    .mistake-hint { font-size: 0.84rem; font-weight: 700; color: #5A467A; margin: 0 0 10px; }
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
    .mistake-word-btn { flex: 1; border: none; background: transparent; text-align: left; cursor: pointer; padding: 0; color: #1E1038; }
    .mistake-hanzi { font-size: 1.02rem; font-weight: 900; }
    .mistake-meta { font-size: 0.8rem; font-weight: 700; color: #6B5A8E; margin-top: 2px; }
    .mistake-actions { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
    .mistake-badge { background: #FF4D6D; color: #FFFFFF; font-size: 0.72rem; font-weight: 800; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
    .mistake-clear-btn { border: none; background: #E2F8EB; color: #008A45; font-size: 0.74rem; font-weight: 800; padding: 4px 8px; border-radius: 8px; cursor: pointer; white-space: nowrap; }
    .log-footer-btn { width: 100%; margin-top: 6px; border: 1.5px solid #E5D4FA; background: #FAF6FF; color: #6B5A8E; font-size: 0.86rem; font-weight: 800; padding: 10px; border-radius: 12px; cursor: pointer; }
    .pin-change-box { margin-top: 14px; padding: 12px; background: #F6F0FF; border-radius: 14px; }
    .pin-change-title { font-size: 0.86rem; font-weight: 800; color: #1E1038; margin-bottom: 8px; }
    .pin-change-row { display: flex; gap: 8px; }
    .pin-change-input { flex: 1; padding: 9px 10px; border: 1.5px solid #D8C5F5; border-radius: 10px; font-size: 0.92rem; font-weight: 700; outline: none; min-width: 0; }
    .pin-change-btn { border: none; background: #7B2CBF; color: #FFFFFF; font-size: 0.84rem; font-weight: 800; padding: 9px 12px; border-radius: 10px; cursor: pointer; white-space: nowrap; }
    .parent-rw-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: #F6F0FF;
      border-radius: 12px;
      padding: 9px 10px;
      margin-bottom: 7px;
      font-weight: 800;
      font-size: 0.88rem;
    }
    .parent-rw-del {
      border: none;
      background: #FFE0E6;
      color: #C4126B;
      border-radius: 8px;
      padding: 5px 9px;
      font-weight: 900;
      cursor: pointer;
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
    <button id="ptab-rewards" class="parent-tab-btn" type="button"></button>
    <button id="ptab-stages" class="parent-tab-btn" type="button"></button>
  `;
  controls.insertBefore(tabsWrap, skipBtn.nextSibling);

  const logsPanel = document.createElement('div');
  logsPanel.id = 'parent-panel-logs';
  controls.appendChild(logsPanel);

  const mistakesPanel = document.createElement('div');
  mistakesPanel.id = 'parent-panel-mistakes';
  controls.appendChild(mistakesPanel);

  const rewardsPanel = document.createElement('div');
  rewardsPanel.id = 'parent-panel-rewards';
  controls.appendChild(rewardsPanel);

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
  $('ptab-rewards').addEventListener('click', () => switchParentTab('rewards'));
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
  $('ptab-rewards').textContent = t().tabRewards;
  $('ptab-stages').textContent = t().tabStages;

  $('ptab-logs').classList.toggle('active', tabName === 'logs');
  $('ptab-mistakes').classList.toggle('active', tabName === 'mistakes');
  $('ptab-rewards').classList.toggle('active', tabName === 'rewards');
  $('ptab-stages').classList.toggle('active', tabName === 'stages');

  $('pin-change-title').textContent = t().changePinTitle;
  $('pin-new-input').placeholder = t().changePinPlaceholder;
  $('btn-save-pin').textContent = t().changePinBtn;

  const quickBtns = document.querySelector('#parent-controls .parent-quick-btns');
  const stageList = $('parent-island-list');
  const logsPanel = $('parent-panel-logs');
  const mistakesPanel = $('parent-panel-mistakes');
  const rewardsPanel = $('parent-panel-rewards');
  const pinBox = $('parent-pin-box');

  if (quickBtns) quickBtns.classList.toggle('hidden', tabName !== 'stages');
  if (stageList) stageList.classList.toggle('hidden', tabName !== 'stages');
  if (pinBox) pinBox.classList.toggle('hidden', tabName !== 'stages');
  logsPanel.classList.toggle('hidden', tabName !== 'logs');
  mistakesPanel.classList.toggle('hidden', tabName !== 'mistakes');
  rewardsPanel.classList.toggle('hidden', tabName !== 'rewards');

  if (tabName === 'logs') renderParentLogs();
  if (tabName === 'mistakes') renderParentMistakes();
  if (tabName === 'rewards') renderParentRewards();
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
      } else if (entry.type === 'boss') {
        card.classList.add('game-log');
        titleText = `⚔️ ${t().logBossTitle}`;
        const bName = entry.bossName ? (entry.bossName[state.lang] || entry.bossName.vi) : 'Boss';
        detailHtml = t().logBossWin(bName);
      } else if (entry.type === 'memory') {
        card.classList.add('game-log');
        titleText = `🃏 ${t().logMemoryTitle}`;
        detailHtml = t().logMemoryWin(entry.moves || 4);
      } else if (entry.type === 'redeem') {
        card.classList.add('redeem-log');
        titleText = `🎁 ${t().logRedeemTitle}`;
        const rName = typeof entry.rewardTitle === 'string'
          ? entry.rewardTitle
          : (entry.rewardTitle && (entry.rewardTitle[state.lang] || entry.rewardTitle.vi)) || '';
        detailHtml = t().logRedeemText(escapeHtml(rName), entry.cost || 0);
      } else {
        const stageName = (entry.stageTitle && (entry.stageTitle[state.lang] || entry.stageTitle.vi)) || '';
        titleText = `${t().stagePrefix} ${entry.stageOrder}: ${escapeHtml(stageName)}`;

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

function renderParentRewards() {
  const panel = $('parent-panel-rewards');
  panel.innerHTML = '';

  // 1. Phiếu quà bé đã đổi chờ bố mẹ trao
  const vTitle = document.createElement('div');
  vTitle.className = 'parent-sec-title';
  vTitle.textContent = t().parentVouchersTitle;
  panel.appendChild(vTitle);

  const activeVouchers = state.vouchers.filter((v) => !v.used);
  if (!activeVouchers.length) {
    const emptyV = document.createElement('div');
    emptyV.className = 'parent-empty';
    emptyV.textContent = t().parentNoVouchers;
    panel.appendChild(emptyV);
  } else {
    activeVouchers.forEach((vc) => {
      const row = document.createElement('div');
      row.className = 'parent-rw-row';
      row.innerHTML = `
        <span>🎟️ ${escapeHtml(vc.icon || '🎁')} ${escapeHtml(getRewardLabel(vc))} (⭐${vc.cost})</span>
        <button class="mistake-clear-btn" type="button">${t().parentGiveGiftBtn}</button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        vc.used = true;
        saveState();
        renderParentRewards();
      });
      panel.appendChild(row);
    });
  }

  // 2. Danh sách quà trong Cửa hàng
  const rTitle = document.createElement('div');
  rTitle.className = 'parent-sec-title';
  rTitle.textContent = t().parentRewardsTitle;
  panel.appendChild(rTitle);

  state.rewards.forEach((rw) => {
    const row = document.createElement('div');
    row.className = 'parent-rw-row';
    row.innerHTML = `
      <span>${escapeHtml(rw.icon || '🎁')} ${escapeHtml(getRewardLabel(rw))} — ⭐ ${rw.cost}</span>
      <button class="parent-rw-del" type="button">✕</button>
    `;
    row.querySelector('button').addEventListener('click', () => {
      state.rewards = state.rewards.filter((x) => x.id !== rw.id);
      saveState();
      renderParentRewards();
    });
    panel.appendChild(row);
  });

  // 3. Thêm phần thưởng mới
  const addBox = document.createElement('div');
  addBox.className = 'pin-change-box';
  addBox.innerHTML = `
    <div class="pin-change-title">${t().parentAddRewardTitle}</div>
    <div class="pin-change-row" style="margin-bottom:8px;">
      <input id="rw-new-name" class="pin-change-input" type="text" placeholder="${escapeHtml(t().parentRewardNamePh)}" />
    </div>
    <div class="pin-change-row">
      <input id="rw-new-cost" class="pin-change-input" type="number" min="1" inputmode="numeric" placeholder="${escapeHtml(t().parentRewardCostPh)}" />
      <button id="btn-rw-add" class="pin-change-btn" type="button">${t().parentRewardAddBtn}</button>
    </div>
  `;
  panel.appendChild(addBox);

  $('btn-rw-add').addEventListener('click', () => {
    const name = $('rw-new-name').value.trim();
    const cost = parseInt($('rw-new-cost').value, 10);
    if (!name || isNaN(cost) || cost <= 0) {
      alert(t().parentRewardInvalid);
      return;
    }
    state.rewards.push({
      id: 'rw_' + Date.now(),
      icon: '🎁',
      cost,
      title: { vi: name, en: name }
    });
    saveState();
    renderParentRewards();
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
      <span>${island.icon} ${island.order}. ${escapeHtml(island.title[state.lang] || island.title.vi)}</span>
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
    updateArcadeHubLabels();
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
      playSfx('wrong');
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
    const keepRewards = state.rewards;
    state = getDefaultState();
    state.lang = keepLang;
    state.parentPin = keepPin;
    state.rewards = keepRewards;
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
