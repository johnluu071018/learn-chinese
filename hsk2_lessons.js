// ===== LEARN CHINESE HSK 2 - UPDATE 3.0 (15 STAGES + UPGRADED FLASHCARDS + HARDER HSK 2 QUIZ) =====
(function () {
  const HSK2_KEY = 'hsk2_kids_lessons_v1';
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  const PASS_SCORE = 7; // Yêu cầu 7/8 câu (87.5%) để mở màn HSK 2 tiếp theo

  const H2_TEXT = {
    vi: {
      heroTitle: '🌟 HSK 2 — 15 Màn Sơ Trung Cấp',
      heroSub: (done, words) => `Đã vượt qua ${done}/15 màn • Đã học ${words}/150 từ HSK 2 • Đề mở màn nâng cao (8 câu, cần ≥ 7/8)`,
      backHsk1: '⬅️ Quay lại HSK 1',
      stagePrefix: 'HSK 2 — Màn',
      stageDone: '✅ Đã vượt qua',
      stageUnlocked: '🔓 Đang mở',
      stageLocked: '🔒 Chưa mở',
      stageWords: (n) => `${n}/10 từ`,
      btnStudy: '📖 Học thẻ',
      btnQuiz: '🔥 Thi mở màn (8 câu)',
      studyTitle: (n) => `📖 HSK 2 — Màn ${n}`,
      cardPos: (cur, tot) => `Thẻ ${cur} / ${tot}`,
      btnListen: '🔊 Nghe từ',
      btnSlow: '🐢 Chậm',
      btnTrace: '✍️ Tập tô nét',
      exLabel: '💬 Câu ví dụ ngữ cảnh HSK 2:',
      btnListenEx: '🔊 Nghe câu',
      btnVoiceAuto: '🔊 Giọng: Tự động',
      btnVoiceOnline: '🌐 Giọng: Online',
      btnPrev: '◀️ Trước',
      btnNext: 'Tiếp ▶️',
      btnStartHardQuiz: '🔥 Vào Bài Thi Nâng Cao (8 câu)',
      quizTitle: (n) => `🔥 Kiểm Tra Nâng Cao — Màn ${n}`,
      qTagReadHard: '📖 Đọc Chữ Hán Trần (Ẩn Pinyin)',
      qTagToneTrap: '🎵 Bẫy Thanh Điệu Pinyin',
      qTagCloze: '🧩 Điền Từ Ngữ Cảnh HSK 2',
      qTagListenSent: '🎧 Nghe Hiểu Nguyên Câu',
      qTagScramble: '✍️ Sắp Xếp Câu Ngữ Pháp',
      qTagSpeak: '🎙️ Phản Xạ Nói Không Nhìn Chữ',
      pReadHard: 'Không có Pinyin & không phát âm — Chữ Hán dưới đây nghĩa là gì?',
      pToneTrap: 'Chọn chính xác Pinyin và DẤU THANH cho chữ Hán sau (cẩn thận bẫy thanh điệu!):',
      pCloze: 'Đọc câu ngữ cảnh HSK 2 (ẩn Pinyin) và chọn từ đúng điền vào chỗ trống (____):',
      pListenSent: 'Nghe nguyên câu tiếng Trung HSK 2 (ẩn chữ) và chọn nghĩa chính xác:',
      pScramble: 'Sắp xếp các mảnh chữ Hán bên dưới thành câu HSK 2 đúng ngữ pháp:',
      pSpeak: 'Chỉ nhìn nghĩa — Hãy đọc ngay từ HSK 2 này bằng tiếng Trung (đạt ≥ 80%):',
      btnMicIdle: '🎙️ Bấm để nói tiếng Trung',
      btnMicOn: '🔴 Đang lắng nghe...',
      btnSwitchHard: '🔄 Đổi sang câu điền từ khó',
      btnSkip: '⏭️ Bỏ qua câu này',
      sPass: (p) => `🎉 Quá chuẩn! Đạt ${p}%!`,
      sRetry: (p, h) => `💡 Đạt ${p}% (cần ≥ 80%). Máy nghe: "${h}". Đọc rõ thanh điệu hơn nhé!`,
      sNoSpeech: '🤔 Chưa nghe rõ giọng, bấm Micro thử lại nhé!',
      sNoMic: '⚠️ Trình duyệt này không hỗ trợ Micro. Bấm nút bên dưới đổi sang câu điền từ khó!',
      scHint: 'Chạm từng mảnh bên dưới theo đúng thứ tự ngữ pháp...',
      scClear: '🔄 Xếp lại',
      scCheck: '✅ Kiểm tra câu',
      okMsg: '🎉 Chính xác! +1 điểm!',
      errMsg: (ans) => `💡 Chưa đúng! Đáp án chuẩn: ${ans}`,
      resWinTitle: '🏆 XUẤT SẮC! VƯỢT QUA MÀN HSK 2!',
      resWinSub: (next) => next <= 15 ? `Đã mở khóa HSK 2 — Màn ${next} & thưởng +4 ⭐!` : '🎉 Bạn đã hoàn thành toàn bộ 15 Màn HSK 2 (+4 ⭐)!',
      resFailTitle: '💪 CHƯA ĐẠT MỐC NÂNG CAO (CẦN ≥ 7/8)!',
      resFailSub: 'HSK 2 đòi hỏi nắm chắc chữ Hán trần và ngữ cảnh. Hãy xem lại câu sai rồi thử lại nhé!',
      resRetry: '🔄 Thi lại màn này',
      resReviewCards: '📖 Học lại thẻ',
      resBackMap: '📋 Về 15 Màn HSK 2',
      missedHdr: 'Các câu làm sai (bấm 🔊 để nghe lại):',
      perfectTxt: '🌟 Tuyệt đối 8/8! Nắm cực chắc bài này!',
      traceTitle: (hz) => `✍️ Tập tô: ${hz}`,
      traceDemo: '👀 Xem nét',
      traceReset: '🔄 Tô lại',
      traceHint: 'Tô theo đúng thứ tự nét chữ Hán!',
      traceDone: '🎉 Tuyệt vời! Viết đúng chuẩn nét!',
      hsk3GateTitle: '🔒 Cổng Lên Cấp Độ HSK 3',
      hsk3GateSub: 'Hoàn thành 15 Màn học & 6 mục Practice của HSK 2 (đang mở ở Update 3.1) để lên HSK 3.'
    },
    en: {
      heroTitle: '🌟 HSK 2 — 15 Elementary Stages',
      heroSub: (done, words) => `Passed ${done}/15 stages • Studied ${words}/150 HSK 2 words • Harder Quiz (8 Qs, need ≥ 7/8)`,
      backHsk1: '⬅️ Back to HSK 1',
      stagePrefix: 'HSK 2 — Stage',
      stageDone: '✅ Passed',
      stageUnlocked: '🔓 Unlocked',
      stageLocked: '🔒 Locked',
      stageWords: (n) => `${n}/10 words`,
      btnStudy: '📖 Study',
      btnQuiz: '🔥 Hard Quiz (8 Qs)',
      studyTitle: (n) => `📖 HSK 2 — Stage ${n}`,
      cardPos: (cur, tot) => `Card ${cur} / ${tot}`,
      btnListen: '🔊 Listen',
      btnSlow: '🐢 Slow',
      btnTrace: '✍️ Trace',
      exLabel: '💬 HSK 2 Context Sentence:',
      btnListenEx: '🔊 Play Sentence',
      btnVoiceAuto: '🔊 ZH: Auto',
      btnVoiceOnline: '🌐 ZH: Online',
      btnPrev: '◀️ Prev',
      btnNext: 'Next ▶️',
      btnStartHardQuiz: '🔥 Start Harder Stage Quiz (8 Qs)',
      quizTitle: (n) => `🔥 Harder Quiz — Stage ${n}`,
      qTagReadHard: '📖 Bare Hanzi Reading (No Pinyin)',
      qTagToneTrap: '🎵 Pinyin Tone Trap',
      qTagCloze: '🧩 HSK 2 Context Cloze',
      qTagListenSent: '🎧 Full Sentence Listening',
      qTagScramble: '✍️ Grammar Sentence Builder',
      qTagSpeak: '🎙️ Blind Speaking Reflex',
      pReadHard: 'No Pinyin & no audio — What does this Hanzi mean?',
      pToneTrap: 'Pick the EXACT Pinyin and TONE marks (watch out for tone traps!):',
      pCloze: 'Read this HSK 2 sentence (no Pinyin) and pick the word that fits (____):',
      pListenSent: 'Listen to the full HSK 2 sentence (no text) and pick the right meaning:',
      pScramble: 'Arrange the Chinese chunks in correct grammar order:',
      pSpeak: 'Look at the meaning only — Say this HSK 2 word in Chinese (≥ 80%):',
      btnMicIdle: '🎙️ Tap to Speak Chinese',
      btnMicOn: '🔴 Listening...',
      btnSwitchHard: '🔄 Switch to Hard Cloze Q',
      btnSkip: '⏭️ Skip Question',
      sPass: (p) => `🎉 Spot on! ${p}% accurate!`,
      sRetry: (p, h) => `💡 ${p}% (need ≥ 80%). Heard: "${h}". Pronounce tones clearly!`,
      sNoSpeech: '🤔 Could not hear clearly, tap Mic to try again!',
      sNoMic: '⚠️ Speech recognition unavailable here. Switch to a hard cloze question below!',
      scHint: 'Tap chunks below in the right grammar order...',
      scClear: '🔄 Clear',
      scCheck: '✅ Check Sentence',
      okMsg: '🎉 Correct! +1 point!',
      errMsg: (ans) => `💡 Not quite! Correct answer: ${ans}`,
      resWinTitle: '🏆 AWESOME! HSK 2 STAGE PASSED!',
      resWinSub: (next) => next <= 15 ? `Unlocked HSK 2 — Stage ${next} & earned +4 ⭐!` : '🎉 You conquered all 15 HSK 2 Stages (+4 ⭐)!',
      resFailTitle: '💪 NOT PASSED YET (NEED ≥ 7/8)!',
      resFailSub: 'HSK 2 tests bare Hanzi reading and real context. Review your mistakes and try again!',
      resRetry: '🔄 Retake Quiz',
      resReviewCards: '📖 Review Cards',
      resBackMap: '📋 15 HSK 2 Stages',
      missedHdr: 'Missed questions (tap 🔊 to listen):',
      perfectTxt: '🌟 Perfect 8/8! Solid mastery!',
      traceTitle: (hz) => `✍️ Trace: ${hz}`,
      traceDemo: '👀 Demo',
      traceReset: '🔄 Reset',
      traceHint: 'Trace strokes in the correct order!',
      traceDone: '🎉 Awesome! Accurate strokes!',
      hsk3GateTitle: '🔒 HSK 3 Level Gate',
      hsk3GateSub: 'Finish all 15 HSK 2 Stages & 6 HSK 2 Practice modules (Update 3.1) to unlock HSK 3.'
    }
  };

  const TONE_MAP = {
    a: ['ā', 'á', 'ǎ', 'à'],
    e: ['ē', 'é', 'ě', 'è'],
    i: ['ī', 'í', 'ǐ', 'ì'],
    o: ['ō', 'ó', 'ǒ', 'ò'],
    u: ['ū', 'ú', 'ǔ', 'ù'],
    v: ['ǖ', 'ǘ', 'ǚ', 'ǜ']
  };
  const CHAR_TO_BASE = {};
  Object.keys(TONE_MAP).forEach((base) => {
    TONE_MAP[base].forEach((ch, idx) => { CHAR_TO_BASE[ch] = { base, tone: idx }; });
  });

  const HOMOPHONES = ['他她它', '的得地', '做坐', '在再', '么吗', '两俩', '那哪'];
  const DIGITS_ZH = { '0': '零', '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六', '7': '七', '8': '八', '9': '九' };

  let h2Store = loadH2Store();
  let activeStageOrder = 1;
  let cardIdx = 0;

  // Quiz state
  let quizQs = [];
  let qIdx = 0;
  let qScore = 0;
  let qMissed = [];
  let qLocked = false;
  let qSpeakFails = 0;
  let qScramblePlaced = [];
  let activeRec = null;
  let micOn = false;
  let nextTimer = null;

  // Audio 2-layer engine (iOS safe)
  let h2Audio = null;
  let playTok = 0;
  let cachedVoices = [];

  // Trace modal
  let traceWriter = null;
  let traceChars = [];
  let traceIdx = 0;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }
  function t() {
    return H2_TEXT[getLang()] || H2_TEXT.vi;
  }
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function loadH2Store() {
    try {
      const raw = localStorage.getItem(HSK2_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          unlocked: Array.isArray(p.unlocked) && p.unlocked.length ? p.unlocked : [1],
          progress: p.progress && typeof p.progress === 'object' ? p.progress : {},
          mistakes: p.mistakes && typeof p.mistakes === 'object' ? p.mistakes : {},
          voiceMode: p.voiceMode === 'online' ? 'online' : 'auto'
        };
      }
    } catch (e) {}
    return { unlocked: [1], progress: {}, mistakes: {}, voiceMode: 'auto' };
  }
  function saveH2Store() {
    localStorage.setItem(HSK2_KEY, JSON.stringify(h2Store));
  }

  function getAllH2Stages() {
    return Array.isArray(window.HSK2_ISLANDS) ? window.HSK2_ISLANDS : [];
  }
  function getAllH2Words() {
    const out = [];
    getAllH2Stages().forEach((st) => st.words.forEach((w) => out.push(w)));
    return out;
  }
  function getStageProgress(order) {
    if (!h2Store.progress[order]) {
      h2Store.progress[order] = { learnedIds: [], completed: false, bestScore: 0 };
    }
    return h2Store.progress[order];
  }

  // ===== ÂM THANH 2 LỚP CHUẨN IOS =====
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return [];
    try {
      const v = window.speechSynthesis.getVoices();
      if (v && v.length) cachedVoices = v;
    } catch (e) {}
    return cachedVoices;
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', refreshVoices); } catch (e) {}
  }
  function pickZhVoice() {
    const list = refreshVoices();
    return (
      list.find((v) => /zh[-_](cn|hans)/i.test(v.lang) && /tingting|yu-?shu|li-?mu/i.test(v.name)) ||
      list.find((v) => /zh[-_](cn|hans)/i.test(v.lang)) ||
      list.find((v) => /^zh/i.test(v.lang)) ||
      list.find((v) => /chinese|mandarin|tingting/i.test(v.name)) ||
      null
    );
  }
  function ensureAudioEl() {
    if (!h2Audio) {
      h2Audio = new Audio();
      h2Audio.preload = 'auto';
      h2Audio.setAttribute('playsinline', '');
    }
    return h2Audio;
  }
  function unlockIOSAudio() {
    try {
      const a = ensureAudioEl();
      if (!a.__unlocked) {
        a.src = SILENT_WAV;
        const p = a.play();
        if (p && p.then) p.then(() => { a.pause(); a.__unlocked = true; }).catch(() => {});
        else a.__unlocked = true;
      }
    } catch (e) {}
  }
  function stopAudio() {
    playTok += 1;
    if (h2Audio) { try { h2Audio.pause(); h2Audio.onended = null; h2Audio.onerror = null; } catch (e) {} }
    if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
  }
  function playOnlineZh(text, slow, tok, cb) {
    if (tok !== playTok) return;
    const a = ensureAudioEl();
    let done = false;
    const fin = (ok) => { if (done) return; done = true; a.onended = null; a.onerror = null; if (tok === playTok && cb) cb(ok); };
    try {
      a.pause();
      a.onended = () => fin(true);
      a.onerror = () => fin(false);
      a.src = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&le=zh`;
      a.playbackRate = slow ? 0.72 : 1.0;
      const p = a.play();
      if (p && p.catch) p.catch(() => fin(false));
    } catch (e) { fin(false); }
  }
  function speakNativeZh(text, slow, tok, cb) {
    if (tok !== playTok || !('speechSynthesis' in window)) { if (cb) cb(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    const v = pickZhVoice();
    if (v) { u.voice = v; u.lang = v.lang || 'zh-CN'; } else u.lang = 'zh-CN';
    u.rate = slow ? 0.56 : 0.85;
    const st = Date.now();
    let done = false;
    const fin = (ok) => { if (done) return; done = true; if (tok === playTok && cb) cb(ok); };
    u.onend = () => fin(Date.now() - st >= 120);
    u.onerror = () => fin(false);
    window.speechSynthesis.speak(u);
  }
  function speakZhH2(text, slow = false) {
    if (!text) return;
    unlockIOSAudio();
    stopAudio();
    const tok = ++playTok;
    if (h2Store.voiceMode === 'online' || !pickZhVoice()) {
      playOnlineZh(text, slow, tok, (ok) => { if (!ok) speakNativeZh(text, slow, tok); });
    } else {
      speakNativeZh(text, slow, tok, (ok) => { if (!ok) playOnlineZh(text, slow, tok); });
    }
  }

  // ===== TẠO BẪY THANH ĐIỆU PINYIN & MẢNH GHÉP CÂU =====
  function generateToneTraps(pinyinStr) {
    const nfc = String(pinyinStr || '').normalize('NFC');
    const chars = Array.from(nfc);
    const tonePos = [];
    chars.forEach((ch, idx) => {
      if (CHAR_TO_BASE[ch]) tonePos.push(idx);
    });
    if (!tonePos.length) return [];

    const variants = new Set();
    const targetIdx = tonePos[0];
    const info = CHAR_TO_BASE[chars[targetIdx]];
    TONE_MAP[info.base].forEach((altCh, altTone) => {
      if (altTone !== info.tone) {
        const copy = [...chars];
        copy[targetIdx] = altCh;
        variants.add(copy.join(''));
      }
    });
    if (tonePos.length > 1) {
      const idx2 = tonePos[1];
      const info2 = CHAR_TO_BASE[chars[idx2]];
      TONE_MAP[info2.base].forEach((altCh, altTone) => {
        if (altTone !== info2.tone) {
          const copy = [...chars];
          copy[idx2] = altCh;
          variants.add(copy.join(''));
        }
      });
    }
    return shuffle([...variants]).slice(0, 3);
  }

  function chunkH2Sentence(zh, targetWord) {
    const clean = String(zh || '').replace(/[。！？，、,.!?]/g, '').trim();
    const chunks = [];
    let i = 0;
    while (i < clean.length) {
      if (targetWord && clean.startsWith(targetWord, i)) {
        chunks.push(targetWord);
        i += targetWord.length;
      } else {
        const take = (clean.length - i >= 4) ? 2 : 1;
        // Không cắt ngang targetWord
        if (targetWord && take === 2 && clean.startsWith(targetWord, i + 1)) {
          chunks.push(clean[i]);
          i += 1;
        } else {
          chunks.push(clean.slice(i, i + take));
          i += take;
        }
      }
    }
    while (chunks.length > 6) {
      let best = 0, minL = 99;
      for (let k = 0; k < chunks.length - 1; k++) {
        if (chunks[k].length + chunks[k + 1].length < minL) {
          minL = chunks[k].length + chunks[k + 1].length;
          best = k;
        }
      }
      chunks.splice(best, 2, chunks[best] + chunks[best + 1]);
    }
    return { answer: clean, chunks };
  }

  // ===== CHẤM ĐIỂM GIỌNG NÓI =====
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
  function scoreSpeech(targetHanzi, list) {
    const ta = Array.from(cleanZh(targetHanzi));
    if (!ta.length) return { score: 0, heard: '' };
    let best = 0, bestH = '';
    list.forEach((raw) => {
      const ha = Array.from(cleanZh(raw));
      if (!ha.length) return;
      if (!bestH) bestH = raw;
      const dp = Array.from({ length: ta.length + 1 }, () => new Array(ha.length + 1).fill(0));
      for (let i = 0; i <= ta.length; i++) dp[i][0] = i;
      for (let j = 0; j <= ha.length; j++) dp[0][j] = j;
      for (let i = 1; i <= ta.length; i++) {
        for (let j = 1; j <= ha.length; j++) {
          const c = sameChar(ta[i - 1], ha[j - 1]) ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + c);
        }
      }
      const maxL = Math.max(ta.length, ha.length);
      let pct = Math.round(((maxL - dp[ta.length][ha.length]) / maxL) * 100);
      if (ha.length > ta.length) {
        for (let s = 0; s <= ha.length - ta.length; s++) {
          let ok = true;
          for (let k = 0; k < ta.length; k++) if (!sameChar(ta[k], ha[s + k])) { ok = false; break; }
          if (ok) { pct = Math.max(pct, 90); break; }
        }
      }
      if (pct > best) { best = pct; bestH = raw; }
    });
    return { score: Math.min(100, Math.max(0, best)), heard: bestH };
  }

  // ===== TẠO 8 CÂU HỎI NÂNG CAO CHO MỖI MÀN HSK 2 =====
  function buildHardQuizForStage(stage) {
    const allWords = getAllH2Words();
    const stWords = shuffle(stage.words);
    const qs = [];

    const makeDist = (target, count = 3) => {
      const sameStage = stage.words.filter((w) => w.id !== target.id);
      const others = allWords.filter((w) => w.id !== target.id && !sameStage.some((s) => s.id === w.id));
      const pool = shuffle(sameStage).concat(shuffle(others));
      return pool.slice(0, count);
    };

    // Q1 & Q2: Đọc chữ Hán trần (ẩn Pinyin, không âm thanh)
    [stWords[0], stWords[1]].forEach((w) => {
      qs.push({ type: 'READ_HARD', word: w, opts: shuffle([w, ...makeDist(w, 3)]) });
    });

    // Q3: Bẫy thanh điệu Pinyin
    const wTone = stWords[2];
    let traps = generateToneTraps(wTone.pinyin);
    if (traps.length < 3) {
      const extra = makeDist(wTone, 3).map((x) => x.pinyin).filter((p) => p !== wTone.pinyin && !traps.includes(p));
      traps = traps.concat(extra).slice(0, 3);
    }
    qs.push({
      type: 'TONE_TRAP',
      word: wTone,
      opts: shuffle([wTone.pinyin, ...traps])
    });

    // Q4 & Q5: Điền từ ngữ cảnh câu HSK 2 (ẩn Pinyin)
    const clozeCandidates = stWords.slice(3).filter((w) => w.ex && w.ex.zh.includes(w.hanzi));
    const chosenCloze = clozeCandidates.slice(0, 2);
    chosenCloze.forEach((w) => {
      qs.push({
        type: 'CLOZE',
        word: w,
        blanked: w.ex.zh.replace(w.hanzi, ' ____ '),
        opts: shuffle([w, ...makeDist(w, 3)])
      });
    });

    // Q6: Nghe hiểu nguyên câu ví dụ HSK 2 (ẩn chữ Hán & Pinyin)
    const wListen = stWords[5] || stWords[0];
    qs.push({
      type: 'LISTEN_SENT',
      word: wListen,
      opts: shuffle([wListen, ...makeDist(wListen, 3)])
    });

    // Q7: Sắp xếp câu ngữ pháp HSK 2
    const wScram = stWords[6] || stWords[1];
    const { answer, chunks } = chunkH2Sentence(wScram.ex.zh, wScram.hanzi);
    let shufChunks = shuffle(chunks);
    if (shufChunks.join('') === answer && chunks.length > 1) {
      shufChunks = [shufChunks[shufChunks.length - 1], ...shufChunks.slice(0, -1)];
    }
    qs.push({
      type: 'SCRAMBLE',
      word: wScram,
      answerStr: answer,
      tiles: shufChunks.map((txt, tid) => ({ tid, txt }))
    });

    // Q8: Phản xạ nói không nhìn chữ (có dự phòng Cloze)
    const wSpeak = stWords[7] || stWords[2];
    qs.push({
      type: 'SPEAK',
      word: wSpeak,
      fallbackCloze: {
        type: 'CLOZE',
        word: wSpeak,
        blanked: wSpeak.ex.zh.includes(wSpeak.hanzi) ? wSpeak.ex.zh.replace(wSpeak.hanzi, ' ____ ') : `____ (${wSpeak.ex.zh})`,
        opts: shuffle([wSpeak, ...makeDist(wSpeak, 3)])
      }
    });

    // Đảm bảo luôn đủ đúng 8 câu nếu cloze ít hơn 2
    while (qs.length < 8) {
      const extraW = stWords[qs.length % stWords.length];
      qs.push({ type: 'READ_HARD', word: extraW, opts: shuffle([extraW, ...makeDist(extraW, 3)]) });
    }

    return qs.slice(0, 8);
  }

  // ===== CHÈN CSS =====
  function injectH2Styles() {
    if ($id('update-3-0-h2-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-3-0-h2-styles';
    style.textContent = `
      /* Thay thế hoàn toàn khung chờ HSK 2 của level_gate.js bằng 15 Màn HSK 2 thật */
      #lg-hsk2-lessons-panel { display: none !important; }
      #hsk2-lessons-real { display: none !important; }
      #view-map.lg-level-2.nav-tab-lessons #hsk2-lessons-real {
        display: block !important;
      }

      .h2-hero {
        background: linear-gradient(145deg, rgba(0, 128, 96, 0.94), rgba(26, 12, 66, 0.98));
        border: 2.5px solid #00E676;
        border-radius: 22px;
        padding: 15px 14px;
        color: #FFFFFF;
        margin-bottom: 14px;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.3);
      }
      .h2-hero-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .h2-hero h2 { margin: 0; font-size: 1.04rem; color: #00E676; }
      .h2-back1-btn {
        border: 1.5px solid rgba(255,255,255,0.3);
        background: rgba(255,255,255,0.12);
        color: #FFFFFF;
        font-size: 0.74rem;
        font-weight: 800;
        padding: 6px 10px;
        border-radius: 10px;
        cursor: pointer;
        white-space: nowrap;
      }
      .h2-hero p { margin: 0; font-size: 0.8rem; font-weight: 700; color: #D9FBE8; line-height: 1.4; }

      .h2-stage-list {
        display: flex;
        flex-direction: column;
        gap: 11px;
        margin-bottom: 16px;
      }
      .h2-stage-card {
        background: linear-gradient(145deg, rgba(38, 16, 78, 0.95), rgba(20, 8, 48, 0.97));
        border: 2px solid rgba(0, 240, 255, 0.45);
        border-radius: 20px;
        padding: 13px 13px;
        color: #FFFFFF;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
      }
      .h2-stage-card.done { border-color: #00E676; }
      .h2-stage-card.locked { opacity: 0.56; border-color: rgba(255,255,255,0.16); }
      .h2-st-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .h2-st-num {
        font-size: 0.74rem;
        font-weight: 900;
        color: #00F0FF;
        background: rgba(0, 240, 255, 0.14);
        padding: 3px 9px;
        border-radius: 999px;
      }
      .h2-stage-card.done .h2-st-num { color: #00E676; background: rgba(0, 230, 118, 0.18); }
      .h2-st-status { font-size: 0.75rem; font-weight: 900; color: #FFD166; }
      .h2-st-title { font-size: 1rem; font-weight: 900; color: #FFFFFF; margin-bottom: 4px; }
      .h2-st-preview { font-size: 0.78rem; font-weight: 700; color: #CBBCE8; margin-bottom: 10px; line-height: 1.35; }
      .h2-st-actions { display: grid; grid-template-columns: 1fr 1.2fr; gap: 8px; }
      .h2-st-btn {
        border: none;
        border-radius: 13px;
        padding: 10px 8px;
        font-size: 0.84rem;
        font-weight: 900;
        cursor: pointer;
        color: #FFFFFF;
      }
      .h2-st-btn.study { background: linear-gradient(135deg, #00B4D8, #0077B6); }
      .h2-st-btn.quiz { background: linear-gradient(135deg, #FF2E93, #9B5DE5); }
      .h2-st-btn:disabled { background: rgba(255,255,255,0.14); color: #A092BC; cursor: not-allowed; }

      /* Modal Học thẻ & Thi Nâng Cao HSK 2 */
      .h2-modal { z-index: 75; }
      .h2-trace-modal { z-index: 95; }
      .h2-modal-box {
        max-width: 500px;
        max-height: 92vh;
        display: flex;
        flex-direction: column;
      }
      .h2-scroll { overflow-y: auto; flex: 1; padding-right: 2px; }
      .h2-vpill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #008A45;
        background: #E2F8EB;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .h2-card-box {
        background: linear-gradient(160deg, #FFFFFF, #F5EEFF);
        border: 3px solid #00C853;
        border-radius: 22px;
        padding: 16px 13px;
        text-align: center;
        margin-bottom: 11px;
      }
      .h2-hanzi-big { font-size: 3rem; font-weight: 900; color: #1E1038; line-height: 1.15; margin: 4px 0; }
      .h2-py-big { font-size: 1.25rem; font-weight: 900; color: #C4126B; margin-bottom: 5px; }
      .h2-mean-big { font-size: 1.12rem; font-weight: 900; color: #2E1954; }
      .h2-sub-mean { font-size: 0.84rem; font-weight: 700; color: #7A689C; margin-top: 2px; }
      .h2-btn-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; margin: 11px 0 4px; }
      .h2-pill-btn {
        border: none;
        border-radius: 999px;
        padding: 8px 13px;
        font-size: 0.82rem;
        font-weight: 900;
        cursor: pointer;
        color: #FFFFFF;
        background: linear-gradient(135deg, #00B4D8, #0077B6);
      }
      .h2-pill-btn.slow { background: linear-gradient(135deg, #FFB703, #FB8500); color: #2B1200; }
      .h2-pill-btn.trace { background: linear-gradient(135deg, #00C853, #00897B); }
      .h2-pill-btn.voice { background: #EFE4FF; color: #5A467A; }
      .h2-pill-btn.voice.online { background: #7B2CBF; color: #FFFFFF; }

      .h2-ex-box {
        background: #F6F0FF;
        border: 1.5px solid #DFCEF7;
        border-radius: 16px;
        padding: 11px 12px;
        margin-bottom: 11px;
        text-align: left;
      }
      .h2-ex-lbl { font-size: 0.74rem; font-weight: 900; color: #7B2CBF; margin-bottom: 4px; }
      .h2-ex-zh { font-size: 1.12rem; font-weight: 900; color: #1E1038; line-height: 1.35; }
      .h2-ex-py { font-size: 0.82rem; font-weight: 800; margin-top: 3px; }
      .h2-ex-mean { font-size: 0.84rem; font-weight: 700; color: #463269; margin-top: 3px; }

      .h2-nav-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
      .h2-nav-btn {
        border: 2px solid #D8C5F5;
        background: #F8F4FF;
        color: #1E1038;
        font-size: 0.88rem;
        font-weight: 900;
        padding: 11px;
        border-radius: 13px;
        cursor: pointer;
      }
      .h2-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }

      /* Quiz nâng cao */
      .h2-qtag {
        display: inline-block;
        background: linear-gradient(135deg, #FF2E93, #7B2CBF);
        color: #FFFFFF;
        font-size: 0.76rem;
        font-weight: 900;
        padding: 4px 12px;
        border-radius: 999px;
        margin-bottom: 9px;
      }
      .h2-qcard {
        background: linear-gradient(160deg, #FFFFFF, #F6F0FF);
        border: 2.5px solid #FF2E93;
        border-radius: 20px;
        padding: 15px 12px;
        text-align: center;
        margin-bottom: 11px;
      }
      .h2-opts-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
      .h2-opts-list { display: flex; flex-direction: column; gap: 8px; }
      .h2-opt-btn {
        border: 2px solid #DFCEF7;
        background: #FFFFFF;
        color: #1E1038;
        border-radius: 14px;
        padding: 12px 10px;
        font-weight: 800;
        font-size: 0.9rem;
        cursor: pointer;
        text-align: center;
      }
      .h2-opt-btn.correct { background: #DCFFE9 !important; border-color: #00C853 !important; color: #006B34 !important; }
      .h2-opt-btn.wrong { background: #FFE3E8 !important; border-color: #FF4D6D !important; color: #B81437 !important; }
      .h2-sc-drop {
        min-height: 52px;
        background: #F8F4FF;
        border: 2px dashed #9B5DE5;
        border-radius: 14px;
        padding: 8px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 6px;
        margin-bottom: 10px;
      }
      .h2-sc-bank { display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; margin-bottom: 10px; }
      .h2-tile {
        border: 2px solid #D8C5F5;
        background: #FFFFFF;
        color: #1E1038;
        font-size: 1.12rem;
        font-weight: 900;
        padding: 8px 13px;
        border-radius: 12px;
        cursor: pointer;
      }
      .h2-tile.placed { border-color: #FF2E93; background: #FFF0F7; color: #C4126B; }
      .h2-tile.used { opacity: 0.25; pointer-events: none; }
      .h2-fb { text-align: center; font-size: 0.9rem; font-weight: 900; min-height: 24px; margin-top: 9px; line-height: 1.35; }
      .h2-writer-box {
        width: 220px;
        height: 220px;
        margin: 8px auto;
        background: #FFFFFF;
        border: 3px solid #9B5DE5;
        border-radius: 18px;
        overflow: hidden;
        background-image:
          linear-gradient(to right, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%),
          linear-gradient(to bottom, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%);
      }
    `;
    document.head.appendChild(style);
  }

  // ===== RENDER 15 MÀN HSK 2 =====
  function ensureH2Container() {
    const viewMap = $id('view-map');
    if (!viewMap) return false;
    if (!$id('hsk2-lessons-real')) {
      const wrap = document.createElement('div');
      wrap.id = 'hsk2-lessons-real';
      viewMap.appendChild(wrap);
    }
    renderH2StageMap();
    return true;
  }

  function renderH2StageMap() {
    const wrap = $id('hsk2-lessons-real');
    if (!wrap) return;
    const stages = getAllH2Stages();
    if (!stages.length) return;

    const lang = getLang();
    let doneStages = 0;
    const learnedAll = new Set();
    stages.forEach((st) => {
      const p = getStageProgress(st.order);
      if (p.completed) doneStages += 1;
      (p.learnedIds || []).forEach((id) => learnedAll.add(id));
    });

    const cardsHtml = stages.map((st) => {
      const p = getStageProgress(st.order);
      const isUnlocked = h2Store.unlocked.includes(st.order);
      const preview = st.words.slice(0, 6).map((w) => w.hanzi).join(' • ') + '...';
      const statusTxt = p.completed
        ? `${t().stageDone} (${p.bestScore || PASS_SCORE}/8)`
        : (isUnlocked ? `${t().stageUnlocked} • ${t().stageWords((p.learnedIds || []).length)}` : t().stageLocked);

      return `
        <div class="h2-stage-card${p.completed ? ' done' : ''}${!isUnlocked ? ' locked' : ''}">
          <div class="h2-st-top">
            <span class="h2-st-num">${t().stagePrefix} ${st.order}</span>
            <span class="h2-st-status">${statusTxt}</span>
          </div>
          <div class="h2-st-title">${esc(st.title[lang] || st.title.vi)}</div>
          <div class="h2-st-preview">${esc(preview)}</div>
          <div class="h2-st-actions">
            <button class="h2-st-btn study" data-st="${st.order}" type="button" ${!isUnlocked ? 'disabled' : ''}>${t().btnStudy}</button>
            <button class="h2-st-btn quiz" data-st="${st.order}" type="button" ${!isUnlocked ? 'disabled' : ''}>${t().btnQuiz}</button>
          </div>
        </div>
      `;
    }).join('');

    wrap.innerHTML = `
      <div class="h2-hero">
        <div class="h2-hero-top">
          <h2>${t().heroTitle}</h2>
          <button id="h2-btn-back-h1" class="h2-back1-btn" type="button">${t().backHsk1}</button>
        </div>
        <p>${t().heroSub(doneStages, learnedAll.size)}</p>
      </div>
      <div class="h2-stage-list">${cardsHtml}</div>
      <div class="hsk2-gate-card">
        <div class="hsk2-gate-title">${t().hsk3GateTitle}</div>
        <div class="hsk2-gate-sub">${t().hsk3GateSub}</div>
      </div>
    `;

    $id('h2-btn-back-h1').addEventListener('click', () => {
      if (window.HSK_LEVEL_GATE && typeof window.HSK_LEVEL_GATE.switchLevel === 'function') {
        window.HSK_LEVEL_GATE.switchLevel(1);
      }
    });
    wrap.querySelectorAll('.h2-st-btn.study').forEach((b) => {
      b.addEventListener('click', () => openH2Study(Number(b.dataset.st)));
    });
    wrap.querySelectorAll('.h2-st-btn.quiz').forEach((b) => {
      b.addEventListener('click', () => openH2Quiz(Number(b.dataset.st)));
    });
  }

  // ===== MODAL HỌC THẺ HSK 2 =====
  function ensureH2Modals() {
    if (!$id('modal-h2-main')) {
      const m = document.createElement('div');
      m.id = 'modal-h2-main';
      m.className = 'modal h2-modal hidden';
      m.innerHTML = `
        <div class="modal-content h2-modal-box">
          <div class="modal-header">
            <h2 id="h2-modal-title"></h2>
            <button id="btn-close-h2" class="close-btn" type="button">✕</button>
          </div>
          <div id="h2-modal-body" class="h2-scroll"></div>
        </div>
      `;
      document.body.appendChild(m);
      $id('btn-close-h2').addEventListener('click', () => {
        stopQuizRuntime();
        $id('modal-h2-main').classList.add('hidden');
        renderH2StageMap();
      });
    }

    if (!$id('modal-h2-trace')) {
      const tm = document.createElement('div');
      tm.id = 'modal-h2-trace';
      tm.className = 'modal h2-trace-modal hidden';
      tm.innerHTML = `
        <div class="modal-content" style="max-width:420px;text-align:center;">
          <div class="modal-header">
            <h2 id="h2-trace-title"></h2>
            <button id="btn-close-h2-trace" class="close-btn" type="button">✕</button>
          </div>
          <div id="h2-trace-tabs" style="display:flex;justify-content:center;gap:6px;margin-bottom:6px;"></div>
          <div id="h2-trace-pad" class="h2-writer-box"></div>
          <div id="h2-trace-status" style="font-size:0.86rem;font-weight:800;color:#463269;min-height:22px;margin-bottom:8px;"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button id="h2-trace-demo" class="h2-nav-btn" type="button"></button>
            <button id="h2-trace-reset" class="h2-nav-btn" type="button"></button>
          </div>
        </div>
      `;
      document.body.appendChild(tm);
      $id('btn-close-h2-trace').addEventListener('click', () => $id('modal-h2-trace').classList.add('hidden'));
      $id('h2-trace-demo').addEventListener('click', () => { if (traceWriter) traceWriter.animateCharacter({ onComplete: () => mountH2TraceChar() }); });
      $id('h2-trace-reset').addEventListener('click', () => mountH2TraceChar());
    }
  }

  function openH2Study(order) {
    ensureH2Modals();
    stopQuizRuntime();
    activeStageOrder = order;
    cardIdx = 0;
    $id('modal-h2-main').classList.remove('hidden');
    renderH2StudyCard();
  }

  function renderH2StudyCard() {
    const stage = getAllH2Stages().find((s) => s.order === activeStageOrder);
    if (!stage) return;
    const w = stage.words[cardIdx];
    const lang = getLang();

    const p = getStageProgress(stage.order);
    if (!p.learnedIds.includes(w.id)) {
      p.learnedIds.push(w.id);
      saveH2Store();
    }

    $id('h2-modal-title').innerHTML = `${t().studyTitle(stage.order)}<span class="h2-vpill">v3.0</span>`;
    const body = $id('h2-modal-body');
    const mainMean = lang === 'en' ? w.meaning.en : w.meaning.vi;
    const subMean = lang === 'en' ? w.meaning.vi : w.meaning.en;
    const exMean = lang === 'en' ? w.ex.en : w.ex.vi;
    const isOnline = h2Store.voiceMode === 'online';

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:0.84rem;font-weight:900;color:#7B2CBF;">${t().cardPos(cardIdx + 1, stage.words.length)}</span>
        <button id="h2-btn-vmode" class="h2-pill-btn voice${isOnline ? ' online' : ''}" type="button">
          ${isOnline ? t().btnVoiceOnline : t().btnVoiceAuto}
        </button>
      </div>

      <div class="h2-card-box">
        <div style="font-size:2.6rem;line-height:1.1;">${esc(w.icon)}</div>
        <div class="h2-hanzi-big">${esc(w.hanzi)}</div>
        <div class="h2-py-big dt-py">${esc(w.pinyin)}</div>
        <div class="h2-mean-big">${esc(mainMean)}</div>
        <div class="h2-sub-mean">${esc(subMean)}</div>

        <div class="h2-btn-row">
          <button id="h2-say-w" class="h2-pill-btn" type="button">${t().btnListen}</button>
          <button id="h2-say-w-slow" class="h2-pill-btn slow" type="button">${t().btnSlow}</button>
          <button id="h2-open-trace" class="h2-pill-btn trace" type="button">${t().btnTrace}</button>
        </div>
      </div>

      <div class="h2-ex-box">
        <div class="h2-ex-lbl">${t().exLabel}</div>
        <div class="h2-ex-zh">${esc(w.ex.zh)}</div>
        <div class="h2-ex-py dt-py">${esc(w.ex.py)}</div>
        <div class="h2-ex-mean">${esc(exMean)}</div>
        <div style="margin-top:8px;">
          <button id="h2-say-ex" class="h2-pill-btn" type="button">${t().btnListenEx}</button>
          <button id="h2-say-ex-slow" class="h2-pill-btn slow" style="margin-left:6px;" type="button">${t().btnSlow}</button>
        </div>
      </div>

      <div class="h2-nav-row">
        <button id="h2-card-prev" class="h2-nav-btn" type="button" ${cardIdx <= 0 ? 'disabled' : ''}>${t().btnPrev}</button>
        <button id="h2-card-next" class="h2-nav-btn" type="button" ${cardIdx >= stage.words.length - 1 ? 'disabled' : ''}>${t().btnNext}</button>
      </div>

      <button id="h2-go-quiz" class="primary-btn full-btn" type="button">${t().btnStartHardQuiz}</button>
    `;

    $id('h2-btn-vmode').addEventListener('click', () => {
      h2Store.voiceMode = h2Store.voiceMode === 'online' ? 'auto' : 'online';
      saveH2Store();
      renderH2StudyCard();
    });
    $id('h2-say-w').addEventListener('click', () => speakZhH2(w.hanzi, false));
    $id('h2-say-w-slow').addEventListener('click', () => speakZhH2(w.hanzi, true));
    $id('h2-say-ex').addEventListener('click', () => speakZhH2(w.ex.zh, false));
    $id('h2-say-ex-slow').addEventListener('click', () => speakZhH2(w.ex.zh, true));
    $id('h2-open-trace').addEventListener('click', () => openH2Trace(w.hanzi));
    $id('h2-card-prev').addEventListener('click', () => { if (cardIdx > 0) { cardIdx -= 1; renderH2StudyCard(); } });
    $id('h2-card-next').addEventListener('click', () => { if (cardIdx < stage.words.length - 1) { cardIdx += 1; renderH2StudyCard(); } });
    $id('h2-go-quiz').addEventListener('click', () => openH2Quiz(stage.order));

    speakZhH2(w.hanzi, false);
  }

  function openH2Trace(hanzi) {
    traceChars = Array.from(String(hanzi || '')).filter((c) => /[\u4e00-\u9fff]/.test(c));
    if (!traceChars.length) return;
    traceIdx = 0;
    $id('h2-trace-title').textContent = t().traceTitle(hanzi);
    $id('h2-trace-demo').textContent = t().traceDemo;
    $id('h2-trace-reset').textContent = t().traceReset;
    $id('modal-h2-trace').classList.remove('hidden');
    mountH2TraceChar();
  }

  function mountH2TraceChar() {
    const tabs = $id('h2-trace-tabs');
    tabs.innerHTML = '';
    if (traceChars.length > 1) {
      traceChars.forEach((ch, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.style.cssText = `min-width:38px;height:38px;border-radius:10px;font-size:1.2rem;font-weight:900;border:2px solid ${idx === traceIdx ? '#FF2E93' : '#D8C5F5'};background:${idx === traceIdx ? '#FFF0F7' : '#FFF'};`;
        b.textContent = ch;
        b.addEventListener('click', () => { traceIdx = idx; mountH2TraceChar(); });
        tabs.appendChild(b);
      });
    }
    const pad = $id('h2-trace-pad');
    pad.innerHTML = '';
    $id('h2-trace-status').textContent = t().traceHint;
    if (typeof HanziWriter === 'undefined') return;
    traceWriter = HanziWriter.create('h2-trace-pad', traceChars[traceIdx], {
      width: 220, height: 220, padding: 12,
      showOutline: true, showCharacter: false,
      strokeColor: '#1E1038', outlineColor: '#D6C7F7',
      drawingColor: '#FF2E93', drawingWidth: 22,
      showHintAfterMisses: 2, highlightOnComplete: true
    });
    traceWriter.quiz({
      onComplete: () => {
        if (typeof playSfx === 'function') playSfx('correct');
        if (traceIdx + 1 < traceChars.length) {
          traceIdx += 1;
          setTimeout(mountH2TraceChar, 550);
        } else {
          $id('h2-trace-status').textContent = t().traceDone;
        }
      }
    });
  }

  // ===== BÀI THI MỞ MÀN HSK 2 NÂNG CAO (8 CÂU — CẦN ≥ 7/8) =====
  function stopQuizRuntime() {
    stopAudio();
    micOn = false;
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = null; }
    if (activeRec) {
      try { activeRec.onresult = null; activeRec.onerror = null; activeRec.onend = null; activeRec.abort(); } catch (e) {}
      activeRec = null;
    }
  }

  function openH2Quiz(order) {
    ensureH2Modals();
    stopQuizRuntime();
    const stage = getAllH2Stages().find((s) => s.order === order);
    if (!stage) return;

    activeStageOrder = order;
    quizQs = buildHardQuizForStage(stage);
    qIdx = 0;
    qScore = 0;
    qMissed = [];
    $id('modal-h2-main').classList.remove('hidden');
    renderH2QuizQ();
  }

  function renderH2QuizQ() {
    stopQuizRuntime();
    const q = quizQs[qIdx];
    if (!q) { finishH2Quiz(); return; }

    qLocked = false;
    qSpeakFails = 0;
    qScramblePlaced = [];
    const lang = getLang();

    $id('h2-modal-title').innerHTML = `${t().quizTitle(activeStageOrder)}<span class="h2-vpill">${qIdx + 1}/${quizQs.length}</span>`;
    const body = $id('h2-modal-body');

    const tagMap = {
      READ_HARD: t().qTagReadHard,
      TONE_TRAP: t().qTagToneTrap,
      CLOZE: t().qTagCloze,
      LISTEN_SENT: t().qTagListenSent,
      SCRAMBLE: t().qTagScramble,
      SPEAK: t().qTagSpeak
    };

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:900;color:#7B2CBF;margin-bottom:6px;">
        <span>Câu ${qIdx + 1} / ${quizQs.length}</span>
        <span>⭐ ${qScore} / ${PASS_SCORE} để đậu</span>
      </div>
      <div style="text-align:center;"><span class="h2-qtag">${tagMap[q.type]}</span></div>
      <div id="h2-qcard" class="h2-qcard"></div>
      <div id="h2-qinter"></div>
      <div id="h2-qfb" class="h2-fb"></div>
    `;

    const card = $id('h2-qcard');
    const inter = $id('h2-qinter');

    if (q.type === 'READ_HARD') {
      card.innerHTML = `
        <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:6px;">${t().pReadHard}</div>
        <div style="font-size:2.9rem;font-weight:900;color:#1E1038;">${esc(q.word.hanzi)}</div>
      `;
      const grid = document.createElement('div');
      grid.className = 'h2-opts-grid';
      q.opts.forEach((o) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'h2-opt-btn';
        b.dataset.id = o.id;
        b.textContent = lang === 'en' ? o.meaning.en : o.meaning.vi;
        b.addEventListener('click', () => handleChoice(o.id === q.word.id, b, grid, q.word.id, `${q.word.hanzi} (${q.word.pinyin})`, q));
        grid.appendChild(b);
      });
      inter.appendChild(grid);
    } else if (q.type === 'TONE_TRAP') {
      card.innerHTML = `
        <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:6px;">${t().pToneTrap}</div>
        <div style="font-size:2.8rem;font-weight:900;color:#1E1038;">${esc(q.word.hanzi)}</div>
        <div style="font-size:0.88rem;font-weight:800;color:#6B5A8E;margin-top:4px;">${esc(lang === 'en' ? q.word.meaning.en : q.word.meaning.vi)}</div>
      `;
      const grid = document.createElement('div');
      grid.className = 'h2-opts-grid';
      q.opts.forEach((pyOpt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'h2-opt-btn';
        b.dataset.id = pyOpt;
        b.style.fontSize = '1.1rem';
        b.textContent = pyOpt;
        b.addEventListener('click', () => handleChoice(pyOpt === q.word.pinyin, b, grid, q.word.pinyin, q.word.pinyin, q));
        grid.appendChild(b);
      });
      inter.appendChild(grid);
    } else if (q.type === 'CLOZE') {
      card.innerHTML = `
        <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:8px;">${t().pCloze}</div>
        <div style="font-size:1.38rem;font-weight:900;color:#1E1038;line-height:1.4;">${esc(q.blanked)}</div>
      `;
      const grid = document.createElement('div');
      grid.className = 'h2-opts-grid';
      q.opts.forEach((o) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'h2-opt-btn';
        b.dataset.id = o.id;
        b.style.fontSize = '1.35rem';
        b.textContent = o.hanzi;
        b.addEventListener('click', () => handleChoice(o.id === q.word.id, b, grid, q.word.id, `${q.word.hanzi} — ${lang === 'en' ? q.word.ex.en : q.word.ex.vi}`, q));
        grid.appendChild(b);
      });
      inter.appendChild(grid);
    } else if (q.type === 'LISTEN_SENT') {
      card.innerHTML = `
        <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:8px;">${t().pListenSent}</div>
        <div class="h2-btn-row">
          <button id="h2-q-listen" class="h2-pill-btn" type="button">${t().btnListenEx}</button>
          <button id="h2-q-slow" class="h2-pill-btn slow" type="button">${t().btnSlow}</button>
        </div>
      `;
      $id('h2-q-listen').addEventListener('click', () => speakZhH2(q.word.ex.zh, false));
      $id('h2-q-slow').addEventListener('click', () => speakZhH2(q.word.ex.zh, true));
      speakZhH2(q.word.ex.zh, false);

      const list = document.createElement('div');
      list.className = 'h2-opts-list';
      q.opts.forEach((o) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'h2-opt-btn';
        b.dataset.id = o.id;
        b.textContent = lang === 'en' ? o.ex.en : o.ex.vi;
        b.addEventListener('click', () => handleChoice(o.id === q.word.id, b, list, q.word.id, q.word.ex.zh, q));
        list.appendChild(b);
      });
      inter.appendChild(list);
    } else if (q.type === 'SCRAMBLE') {
      card.innerHTML = `
        <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:6px;">${t().pScramble}</div>
        <div style="font-size:1.08rem;font-weight:900;color:#1E1038;">${esc(lang === 'en' ? q.word.ex.en : q.word.ex.vi)}</div>
      `;
      inter.innerHTML = `
        <div id="h2-sc-drop" class="h2-sc-drop"></div>
        <div id="h2-sc-bank" class="h2-sc-bank"></div>
        <div class="h2-nav-row">
          <button id="h2-sc-clear" class="h2-nav-btn" type="button">${t().scClear}</button>
          <button id="h2-sc-check" class="primary-btn" style="padding:11px;" type="button">${t().scCheck}</button>
        </div>
      `;
      const draw = () => {
        const drop = $id('h2-sc-drop');
        const bank = $id('h2-sc-bank');
        drop.innerHTML = '';
        if (!qScramblePlaced.length) {
          drop.innerHTML = `<span style="font-size:0.78rem;color:#8474A6;font-weight:700;">${t().scHint}</span>`;
        } else {
          qScramblePlaced.forEach((tl, pos) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'h2-tile placed';
            b.textContent = tl.txt;
            b.addEventListener('click', () => { if (!qLocked) { qScramblePlaced.splice(pos, 1); draw(); } });
            drop.appendChild(b);
          });
        }
        bank.innerHTML = '';
        q.tiles.forEach((tl) => {
          const used = qScramblePlaced.some((p) => p.tid === tl.tid);
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'h2-tile' + (used ? ' used' : '');
          b.textContent = tl.txt;
          b.addEventListener('click', () => { if (!qLocked && !used) { qScramblePlaced.push(tl); draw(); } });
          bank.appendChild(b);
        });
      };
      $id('h2-sc-clear').addEventListener('click', () => { if (!qLocked) { qScramblePlaced = []; draw(); } });
      $id('h2-sc-check').addEventListener('click', () => {
        if (qLocked || !qScramblePlaced.length) return;
        const ok = qScramblePlaced.map((x) => x.txt).join('') === q.answerStr;
        resolveH2Q(ok, q, q.word.ex.zh, ok ? 1200 : 2200);
      });
      draw();
    } else if (q.type === 'SPEAK') {
      card.innerHTML = `
        <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:6px;">${t().pSpeak}</div>
        <div style="font-size:2.8rem;">${esc(q.word.icon)}</div>
        <div style="font-size:1.3rem;font-weight:900;color:#1E1038;margin-top:4px;">${esc(lang === 'en' ? q.word.meaning.en : q.word.meaning.vi)}</div>
      `;
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      inter.innerHTML = `
        <button id="h2-mic-btn" class="primary-btn full-btn" style="padding:14px;font-size:1rem;" type="button">${t().btnMicIdle}</button>
        <div class="h2-nav-row" style="margin-top:9px;">
          <button id="h2-fb-cloze" class="h2-nav-btn${SpeechRec ? ' hidden' : ''}" type="button">${t().btnSwitchHard}</button>
          <button id="h2-skip-btn" class="h2-nav-btn" type="button">${t().btnSkip}</button>
        </div>
      `;
      $id('h2-fb-cloze').addEventListener('click', () => {
        stopQuizRuntime();
        quizQs[qIdx] = q.fallbackCloze;
        renderH2QuizQ();
      });
      $id('h2-skip-btn').addEventListener('click', () => resolveH2Q(false, q, `${q.word.hanzi} (${q.word.pinyin})`, 1500));

      const micBtn = $id('h2-mic-btn');
      if (!SpeechRec) {
        micBtn.disabled = true;
        micBtn.style.opacity = '0.45';
        $id('h2-qfb').textContent = t().sNoMic;
        $id('h2-qfb').style.color = '#B45309';
        return;
      }
      micBtn.addEventListener('click', () => {
        if (qLocked) return;
        if (micOn) { stopQuizRuntime(); micBtn.textContent = t().btnMicIdle; return; }
        stopAudio();
        try {
          const rec = new SpeechRec();
          activeRec = rec;
          rec.lang = 'zh-CN';
          rec.interimResults = false;
          rec.maxAlternatives = 5;
          micOn = true;
          micBtn.textContent = t().btnMicOn;
          $id('h2-qfb').textContent = '';

          let got = false;
          rec.onresult = (ev) => {
            got = true;
            const trs = [];
            if (ev.results && ev.results[0]) for (let i = 0; i < ev.results[0].length; i++) trs.push(ev.results[0][i].transcript);
            const { score, heard } = scoreSpeech(q.word.hanzi, trs);
            if (score >= 80) {
              $id('h2-qfb').textContent = t().sPass(score);
              $id('h2-qfb').style.color = '#008A45';
              resolveH2Q(true, q, '', 1150);
            } else {
              qSpeakFails += 1;
              if (typeof playSfx === 'function') playSfx('wrong');
              $id('h2-qfb').textContent = t().sRetry(score, heard || '...');
              $id('h2-qfb').style.color = '#C4126B';
              speakZhH2(q.word.hanzi, false);
              if (qSpeakFails >= 2) $id('h2-fb-cloze').classList.remove('hidden');
            }
          };
          rec.onerror = () => {
            micOn = false;
            micBtn.textContent = t().btnMicIdle;
            if (!got) {
              qSpeakFails += 1;
              $id('h2-qfb').textContent = t().sNoSpeech;
              $id('h2-qfb').style.color = '#B45309';
              if (qSpeakFails >= 2) $id('h2-fb-cloze').classList.remove('hidden');
            }
          };
          rec.onend = () => { micOn = false; activeRec = null; if (!qLocked) micBtn.textContent = t().btnMicIdle; };
          rec.start();
        } catch (e) {
          $id('h2-fb-cloze').classList.remove('hidden');
        }
      });
    }
  }

  function handleChoice(ok, clickedBtn, container, correctId, ansLabel, q) {
    if (qLocked) return;
    container.querySelectorAll('.h2-opt-btn').forEach((b) => {
      b.disabled = true;
      if (b.dataset.id === String(correctId)) b.classList.add('correct');
    });
    if (!ok) clickedBtn.classList.add('wrong');
    resolveH2Q(ok, q, ansLabel, ok ? 1150 : 1850);
  }

  function resolveH2Q(ok, q, ansLabel, delay) {
    if (qLocked) return;
    qLocked = true;
    stopQuizRuntime();

    const fb = $id('h2-qfb');
    if (ok) {
      qScore += 1;
      if (typeof playSfx === 'function') playSfx('correct');
      if (fb && !fb.textContent) { fb.textContent = t().okMsg; fb.style.color = '#008A45'; }
    } else {
      qMissed.push(q.word);
      h2Store.mistakes[q.word.id] = (h2Store.mistakes[q.word.id] || 0) + 1;
      saveH2Store();
      if (typeof playSfx === 'function') playSfx('wrong');
      if (fb) { fb.textContent = t().errMsg(ansLabel); fb.style.color = '#C4126B'; }
      speakZhH2(q.word.ex ? q.word.ex.zh : q.word.hanzi, false);
    }

    nextTimer = setTimeout(() => {
      qIdx += 1;
      if (qIdx < quizQs.length) renderH2QuizQ();
      else finishH2Quiz();
    }, delay);
  }

  function finishH2Quiz() {
    stopQuizRuntime();
    const passed = qScore >= PASS_SCORE;
    const p = getStageProgress(activeStageOrder);
    if (qScore > (p.bestScore || 0)) p.bestScore = qScore;

    if (passed) {
      p.completed = true;
      const nextOrd = activeStageOrder + 1;
      if (nextOrd <= 15 && !h2Store.unlocked.includes(nextOrd)) {
        h2Store.unlocked.push(nextOrd);
      }
      if (typeof state !== 'undefined' && state) {
        state.totalStars = (state.totalStars || 0) + 4;
        if (typeof saveState === 'function') saveState();
        if (typeof updateHeaderUI === 'function') updateHeaderUI();
        if (typeof touchStudyStreak === 'function') touchStudyStreak();
      }
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    } else if (typeof playSfx === 'function') {
      playSfx('wrong');
    }
    saveH2Store();

    const lang = getLang();
    const body = $id('h2-modal-body');
    const uniqueMissed = [];
    qMissed.forEach((w) => { if (!uniqueMissed.some((x) => x.id === w.id)) uniqueMissed.push(w); });

    body.innerHTML = `
      <div style="text-align:center;">
        <div style="font-size:3.2rem;">${passed ? '🏆' : '💪'}</div>
        <h3 style="margin:4px 0;color:${passed ? '#008A45' : '#C4126B'};font-size:1.15rem;">
          ${passed ? t().resWinTitle : t().resFailTitle}
        </h3>
        <div style="font-size:2.1rem;font-weight:900;color:#1E1038;">${qScore} / ${quizQs.length}</div>
        <p style="font-size:0.84rem;font-weight:800;color:#5A467A;margin:4px 0 12px;">
          ${passed ? t().resWinSub(activeStageOrder + 1) : t().resFailSub}
        </p>

        <div class="h2-nav-row">
          <button id="h2-res-retry" class="primary-btn" style="padding:11px;" type="button">${t().resRetry}</button>
          <button id="h2-res-cards" class="h2-nav-btn" type="button">${t().resReviewCards}</button>
        </div>
        <button id="h2-res-map" class="secondary-btn full-btn" style="margin-bottom:12px;" type="button">${t().resBackMap}</button>

        <div style="text-align:left;font-size:0.82rem;font-weight:900;color:#7B2CBF;margin-bottom:6px;">
          ${uniqueMissed.length ? t().missedHdr : t().perfectTxt}
        </div>
        <div id="h2-miss-list"></div>
      </div>
    `;

    $id('h2-res-retry').addEventListener('click', () => openH2Quiz(activeStageOrder));
    $id('h2-res-cards').addEventListener('click', () => openH2Study(activeStageOrder));
    $id('h2-res-map').addEventListener('click', () => { $id('modal-h2-main').classList.add('hidden'); renderH2StageMap(); });

    const ml = $id('h2-miss-list');
    uniqueMissed.forEach((w) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;background:#FFF3F6;border:1.5px solid #FFC2D1;border-radius:12px;padding:8px 10px;margin-bottom:6px;';
      row.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div style="font-size:1rem;font-weight:900;color:#1E1038;">${esc(w.hanzi)} <span class="dt-py" style="font-size:0.82rem;">(${esc(w.pinyin)})</span></div>
          <div style="font-size:0.78rem;font-weight:700;color:#5A467A;">${esc(lang === 'en' ? w.meaning.en : w.meaning.vi)}</div>
        </div>
        <button class="h2-pill-btn" style="padding:7px 11px;" type="button">🔊</button>
      `;
      row.querySelector('button').addEventListener('click', () => speakZhH2(w.ex.zh, false));
      ml.appendChild(row);
    });
  }

  // ===== KHỞI TẠO =====
  function initH2Lessons() {
    injectH2Styles();
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensureH2Container() || tries > 50) clearInterval(timer);
    }, 180);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => setTimeout(renderH2StageMap, 40));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initH2Lessons);
  } else {
    initH2Lessons();
  }
})();
