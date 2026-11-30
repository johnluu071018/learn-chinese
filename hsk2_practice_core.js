// ===== LEARN CHINESE HSK 2 - UPDATE 3.3 (HSK 2 PRACTICE HUB + 4 CORE MODULES) =====
(function () {
  const H2P_KEY = 'hsk2_kids_practice_v1';
  const H2E_KEY = 'hsk2_kids_exam_v1';
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  const T = {
    vi: {
      hubTitle: '🎯 Khu Luyện Tập HSK 2 (Mở Khóa HSK 3)',
      hubDoneTitle: '🔓 HOÀN THÀNH 6/6 HSK 2 — SẴN SÀNG LÊN HSK 3!',
      hubSub: (d) => `Hoàn thành đủ 6/6 mục Practice nâng cao của HSK 2 để đạt Chứng Nhận HSK 2 (${d}/6 xong).`,
      hubDoneSub: 'Xuất sắc! Bạn đã hoàn thành trọn vẹn 6/6 mục luyện tập và sát hạch HSK 2!',
      back1: '⬅️ Về HSK 1',
      mWrite: (c, t) => `✍️ Tập Viết 150 Từ HSK 2 (${c}/${t})`,
      mTalk: (c, t) => `🗣️ Giao Tiếp Hằng Ngày HSK 2 (${c}/${t})`,
      mSpeak: (c, t) => `🎤 Speaking Practice HSK 2 (${c}/${t})`,
      mPod: (c, t) => `🎧 Podcast Ôn Tập HSK 2 (${c}/${t})`,
      mRev: (c, t) => `🧩 10 Bộ Đề 4 Kỹ Năng HSK 2 (${c}/${t})`,
      mExam: (c, t) => `🎓 Thi Thử Chứng Chỉ HSK 2 (${c}/${t} đạt)`,
      needPart3: '📦 Hãy cài thêm file hsk2_exam_review.js ở bước tiếp theo để mở 10 Bộ Đề & 5 Đề Thi Thử HSK 2!',
      vAuto: '🔊 Giọng: Tự động',
      vOnline: '🌐 Giọng: Online',
      listen: '🔊 Nghe',
      slow: '🐢 Chậm',
      speak: '🎙️ Đọc theo',
      listening: '🔴 Đang nghe...',
      ok: '✅ Chuẩn',
      sPass: (p) => `🎉 Quá chuẩn (${p}%)!`,
      sRetry: (p, h) => `💡 Đạt ${p}% (cần ≥ 80%). Máy nghe: "${h}". Đọc rõ thanh điệu lại nhé!`,
      sNoAudio: '🤔 Chưa nghe rõ giọng, bấm nút nói thử lại nhé!',
      sNoMic: '⚠️ Trình duyệt này không hỗ trợ nhận diện giọng nói!',
      // Writing
      wTitle: '✍️ Tập Viết 150 Từ HSK 2',
      wSub: (d, t) => `Đã viết chuẩn 6/6: ${d}/${t} từ • Lần 5–6 ẩn nét mẫu để nhớ mặt chữ thật!`,
      wStage: (n) => `Màn ${n}`,
      wDemo: '👀 Xem nét',
      wReset: '🔄 Viết lại',
      wPrev: '◀️ Từ trước',
      wNext: 'Từ tiếp ▶️',
      wRep: (r) => r >= 6 ? '🏆 Đã thuộc 6/6 lần!' : `Lần ${r + 1}/6 — ${r < 2 ? 'Có nét dẫn' : r < 4 ? 'Nét mờ' : 'Tự nhớ (Ẩn nét)'}`,
      wDoneChar: '🎉 Chuẩn nét!',
      wDoneWord: '🌟 Tuyệt vời! Hoàn thành 6/6 lần viết (+1 ⭐)!',
      // Daily Talk
      tTitle: '🗣️ Giao Tiếp HSK 2 (120 Câu)',
      tSearchPh: 'Tìm câu HSK 2 (Việt, Anh, Pinyin, chữ Hán)...',
      tAll: (n) => `📚 Tất cả (${n})`,
      tFav: (n) => `⭐ Yêu thích (${n})`,
      tAutoOn: '▶️ Nghe cả bài',
      tAutoOff: '⏹️ Dừng phát',
      tBiOn: '🔊 Trung + Việt',
      tBiOff: '🔊 Chỉ Trung',
      tHideOn: '👁️ Hiện nghĩa',
      tHideOff: '🙈 Ẩn nghĩa',
      tEmpty: 'Không tìm thấy câu nào khớp!',
      // Speaking
      spTitle: '🎤 Speaking Practice HSK 2',
      spSub: (d, t) => `Hoàn thành ${d}/${t} bài (cần đạt ≥ 8/10 câu mỗi bài, phát âm ≥ 80%).`,
      spTabW: '🔤 Từ vựng HSK 2 (15 bài)',
      spTabS: '💬 Câu ngữ pháp HSK 2 (8 bài)',
      spWordSet: (n) => `Màn ${n} — 10 từ`,
      spSentSet: (n) => `Bộ câu ${n} — 10 câu`,
      spBackList: '⬅️ Danh sách bài',
      spTapMic: '🎙️ Bấm để đọc tiếng Trung',
      spSkip: '⏭️ Bỏ qua câu này',
      spWin: '🏆 XUẤT SẮC! HOÀN THÀNH BÀI NÓI (+3 ⭐)!',
      spFail: '💪 Chưa đạt 8/10! Luyện nghe lại rồi thử lần nữa nhé!',
      spRetry: '🔄 Luyện lại bài này',
      // Podcast
      pTitle: '🎧 Podcast Ôn Tập HSK 2',
      pSub: (d, t) => `Đã nghe ${d}/${t} từ HSK 2 kèm câu ví dụ ngữ cảnh.`,
      pAll: 'Tất cả 150 từ HSK 2',
      pPlay: '▶️ Phát Podcast',
      pPause: '⏸️ Tạm dừng',
      pPrev: '⏮️ Trước',
      pNext: 'Tiếp ⏭️',
      pExOn: '💬 Kèm câu ví dụ: Bật',
      pExOff: '💬 Kèm câu ví dụ: Tắt',
      pLoopOn: '🔁 Lặp: Bật',
      pLoopOff: '🔁 Lặp: Tắt'
    },
    en: {
      hubTitle: '🎯 HSK 2 Practice Hub (Unlock HSK 3)',
      hubDoneTitle: '🔓 ALL 6/6 HSK 2 DONE — READY FOR HSK 3!',
      hubSub: (d) => `Complete all 6/6 HSK 2 Practice modules to earn your HSK 2 Certificate (${d}/6 done).`,
      hubDoneSub: 'Awesome! You conquered all 6/6 HSK 2 Practice & Exam requirements!',
      back1: '⬅️ Back to HSK 1',
      mWrite: (c, t) => `✍️ HSK 2 Writing Practice (${c}/${t})`,
      mTalk: (c, t) => `🗣️ HSK 2 Daily Talk (${c}/${t})`,
      mSpeak: (c, t) => `🎤 HSK 2 Speaking Practice (${c}/${t})`,
      mPod: (c, t) => `🎧 HSK 2 Podcast Review (${c}/${t})`,
      mRev: (c, t) => `🧩 HSK 2 — 10 4-Skill Sets (${c}/${t})`,
      mExam: (c, t) => `🎓 HSK 2 Mock Exam (${c}/${t} Passed)`,
      needPart3: '📦 Please add hsk2_exam_review.js in the next step to unlock 10 Review Sets & 5 HSK 2 Mock Exams!',
      vAuto: '🔊 ZH: Auto',
      vOnline: '🌐 ZH: Online',
      listen: '🔊 Listen',
      slow: '🐢 Slow',
      speak: '🎙️ Speak',
      listening: '🔴 Listening...',
      ok: '✅ Done',
      sPass: (p) => `🎉 Spot on (${p}%)!`,
      sRetry: (p, h) => `💡 ${p}% (need ≥ 80%). Heard: "${h}". Try again clearly!`,
      sNoAudio: '🤔 Could not hear clearly, tap Speak again!',
      sNoMic: '⚠️ Speech recognition is unavailable in this browser!',
      wTitle: '✍️ HSK 2 Writing (150 Words)',
      wSub: (d, t) => `Mastered 6/6 reps: ${d}/${t} words • Reps 5–6 hide outlines for real recall!`,
      wStage: (n) => `Stage ${n}`,
      wDemo: '👀 Demo',
      wReset: '🔄 Reset',
      wPrev: '◀️ Prev',
      wNext: 'Next ▶️',
      wRep: (r) => r >= 6 ? '🏆 Mastered 6/6 reps!' : `Rep ${r + 1}/6 — ${r < 2 ? 'Guided' : r < 4 ? 'Faint' : 'Blind Recall'}`,
      wDoneChar: '🎉 Accurate strokes!',
      wDoneWord: '🌟 Awesome! 6/6 writing reps completed (+1 ⭐)!',
      tTitle: '🗣️ HSK 2 Daily Talk (120 Lines)',
      tSearchPh: 'Search HSK 2 sentences (EN, VI, Pinyin, Hanzi)...',
      tAll: (n) => `📚 All (${n})`,
      tFav: (n) => `⭐ Saved (${n})`,
      tAutoOn: '▶️ Auto-Play',
      tAutoOff: '⏹️ Stop',
      tBiOn: '🔊 ZH + EN',
      tBiOff: '🔊 ZH Only',
      tHideOn: '👁️ Meaning On',
      tHideOff: '🙈 Meaning Off',
      tEmpty: 'No matching sentences found!',
      spTitle: '🎤 HSK 2 Speaking Practice',
      spSub: (d, t) => `Completed ${d}/${t} sets (need ≥ 8/10 per set, ≥ 80% accuracy).`,
      spTabW: '🔤 HSK 2 Words (15 sets)',
      spTabS: '💬 HSK 2 Sentences (8 sets)',
      spWordSet: (n) => `Stage ${n} — 10 words`,
      spSentSet: (n) => `Sentence Set ${n} — 10 lines`,
      spBackList: '⬅️ All Sets',
      spTapMic: '🎙️ Tap to Speak Chinese',
      spSkip: '⏭️ Skip',
      spWin: '🏆 AWESOME! SPEAKING SET PASSED (+3 ⭐)!',
      spFail: '💪 Need ≥ 8/10 to pass! Listen again and retry!',
      spRetry: '🔄 Retry Set',
      pTitle: '🎧 HSK 2 Podcast Review',
      pSub: (d, t) => `Listened ${d}/${t} HSK 2 words with context sentences.`,
      pAll: 'All 150 HSK 2 Words',
      pPlay: '▶️ Play Podcast',
      pPause: '⏸️ Pause',
      pPrev: '⏮️ Prev',
      pNext: 'Next ⏭️',
      pExOn: '💬 Context Sentence: On',
      pExOff: '💬 Context Sentence: Off',
      pLoopOn: '🔁 Loop: On',
      pLoopOff: '🔁 Loop: Off'
    }
  };

  const HOMOPHONES = ['他她它', '的得地', '做坐', '在再', '么吗', '两俩', '那哪'];
  const DIGITS_ZH = { '0': '零', '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六', '7': '七', '8': '八', '9': '九' };

  let store = loadStore();
  let examBridge = {};

  // Audio & speech shared runtime
  let h2Audio = null;
  let playTok = 0;
  let cachedVoices = [];
  let activeTimer = null;
  let activeRec = null;
  let activeRecId = null;

  // Writing state
  let wStage = 1;
  let wWordIdx = 0;
  let wCharIdx = 0;
  let wWriter = null;

  // Daily talk state
  let dtCat = 'h2t_time';
  let dtQuery = '';
  let dtHide = false;
  let dtBi = true;
  let dtAuto = false;
  let dtPlayingId = null;
  let dtFb = {};

  // Speaking state
  let spTab = 'words';
  let spCurSet = null;
  let spItems = [];
  let spIdx = 0;
  let spScore = 0;
  let spLocked = false;
  let spMicOn = false;

  // Podcast state
  let podStage = 0; // 0 = all 150
  let podIdx = 0;
  let podPlaying = false;
  let podWithEx = true;
  let podLoop = true;
  let podSpeed = 0.85;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }
  function tt() {
    return T[getLang()] || T.vi;
  }
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function normSearch(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/ü/g, 'u').trim();
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(H2P_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          writeReps: p.writeReps && typeof p.writeReps === 'object' ? p.writeReps : {},
          talkSpoken: p.talkSpoken && typeof p.talkSpoken === 'object' ? p.talkSpoken : {},
          talkFavs: p.talkFavs && typeof p.talkFavs === 'object' ? p.talkFavs : {},
          speakBest: p.speakBest && typeof p.speakBest === 'object' ? p.speakBest : {},
          podListened: p.podListened && typeof p.podListened === 'object' ? p.podListened : {},
          voiceMode: p.voiceMode === 'online' ? 'online' : 'auto',
          talkMilestones: Number(p.talkMilestones) || 0
        };
      }
    } catch (e) {}
    return { writeReps: {}, talkSpoken: {}, talkFavs: {}, speakBest: {}, podListened: {}, voiceMode: 'auto', talkMilestones: 0 };
  }
  function saveStore() {
    localStorage.setItem(H2P_KEY, JSON.stringify(store));
  }

  function grantStars(n) {
    if (typeof state !== 'undefined' && state) {
      state.totalStars = (state.totalStars || 0) + n;
      if (typeof saveState === 'function') saveState();
      if (typeof updateHeaderUI === 'function') updateHeaderUI();
      if (typeof touchStudyStreak === 'function') touchStudyStreak();
    }
  }

  function getH2Stages() {
    return Array.isArray(window.HSK2_ISLANDS) ? window.HSK2_ISLANDS : [];
  }
  function getAllH2Words() {
    const out = [];
    getH2Stages().forEach((st) => st.words.forEach((w) => out.push({ ...w, _stage: st.order })));
    return out;
  }
  function getH2TalkTopics() {
    return Array.isArray(window.HSK2_DAILY_TALK) ? window.HSK2_DAILY_TALK : [];
  }
  function getAllH2Talk() {
    const out = [];
    getH2TalkTopics().forEach((tp) => tp.sentences.forEach((s) => out.push({ ...s, _tid: tp.id })));
    return out;
  }

  // ===== ÂM THANH 2 LỚP CHUẨN IOS =====
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return [];
    try { const v = window.speechSynthesis.getVoices(); if (v && v.length) cachedVoices = v; } catch (e) {}
    return cachedVoices;
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', refreshVoices); } catch (e) {}
  }
  function pickBestVoice(langCode) {
    const list = refreshVoices();
    const low = String(langCode || '').toLowerCase();
    if (low.startsWith('zh')) {
      return (
        list.find((v) => /zh[-_](cn|hans)/i.test(v.lang) && /tingting|yu-?shu|li-?mu/i.test(v.name)) ||
        list.find((v) => /zh[-_](cn|hans)/i.test(v.lang)) ||
        list.find((v) => /^zh/i.test(v.lang)) ||
        list.find((v) => /chinese|mandarin|tingting/i.test(v.name)) ||
        null
      );
    }
    const pref = low.split('-')[0];
    return list.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === low) ||
      list.find((v) => v.lang && v.lang.toLowerCase().startsWith(pref)) || null;
  }
  function ensureAudio() {
    if (!h2Audio) {
      h2Audio = new Audio();
      h2Audio.preload = 'auto';
      h2Audio.setAttribute('playsinline', '');
    }
    return h2Audio;
  }
  function unlockIOSAudio() {
    try {
      const a = ensureAudio();
      if (!a.__u) {
        a.src = SILENT_WAV;
        const p = a.play();
        if (p && p.then) p.then(() => { a.pause(); a.__u = true; }).catch(() => {});
        else a.__u = true;
      }
    } catch (e) {}
  }
  function stopAllAudio() {
    playTok += 1;
    dtAuto = false;
    dtPlayingId = null;
    podPlaying = false;
    spMicOn = false;
    if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
    if (h2Audio) { try { h2Audio.onended = null; h2Audio.onerror = null; h2Audio.pause(); } catch (e) {} }
    if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    if (activeRec) {
      try { activeRec.onresult = null; activeRec.onerror = null; activeRec.onend = null; activeRec.abort(); } catch (e) {}
      activeRec = null;
    }
    activeRecId = null;
  }
  function playOnlineZh(text, rate, tok, cb) {
    if (tok !== playTok) return;
    const a = ensureAudio();
    let done = false;
    let wd = null;
    const fin = (ok) => {
      if (done) return;
      done = true;
      if (wd) clearTimeout(wd);
      a.onended = null; a.onerror = null;
      if (tok === playTok && cb) cb(ok);
    };
    try {
      a.pause();
      a.onended = () => fin(true);
      a.onerror = () => fin(false);
      a.src = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&le=zh`;
      a.playbackRate = rate < 0.7 ? 0.72 : (rate > 0.95 ? 1.05 : 1.0);
      wd = setTimeout(() => fin(false), Math.max(4500, text.length * 520 + 2600));
      const p = a.play();
      if (p && p.catch) p.catch(() => fin(false));
    } catch (e) { fin(false); }
  }
  function speakNative(text, langCode, rate, tok, cb) {
    if (tok !== playTok || !('speechSynthesis' in window) || !text) { if (cb) cb(false); return; }
    const go = () => {
      if (tok !== playTok) return;
      const u = new SpeechSynthesisUtterance(text);
      const v = pickBestVoice(langCode);
      if (v) { u.voice = v; u.lang = v.lang || langCode; } else u.lang = langCode;
      u.rate = rate;
      const st = Date.now();
      let done = false;
      let wd = null;
      const fin = (ok) => {
        if (done) return;
        done = true;
        if (wd) clearTimeout(wd);
        if (tok === playTok && cb) cb(ok);
      };
      u.onend = () => fin(Date.now() - st >= 120);
      u.onerror = () => fin(false);
      wd = setTimeout(() => fin(true), Math.max(4000, text.length * 460 + 2200));
      window.speechSynthesis.speak(u);
    };
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      activeTimer = setTimeout(go, 70);
    } else go();
  }
  function speakSmart(text, langCode, rate, tok, cb) {
    if (tok !== playTok) return;
    const isZh = String(langCode || '').toLowerCase().startsWith('zh');
    if (!isZh) {
      speakNative(text, langCode, 0.94, tok, () => { if (tok === playTok && cb) cb(); });
      return;
    }
    const r = rate || 0.85;
    if (store.voiceMode === 'online' || !pickBestVoice('zh-CN')) {
      playOnlineZh(text, r, tok, (ok) => {
        if (tok !== playTok) return;
        if (ok) { if (cb) cb(); } else speakNative(text, 'zh-CN', r, tok, () => { if (tok === playTok && cb) cb(); });
      });
    } else {
      speakNative(text, 'zh-CN', r, tok, (ok) => {
        if (tok !== playTok) return;
        if (ok) { if (cb) cb(); } else playOnlineZh(text, r, tok, () => { if (tok === playTok && cb) cb(); });
      });
    }
  }
  function quickSpeakZh(text, slow = false) {
    unlockIOSAudio();
    stopAllAudio();
    const tok = ++playTok;
    speakSmart(text, 'zh-CN', slow ? 0.56 : 0.85, tok);
  }

  // ===== CHẤM ĐIỂM PHÁT ÂM =====
  function cleanZh(str) {
    let s = String(str || '').replace(/10/g, '十');
    s = s.replace(/[0-9]/g, (d) => DIGITS_ZH[d] || d);
    return s.replace(/[^\u4e00-\u9fff]/g, '');
  }
  function sameChar(a, b) {
    if (a === b) return true;
    for (const g of HOMOPHONES) if (g.includes(a) && g.includes(b)) return true;
    return false;
  }
  function scoreSpeech(targetZh, trs) {
    const a = Array.from(cleanZh(targetZh));
    if (!a.length) return { score: 0, heard: '' };
    let best = 0, bestH = '';
    trs.forEach((raw) => {
      const b = Array.from(cleanZh(raw));
      if (!b.length) return;
      if (!bestH) bestH = raw;
      const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
      for (let i = 0; i <= a.length; i++) dp[i][0] = i;
      for (let j = 0; j <= b.length; j++) dp[0][j] = j;
      for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
          const c = sameChar(a[i - 1], b[j - 1]) ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + c);
        }
      }
      const maxL = Math.max(a.length, b.length);
      let pct = Math.round(((maxL - dp[a.length][b.length]) / maxL) * 100);
      if (b.length > a.length && a.length <= 4) {
        for (let s = 0; s <= b.length - a.length; s++) {
          let ok = true;
          for (let k = 0; k < a.length; k++) if (!sameChar(a[k], b[s + k])) { ok = false; break; }
          if (ok) { pct = Math.max(pct, 90); break; }
        }
      }
      if (pct > best) { best = pct; bestH = raw; }
    });
    return { score: Math.min(100, Math.max(0, best)), heard: bestH };
  }

  // ===== TÍNH TIẾN ĐỘ 6/6 CỦA HSK 2 =====
  function getH2Progress() {
    const wTot = getAllH2Words().length || 150;
    const wDone = Object.values(store.writeReps).filter((n) => Number(n) >= 6).length;

    const tTot = getAllH2Talk().length || 120;
    const tDone = Object.keys(store.talkSpoken).length;

    const spTot = 23;
    const spDone = Object.values(store.speakBest).filter((n) => Number(n) >= 8).length;

    const pTot = wTot;
    const pDone = Object.keys(store.podListened).length;

    let revDone = 0;
    let exDone = 0;
    try {
      const rawE = localStorage.getItem(H2E_KEY);
      if (rawE) {
        const pe = JSON.parse(rawE);
        if (pe.reviewBest) revDone = Object.values(pe.reviewBest).filter((n) => Number(n) >= 16).length;
        if (pe.examResults) exDone = Object.values(pe.examResults).filter((r) => r && r.passed).length;
      }
    } catch (e) {}

    const tasks = [
      { key: 'write', cur: Math.min(wTot, wDone), req: wTot, ok: wDone >= wTot },
      { key: 'talk', cur: Math.min(tTot, tDone), req: tTot, ok: tDone >= tTot },
      { key: 'speak', cur: Math.min(spTot, spDone), req: spTot, ok: spDone >= spTot },
      { key: 'pod', cur: Math.min(pTot, pDone), req: pTot, ok: pDone >= pTot },
      { key: 'rev', cur: Math.min(10, revDone), req: 10, ok: revDone >= 10 },
      { key: 'exam', cur: Math.min(3, exDone), req: 3, ok: exDone >= 3 }
    ];
    const doneCount = tasks.filter((x) => x.ok).length;
    return { tasks, doneCount, allDone: doneCount === 6, wDone, wTot, tDone, tTot, spDone, spTot, pDone, pTot, revDone, exDone };
  }

  // ===== CHÈN CSS =====
  function injectStyles() {
    if ($id('update-3-3-h2p-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-3-3-h2p-styles';
    style.textContent = `
      #lg-hsk2-practice-panel { display: none !important; }
      #hsk2-practice-real { display: none !important; }
      #view-map.lg-level-2.nav-tab-practice #hsk2-practice-real { display: block !important; }

      .h2p-hero {
        background: linear-gradient(145deg, rgba(0, 128, 96, 0.94), rgba(26, 12, 66, 0.98));
        border: 2.5px solid #00E676; border-radius: 20px; padding: 14px;
        color: #FFFFFF; margin-bottom: 13px;
      }
      .h2p-hero-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 5px; }
      .h2p-hero h2 { margin: 0; font-size: 1rem; color: #00E676; }
      .h2p-hero p { margin: 0 0 9px; font-size: 0.79rem; font-weight: 700; color: #D9FBE8; line-height: 1.4; }
      .h2p-pbar { width: 100%; height: 9px; background: rgba(255,255,255,0.16); border-radius: 999px; overflow: hidden; }
      .h2p-pfill { height: 100%; background: linear-gradient(90deg, #00F0FF, #FFD166, #00E676); transition: width 0.25s ease; }

      .h2p-hub-btn {
        width: 100%; border-radius: 18px; padding: 16px 14px; font-size: 0.94rem;
        font-weight: 900; color: #FFFFFF; cursor: pointer; margin-bottom: 11px;
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        text-align: left; box-shadow: 0 5px 14px rgba(0,0,0,0.24);
      }
      .h2p-hub-btn:active { transform: scale(0.97); }
      .h2p-b-green { border: 2px solid #00E676; background: linear-gradient(135deg, #00C853, #00897B); }
      .h2p-b-orange { border: 2px solid #FFD166; background: linear-gradient(135deg, #FF6F00, #FF2E93); }
      .h2p-b-cyan { border: 2px solid #00F0FF; background: linear-gradient(135deg, #7B2CBF, #00B4D8); }
      .h2p-b-pink { border: 2px solid #FF77C8; background: linear-gradient(135deg, #9B5DE5, #FF2E93); }
      .h2p-b-blue { border: 2px solid #FFD166; background: linear-gradient(135deg, #0077B6, #7B2CBF); }
      .h2p-b-red { border: 2.5px solid #FFD166; background: linear-gradient(135deg, #D90429, #9B5DE5); }
      .h2p-badge { background: rgba(0,0,0,0.28); padding: 3px 9px; border-radius: 999px; font-size: 0.76rem; white-space: nowrap; }

      .h2p-modal { z-index: 76; }
      .h2p-modal-box { max-width: 520px; max-height: 92vh; display: flex; flex-direction: column; }
      .h2p-scroll { overflow-y: auto; flex: 1; padding-right: 2px; }
      .h2p-strip { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 8px; -webkit-overflow-scrolling: touch; }
      .h2p-pill {
        border: 1.5px solid #DFCEF7; background: #F7F2FF; color: #463269;
        font-size: 0.76rem; font-weight: 800; padding: 6px 11px; border-radius: 999px;
        white-space: nowrap; cursor: pointer; flex-shrink: 0;
      }
      .h2p-pill.active { background: linear-gradient(135deg, #FF2E93, #9B5DE5); border-color: transparent; color: #FFFFFF; }
      .h2p-pill.done { border-color: #00C853; background: #E9FFF2; color: #008A45; }

      .h2p-pad {
        width: 230px; height: 230px; margin: 8px auto; background: #FFFFFF;
        border: 3px solid #9B5DE5; border-radius: 18px; overflow: hidden;
        background-image:
          linear-gradient(to right, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%),
          linear-gradient(to bottom, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%);
      }
      .h2p-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-bottom: 8px; }
      .h2p-btn {
        border: 1.5px solid #DFCEF7; background: #F7F2FF; color: #1E1038;
        font-size: 0.8rem; font-weight: 800; padding: 9px 7px; border-radius: 11px; cursor: pointer;
      }
      .h2p-btn.primary { border: none; background: linear-gradient(135deg, #00B4D8, #0077B6); color: #FFFFFF; }
      .h2p-btn.stop { border: none; background: linear-gradient(135deg, #FF1744, #FF6D00); color: #FFFFFF; }
      .h2p-btn.on { background: #EDE0FF; border-color: #9B5DE5; color: #6B21A8; }
      .h2p-btn:disabled { opacity: 0.38; cursor: not-allowed; }

      .h2p-card {
        background: #FAF7FF; border: 1.5px solid #E3D2FA; border-radius: 15px;
        padding: 10px 11px; margin-bottom: 8px;
      }
      .h2p-card.mastered { border-color: #00C853; background: #F2FFF7; }
      .h2p-card.playing { border: 2.5px solid #00B4D8; background: #EEF9FF; }
      .h2p-blur { filter: blur(5px); user-select: none; cursor: pointer; }
      .h2p-act { border: none; border-radius: 9px; padding: 6px 10px; font-size: 0.77rem; font-weight: 800; cursor: pointer; }
      .h2p-act.l { background: #E4F7FF; color: #0077B6; }
      .h2p-act.s { background: #FFF2DC; color: #B45309; }
      .h2p-act.m { background: #FFE6F2; color: #C4126B; }
      .h2p-act.m.on { background: #FF1744; color: #FFFFFF; }

      .h2p-pod-stage {
        background: linear-gradient(155deg, #1E1038, #3A1670);
        border: 2.5px solid #00F0FF; border-radius: 20px; padding: 16px 13px;
        text-align: center; color: #FFFFFF; margin-bottom: 10px;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== RENDER HSK 2 PRACTICE HUB =====
  function ensureHub() {
    const viewMap = $id('view-map');
    if (!viewMap) return false;
    if (!$id('hsk2-practice-real')) {
      const div = document.createElement('div');
      div.id = 'hsk2-practice-real';
      viewMap.appendChild(div);
    }
    renderHub();
    return true;
  }

  function renderHub() {
    const wrap = $id('hsk2-practice-real');
    if (!wrap) return;
    const p = getH2Progress();
    const pct = Math.round((p.doneCount / 6) * 100);

    wrap.innerHTML = `
      <div class="h2p-hero">
        <div class="h2p-hero-top">
          <h2>${p.allDone ? tt().hubDoneTitle : tt().hubTitle}</h2>
          <button id="h2p-back1" style="border:1.5px solid rgba(255,255,255,0.3);background:rgba(255,255,255,0.12);color:#FFF;font-size:0.74rem;font-weight:800;padding:5px 9px;border-radius:10px;cursor:pointer;" type="button">${tt().back1}</button>
        </div>
        <p>${p.allDone ? tt().hubDoneSub : tt().hubSub(p.doneCount)}</p>
        <div class="h2p-pbar"><div class="h2p-pfill" style="width:${pct}%"></div></div>
      </div>

      <button id="h2p-open-write" class="h2p-hub-btn h2p-b-green" type="button">
        <span>${tt().mWrite(p.wDone, p.wTot)}</span>
        <span class="h2p-badge">${p.tasks[0].ok ? '✅' : '⏳'}</span>
      </button>
      <button id="h2p-open-talk" class="h2p-hub-btn h2p-b-orange" type="button">
        <span>${tt().mTalk(p.tDone, p.tTot)}</span>
        <span class="h2p-badge">${p.tasks[1].ok ? '✅' : '⏳'}</span>
      </button>
      <button id="h2p-open-speak" class="h2p-hub-btn h2p-b-cyan" type="button">
        <span>${tt().mSpeak(p.spDone, p.spTot)}</span>
        <span class="h2p-badge">${p.tasks[2].ok ? '✅' : '⏳'}</span>
      </button>
      <button id="h2p-open-pod" class="h2p-hub-btn h2p-b-pink" type="button">
        <span>${tt().mPod(p.pDone, p.pTot)}</span>
        <span class="h2p-badge">${p.tasks[3].ok ? '✅' : '⏳'}</span>
      </button>
      <button id="h2p-open-rev" class="h2p-hub-btn h2p-b-blue" type="button">
        <span>${tt().mRev(p.revDone, 10)}</span>
        <span class="h2p-badge">${p.tasks[4].ok ? '✅' : '⏳'}</span>
      </button>
      <button id="h2p-open-exam" class="h2p-hub-btn h2p-b-red" type="button">
        <span>${tt().mExam(p.exDone, 3)}</span>
        <span class="h2p-badge">${p.tasks[5].ok ? '✅' : '⏳'}</span>
      </button>
    `;

    $id('h2p-back1').addEventListener('click', () => {
      if (window.HSK_LEVEL_GATE && window.HSK_LEVEL_GATE.switchLevel) window.HSK_LEVEL_GATE.switchLevel(1);
    });
    $id('h2p-open-write').addEventListener('click', openWritingModal);
    $id('h2p-open-talk').addEventListener('click', openTalkModal);
    $id('h2p-open-speak').addEventListener('click', openSpeakingModal);
    $id('h2p-open-pod').addEventListener('click', openPodcastModal);
    $id('h2p-open-rev').addEventListener('click', () => {
      if (typeof examBridge.openReview10 === 'function') examBridge.openReview10();
      else alert(tt().needPart3);
    });
    $id('h2p-open-exam').addEventListener('click', () => {
      if (typeof examBridge.openExam5 === 'function') examBridge.openExam5();
      else alert(tt().needPart3);
    });
  }

  // ===== MODAL CHUNG CHO 4 MODULE =====
  function ensureModal() {
    if ($id('modal-h2p-main')) return;
    const m = document.createElement('div');
    m.id = 'modal-h2p-main';
    m.className = 'modal h2p-modal hidden';
    m.innerHTML = `
      <div class="modal-content h2p-modal-box">
        <div class="modal-header">
          <h2 id="h2p-modal-title"></h2>
          <button id="btn-close-h2p" class="close-btn" type="button">✕</button>
        </div>
        <div id="h2p-modal-body" class="h2p-scroll"></div>
      </div>
    `;
    document.body.appendChild(m);
    $id('btn-close-h2p').addEventListener('click', () => {
      stopAllAudio();
      $id('modal-h2p-main').classList.add('hidden');
      renderHub();
    });
  }

  // =========================================================================
  // MODULE 1: TẬP VIẾT 150 TỪ HSK 2 (6/6 LẦN — ẨN NÉT MẪU Ở LẦN 5-6)
  // =========================================================================
  function openWritingModal() {
    ensureModal();
    stopAllAudio();
    $id('modal-h2p-main').classList.remove('hidden');
    renderWritingView();
  }

  function renderWritingView() {
    const stages = getH2Stages();
    const st = stages.find((s) => s.order === wStage) || stages[0];
    if (!st) return;
    const w = st.words[wWordIdx] || st.words[0];
    const chars = Array.from(w.hanzi).filter((c) => /[\u4e00-\u9fff]/.test(c));
    if (wCharIdx >= chars.length) wCharIdx = 0;

    const reps = Number(store.writeReps[w.id]) || 0;
    const lang = getLang();
    const prog = getH2Progress();

    $id('h2p-modal-title').textContent = tt().wTitle;
    const body = $id('h2p-modal-body');

    const stPills = stages.map((s) => {
      const stDone = s.words.every((x) => (Number(store.writeReps[x.id]) || 0) >= 6);
      return `<button class="h2p-pill${s.order === st.order ? ' active' : ''}${stDone ? ' done' : ''}" data-st="${s.order}" type="button">${tt().wStage(s.order)}</button>`;
    }).join('');

    const wPills = st.words.map((x, i) => {
      const r = Number(store.writeReps[x.id]) || 0;
      return `<button class="h2p-pill${i === wWordIdx ? ' active' : ''}${r >= 6 ? ' done' : ''}" data-wi="${i}" type="button">${esc(x.hanzi)} (${Math.min(6, r)}/6)</button>`;
    }).join('');

    const cTabs = chars.length > 1
      ? `<div style="display:flex;justify-content:center;gap:6px;margin:6px 0;">${chars.map((ch, i) =>
          `<button class="h2p-pill${i === wCharIdx ? ' active' : ''}" data-ci="${i}" style="font-size:1.1rem;" type="button">${esc(ch)}</button>`
        ).join('')}</div>`
      : '';

    body.innerHTML = `
      <div style="font-size:0.78rem;font-weight:800;color:#5A467A;margin-bottom:6px;">${tt().wSub(prog.wDone, prog.wTot)}</div>
      <div class="h2p-strip" id="h2w-st-strip">${stPills}</div>
      <div class="h2p-strip" id="h2w-w-strip">${wPills}</div>

      <div style="text-align:center;background:#F7F2FF;border:2px solid #D8C5F5;border-radius:16px;padding:10px;margin-bottom:8px;">
        <div style="font-size:1.7rem;font-weight:900;color:#1E1038;">${esc(w.icon)} ${esc(w.hanzi)} <span class="dt-py" style="font-size:1rem;">(${esc(w.pinyin)})</span></div>
        <div style="font-size:0.88rem;font-weight:800;color:#463269;margin-top:2px;">${esc(lang === 'en' ? w.meaning.en : w.meaning.vi)}</div>
        <div style="display:inline-block;margin-top:6px;font-size:0.76rem;font-weight:900;padding:3px 10px;border-radius:999px;background:${reps >= 6 ? '#DFF8EA' : '#FFE6F2'};color:${reps >= 6 ? '#008A45' : '#C4126B'};">${tt().wRep(reps)}</div>
        ${cTabs}
        <div id="h2w-pad" class="h2p-pad"></div>
        <div id="h2w-status" style="font-size:0.82rem;font-weight:900;color:#7B2CBF;min-height:20px;"></div>
      </div>

      <div class="h2p-grid2">
        <button id="h2w-demo" class="h2p-btn" type="button">${tt().wDemo}</button>
        <button id="h2w-reset" class="h2p-btn" type="button">${tt().wReset}</button>
        <button id="h2w-listen" class="h2p-btn primary" type="button">${tt().listen}</button>
        <button id="h2w-vmode" class="h2p-btn${store.voiceMode === 'online' ? ' on' : ''}" type="button">${store.voiceMode === 'online' ? tt().vOnline : tt().vAuto}</button>
      </div>
      <div class="h2p-grid2">
        <button id="h2w-prev" class="h2p-btn" type="button" ${wWordIdx <= 0 ? 'disabled' : ''}>${tt().wPrev}</button>
        <button id="h2w-next" class="h2p-btn" type="button" ${wWordIdx >= st.words.length - 1 ? 'disabled' : ''}>${tt().wNext}</button>
      </div>
    `;

    body.querySelectorAll('#h2w-st-strip button').forEach((b) => b.addEventListener('click', () => {
      wStage = Number(b.dataset.st); wWordIdx = 0; wCharIdx = 0; renderWritingView();
    }));
    body.querySelectorAll('#h2w-w-strip button').forEach((b) => b.addEventListener('click', () => {
      wWordIdx = Number(b.dataset.wi); wCharIdx = 0; renderWritingView();
    }));
    body.querySelectorAll('[data-ci]').forEach((b) => b.addEventListener('click', () => {
      wCharIdx = Number(b.dataset.ci); renderWritingView();
    }));
    $id('h2w-demo').addEventListener('click', () => { if (wWriter) wWriter.animateCharacter({ onComplete: () => mountH2Writer(w, chars, reps) }); });
    $id('h2w-reset').addEventListener('click', () => mountH2Writer(w, chars, reps));
    $id('h2w-listen').addEventListener('click', () => quickSpeakZh(w.hanzi, false));
    $id('h2w-vmode').addEventListener('click', () => {
      store.voiceMode = store.voiceMode === 'online' ? 'auto' : 'online';
      saveStore();
      renderWritingView();
    });
    $id('h2w-prev').addEventListener('click', () => { if (wWordIdx > 0) { wWordIdx -= 1; wCharIdx = 0; renderWritingView(); } });
    $id('h2w-next').addEventListener('click', () => { if (wWordIdx + 1 < st.words.length) { wWordIdx += 1; wCharIdx = 0; renderWritingView(); } });

    mountH2Writer(w, chars, reps);
  }

  function mountH2Writer(w, chars, reps) {
    const pad = $id('h2w-pad');
    if (!pad || typeof HanziWriter === 'undefined' || !chars[wCharIdx]) return;
    pad.innerHTML = '';
    const showOut = reps < 4;
    const outColor = reps < 2 ? '#C5B0F0' : '#ECE3FC';

    wWriter = HanziWriter.create('h2w-pad', chars[wCharIdx], {
      width: 230, height: 230, padding: 12,
      showOutline: showOut, showCharacter: false,
      strokeColor: '#1E1038', outlineColor: outColor,
      drawingColor: '#FF2E93', drawingWidth: 22,
      showHintAfterMisses: reps < 2 ? 2 : 3,
      highlightOnComplete: true
    });
    wWriter.quiz({
      onComplete: () => {
        if (typeof playSfx === 'function') playSfx('correct');
        if (wCharIdx + 1 < chars.length) {
          wCharIdx += 1;
          setTimeout(renderWritingView, 450);
        } else {
          const prevR = Number(store.writeReps[w.id]) || 0;
          store.writeReps[w.id] = prevR + 1;
          saveStore();
          wCharIdx = 0;
          if (prevR === 5) {
            grantStars(1);
            if (typeof playSfx === 'function') playSfx('win');
            const stEl = $id('h2w-status');
            if (stEl) stEl.textContent = tt().wDoneWord;
          } else {
            const stEl = $id('h2w-status');
            if (stEl) stEl.textContent = tt().wDoneChar;
          }
          setTimeout(renderWritingView, 750);
        }
      }
    });
  }

  // =========================================================================
  // MODULE 2: GIAO TIẾP HSK 2 (120 CÂU — 10 CHỦ ĐỀ)
  // =========================================================================
  function openTalkModal() {
    ensureModal();
    stopAllAudio();
    $id('modal-h2p-main').classList.remove('hidden');
    renderTalkShell();
  }

  function getFilteredTalk() {
    const topics = getH2TalkTopics();
    let base = [];
    if (dtCat === 'all') base = getAllH2Talk();
    else if (dtCat === 'fav') base = getAllH2Talk().filter((s) => !!store.talkFavs[s.id]);
    else {
      const tp = topics.find((t) => t.id === dtCat) || topics[0];
      base = tp ? tp.sentences : [];
    }
    const q = dtQuery.trim();
    if (!q) return base;
    const nq = normSearch(q);
    return base.filter((s) => s.zh.includes(q) || normSearch(s.py).includes(nq) || normSearch(s.vi).includes(nq) || normSearch(s.en).includes(nq));
  }

  function renderTalkShell() {
    $id('h2p-modal-title').textContent = tt().tTitle;
    const body = $id('h2p-modal-body');
    const lang = getLang();
    const topics = getH2TalkTopics();
    const allN = getAllH2Talk().length;
    const favN = Object.keys(store.talkFavs).length;

    const pills = [
      ...topics.map((tp) => `<button class="h2p-pill${dtCat === tp.id ? ' active' : ''}" data-cat="${tp.id}" type="button">${tp.icon} ${esc(tp.title[lang] || tp.title.vi)}</button>`),
      `<button class="h2p-pill${dtCat === 'all' ? ' active' : ''}" data-cat="all" type="button">${tt().tAll(allN)}</button>`,
      `<button class="h2p-pill${dtCat === 'fav' ? ' active' : ''}" data-cat="fav" type="button">${tt().tFav(favN)}</button>`
    ].join('');

    body.innerHTML = `
      <input id="h2t-search" style="width:100%;box-sizing:border-box;padding:9px 12px;border:2px solid #DFCEF7;border-radius:12px;font-size:0.88rem;font-weight:700;margin-bottom:8px;" type="search" placeholder="${esc(tt().tSearchPh)}" value="${esc(dtQuery)}" />
      <div class="h2p-strip" id="h2t-strip">${pills}</div>
      <div class="h2p-grid2">
        <button id="h2t-auto" class="h2p-btn ${dtAuto ? 'stop' : 'primary'}" type="button">${dtAuto ? tt().tAutoOff : tt().tAutoOn}</button>
        <button id="h2t-bi" class="h2p-btn${dtBi ? ' on' : ''}" type="button">${dtBi ? tt().tBiOn : tt().tBiOff}</button>
        <button id="h2t-voice" class="h2p-btn${store.voiceMode === 'online' ? ' on' : ''}" type="button">${store.voiceMode === 'online' ? tt().vOnline : tt().vAuto}</button>
        <button id="h2t-hide" class="h2p-btn${dtHide ? ' on' : ''}" type="button">${dtHide ? tt().tHideOff : tt().tHideOn}</button>
      </div>
      <div id="h2t-list"></div>
    `;

    $id('h2t-search').addEventListener('input', (e) => { dtQuery = e.target.value; renderTalkList(); });
    body.querySelectorAll('#h2t-strip button').forEach((b) => b.addEventListener('click', () => {
      stopAllAudio(); dtCat = b.dataset.cat; renderTalkShell();
    }));
    $id('h2t-auto').addEventListener('click', () => {
      if (dtAuto) { stopAllAudio(); renderTalkShell(); }
      else startTalkAutoPlay();
    });
    $id('h2t-bi').addEventListener('click', () => { dtBi = !dtBi; renderTalkShell(); });
    $id('h2t-voice').addEventListener('click', () => {
      store.voiceMode = store.voiceMode === 'online' ? 'auto' : 'online';
      saveStore();
      renderTalkShell();
    });
    $id('h2t-hide').addEventListener('click', () => { dtHide = !dtHide; renderTalkShell(); });

    renderTalkList();
  }

  function startTalkAutoPlay() {
    const list = getFilteredTalk();
    if (!list.length) return;
    unlockIOSAudio();
    stopAllAudio();
    dtAuto = true;
    const tok = ++playTok;
    const autoBtn = $id('h2t-auto');
    if (autoBtn) { autoBtn.textContent = tt().tAutoOff; autoBtn.className = 'h2p-btn stop'; }
    const lang = getLang();
    let i = 0;

    function step() {
      if (!dtAuto || tok !== playTok || i >= list.length) {
        stopAllAudio();
        renderTalkList();
        const b = $id('h2t-auto');
        if (b) { b.textContent = tt().tAutoOn; b.className = 'h2p-btn primary'; }
        return;
      }
      const s = list[i];
      dtPlayingId = s.id;
      renderTalkList(true);
      speakSmart(s.zh, 'zh-CN', 0.82, tok, () => {
        if (!dtAuto || tok !== playTok) return;
        if (dtBi) {
          activeTimer = setTimeout(() => {
            if (!dtAuto || tok !== playTok) return;
            speakSmart(lang === 'en' ? s.en : s.vi, lang === 'en' ? 'en-US' : 'vi-VN', 0.94, tok, () => {
              if (!dtAuto || tok !== playTok) return;
              i += 1;
              activeTimer = setTimeout(step, 650);
            });
          }, 300);
        } else {
          i += 1;
          activeTimer = setTimeout(step, 800);
        }
      });
    }
    step();
  }

  function renderTalkList(scrollToPlaying = false) {
    const el = $id('h2t-list');
    if (!el) return;
    const list = getFilteredTalk();
    const lang = getLang();
    el.innerHTML = '';

    if (!list.length) {
      el.innerHTML = `<div style="text-align:center;color:#6B5A8E;font-weight:800;padding:20px;">${tt().tEmpty}</div>`;
      return;
    }

    list.forEach((s) => {
      const ok = !!store.talkSpoken[s.id];
      const fav = !!store.talkFavs[s.id];
      const isRec = activeRecId === s.id;
      const fb = dtFb[s.id];

      const card = document.createElement('div');
      card.className = 'h2p-card' + (ok ? ' mastered' : '') + (dtPlayingId === s.id ? ' playing' : '');
      card.dataset.sid = s.id;
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <div style="flex:1;min-width:0;">
            <div class="h2t-zh" style="font-size:1.2rem;font-weight:900;color:#1E1038;cursor:pointer;">${esc(s.zh)}</div>
            <div class="dt-py${dtHide ? ' h2p-blur' : ''}" style="font-size:0.83rem;font-weight:800;margin-top:2px;">${esc(s.py)}</div>
            <div class="${dtHide ? 'h2p-blur' : ''}" style="font-size:0.86rem;font-weight:800;color:#463269;margin-top:3px;">${esc(lang === 'en' ? s.en : s.vi)}</div>
          </div>
          <button class="h2t-fav" style="border:none;background:transparent;font-size:1.2rem;cursor:pointer;" type="button">${fav ? '⭐' : '☆'}</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;">
          <button class="h2p-act l" type="button">${tt().listen}</button>
          <button class="h2p-act s" type="button">${tt().slow}</button>
          <button class="h2p-act m${isRec ? ' on' : ''}" type="button">${isRec ? tt().listening : tt().speak}</button>
          ${ok ? `<span style="margin-left:auto;font-size:0.72rem;font-weight:900;color:#008A45;background:#DFF8EA;padding:2px 8px;border-radius:999px;">${tt().ok}</span>` : ''}
        </div>
        ${fb ? `<div style="margin-top:6px;font-size:0.79rem;font-weight:800;color:${fb.ok ? '#008A45' : '#C4126B'};">${esc(fb.text)}</div>` : ''}
      `;

      card.querySelector('.h2t-zh').addEventListener('click', () => quickSpeakZh(s.zh, false));
      card.querySelector('.h2p-act.l').addEventListener('click', () => quickSpeakZh(s.zh, false));
      card.querySelector('.h2p-act.s').addEventListener('click', () => quickSpeakZh(s.zh, true));
      card.querySelector('.h2p-act.m').addEventListener('click', () => shadowTalkSentence(s));
      card.querySelector('.h2t-fav').addEventListener('click', () => {
        if (store.talkFavs[s.id]) delete store.talkFavs[s.id]; else store.talkFavs[s.id] = Date.now();
        saveStore();
        renderTalkShell();
      });
      if (dtHide) card.querySelectorAll('.h2p-blur').forEach((x) => x.addEventListener('click', () => x.classList.toggle('h2p-blur')));
      el.appendChild(card);
    });

    if (scrollToPlaying && dtPlayingId) {
      const target = el.querySelector(`[data-sid="${dtPlayingId}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function shadowTalkSentence(s) {
    const same = activeRecId === s.id;
    stopAllAudio();
    if (same) { renderTalkList(); return; }
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) { dtFb[s.id] = { ok: false, text: tt().sNoMic }; renderTalkList(); return; }
    try {
      const rec = new SpeechRec();
      activeRec = rec; activeRecId = s.id;
      rec.lang = 'zh-CN'; rec.interimResults = false; rec.maxAlternatives = 5;
      dtFb[s.id] = null;
      renderTalkList();
      let got = false;
      rec.onresult = (ev) => {
        got = true;
        const trs = [];
        if (ev.results && ev.results[0]) for (let i = 0; i < ev.results[0].length; i++) trs.push(ev.results[0][i].transcript);
        const { score, heard } = scoreSpeech(s.zh, trs);
        if (score >= 80) {
          store.talkSpoken[s.id] = Date.now();
          const ms = Math.floor(Object.keys(store.talkSpoken).length / 5);
          if (ms > store.talkMilestones) { store.talkMilestones = ms; grantStars(2); }
          saveStore();
          dtFb[s.id] = { ok: true, text: tt().sPass(score) };
          if (typeof playSfx === 'function') playSfx('correct');
        } else {
          dtFb[s.id] = { ok: false, text: tt().sRetry(score, heard || '...') };
          if (typeof playSfx === 'function') playSfx('wrong');
        }
        renderTalkList();
      };
      rec.onerror = () => { activeRec = null; activeRecId = null; if (!got) dtFb[s.id] = { ok: false, text: tt().sNoAudio }; renderTalkList(); };
      rec.onend = () => { activeRec = null; activeRecId = null; renderTalkList(); };
      rec.start();
    } catch (e) { activeRecId = null; dtFb[s.id] = { ok: false, text: tt().sNoMic }; renderTalkList(); }
  }

  // =========================================================================
  // MODULE 3: SPEAKING PRACTICE HSK 2 (23 BÀI: 15 TỪ VỰNG + 8 CÂU NGỮ PHÁP)
  // =========================================================================
  function buildSpeakingSets() {
    const wordSets = getH2Stages().map((st) => ({
      id: `h2sp_w${st.order}`,
      kind: 'words',
      label: tt().spWordSet(st.order),
      sub: st.title[getLang()] || st.title.vi,
      items: st.words.map((w) => ({ zh: w.hanzi, py: w.pinyin, mean: getLang() === 'en' ? w.meaning.en : w.meaning.vi, icon: w.icon }))
    }));

    const allTalk = getAllH2Talk();
    const sentSets = [];
    for (let i = 0; i < 8; i++) {
      const slice = allTalk.slice(i * 10, i * 10 + 10);
      if (slice.length) {
        sentSets.push({
          id: `h2sp_s${i + 1}`,
          kind: 'sents',
          label: tt().spSentSet(i + 1),
          sub: slice[0].zh,
          items: slice.map((s) => ({ zh: s.zh, py: s.py, mean: getLang() === 'en' ? s.en : s.vi, icon: '💬' }))
        });
      }
    }
    return { wordSets, sentSets };
  }

  function openSpeakingModal() {
    ensureModal();
    stopAllAudio();
    spCurSet = null;
    $id('modal-h2p-main').classList.remove('hidden');
    renderSpeakingMenu();
  }

  function renderSpeakingMenu() {
    stopAllAudio();
    const { wordSets, sentSets } = buildSpeakingSets();
    const prog = getH2Progress();
    $id('h2p-modal-title').textContent = tt().spTitle;
    const list = spTab === 'words' ? wordSets : sentSets;

    const cards = list.map((s) => {
      const best = Number(store.speakBest[s.id]) || 0;
      const done = best >= 8;
      return `
        <button class="h2p-card${done ? ' mastered' : ''}" data-spid="${s.id}" style="width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;cursor:pointer;" type="button">
          <div>
            <div style="font-size:0.92rem;font-weight:900;color:#1E1038;">${esc(s.label)}</div>
            <div style="font-size:0.78rem;font-weight:700;color:#5A467A;">${esc(s.sub)}</div>
          </div>
          <span style="font-size:0.78rem;font-weight:900;padding:4px 9px;border-radius:999px;background:${done ? '#DFF8EA' : '#EFE4FF'};color:${done ? '#008A45' : '#7B2CBF'};">
            ${done ? '✅ ' : ''}${best}/10
          </span>
        </button>
      `;
    }).join('');

    $id('h2p-modal-body').innerHTML = `
      <div style="font-size:0.8rem;font-weight:800;color:#5A467A;margin-bottom:8px;">${tt().spSub(prog.spDone, prog.spTot)}</div>
      <div class="h2p-grid2">
        <button id="h2sp-tw" class="h2p-btn${spTab === 'words' ? ' primary' : ''}" type="button">${tt().spTabW}</button>
        <button id="h2sp-ts" class="h2p-btn${spTab === 'sents' ? ' primary' : ''}" type="button">${tt().spTabS}</button>
      </div>
      <div>${cards}</div>
    `;

    $id('h2sp-tw').addEventListener('click', () => { spTab = 'words'; renderSpeakingMenu(); });
    $id('h2sp-ts').addEventListener('click', () => { spTab = 'sents'; renderSpeakingMenu(); });
    $id('h2p-modal-body').querySelectorAll('[data-spid]').forEach((b) => b.addEventListener('click', () => {
      const all = [...wordSets, ...sentSets];
      const found = all.find((x) => x.id === b.dataset.spid);
      if (found) startSpeakingSet(found);
    }));
  }

  function startSpeakingSet(setObj) {
    stopAllAudio();
    spCurSet = setObj;
    spItems = setObj.items;
    spIdx = 0;
    spScore = 0;
    renderSpeakingTurn();
  }

  function renderSpeakingTurn() {
    stopAllAudio();
    if (spIdx >= spItems.length) { finishSpeakingSet(); return; }
    spLocked = false;
    const it = spItems[spIdx];

    $id('h2p-modal-title').textContent = `${spCurSet.label} (${spIdx + 1}/${spItems.length})`;
    $id('h2p-modal-body').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <button id="h2sp-back" class="h2p-btn" style="padding:6px 10px;" type="button">${tt().spBackList}</button>
        <span style="font-size:0.86rem;font-weight:900;color:#7B2CBF;">⭐ ${spScore} / 8 để đạt</span>
      </div>
      <div style="text-align:center;background:#F7F2FF;border:2.5px solid #FF2E93;border-radius:18px;padding:16px 12px;margin-bottom:10px;">
        <div style="font-size:2.3rem;">${esc(it.icon)}</div>
        <div style="font-size:1.65rem;font-weight:900;color:#1E1038;margin:4px 0;">${esc(it.zh)}</div>
        <div class="dt-py" style="font-size:0.95rem;font-weight:800;">${esc(it.py)}</div>
        <div style="font-size:0.9rem;font-weight:800;color:#463269;margin-top:4px;">${esc(it.mean)}</div>
        <div style="display:flex;justify-content:center;gap:8px;margin-top:10px;">
          <button id="h2sp-l" class="h2p-act l" type="button">${tt().listen}</button>
          <button id="h2sp-s" class="h2p-act s" type="button">${tt().slow}</button>
        </div>
      </div>
      <button id="h2sp-mic" class="primary-btn full-btn" style="padding:14px;font-size:0.98rem;" type="button">${tt().spTapMic}</button>
      <div id="h2sp-fb" style="text-align:center;font-size:0.86rem;font-weight:900;min-height:24px;margin:9px 0;"></div>
      <button id="h2sp-skip" class="h2p-btn" style="width:100%;" type="button">${tt().spSkip}</button>
    `;

    $id('h2sp-back').addEventListener('click', renderSpeakingMenu);
    $id('h2sp-l').addEventListener('click', () => quickSpeakZh(it.zh, false));
    $id('h2sp-s').addEventListener('click', () => quickSpeakZh(it.zh, true));
    $id('h2sp-skip').addEventListener('click', () => { if (!spLocked) { spLocked = true; spIdx += 1; renderSpeakingTurn(); } });

    const micBtn = $id('h2sp-mic');
    micBtn.addEventListener('click', () => {
      if (spLocked) return;
      if (spMicOn) { stopAllAudio(); micBtn.textContent = tt().spTapMic; return; }
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) { $id('h2sp-fb').textContent = tt().sNoMic; $id('h2sp-fb').style.color = '#C4126B'; return; }
      stopAllAudio();
      try {
        const rec = new SpeechRec();
        activeRec = rec; spMicOn = true;
        rec.lang = 'zh-CN'; rec.interimResults = false; rec.maxAlternatives = 5;
        micBtn.textContent = tt().listening;
        $id('h2sp-fb').textContent = '';
        let got = false;
        rec.onresult = (ev) => {
          got = true;
          const trs = [];
          if (ev.results && ev.results[0]) for (let i = 0; i < ev.results[0].length; i++) trs.push(ev.results[0][i].transcript);
          const { score, heard } = scoreSpeech(it.zh, trs);
          if (score >= 80) {
            spLocked = true;
            spScore += 1;
            if (typeof playSfx === 'function') playSfx('correct');
            $id('h2sp-fb').textContent = tt().sPass(score);
            $id('h2sp-fb').style.color = '#008A45';
            activeTimer = setTimeout(() => { spIdx += 1; renderSpeakingTurn(); }, 950);
          } else {
            if (typeof playSfx === 'function') playSfx('wrong');
            $id('h2sp-fb').textContent = tt().sRetry(score, heard || '...');
            $id('h2sp-fb').style.color = '#C4126B';
          }
        };
        rec.onerror = () => { spMicOn = false; micBtn.textContent = tt().spTapMic; if (!got) { $id('h2sp-fb').textContent = tt().sNoAudio; $id('h2sp-fb').style.color = '#B45309'; } };
        rec.onend = () => { spMicOn = false; activeRec = null; if (!spLocked) micBtn.textContent = tt().spTapMic; };
        rec.start();
      } catch (e) { spMicOn = false; $id('h2sp-fb').textContent = tt().sNoMic; }
    });

    quickSpeakZh(it.zh, false);
  }

  function finishSpeakingSet() {
    stopAllAudio();
    const prev = Number(store.speakBest[spCurSet.id]) || 0;
    const passed = spScore >= 8;
    if (spScore > prev) {
      store.speakBest[spCurSet.id] = spScore;
      saveStore();
    }
    if (passed && prev < 8) {
      grantStars(3);
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    }

    $id('h2p-modal-body').innerHTML = `
      <div style="text-align:center;padding:12px 6px;">
        <div style="font-size:3rem;">${passed ? '🏆' : '💪'}</div>
        <h3 style="margin:6px 0;color:${passed ? '#008A45' : '#C4126B'};">${passed ? tt().spWin : tt().spFail}</h3>
        <div style="font-size:2rem;font-weight:900;color:#1E1038;margin-bottom:12px;">${spScore} / ${spItems.length}</div>
        <div class="h2p-grid2">
          <button id="h2sp-retry" class="h2p-btn primary" type="button">${tt().spRetry}</button>
          <button id="h2sp-list" class="h2p-btn" type="button">${tt().spBackList}</button>
        </div>
      </div>
    `;
    $id('h2sp-retry').addEventListener('click', () => startSpeakingSet(spCurSet));
    $id('h2sp-list').addEventListener('click', renderSpeakingMenu);
  }

  // =========================================================================
  // MODULE 4: PODCAST ÔN TẬP HSK 2 (150 TỪ + CÂU VÍ DỤ NGỮ CẢNH)
  // =========================================================================
  function getPodPlaylist() {
    const all = getAllH2Words();
    return podStage === 0 ? all : all.filter((w) => w._stage === podStage);
  }

  function openPodcastModal() {
    ensureModal();
    stopAllAudio();
    $id('modal-h2p-main').classList.remove('hidden');
    renderPodcastView();
  }

  function renderPodcastView() {
    const list = getPodPlaylist();
    if (!list.length) return;
    if (podIdx >= list.length) podIdx = 0;
    const w = list[podIdx];
    const lang = getLang();
    const prog = getH2Progress();

    $id('h2p-modal-title').textContent = tt().pTitle;
    const stageOpts = `<option value="0">${tt().pAll}</option>` +
      getH2Stages().map((s) => `<option value="${s.order}" ${podStage === s.order ? 'selected' : ''}>${tt().wStage(s.order)}: ${esc(s.title[lang] || s.title.vi)}</option>`).join('');

    $id('h2p-modal-body').innerHTML = `
      <div style="font-size:0.78rem;font-weight:800;color:#5A467A;margin-bottom:6px;">${tt().pSub(prog.pDone, prog.pTot)}</div>
      <select id="h2pod-sel" style="width:100%;padding:9px 10px;border:2px solid #DFCEF7;border-radius:12px;font-weight:800;font-size:0.86rem;margin-bottom:9px;">${stageOpts}</select>

      <div class="h2p-pod-stage">
        <div style="font-size:0.76rem;font-weight:900;color:#00F0FF;margin-bottom:4px;">#${podIdx + 1} / ${list.length} • ${tt().wStage(w._stage)}</div>
        <div style="font-size:2.7rem;font-weight:900;line-height:1.15;">${esc(w.hanzi)}</div>
        <div style="font-size:1.1rem;font-weight:800;color:#FF77C8;margin-top:3px;">${esc(w.pinyin)}</div>
        <div style="font-size:1rem;font-weight:800;color:#FFF;margin-top:4px;">${esc(lang === 'en' ? w.meaning.en : w.meaning.vi)}</div>
        <div style="margin-top:10px;padding-top:10px;border-top:1px dashed rgba(255,255,255,0.22);">
          <div style="font-size:1rem;font-weight:900;color:#FFD166;">${esc(w.ex.zh)}</div>
          <div style="font-size:0.78rem;font-weight:700;color:#D8C5F5;margin-top:2px;">${esc(lang === 'en' ? w.ex.en : w.ex.vi)}</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:7px;margin-bottom:8px;">
        <button id="h2pod-prev" class="h2p-btn" type="button">${tt().pPrev}</button>
        <button id="h2pod-play" class="h2p-btn ${podPlaying ? 'stop' : 'primary'}" type="button">${podPlaying ? tt().pPause : tt().pPlay}</button>
        <button id="h2pod-next" class="h2p-btn" type="button">${tt().pNext}</button>
      </div>

      <div class="h2p-grid2">
        <button id="h2pod-ex" class="h2p-btn${podWithEx ? ' on' : ''}" type="button">${podWithEx ? tt().pExOn : tt().pExOff}</button>
        <button id="h2pod-loop" class="h2p-btn${podLoop ? ' on' : ''}" type="button">${podLoop ? tt().pLoopOn : tt().pLoopOff}</button>
        <button id="h2pod-spd" class="h2p-btn" type="button">⚡ ${podSpeed === 0.7 ? '0.75x' : podSpeed === 1.0 ? '1.0x' : '0.85x'}</button>
        <button id="h2pod-voice" class="h2p-btn${store.voiceMode === 'online' ? ' on' : ''}" type="button">${store.voiceMode === 'online' ? tt().vOnline : tt().vAuto}</button>
      </div>
    `;

    $id('h2pod-sel').addEventListener('change', (e) => { stopAllAudio(); podStage = Number(e.target.value); podIdx = 0; renderPodcastView(); });
    $id('h2pod-prev').addEventListener('click', () => {
      const was = podPlaying; stopAllAudio();
      podIdx = (podIdx - 1 + list.length) % list.length;
      if (was) startPodcastLoop(); else renderPodcastView();
    });
    $id('h2pod-next').addEventListener('click', () => {
      const was = podPlaying; stopAllAudio();
      podIdx = (podIdx + 1) % list.length;
      if (was) startPodcastLoop(); else renderPodcastView();
    });
    $id('h2pod-play').addEventListener('click', () => {
      if (podPlaying) { stopAllAudio(); renderPodcastView(); }
      else startPodcastLoop();
    });
    $id('h2pod-ex').addEventListener('click', () => { podWithEx = !podWithEx; renderPodcastView(); });
    $id('h2pod-loop').addEventListener('click', () => { podLoop = !podLoop; renderPodcastView(); });
    $id('h2pod-spd').addEventListener('click', () => { podSpeed = podSpeed === 0.85 ? 0.7 : (podSpeed === 0.7 ? 1.0 : 0.85); renderPodcastView(); });
    $id('h2pod-voice').addEventListener('click', () => { store.voiceMode = store.voiceMode === 'online' ? 'auto' : 'online'; saveStore(); renderPodcastView(); });
  }

  function startPodcastLoop() {
    const list = getPodPlaylist();
    if (!list.length) return;
    unlockIOSAudio();
    stopAllAudio();
    podPlaying = true;
    const tok = ++playTok;
    const lang = getLang();

    function playItem() {
      if (!podPlaying || tok !== playTok) return;
      const w = list[podIdx];
      if (!store.podListened[w.id]) {
        store.podListened[w.id] = Date.now();
        saveStore();
      }
      renderPodcastView();

      const afterItem = () => {
        if (!podPlaying || tok !== playTok) return;
        if (podIdx + 1 < list.length) {
          podIdx += 1;
          activeTimer = setTimeout(playItem, 700);
        } else if (podLoop) {
          podIdx = 0;
          activeTimer = setTimeout(playItem, 900);
        } else {
          stopAllAudio();
          renderPodcastView();
        }
      };

      speakSmart(w.hanzi, 'zh-CN', podSpeed, tok, () => {
        if (!podPlaying || tok !== playTok) return;
        activeTimer = setTimeout(() => {
          speakSmart(lang === 'en' ? w.meaning.en : w.meaning.vi, lang === 'en' ? 'en-US' : 'vi-VN', 0.94, tok, () => {
            if (!podPlaying || tok !== playTok) return;
            if (podWithEx && w.ex) {
              activeTimer = setTimeout(() => {
                speakSmart(w.ex.zh, 'zh-CN', podSpeed, tok, () => {
                  if (!podPlaying || tok !== playTok) return;
                  activeTimer = setTimeout(() => {
                    speakSmart(lang === 'en' ? w.ex.en : w.ex.vi, lang === 'en' ? 'en-US' : 'vi-VN', 0.94, tok, afterItem);
                  }, 280);
                });
              }, 350);
            } else {
              afterItem();
            }
          });
        }, 280);
      });
    }
    playItem();
  }

  // ===== CẦU NỐI CHO FILE THỨ 3 (hsk2_exam_review.js) =====
  window.HSK2_PRACTICE = {
    speakSmart,
    quickSpeakZh,
    stopAllAudio,
    unlockIOSAudio,
    nextPlayTok: () => ++playTok,
    getPlayTok: () => playTok,
    scoreSpeech,
    grantStars,
    getH2Progress,
    refreshHub: renderHub,
    getVoiceMode: () => store.voiceMode,
    toggleVoiceMode: () => { store.voiceMode = store.voiceMode === 'online' ? 'auto' : 'online'; saveStore(); return store.voiceMode; },
    registerExamModule: (obj) => { examBridge = { ...examBridge, ...obj }; }
  };

  function initH2Practice() {
    injectStyles();
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensureHub() || tries > 50) clearInterval(timer);
    }, 180);

    const langBtn = $id('btn-lang');
    if (langBtn) langBtn.addEventListener('click', () => setTimeout(renderHub, 40));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initH2Practice);
  else initH2Practice();
})();
