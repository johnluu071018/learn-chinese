// ===== LEARN CHINESE HSK 1 - UPDATE 2.3 (10 COMPREHENSIVE 4-SKILL REVIEW SETS - 20 QS EACH) =====
(function () {
  const R10_KEY = 'hsk1_kids_review10_v1';

  const SET_META = [
    { id: 1, lvl: 'basic', mix: false, vi: 'Bộ Đề 1 — Khởi Động Nền Tảng', en: 'Set 1 — Foundation Warm-Up' },
    { id: 2, lvl: 'basic', mix: false, vi: 'Bộ Đề 2 — Phản Xạ Cơ Bản', en: 'Set 2 — Basic Reflex' },
    { id: 3, lvl: 'basic', mix: false, vi: 'Bộ Đề 3 — Củng Cố Thanh Điệu', en: 'Set 3 — Tone Builder' },
    { id: 4, lvl: 'mid', mix: false, vi: 'Bộ Đề 4 — Mở Rộng Câu Ngắn', en: 'Set 4 — Short Sentences' },
    { id: 5, lvl: 'mid', mix: false, vi: 'Bộ Đề 5 — Tăng Tốc Đọc Hiểu', en: 'Set 5 — Reading Boost' },
    { id: 6, lvl: 'mid', mix: false, vi: 'Bộ Đề 6 — Giao Tiếp Thực Tế', en: 'Set 6 — Practical Talk' },
    { id: 7, lvl: 'mid', mix: false, vi: 'Bộ Đề 7 — Thử Thách Toàn Diện', en: 'Set 7 — All-Round Challenge' },
    { id: 8, lvl: 'adv', mix: true, vi: 'Bộ Đề 8 — Tổng Ôn Chuyên Sâu', en: 'Set 8 — Intensive Review' },
    { id: 9, lvl: 'adv', mix: true, vi: 'Bộ Đề 9 — Tăng Tốc Tiền HSK 1', en: 'Set 9 — Pre-HSK 1 Sprint' },
    { id: 10, lvl: 'adv', mix: true, vi: 'Bộ Đề 10 — Chinh Phục Đỉnh Cao', en: 'Set 10 — Master Mastery' }
  ];

  // Ma trận cấu trúc khác nhau cho từng bộ đề (5 Nghe, 5 Nói, 5 Đọc, 5 Viết)
  const BLUEPRINTS = [
    {
      L: ['L_MEAN', 'L_IMG', 'L_HANZI', 'L_SENT', 'L_SENT'],
      S: ['S_READ_W', 'S_IMG_W', 'S_REFLEX_W', 'S_SENT', 'S_SENT'],
      R: ['R_MEAN', 'R_PINYIN', 'R_MEAN', 'R_ZH_TR', 'R_TR_ZH'],
      W: ['W_GUIDE', 'W_GUIDE', 'W_GUIDE', 'W_BLIND', 'W_SCRAMBLE']
    },
    {
      L: ['L_TF', 'L_MEAN', 'L_IMG', 'L_SENT', 'L_SENT'],
      S: ['S_READ_W', 'S_REFLEX_W', 'S_IMG_W', 'S_SENT', 'S_SENT'],
      R: ['R_PINYIN', 'R_MEAN', 'R_PINYIN', 'R_CLOZE', 'R_ZH_TR'],
      W: ['W_GUIDE', 'W_GUIDE', 'W_BLIND', 'W_GUIDE', 'W_SCRAMBLE']
    },
    {
      L: ['L_HANZI', 'L_TF', 'L_MEAN', 'L_SENT', 'L_SENT'],
      S: ['S_IMG_W', 'S_READ_W', 'S_REFLEX_W', 'S_SENT', 'S_SENT'],
      R: ['R_MEAN', 'R_PINYIN', 'R_MEAN', 'R_TR_ZH', 'R_CLOZE'],
      W: ['W_GUIDE', 'W_BLIND', 'W_GUIDE', 'W_BLIND', 'W_SCRAMBLE']
    },
    {
      L: ['L_IMG', 'L_HANZI', 'L_TF', 'L_SENT', 'L_SENT'],
      S: ['S_REFLEX_W', 'S_IMG_W', 'S_READ_W', 'S_SENT', 'S_SENT'],
      R: ['R_PINYIN', 'R_MEAN', 'R_PINYIN', 'R_CLOZE', 'R_TR_ZH'],
      W: ['W_GUIDE', 'W_BLIND', 'W_BLIND', 'W_GUIDE', 'W_SCRAMBLE']
    },
    {
      L: ['L_TF', 'L_HANZI', 'L_MEAN', 'L_SENT', 'L_SENT'],
      S: ['S_REFLEX_W', 'S_REFLEX_W', 'S_IMG_W', 'S_SENT', 'S_SENT'],
      R: ['R_MEAN', 'R_MEAN', 'R_PINYIN', 'R_CLOZE', 'R_ZH_TR'],
      W: ['W_BLIND', 'W_GUIDE', 'W_BLIND', 'W_GUIDE', 'W_SCRAMBLE']
    },
    {
      L: ['L_HANZI', 'L_IMG', 'L_TF', 'L_SENT', 'L_SENT'],
      S: ['S_IMG_W', 'S_REFLEX_W', 'S_READ_W', 'S_SENT', 'S_SENT'],
      R: ['R_PINYIN', 'R_PINYIN', 'R_MEAN', 'R_TR_ZH', 'R_CLOZE'],
      W: ['W_BLIND', 'W_BLIND', 'W_GUIDE', 'W_BLIND', 'W_SCRAMBLE']
    },
    {
      L: ['L_MEAN', 'L_TF', 'L_HANZI', 'L_SENT', 'L_SENT'],
      S: ['S_REFLEX_W', 'S_IMG_W', 'S_REFLEX_W', 'S_SENT', 'S_SENT'],
      R: ['R_MEAN', 'R_PINYIN', 'R_MEAN', 'R_CLOZE', 'R_CLOZE'],
      W: ['W_GUIDE', 'W_BLIND', 'W_BLIND', 'W_BLIND', 'W_SCRAMBLE']
    },
    {
      L: ['L_TF', 'L_HANZI', 'L_IMG', 'L_SENT', 'L_SENT'],
      S: ['S_REFLEX_W', 'S_REFLEX_W', 'S_IMG_W', 'S_SENT', 'S_SENT'],
      R: ['R_PINYIN', 'R_MEAN', 'R_PINYIN', 'R_CLOZE', 'R_TR_ZH'],
      W: ['W_BLIND', 'W_BLIND', 'W_BLIND', 'W_GUIDE', 'W_SCRAMBLE']
    },
    {
      L: ['L_HANZI', 'L_TF', 'L_MEAN', 'L_SENT', 'L_SENT'],
      S: ['S_IMG_W', 'S_REFLEX_W', 'S_REFLEX_W', 'S_SENT', 'S_SENT'],
      R: ['R_MEAN', 'R_PINYIN', 'R_MEAN', 'R_CLOZE', 'R_ZH_TR'],
      W: ['W_BLIND', 'W_BLIND', 'W_GUIDE', 'W_BLIND', 'W_SCRAMBLE']
    },
    {
      L: ['L_TF', 'L_IMG', 'L_HANZI', 'L_SENT', 'L_SENT'],
      S: ['S_REFLEX_W', 'S_REFLEX_W', 'S_IMG_W', 'S_SENT', 'S_SENT'],
      R: ['R_PINYIN', 'R_MEAN', 'R_PINYIN', 'R_CLOZE', 'R_CLOZE'],
      W: ['W_BLIND', 'W_BLIND', 'W_BLIND', 'W_BLIND', 'W_SCRAMBLE']
    }
  ];

  const T = {
    vi: {
      hubBtn: (done, total) => `🧩 10 Bộ Đề Ôn Tổng Hợp 4 Kỹ Năng (${done}/${total})`,
      modalTitle: '🧩 10 Bộ Đề Ôn Tập 4 Kỹ Năng',
      modalSub: 'Mỗi đề 20 câu hoàn toàn không trùng nhau: 🎧 5 Nghe • 🗣️ 5 Nói • 📖 5 Đọc • ✍️ 5 Viết (13 dạng bài đa dạng).',
      lvlBasic: '🌱 Cơ bản',
      lvlMid: '🔥 Trung cấp',
      lvlAdv: '⚡ Nâng cao (Trộn)',
      setSub: '20 câu riêng biệt • Đạt ≥ 16/20 để hoàn thành',
      bestScore: (s) => `🏆 ${s}/20`,
      notTried: 'Chưa làm',
      startBtn: 'Làm đề ▶️',
      backList: '⬅️ 10 Bộ Đề',
      skL: '🎧 Nghe',
      skS: '🗣️ Nói',
      skR: '📖 Đọc',
      skW: '✍️ Viết',
      btnListen: '🔊 Nghe chuẩn',
      btnSlow: '🐢 Nghe chậm',
      pLMean: 'Nghe tiếng Trung (ẩn chữ) và chọn nghĩa đúng:',
      pLHanzi: 'Nghe tiếng Trung và chọn đúng chữ Hán:',
      pLImg: 'Nghe tiếng Trung và chọn đúng hình minh họa:',
      pLSent: 'Nghe câu tiếng Trung và chọn bản dịch đúng:',
      pLTf: 'Nghe phát âm tiếng Trung — Hình & nghĩa dưới đây ĐÚNG hay SAI?',
      btnTrue: '✅ Đúng khớp',
      btnFalse: '❌ Sai rồi',
      pSReadW: 'Đọc to rõ từ tiếng Trung sau (đạt ≥ 80%):',
      pSReflexW: 'Phản xạ nói — Hãy đọc từ này bằng tiếng Trung:',
      pSImgW: 'Nhìn hình và đọc ngay bằng tiếng Trung:',
      pSSent: 'Đọc trọn vẹn câu giao tiếp tiếng Trung sau:',
      btnMicIdle: '🎙️ Bấm để đọc',
      btnMicOn: '🔴 Đang nghe...',
      btnFallback: '🔄 Đổi sang câu nghe chọn',
      btnSkip: '⏭️ Bỏ qua câu này',
      sPass: (p) => `🎉 Tuyệt vời! Chính xác ${p}%!`,
      sRetry: (p, h) => `💡 Đạt ${p}% (cần ≥ 80%). Máy nghe: "${h}". Thử đọc chậm & rõ hơn!`,
      sNoSpeech: '🤔 Chưa nghe rõ giọng, bấm Micro đọc lại nhé!',
      sNoMic: '⚠️ Trình duyệt/chế độ này chưa bật Micro. Bấm nút đổi câu nghe chọn bên dưới nhé!',
      pRMean: 'Đọc chữ Hán (không phát âm) và chọn nghĩa đúng:',
      pRPinyin: 'Đọc chữ Hán và chọn đúng phiên âm Pinyin + thanh điệu:',
      pRZhTr: 'Đọc câu tiếng Trung và chọn bản dịch đúng:',
      pRTrZh: 'Chọn câu tiếng Trung dịch đúng với câu sau:',
      pRCloze: 'Điền từ tiếng Trung còn thiếu vào chỗ trống (___):',
      pWGuide: 'Viết đúng thứ tự nét chữ Hán theo mẫu:',
      pWBlind: 'Thử trí nhớ — Nghe & nhìn nghĩa, tự viết chữ Hán (nét rất mờ):',
      pWScramble: 'Sắp xếp các thẻ chữ Hán bên dưới thành câu tiếng Trung hoàn chỉnh:',
      wDemo: '👀 Xem nét',
      wReset: '🔄 Tô lại',
      wHint: 'Dùng ngón tay tô lần lượt các nét trong khung!',
      wNextChar: '🌟 Đúng nét! Chuyển sang chữ tiếp theo...',
      wDone: '🎉 Tuyệt vời! Viết đúng trọn vẹn từ này!',
      wErr: 'Chưa tải được dữ liệu nét viết (cần mạng).',
      scClear: '🔄 Xếp lại',
      scCheck: '✅ Kiểm tra câu',
      scTapHint: 'Chạm từng thẻ bên dưới để ghép thành câu...',
      okMsg: '🎉 Chính xác! +1 điểm!',
      errMsg: '💡 Chưa đúng rồi! Ghi nhớ đáp án nhé!',
      resWin: '🏆 XUẤT SẮC! HOÀN THÀNH BỘ ĐỀ!',
      resGood: '👏 LÀM KHÁ TỐT! CỐ THÊM CHÚT NỮA!',
      resLow: '💪 CẦN ÔN LẠI THÊM NHÉ!',
      rew4: 'Thưởng +4 ⭐ vào túi sao!',
      rew2: 'Thưởng +2 ⭐ khích lệ!',
      rew0: 'Đạt từ 16/20 trở lên để hoàn thành đề này nhé!',
      weakTip: (sk) => `💡 Gợi ý cải thiện: Kỹ năng cần ôn thêm nhất ở đề này là ${sk}.`,
      allStrong: '✨ Cả 4 kỹ năng đều rất vững vàng!',
      missedHdr: 'Xem lại các câu sai / bỏ qua (bấm 🔊 nghe lại):',
      noMissed: '🎉 Hoàn hảo 20/20! Không sai câu nào!',
      btnRetry: '🔄 Làm lại đề này',
      btnOther: '📋 Chọn bộ đề khác',
      loading: 'Đang tải dữ liệu HSK 1...'
    },
    en: {
      hubBtn: (done, total) => `🧩 10 Comprehensive 4-Skill Sets (${done}/${total})`,
      modalTitle: '🧩 10 Review Sets (4 Skills)',
      modalSub: '20 unique questions per set (no overlap across 10 sets): 🎧 5 Listen • 🗣️ 5 Speak • 📖 5 Read • ✍️ 5 Write.',
      lvlBasic: '🌱 Basic',
      lvlMid: '🔥 Intermediate',
      lvlAdv: '⚡ Advanced (Mixed)',
      setSub: '20 distinct questions • Score ≥ 16/20 to pass',
      bestScore: (s) => `🏆 ${s}/20`,
      notTried: 'New',
      startBtn: 'Start ▶️',
      backList: '⬅️ 10 Sets',
      skL: '🎧 Listen',
      skS: '🗣️ Speak',
      skR: '📖 Read',
      skW: '✍️ Write',
      btnListen: '🔊 Listen',
      btnSlow: '🐢 Slow',
      pLMean: 'Listen to the Chinese audio (no text) and pick the meaning:',
      pLHanzi: 'Listen and pick the matching Chinese characters:',
      pLImg: 'Listen and pick the matching picture:',
      pLSent: 'Listen to the sentence and pick the right translation:',
      pLTf: 'Listen carefully — Does this picture & meaning MATCH the audio?',
      btnTrue: '✅ True (Match)',
      btnFalse: '❌ False (Mismatch)',
      pSReadW: 'Read this Chinese word aloud (need ≥ 80%):',
      pSReflexW: 'Speaking reflex — Say this in Chinese:',
      pSImgW: 'Look at the picture and say it in Chinese:',
      pSSent: 'Read this full Chinese sentence aloud:',
      btnMicIdle: '🎙️ Tap to Speak',
      btnMicOn: '🔴 Listening...',
      btnFallback: '🔄 Switch to Choice Question',
      btnSkip: '⏭️ Skip Question',
      sPass: (p) => `🎉 Awesome! ${p}% accurate!`,
      sRetry: (p, h) => `💡 ${p}% (need ≥ 80%). Heard: "${h}". Try again clearly!`,
      sNoSpeech: '🤔 Could not hear clearly. Tap Mic to try again!',
      sNoMic: '⚠️ Speech recognition is unavailable here. Tap below to switch to a choice question!',
      pRMean: 'Read the Hanzi (no audio) and pick the right meaning:',
      pRPinyin: 'Read the Hanzi and pick the correct Pinyin & tones:',
      pRZhTr: 'Read the Chinese sentence and pick the right translation:',
      pRTrZh: 'Pick the Chinese sentence that matches:',
      pRCloze: 'Fill in the missing Chinese word in the blank (___):',
      pWGuide: 'Trace the Chinese strokes in the correct order:',
      pWBlind: 'Memory write — Listen & read the meaning, write with faint guide:',
      pWScramble: 'Tap the Chinese tiles in order to build the correct sentence:',
      wDemo: '👀 Demo',
      wReset: '🔄 Reset',
      wHint: 'Trace each stroke with your finger!',
      wNextChar: '🌟 Nice! Moving to next character...',
      wDone: '🎉 Great! You wrote the full word!',
      wErr: 'Could not load stroke data (internet required).',
      scClear: '🔄 Clear',
      scCheck: '✅ Check Answer',
      scTapHint: 'Tap tiles below to assemble the sentence...',
      okMsg: '🎉 Correct! +1 point!',
      errMsg: '💡 Not quite! Remember this answer!',
      resWin: '🏆 AWESOME! REVIEW SET PASSED!',
      resGood: '👏 GOOD EFFORT! ALMOST THERE!',
      resLow: '💪 KEEP PRACTICING!',
      rew4: '+4 ⭐ bonus stars earned!',
      rew2: '+2 ⭐ bonus stars earned!',
      rew0: 'Score at least 16/20 to pass this set!',
      weakTip: (sk) => `💡 Tip: Focus extra practice on ${sk}.`,
      allStrong: '✨ All 4 skills look solid!',
      missedHdr: 'Review missed / skipped items (tap 🔊 to listen):',
      noMissed: '🎉 Perfect 20/20! Zero mistakes!',
      btnRetry: '🔄 Retry This Set',
      btnOther: '📋 Choose Another Set',
      loading: 'Loading HSK 1 data...'
    }
  };

  const HOMOPHONES = ['他她它', '的得地', '做坐', '在再', '么吗', '两俩'];
  const DIGITS_ZH = { '0': '零', '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六', '7': '七', '8': '八', '9': '九' };

  let store = loadStore();
  let viewMode = 'list'; // 'list' | 'play' | 'result'
  let activeSetId = 1;
  let questions = [];
  let qIdx = 0;
  let skillScores = { L: 0, S: 0, R: 0, W: 0 };
  let missedLog = [];
  let qLocked = false;

  // Runtime helpers
  let activeRec = null;
  let micOn = false;
  let speakFails = 0;
  let activeWriter = null;
  let writerCharIdx = 0;
  let writerTimer = null;
  let scramblePlaced = [];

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
  function extractHanziChars(str) {
    return Array.from(String(str || '')).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
  }
  function cleanZh(str) {
    let s = String(str || '').replace(/10/g, '十');
    s = s.replace(/[0-9]/g, (d) => DIGITS_ZH[d] || d);
    return s.replace(/[^\u4e00-\u9fff]/g, '');
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(R10_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p.best === 'object') return { best: p.best };
      }
    } catch (e) {}
    return { best: {} };
  }
  function saveStore() {
    localStorage.setItem(R10_KEY, JSON.stringify(store));
    updateHubButton();
  }

  // ===== BỘ PHÂN CHIA CỐ ĐỊNH KHÔNG TRÙNG LẶP CHO 10 ĐỀ (200 CÂU) =====
  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededShuffle(arr, seed) {
    const rnd = mulberry32(seed);
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  function pickDistractors(target, pool, count, rnd, filterFn) {
    const candidates = pool.filter((x) => x.id !== target.id && (!filterFn || filterFn(x)));
    const shuffled = [];
    const copy = [...candidates];
    while (copy.length && shuffled.length < count) {
      const idx = Math.floor(rnd() * copy.length);
      shuffled.push(copy.splice(idx, 1)[0]);
    }
    return shuffled;
  }

  function getGlobalBanks() {
    const words = [];
    if (typeof islandsData !== 'undefined' && Array.isArray(islandsData)) {
      islandsData.forEach((isl) => {
        (isl.words || []).forEach((w) => {
          if (extractHanziChars(w.hanzi).length > 0) {
            words.push({
              id: w.id,
              hanzi: w.hanzi,
              pinyin: w.pinyin || '',
              vi: (w.meaning && w.meaning.vi) || '',
              en: (w.meaning && w.meaning.en) || (w.meaning && w.meaning.vi) || '',
              icon: w.icon || '🌟',
              _orig: w
            });
          }
        });
      });
    }
    const sents = Array.isArray(window.HSK1_SENTENCES)
      ? window.HSK1_SENTENCES.map((s) => ({
          id: s.id,
          hanzi: s.hanzi,
          pinyin: s.pinyin || '',
          vi: s.vi || '',
          en: s.en || s.vi || '',
          icon: s.icon || '💬',
          kw: Array.isArray(s.kw) ? s.kw : []
        }))
      : [];
    return { words, sents };
  }

  function buildDistinctIconOptions(target, allWords, rnd) {
    if (!target.icon || target.icon === '🌟') return null;
    const chosen = [target];
    const usedIcons = new Set([target.icon]);
    const pool = seededShuffle(allWords.filter((w) => w.id !== target.id), Math.floor(rnd() * 99999));
    for (const c of pool) {
      if (chosen.length >= 4) break;
      if (c.icon && c.icon !== '🌟' && !usedIcons.has(c.icon)) {
        chosen.push(c);
        usedIcons.add(c.icon);
      }
    }
    return chosen.length === 4 ? seededShuffle(chosen, Math.floor(rnd() * 99999)) : null;
  }

  function buildClozeQuestion(sent, allWords, rnd) {
    const clean = sent.hanzi;
    const matchedWords = [];
    (sent.kw || []).forEach((k) => {
      if (clean.includes(k)) {
        const found = allWords.find((w) => w.hanzi === k);
        if (found) matchedWords.push(found);
      }
    });
    // Ưu tiên từ 2 chữ Hán để câu điền chỗ trống tự nhiên hơn
    matchedWords.sort((a, b) => b.hanzi.length - a.hanzi.length);
    const targetWord = matchedWords[0];
    if (!targetWord) return null;

    const blanked = clean.replace(targetWord.hanzi, ' ____ ');
    let dist = pickDistractors(targetWord, allWords, 3, rnd, (x) => x.hanzi.length === targetWord.hanzi.length && !clean.includes(x.hanzi));
    if (dist.length < 3) {
      const more = pickDistractors(targetWord, allWords, 3 - dist.length, rnd, (x) => !dist.some((d) => d.id === x.id));
      dist = dist.concat(more);
    }
    if (dist.length < 3) return null;

    return {
      skill: 'R',
      type: 'R_CLOZE',
      sent,
      blanked,
      targetWord,
      options: seededShuffle([targetWord, ...dist], Math.floor(rnd() * 99999)),
      ref: { hanzi: sent.hanzi, pinyin: sent.pinyin, vi: sent.vi, en: sent.en, icon: sent.icon }
    };
  }

  function tokenizeSentenceForScramble(sent) {
    const raw = sent.hanzi.replace(/[。！？，、,.!?]/g, '').trim();
    const kws = (sent.kw || []).filter((k) => k.length >= 2 && raw.includes(k)).sort((a, b) => b.length - a.length);

    const tokens = [];
    let i = 0;
    while (i < raw.length) {
      let matched = '';
      for (const k of kws) {
        if (raw.startsWith(k, i)) {
          matched = k;
          break;
        }
      }
      if (matched) {
        tokens.push(matched);
        i += matched.length;
      } else {
        tokens.push(raw[i]);
        i += 1;
      }
    }

    // Gộp bớt nếu quá 6 thẻ để vừa gọn màn hình iPhone
    while (tokens.length > 6) {
      let bestIdx = 0;
      let minLen = 99;
      for (let j = 0; j < tokens.length - 1; j++) {
        const pairLen = tokens[j].length + tokens[j + 1].length;
        if (pairLen < minLen) {
          minLen = pairLen;
          bestIdx = j;
        }
      }
      tokens.splice(bestIdx, 2, tokens[bestIdx] + tokens[bestIdx + 1]);
    }
    return tokens;
  }

  function buildSetQuestions(setId) {
    const { words, sents } = getGlobalBanks();
    if (words.length < 130 || sents.length < 70) return [];

    const idx = setId - 1; // 0..9
    const meta = SET_META[idx];
    const bp = BLUEPRINTS[idx];
    const rnd = mulberry32(8800 + setId * 7919);

    // Chia dứt khoát 130 từ & 70 câu thành 10 lát cắt không giao nhau
    const allWordsShuffled = seededShuffle(words, 20261129);
    const allSentsShuffled = seededShuffle(sents, 20261130);

    const setWords = allWordsShuffled.slice(idx * 13, idx * 13 + 13);
    const setSents = allSentsShuffled.slice(idx * 7, idx * 7 + 7);

    const qs = [];
    const hidePinyinReading = meta.lvl === 'adv';

    // === 1. 5 CÂU NGHE (w[0..2], s[0..1]) ===
    const lTargets = [setWords[0], setWords[1], setWords[2], setSents[0], setSents[1]];
    bp.L.forEach((bType, k) => {
      const item = lTargets[k];
      if (bType === 'L_SENT') {
        const dist = pickDistractors(item, sents, 3, rnd);
        qs.push({
          skill: 'L', type: 'L_SENT', item,
          options: seededShuffle([item, ...dist], Math.floor(rnd() * 99999)),
          ref: item
        });
      } else if (bType === 'L_TF') {
        const isMatch = rnd() >= 0.5;
        const shown = isMatch ? item : pickDistractors(item, words, 1, rnd)[0];
        qs.push({
          skill: 'L', type: 'L_TF', item, shown, isMatch,
          ref: item
        });
      } else if (bType === 'L_IMG') {
        const imgOpts = buildDistinctIconOptions(item, words, rnd);
        if (imgOpts) {
          qs.push({ skill: 'L', type: 'L_IMG', item, options: imgOpts, ref: item });
        } else {
          const dist = pickDistractors(item, words, 3, rnd);
          qs.push({ skill: 'L', type: 'L_MEAN', item, options: seededShuffle([item, ...dist], Math.floor(rnd() * 99999)), ref: item });
        }
      } else {
        const dist = pickDistractors(item, words, 3, rnd);
        qs.push({
          skill: 'L', type: bType, item,
          options: seededShuffle([item, ...dist], Math.floor(rnd() * 99999)),
          ref: item
        });
      }
    });

    // === 2. 5 CÂU NÓI (w[3..5], s[2..3]) ===
    const sTargets = [setWords[3], setWords[4], setWords[5], setSents[2], setSents[3]];
    bp.S.forEach((bType, k) => {
      const item = sTargets[k];
      const isSent = k >= 3;
      let finalType = bType;
      if (finalType === 'S_IMG_W' && (!item.icon || item.icon === '🌟')) {
        finalType = 'S_REFLEX_W';
      }
      const fbPool = isSent ? sents : words;
      const fbDist = pickDistractors(item, fbPool, 3, rnd);
      qs.push({
        skill: 'S',
        type: finalType,
        item,
        isSent,
        hidePinyin: meta.lvl === 'adv' && isSent,
        fallbackOptions: seededShuffle([item, ...fbDist], Math.floor(rnd() * 99999)),
        ref: item
      });
    });

    // === 3. 5 CÂU ĐỌC (w[6..8], s[4..5]) ===
    const rTargets = [setWords[6], setWords[7], setWords[8], setSents[4], setSents[5]];
    bp.R.forEach((bType, k) => {
      const item = rTargets[k];
      if (bType === 'R_CLOZE') {
        const cloze = buildClozeQuestion(item, words, rnd);
        if (cloze) {
          qs.push(cloze);
          return;
        }
        const dist = pickDistractors(item, sents, 3, rnd);
        qs.push({
          skill: 'R', type: 'R_ZH_TR', item, hidePinyin: hidePinyinReading,
          options: seededShuffle([item, ...dist], Math.floor(rnd() * 99999)), ref: item
        });
      } else if (bType === 'R_ZH_TR' || bType === 'R_TR_ZH') {
        const dist = pickDistractors(item, sents, 3, rnd);
        qs.push({
          skill: 'R', type: bType, item, hidePinyin: hidePinyinReading,
          options: seededShuffle([item, ...dist], Math.floor(rnd() * 99999)), ref: item
        });
      } else {
        const dist = pickDistractors(item, words, 3, rnd);
        qs.push({
          skill: 'R', type: bType, item,
          options: seededShuffle([item, ...dist], Math.floor(rnd() * 99999)), ref: item
        });
      }
    });

    // === 4. 5 CÂU VIẾT (w[9..12], s[6]) ===
    const wWords = [setWords[9], setWords[10], setWords[11], setWords[12]];
    bp.W.forEach((bType, k) => {
      if (bType === 'W_SCRAMBLE') {
        const sent = setSents[6];
        const tokens = tokenizeSentenceForScramble(sent);
        if (tokens.length >= 2) {
          let shuffledTokens = seededShuffle(tokens, Math.floor(rnd() * 99999));
          if (shuffledTokens.join('') === tokens.join('') && tokens.length > 1) {
            shuffledTokens = [shuffledTokens[shuffledTokens.length - 1], ...shuffledTokens.slice(0, -1)];
          }
          qs.push({
            skill: 'W', type: 'W_SCRAMBLE', item: sent,
            answerStr: tokens.join(''),
            tiles: shuffledTokens.map((txt, tid) => ({ tid, txt })),
            ref: sent
          });
          return;
        }
      }
      const wItem = wWords[Math.min(k, wWords.length - 1)];
      qs.push({
        skill: 'W',
        type: bType === 'W_BLIND' ? 'W_BLIND' : 'W_GUIDE',
        item: wItem,
        ref: wItem
      });
    });

    // Đề 8–10 trộn xen kẽ 4 kỹ năng cho đúng cảm giác tổng ôn nâng cao
    return meta.mix ? seededShuffle(qs, 5500 + setId * 131) : qs;
  }

  // ===== ÂM THANH & CHẤM ĐIỂM GIỌNG NÓI =====
  function stopRuntime() {
    micOn = false;
    if (writerTimer) { clearTimeout(writerTimer); writerTimer = null; }
    if (activeRec) {
      try { activeRec.onresult = null; activeRec.onerror = null; activeRec.onend = null; activeRec.abort(); } catch (e) {}
      activeRec = null;
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function speakZh(itemOrStr, slow = false) {
    const str = typeof itemOrStr === 'string' ? itemOrStr : (itemOrStr && itemOrStr.hanzi);
    if (!str || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setTimeout(() => {
      const u = new SpeechSynthesisUtterance(str);
      u.lang = 'zh-CN';
      u.rate = slow ? 0.54 : 0.84;
      window.speechSynthesis.speak(u);
    }, 55);
  }

  function sameChar(a, b) {
    if (a === b) return true;
    for (const g of HOMOPHONES) if (g.includes(a) && g.includes(b)) return true;
    return false;
  }

  function scoreSpeech(targetHanzi, transcripts) {
    const t = Array.from(cleanZh(targetHanzi));
    if (!t.length) return { score: 0, heard: '' };
    let best = 0;
    let bestHeard = '';
    transcripts.forEach((raw) => {
      const h = Array.from(cleanZh(raw));
      if (!h.length) return;
      if (!bestHeard) bestHeard = raw;
      const dp = Array.from({ length: t.length + 1 }, () => new Array(h.length + 1).fill(0));
      for (let i = 0; i <= t.length; i++) dp[i][0] = i;
      for (let j = 0; j <= h.length; j++) dp[0][j] = j;
      for (let i = 1; i <= t.length; i++) {
        for (let j = 1; j <= h.length; j++) {
          const c = sameChar(t[i - 1], h[j - 1]) ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + c);
        }
      }
      const maxL = Math.max(t.length, h.length);
      let pct = Math.round(((maxL - dp[t.length][h.length]) / maxL) * 100);
      if (h.length > t.length) {
        for (let s = 0; s <= h.length - t.length; s++) {
          let ok = true;
          for (let k = 0; k < t.length; k++) if (!sameChar(t[k], h[s + k])) { ok = false; break; }
          if (ok) { pct = Math.max(pct, h.length - t.length <= 2 ? 92 : 82); break; }
        }
      }
      if (pct > best) { best = pct; bestHeard = raw; }
    });
    return { score: Math.min(100, Math.max(0, best)), heard: bestHeard };
  }

  // ===== CHÈN CSS =====
  function injectStyles() {
    if ($id('update-2-3-r10-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-2-3-r10-styles';
    style.textContent = `
      /* Đồng bộ Thanh Menu Đáy (ui_nav.js) — hiển thị trong tab Luyện tập */
      #view-map.nav-tab-lessons #r4-hub-bar,
      #view-map.nav-tab-games #r4-hub-bar,
      #view-map.nav-tab-dict #r4-hub-bar {
        display: none !important;
      }
      #view-map.nav-tab-practice #r4-hub-bar {
        display: block !important;
        margin: 0 0 14px !important;
      }
      #view-map.nav-tab-practice #r4-hub-bar button {
        padding: 18px 16px !important;
        font-size: 0.98rem !important;
        border-radius: 20px !important;
      }

      .r4-hub-bar { margin: -8px 0 18px; }
      .r4-hub-btn {
        width: 100%;
        border: 2px solid #FFD166;
        border-radius: 16px;
        padding: 12px 14px;
        background: linear-gradient(135deg, rgba(0, 119, 182, 0.96), rgba(123, 44, 191, 0.95));
        color: #FFFFFF;
        font-size: 0.92rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(0, 180, 216, 0.32);
      }
      .r4-hub-btn:active { transform: scale(0.97); }

      .r4-modal { z-index: 68; }
      .r4-box {
        max-width: 520px;
        max-height: 92vh;
        display: flex;
        flex-direction: column;
      }
      .r4-vpill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #0077B6;
        background: #E0F7FF;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .r4-sub {
        font-size: 0.82rem;
        font-weight: 700;
        color: #5A467A;
        margin: 0 0 10px;
        line-height: 1.4;
      }
      .r4-list {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 9px;
        padding-right: 2px;
      }
      .r4-set-card {
        width: 100%;
        border: 2px solid #E3D2FA;
        background: #FAF7FF;
        border-radius: 16px;
        padding: 11px 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        text-align: left;
        cursor: pointer;
      }
      .r4-set-card.passed {
        border-color: #00C853;
        background: #F0FFF6;
      }
      .r4-set-left { min-width: 0; flex: 1; }
      .r4-lvl-tag {
        display: inline-block;
        font-size: 0.68rem;
        font-weight: 900;
        padding: 2px 8px;
        border-radius: 999px;
        margin-bottom: 4px;
      }
      .r4-lvl-basic { background: #E2F8EB; color: #008A45; }
      .r4-lvl-mid { background: #FFF2DC; color: #B45309; }
      .r4-lvl-adv { background: #FFE6F2; color: #C4126B; }
      .r4-set-title { font-size: 0.94rem; font-weight: 900; color: #1E1038; }
      .r4-set-sub { font-size: 0.76rem; font-weight: 700; color: #6B5A8E; margin-top: 2px; }
      .r4-set-right { display: flex; flex-direction: column; align-items: flex-end; gap: 5px; flex-shrink: 0; }
      .r4-score-tag {
        font-size: 0.74rem;
        font-weight: 900;
        padding: 2px 8px;
        border-radius: 999px;
        background: #EFE4FF;
        color: #7B2CBF;
      }
      .r4-set-card.passed .r4-score-tag { background: #D8F8E5; color: #008A45; }
      .r4-go-tag {
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 0.76rem;
        font-weight: 900;
        padding: 6px 10px;
        border-radius: 10px;
      }

      /* Màn hình làm đề */
      .r4-play-scroll { overflow-y: auto; flex: 1; padding-right: 2px; }
      .r4-top-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      .r4-back-btn {
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #1E1038;
        font-size: 0.78rem;
        font-weight: 800;
        padding: 6px 10px;
        border-radius: 10px;
        cursor: pointer;
      }
      .r4-step-pill { font-size: 0.84rem; font-weight: 900; color: #7B2CBF; }
      .r4-bar-track {
        width: 100%;
        height: 8px;
        background: #EFE4FF;
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 10px;
      }
      .r4-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, #FF2E93, #00F0FF);
        transition: width 0.25s ease;
      }
      .r4-skill-badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 999px;
        font-size: 0.8rem;
        font-weight: 900;
        color: #FFFFFF;
        margin-bottom: 9px;
      }
      .r4-sk-L { background: linear-gradient(135deg, #00B4D8, #0077B6); }
      .r4-sk-S { background: linear-gradient(135deg, #FF2E93, #9B5DE5); }
      .r4-sk-R { background: linear-gradient(135deg, #FF9F1C, #E63946); }
      .r4-sk-W { background: linear-gradient(135deg, #00C853, #00897B); }

      .r4-card {
        background: linear-gradient(160deg, #FFFFFF, #F6F0FF);
        border: 2.5px solid #9B5DE5;
        border-radius: 20px;
        padding: 15px 12px;
        text-align: center;
        margin-bottom: 12px;
      }
      .r4-prompt { font-size: 0.84rem; font-weight: 800; color: #5A467A; margin-bottom: 8px; }
      .r4-big-zh { font-size: 2.35rem; font-weight: 900; color: #1E1038; line-height: 1.2; margin: 4px 0; }
      .r4-med-zh { font-size: 1.38rem; font-weight: 900; color: #1E1038; line-height: 1.35; margin: 4px 0; }
      .r4-big-icon { font-size: 3.6rem; line-height: 1.1; margin: 4px 0; }
      .r4-mean-line { font-size: 1rem; font-weight: 900; color: #3B2361; margin-top: 4px; }
      .r4-audio-row { display: flex; justify-content: center; gap: 8px; margin: 8px 0 4px; }
      .r4-audio-btn {
        border: none;
        border-radius: 999px;
        padding: 9px 14px;
        font-size: 0.86rem;
        font-weight: 900;
        cursor: pointer;
        color: #FFFFFF;
        background: linear-gradient(135deg, #00B4D8, #0077B6);
      }
      .r4-audio-btn.slow {
        background: linear-gradient(135deg, #FFB703, #FB8500);
        color: #2B1200;
      }

      .r4-opt-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; }
      .r4-opt-list { display: flex; flex-direction: column; gap: 8px; }
      .r4-opt-btn {
        border: 2px solid #DFCEF7;
        background: #FFFFFF;
        color: #1E1038;
        border-radius: 15px;
        padding: 12px 10px;
        cursor: pointer;
        text-align: center;
        font-weight: 800;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
      }
      .r4-opt-btn:active { transform: scale(0.97); }
      .r4-opt-btn.correct { background: #DCFFE9 !important; border-color: #00C853 !important; color: #006B34 !important; }
      .r4-opt-btn.wrong { background: #FFE3E8 !important; border-color: #FF4D6D !important; color: #B81437 !important; }

      .r4-mic-btn {
        width: 100%;
        border: none;
        border-radius: 16px;
        padding: 14px;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 1rem;
        font-weight: 900;
        cursor: pointer;
      }
      .r4-mic-btn.listening { background: linear-gradient(135deg, #FF1744, #FF6D00); }
      .r4-meter { width: 100%; height: 10px; background: #EFE4FF; border-radius: 999px; overflow: hidden; margin: 10px 0 8px; }
      .r4-meter-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #FF4D6D, #FFD166, #00C853); transition: width 0.3s ease; }

      /* Khung Viết HanziWriter & Ghép câu */
      .r4-writer-tabs { display: flex; justify-content: center; gap: 6px; margin-bottom: 8px; }
      .r4-wtab {
        min-width: 38px;
        height: 38px;
        border: 2px solid #D8C5F5;
        background: #FFFFFF;
        border-radius: 10px;
        font-size: 1.2rem;
        font-weight: 900;
      }
      .r4-wtab.active { border-color: #FF2E93; background: #FFF0F7; color: #C4126B; }
      .r4-wtab.done { border-color: #00C853; background: #E2F8EB; }
      .r4-writer-pad {
        width: 215px;
        height: 215px;
        margin: 0 auto 8px;
        background: #FFFFFF;
        border: 3px solid #9B5DE5;
        border-radius: 18px;
        overflow: hidden;
        background-image:
          linear-gradient(to right, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%),
          linear-gradient(to bottom, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%);
      }
      .r4-sub-actions { display: flex; gap: 7px; margin-top: 8px; }
      .r4-sub-btn {
        flex: 1;
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #463269;
        font-size: 0.8rem;
        font-weight: 800;
        padding: 9px 6px;
        border-radius: 11px;
        cursor: pointer;
      }
      .r4-sc-drop {
        min-height: 54px;
        background: #F8F4FF;
        border: 2px dashed #9B5DE5;
        border-radius: 15px;
        padding: 8px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 6px;
        margin-bottom: 10px;
      }
      .r4-sc-bank {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 7px;
        margin-bottom: 10px;
      }
      .r4-tile {
        border: 2px solid #D8C5F5;
        background: #FFFFFF;
        color: #1E1038;
        font-size: 1.15rem;
        font-weight: 900;
        padding: 8px 13px;
        border-radius: 12px;
        cursor: pointer;
        box-shadow: 0 2px 6px rgba(30, 16, 56, 0.08);
      }
      .r4-tile.placed { border-color: #FF2E93; background: #FFF0F7; color: #C4126B; }
      .r4-tile.used { opacity: 0.25; pointer-events: none; }

      .r4-fb {
        text-align: center;
        font-size: 0.9rem;
        font-weight: 900;
        min-height: 24px;
        margin-top: 9px;
        line-height: 1.35;
      }

      /* Kết quả 4 kỹ năng */
      .r4-res-wrap { overflow-y: auto; flex: 1; text-align: center; }
      .r4-res-score { font-size: 2.1rem; font-weight: 900; color: #1E1038; margin: 2px 0; }
      .r4-sk-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 7px;
        margin: 10px 0;
      }
      .r4-sk-card {
        background: #FAF7FF;
        border: 1.5px solid #E3D2FA;
        border-radius: 13px;
        padding: 8px;
      }
      .r4-sk-card strong { display: block; font-size: 1.05rem; color: #1E1038; margin-top: 2px; }
      .r4-tip-box {
        background: #FFF7E0;
        color: #B45309;
        font-size: 0.82rem;
        font-weight: 800;
        padding: 8px 10px;
        border-radius: 11px;
        margin-bottom: 10px;
      }
      .r4-miss-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        text-align: left;
        background: #FFF3F6;
        border: 1.5px solid #FFC2D1;
        border-radius: 12px;
        padding: 8px 10px;
        margin-bottom: 6px;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== NÚT NGOÀI TAB LUYỆN TẬP =====
  function ensureHubButton() {
    if ($id('r4-hub-bar')) return true;
    const islandList = $id('island-list');
    if (!islandList || !islandList.parentNode) return false;
    const bar = document.createElement('div');
    bar.id = 'r4-hub-bar';
    bar.className = 'r4-hub-bar';
    bar.innerHTML = `<button id="btn-open-r4" class="r4-hub-btn" type="button"></button>`;
    islandList.parentNode.insertBefore(bar, islandList);
    $id('btn-open-r4').addEventListener('click', openModal);
    updateHubButton();
    return true;
  }

  function updateHubButton() {
    const btn = $id('btn-open-r4');
    if (!btn) return;
    const passed = SET_META.filter((m) => (store.best[m.id] || 0) >= 16).length;
    btn.textContent = tt().hubBtn(passed, SET_META.length);
  }

  function ensureModal() {
    if ($id('modal-r4')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-r4';
    modal.className = 'modal r4-modal hidden';
    modal.innerHTML = `
      <div class="modal-content r4-box">
        <div class="modal-header">
          <h2 id="r4-title"></h2>
          <button id="btn-close-r4" class="close-btn" type="button">✕</button>
        </div>
        <div id="r4-body" style="display:flex;flex-direction:column;flex:1;min-height:0;"></div>
      </div>
    `;
    document.body.appendChild(modal);
    $id('btn-close-r4').addEventListener('click', () => {
      stopRuntime();
      $id('modal-r4').classList.add('hidden');
    });
  }

  function openModal() {
    ensureModal();
    viewMode = 'list';
    $id('modal-r4').classList.remove('hidden');
    renderView();
  }

  function renderView() {
    $id('r4-title').innerHTML = `${tt().modalTitle}<span class="r4-vpill">v2.3</span>`;
    if (viewMode === 'list') renderSetList();
    else if (viewMode === 'play') renderQuestion();
    else renderResult();
  }

  // ===== MÀN HÌNH 1: DANH SÁCH 10 BỘ ĐỀ =====
  function renderSetList() {
    stopRuntime();
    const body = $id('r4-body');
    const { words, sents } = getGlobalBanks();
    if (words.length < 130 || sents.length < 70) {
      body.innerHTML = `<p class="r4-sub">${tt().loading}</p>`;
      return;
    }

    const lang = getLang();
    body.innerHTML = `<p class="r4-sub">${tt().modalSub}</p><div id="r4-list" class="r4-list"></div>`;
    const listEl = $id('r4-list');

    SET_META.forEach((m) => {
      const best = store.best[m.id];
      const hasBest = typeof best === 'number';
      const passed = hasBest && best >= 16;
      const lvlCls = m.lvl === 'basic' ? 'r4-lvl-basic' : (m.lvl === 'mid' ? 'r4-lvl-mid' : 'r4-lvl-adv');
      const lvlTxt = m.lvl === 'basic' ? tt().lvlBasic : (m.lvl === 'mid' ? tt().lvlMid : tt().lvlAdv);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'r4-set-card' + (passed ? ' passed' : '');
      card.innerHTML = `
        <div class="r4-set-left">
          <span class="r4-lvl-tag ${lvlCls}">${lvlTxt}</span>
          <div class="r4-set-title">${esc(lang === 'en' ? m.en : m.vi)}</div>
          <div class="r4-set-sub">${tt().setSub}</div>
        </div>
        <div class="r4-set-right">
          <span class="r4-score-tag">${hasBest ? tt().bestScore(best) : tt().notTried}</span>
          <span class="r4-go-tag">${tt().startBtn}</span>
        </div>
      `;
      card.addEventListener('click', () => startSet(m.id));
      listEl.appendChild(card);
    });
  }

  // ===== MÀN HÌNH 2: LÀM 20 CÂU HỎI =====
  function startSet(setId) {
    stopRuntime();
    activeSetId = setId;
    questions = buildSetQuestions(setId);
    if (!questions.length) return;
    qIdx = 0;
    skillScores = { L: 0, S: 0, R: 0, W: 0 };
    missedLog = [];
    viewMode = 'play';
    renderQuestion();
  }

  function skillLabel(sk) {
    if (sk === 'L') return tt().skL;
    if (sk === 'S') return tt().skS;
    if (sk === 'R') return tt().skR;
    return tt().skW;
  }

  function renderQuestion() {
    stopRuntime();
    const q = questions[qIdx];
    if (!q) { finishSet(); return; }

    qLocked = false;
    speakFails = 0;
    writerCharIdx = 0;
    scramblePlaced = [];

    const total = questions.length;
    const pct = Math.round(((qIdx + 1) / total) * 100);
    const totalScore = skillScores.L + skillScores.S + skillScores.R + skillScores.W;

    const body = $id('r4-body');
    body.innerHTML = `
      <div class="r4-play-scroll">
        <div class="r4-top-row">
          <button id="r4-btn-back" class="r4-back-btn" type="button">${tt().backList}</button>
          <span class="r4-step-pill">${qIdx + 1} / ${total} • ⭐ ${totalScore}</span>
        </div>
        <div class="r4-bar-track"><div class="r4-bar-fill" style="width:${pct}%"></div></div>
        <div style="text-align:center;">
          <span class="r4-skill-badge r4-sk-${q.skill}">${skillLabel(q.skill)}</span>
        </div>
        <div id="r4-card" class="r4-card"></div>
        <div id="r4-interact"></div>
        <div id="r4-fb" class="r4-fb"></div>
      </div>
    `;

    $id('r4-btn-back').addEventListener('click', () => {
      stopRuntime();
      viewMode = 'list';
      renderSetList();
    });

    if (q.skill === 'L') renderListeningQ(q);
    else if (q.skill === 'S') renderSpeakingQ(q);
    else if (q.skill === 'R') renderReadingQ(q);
    else renderWritingQ(q);
  }

  function resolveAnswer(isCorrect, q, delayMs = 1150) {
    if (qLocked) return;
    qLocked = true;
    stopRuntime();

    const fb = $id('r4-fb');
    if (isCorrect) {
      skillScores[q.skill] += 1;
      if (typeof playSfx === 'function') playSfx('correct');
      if (fb && !fb.textContent) {
        fb.textContent = tt().okMsg;
        fb.style.color = '#008A45';
      }
    } else {
      missedLog.push({ skill: q.skill, ref: q.ref });
      if (typeof playSfx === 'function') playSfx('wrong');
      if (fb && !fb.textContent) {
        fb.textContent = tt().errMsg;
        fb.style.color = '#C4126B';
      }
      if (q.skill !== 'L') speakZh(q.ref.hanzi, false);
    }

    writerTimer = setTimeout(() => {
      qIdx += 1;
      if (qIdx < questions.length) renderQuestion();
      else finishSet();
    }, delayMs);
  }

  // --- 1. NGHE (5 CẤU TRÚC) ---
  function renderListeningQ(q) {
    const lang = getLang();
    const card = $id('r4-card');
    const inter = $id('r4-interact');

    const audioHtml = `
      <div class="r4-audio-row">
        <button id="r4-a-norm" class="r4-audio-btn" type="button">${tt().btnListen}</button>
        <button id="r4-a-slow" class="r4-audio-btn slow" type="button">${tt().btnSlow}</button>
      </div>
    `;

    if (q.type === 'L_TF') {
      const mText = lang === 'en' ? q.shown.en : q.shown.vi;
      card.innerHTML = `
        <div class="r4-prompt">${tt().pLTf}</div>
        ${audioHtml}
        <div class="r4-big-icon">${esc(q.shown.icon)}</div>
        <div class="r4-mean-line">${esc(mText)}</div>
      `;
      inter.innerHTML = `
        <div class="r4-opt-grid">
          <button class="r4-opt-btn" data-val="true" type="button" style="font-size:1rem;padding:15px;">${tt().btnTrue}</button>
          <button class="r4-opt-btn" data-val="false" type="button" style="font-size:1rem;padding:15px;">${tt().btnFalse}</button>
        </div>
      `;
      inter.querySelectorAll('.r4-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (qLocked) return;
          const picked = btn.dataset.val === 'true';
          const ok = picked === q.isMatch;
          inter.querySelectorAll('.r4-opt-btn').forEach((b) => {
            b.disabled = true;
            if ((b.dataset.val === 'true') === q.isMatch) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          resolveAnswer(ok, q);
        });
      });
    } else {
      const pMap = { L_MEAN: tt().pLMean, L_HANZI: tt().pLHanzi, L_IMG: tt().pLImg, L_SENT: tt().pLSent };
      card.innerHTML = `<div class="r4-prompt">${pMap[q.type]}</div>${audioHtml}`;
      const wrap = document.createElement('div');
      wrap.className = q.type === 'L_SENT' ? 'r4-opt-list' : 'r4-opt-grid';

      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'r4-opt-btn';
        btn.dataset.id = opt.id;
        if (q.type === 'L_HANZI') {
          btn.innerHTML = `<span style="font-size:1.75rem;font-weight:900;">${esc(opt.hanzi)}</span>`;
        } else if (q.type === 'L_IMG') {
          btn.innerHTML = `<span style="font-size:2.8rem;">${esc(opt.icon)}</span>`;
        } else {
          const txt = lang === 'en' ? opt.en : opt.vi;
          btn.innerHTML = `<span>${esc(opt.icon || '💬')} ${esc(txt)}</span>`;
        }
        btn.addEventListener('click', () => {
          if (qLocked) return;
          const ok = opt.id === q.item.id;
          wrap.querySelectorAll('.r4-opt-btn').forEach((b) => {
            b.disabled = true;
            if (b.dataset.id === String(q.item.id)) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          resolveAnswer(ok, q);
        });
        wrap.appendChild(btn);
      });
      inter.appendChild(wrap);
    }

    $id('r4-a-norm').addEventListener('click', () => speakZh(q.item.hanzi, false));
    $id('r4-a-slow').addEventListener('click', () => speakZh(q.item.hanzi, true));
    speakZh(q.item.hanzi, false);
  }

  // --- 2. NÓI (4 CẤU TRÚC + DỰ PHÒNG KHÔNG KẸT TRÊN IPHONE) ---
  function renderSpeakingQ(q) {
    const lang = getLang();
    const card = $id('r4-card');
    const inter = $id('r4-interact');
    const mean = lang === 'en' ? q.item.en : q.item.vi;

    if (q.type === 'S_REFLEX_W') {
      card.innerHTML = `
        <div class="r4-prompt">${tt().pSReflexW}</div>
        <div class="r4-big-icon">${esc(q.item.icon)}</div>
        <div class="r4-mean-line" style="font-size:1.25rem;">${esc(mean)}</div>
      `;
    } else if (q.type === 'S_IMG_W') {
      card.innerHTML = `
        <div class="r4-prompt">${tt().pSImgW}</div>
        <div class="r4-big-icon" style="font-size:4.4rem;">${esc(q.item.icon)}</div>
      `;
    } else if (q.type === 'S_SENT') {
      card.innerHTML = `
        <div class="r4-prompt">${tt().pSSent}</div>
        <div class="r4-med-zh">${esc(q.item.hanzi)}</div>
        ${q.hidePinyin ? '' : `<div class="dt-py" style="font-size:0.94rem;font-weight:800;margin-top:3px;">${esc(q.item.pinyin)}</div>`}
        <div class="r4-mean-line" style="font-size:0.88rem;color:#5A467A;">${esc(mean)}</div>
        <div class="r4-audio-row"><button id="r4-s-sample" class="r4-audio-btn" type="button">${tt().btnListen}</button></div>
      `;
    } else {
      card.innerHTML = `
        <div class="r4-prompt">${tt().pSReadW}</div>
        <div class="r4-big-zh">${esc(q.item.icon)} ${esc(q.item.hanzi)}</div>
        <div class="dt-py" style="font-size:1rem;font-weight:800;">${esc(q.item.pinyin)}</div>
        <div class="r4-mean-line" style="font-size:0.88rem;color:#5A467A;">${esc(mean)}</div>
        <div class="r4-audio-row"><button id="r4-s-sample" class="r4-audio-btn" type="button">${tt().btnListen}</button></div>
      `;
    }

    const sampleBtn = $id('r4-s-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', () => speakZh(q.item.hanzi, false));

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    inter.innerHTML = `
      <button id="r4-mic-btn" class="r4-mic-btn" type="button">${tt().btnMicIdle}</button>
      <div class="r4-meter"><div id="r4-meter-fill" class="r4-meter-fill"></div></div>
      <div class="r4-sub-actions">
        <button id="r4-fb-switch" class="r4-sub-btn hidden" type="button">${tt().btnFallback}</button>
        <button id="r4-skip-btn" class="r4-sub-btn" type="button">${tt().btnSkip}</button>
      </div>
    `;

    const switchBtn = $id('r4-fb-switch');
    switchBtn.addEventListener('click', () => {
      stopRuntime();
      q.skill = 'S';
      q.type = q.isSent ? 'L_SENT' : 'L_MEAN';
      q.options = q.fallbackOptions;
      renderListeningQ(q);
    });
    $id('r4-skip-btn').addEventListener('click', () => resolveAnswer(false, q, 1000));

    const micBtn = $id('r4-mic-btn');
    if (!SpeechRec) {
      micBtn.disabled = true;
      micBtn.style.opacity = '0.45';
      $id('r4-fb').textContent = tt().sNoMic;
      $id('r4-fb').style.color = '#B45309';
      switchBtn.classList.remove('hidden');
      return;
    }

    micBtn.addEventListener('click', () => {
      if (qLocked) return;
      if (micOn) { stopRuntime(); micBtn.classList.remove('listening'); micBtn.textContent = tt().btnMicIdle; return; }
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      try {
        const rec = new SpeechRec();
        activeRec = rec;
        rec.lang = 'zh-CN';
        rec.interimResults = false;
        rec.maxAlternatives = 5;
        micOn = true;
        micBtn.classList.add('listening');
        micBtn.textContent = tt().btnMicOn;
        $id('r4-fb').textContent = '';

        let gotRes = false;
        rec.onresult = (ev) => {
          gotRes = true;
          const trs = [];
          if (ev.results && ev.results[0]) {
            for (let i = 0; i < ev.results[0].length; i++) trs.push(ev.results[0][i].transcript);
          }
          const { score, heard } = scoreSpeech(q.item.hanzi, trs);
          const mf = $id('r4-meter-fill');
          if (mf) mf.style.width = `${score}%`;

          if (score >= 80) {
            $id('r4-fb').textContent = tt().sPass(score);
            $id('r4-fb').style.color = '#008A45';
            resolveAnswer(true, q, 1150);
          } else {
            speakFails += 1;
            if (typeof playSfx === 'function') playSfx('wrong');
            $id('r4-fb').textContent = tt().sRetry(score, heard || '...');
            $id('r4-fb').style.color = '#C4126B';
            speakZh(q.item.hanzi, false);
            if (speakFails >= 2) switchBtn.classList.remove('hidden');
          }
        };
        rec.onerror = (err) => {
          micOn = false;
          micBtn.classList.remove('listening');
          micBtn.textContent = tt().btnMicIdle;
          const c = err && err.error;
          if (c === 'not-allowed' || c === 'service-not-allowed' || c === 'audio-capture') {
            $id('r4-fb').textContent = tt().sNoMic;
            $id('r4-fb').style.color = '#B45309';
            switchBtn.classList.remove('hidden');
          } else if (!gotRes) {
            speakFails += 1;
            $id('r4-fb').textContent = tt().sNoSpeech;
            $id('r4-fb').style.color = '#B45309';
            if (speakFails >= 2) switchBtn.classList.remove('hidden');
          }
        };
        rec.onend = () => {
          micOn = false;
          activeRec = null;
          if (!qLocked) { micBtn.classList.remove('listening'); micBtn.textContent = tt().btnMicIdle; }
        };
        rec.start();
      } catch (e) {
        micOn = false;
        $id('r4-fb').textContent = tt().sNoMic;
        switchBtn.classList.remove('hidden');
      }
    });
  }

  // --- 3. ĐỌC (5 CẤU TRÚC — KHÔNG TỰ PHÁT ÂM) ---
  function renderReadingQ(q) {
    const lang = getLang();
    const card = $id('r4-card');
    const inter = $id('r4-interact');

    if (q.type === 'R_CLOZE') {
      const mText = lang === 'en' ? q.sent.en : q.sent.vi;
      card.innerHTML = `
        <div class="r4-prompt">${tt().pRCloze}</div>
        <div class="r4-med-zh">${esc(q.blanked)}</div>
        <div class="r4-mean-line" style="font-size:0.88rem;color:#5A467A;">${esc(q.sent.icon)} ${esc(mText)}</div>
      `;
      const grid = document.createElement('div');
      grid.className = 'r4-opt-grid';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'r4-opt-btn';
        btn.dataset.id = opt.id;
        btn.innerHTML = `<span style="font-size:1.55rem;font-weight:900;">${esc(opt.hanzi)}</span><span class="dt-py" style="font-size:0.8rem;">${esc(opt.pinyin)}</span>`;
        btn.addEventListener('click', () => {
          if (qLocked) return;
          const ok = opt.id === q.targetWord.id;
          grid.querySelectorAll('.r4-opt-btn').forEach((b) => {
            b.disabled = true;
            if (b.dataset.id === String(q.targetWord.id)) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          resolveAnswer(ok, q);
        });
        grid.appendChild(btn);
      });
      inter.appendChild(grid);
      return;
    }

    if (q.type === 'R_TR_ZH') {
      const mText = lang === 'en' ? q.item.en : q.item.vi;
      card.innerHTML = `
        <div class="r4-prompt">${tt().pRTrZh}</div>
        <div class="r4-med-zh">${esc(q.item.icon)} ${esc(mText)}</div>
      `;
    } else if (q.type === 'R_ZH_TR') {
      card.innerHTML = `
        <div class="r4-prompt">${tt().pRZhTr}</div>
        <div class="r4-med-zh">${esc(q.item.hanzi)}</div>
        ${q.hidePinyin ? '' : `<div class="dt-py" style="font-size:0.9rem;font-weight:800;">${esc(q.item.pinyin)}</div>`}
      `;
    } else {
      card.innerHTML = `
        <div class="r4-prompt">${q.type === 'R_PINYIN' ? tt().pRPinyin : tt().pRMean}</div>
        <div class="r4-big-zh">${esc(q.item.hanzi)}</div>
      `;
    }

    const wrap = document.createElement('div');
    wrap.className = (q.type === 'R_ZH_TR' || q.type === 'R_TR_ZH') ? 'r4-opt-list' : 'r4-opt-grid';
    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'r4-opt-btn';
      btn.dataset.id = opt.id;
      if (q.type === 'R_PINYIN') {
        btn.innerHTML = `<span class="dt-py" style="font-size:1.15rem;font-weight:900;">${esc(opt.pinyin)}</span>`;
      } else if (q.type === 'R_TR_ZH') {
        btn.innerHTML = `<span style="font-size:1.08rem;font-weight:900;">${esc(opt.hanzi)}</span>${q.hidePinyin ? '' : `<span class="dt-py" style="font-size:0.8rem;">${esc(opt.pinyin)}</span>`}`;
      } else {
        const txt = lang === 'en' ? opt.en : opt.vi;
        btn.innerHTML = `<span>${esc(opt.icon || '💬')} ${esc(txt)}</span>`;
      }
      btn.addEventListener('click', () => {
        if (qLocked) return;
        const ok = opt.id === q.item.id;
        wrap.querySelectorAll('.r4-opt-btn').forEach((b) => {
          b.disabled = true;
          if (b.dataset.id === String(q.item.id)) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');
        resolveAnswer(ok, q);
      });
      wrap.appendChild(btn);
    });
    inter.appendChild(wrap);
  }

  // --- 4. VIẾT (TẬP TÔ MẪU + VIẾT NÉT MỜ + GHÉP CÂU CHỮ HÁN) ---
  function renderWritingQ(q) {
    const lang = getLang();
    const card = $id('r4-card');
    const inter = $id('r4-interact');
    const mean = lang === 'en' ? q.item.en : q.item.vi;

    if (q.type === 'W_SCRAMBLE') {
      card.innerHTML = `
        <div class="r4-prompt">${tt().pWScramble}</div>
        <div class="r4-med-zh">${esc(q.item.icon)} ${esc(mean)}</div>
      `;
      inter.innerHTML = `
        <div id="r4-sc-drop" class="r4-sc-drop"><span style="font-size:0.8rem;color:#8474A6;font-weight:700;">${tt().scTapHint}</span></div>
        <div id="r4-sc-bank" class="r4-sc-bank"></div>
        <div class="r4-sub-actions">
          <button id="r4-sc-clear" class="r4-sub-btn" type="button">${tt().scClear}</button>
          <button id="r4-sc-check" class="primary-btn" style="flex:1.4;padding:9px;" type="button">${tt().scCheck}</button>
        </div>
      `;

      const renderTiles = () => {
        const drop = $id('r4-sc-drop');
        const bank = $id('r4-sc-bank');
        drop.innerHTML = '';
        if (!scramblePlaced.length) {
          drop.innerHTML = `<span style="font-size:0.8rem;color:#8474A6;font-weight:700;">${tt().scTapHint}</span>`;
        } else {
          scramblePlaced.forEach((tile, pos) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'r4-tile placed';
            b.textContent = tile.txt;
            b.addEventListener('click', () => {
              if (qLocked) return;
              scramblePlaced.splice(pos, 1);
              renderTiles();
            });
            drop.appendChild(b);
          });
        }
        bank.innerHTML = '';
        q.tiles.forEach((tile) => {
          const isUsed = scramblePlaced.some((p) => p.tid === tile.tid);
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'r4-tile' + (isUsed ? ' used' : '');
          b.textContent = tile.txt;
          b.addEventListener('click', () => {
            if (qLocked || isUsed) return;
            scramblePlaced.push(tile);
            renderTiles();
          });
          bank.appendChild(b);
        });
      };

      $id('r4-sc-clear').addEventListener('click', () => { if (!qLocked) { scramblePlaced = []; renderTiles(); } });
      $id('r4-sc-check').addEventListener('click', () => {
        if (qLocked || !scramblePlaced.length) return;
        const userStr = scramblePlaced.map((t) => t.txt).join('');
        const ok = userStr === q.answerStr;
        if (!ok) {
          $id('r4-fb').textContent = `${tt().errMsg} (${q.item.hanzi})`;
          $id('r4-fb').style.color = '#C4126B';
        }
        resolveAnswer(ok, q, ok ? 1150 : 2100);
      });
      renderTiles();
      return;
    }

    // Tập viết bằng HanziWriter (W_GUIDE hoặc W_BLIND)
    const isBlind = q.type === 'W_BLIND';
    const chars = extractHanziChars(q.item.hanzi);
    card.innerHTML = `
      <div class="r4-prompt">${isBlind ? tt().pWBlind : tt().pWGuide}</div>
      ${isBlind
        ? `<div class="r4-mean-line" style="font-size:1.25rem;">${esc(q.item.icon)} ${esc(mean)}</div>`
        : `<div class="r4-big-zh" style="font-size:1.85rem;">${esc(q.item.icon)} ${esc(q.item.hanzi)}</div>
           <div class="dt-py" style="font-size:0.9rem;font-weight:800;">${esc(q.item.pinyin)}</div>
           <div class="r4-mean-line" style="font-size:0.9rem;color:#5A467A;">${esc(mean)}</div>`
      }
      <div class="r4-audio-row"><button id="r4-w-listen" class="r4-audio-btn" type="button">${tt().btnListen}</button></div>
    `;
    $id('r4-w-listen').addEventListener('click', () => speakZh(q.item.hanzi, false));
    speakZh(q.item.hanzi, false);

    inter.innerHTML = `
      <div id="r4-wtabs" class="r4-writer-tabs"></div>
      <div id="r4-wpad" class="r4-writer-pad"></div>
      <div class="r4-sub-actions">
        <button id="r4-w-demo" class="r4-sub-btn" type="button">${tt().wDemo}</button>
        <button id="r4-w-reset" class="r4-sub-btn" type="button">${tt().wReset}</button>
        <button id="r4-w-skip" class="r4-sub-btn" type="button">${tt().btnSkip}</button>
      </div>
    `;

    const drawTabs = () => {
      const tb = $id('r4-wtabs');
      if (chars.length <= 1) { tb.classList.add('hidden'); return; }
      tb.classList.remove('hidden');
      tb.innerHTML = '';
      chars.forEach((ch, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'r4-wtab' + (idx === writerCharIdx ? ' active' : '') + (idx < writerCharIdx ? ' done' : '');
        b.textContent = isBlind && idx >= writerCharIdx ? '?' : ch;
        tb.appendChild(b);
      });
    };

    const mountChar = () => {
      const pad = $id('r4-wpad');
      pad.innerHTML = '';
      if (typeof HanziWriter === 'undefined') {
        $id('r4-fb').textContent = tt().wErr;
        return;
      }
      $id('r4-fb').textContent = tt().wHint;
      $id('r4-fb').style.color = '#5A467A';

      activeWriter = HanziWriter.create('r4-wpad', chars[writerCharIdx] || chars[0], {
        width: 215,
        height: 215,
        padding: 12,
        showOutline: true,
        showCharacter: false,
        strokeColor: '#1E1038',
        outlineColor: isBlind ? '#F1EBFA' : '#D6C7F7',
        drawingColor: '#FF2E93',
        drawingWidth: 22,
        showHintAfterMisses: 2,
        highlightOnComplete: true,
        onLoadCharDataError: () => { $id('r4-fb').textContent = tt().wErr; }
      });

      activeWriter.quiz({
        onComplete: () => {
          if (typeof playSfx === 'function') playSfx('correct');
          if (writerCharIdx + 1 < chars.length) {
            $id('r4-fb').textContent = tt().wNextChar;
            $id('r4-fb').style.color = '#008A45';
            writerTimer = setTimeout(() => {
              writerCharIdx += 1;
              drawTabs();
              mountChar();
            }, 600);
          } else {
            $id('r4-fb').textContent = tt().wDone;
            $id('r4-fb').style.color = '#008A45';
            resolveAnswer(true, q, 1000);
          }
        }
      });
    };

    $id('r4-w-demo').addEventListener('click', () => { if (activeWriter && !qLocked) activeWriter.animateCharacter({ onComplete: () => mountChar() }); });
    $id('r4-w-reset').addEventListener('click', () => { if (!qLocked) mountChar(); });
    $id('r4-w-skip').addEventListener('click', () => resolveAnswer(false, q, 1100));

    drawTabs();
    mountChar();
  }

  // ===== MÀN HÌNH 3: KẾT QUẢ PHÂN TÍCH 4 KỸ NĂNG =====
  function finishSet() {
    stopRuntime();
    viewMode = 'result';
    const total = skillScores.L + skillScores.S + skillScores.R + skillScores.W;

    if (total > (store.best[activeSetId] || 0)) {
      store.best[activeSetId] = total;
      saveStore();
    }

    let stars = 0;
    if (total >= 16) stars = 4;
    else if (total >= 12) stars = 2;

    if (stars > 0 && typeof state !== 'undefined' && state) {
      state.totalStars = (state.totalStars || 0) + stars;
      if (typeof saveState === 'function') saveState();
      if (typeof updateHeaderUI === 'function') updateHeaderUI();
      if (typeof touchStudyStreak === 'function') touchStudyStreak();
    }
    if (total >= 16) {
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    }
    renderResult();
  }

  function renderResult() {
    const total = skillScores.L + skillScores.S + skillScores.R + skillScores.W;
    const lang = getLang();

    let emoji = '💪', title = tt().resLow, rew = tt().rew0;
    if (total >= 16) { emoji = '🏆'; title = tt().resWin; rew = tt().rew4; }
    else if (total >= 12) { emoji = '👏'; title = tt().resGood; rew = tt().rew2; }

    // Tìm kỹ năng điểm thấp nhất để gợi ý ôn thêm
    const entries = [
      { k: 'L', v: skillScores.L, lbl: tt().skL },
      { k: 'S', v: skillScores.S, lbl: tt().skS },
      { k: 'R', v: skillScores.R, lbl: tt().skR },
      { k: 'W', v: skillScores.W, lbl: tt().skW }
    ].sort((a, b) => a.v - b.v);
    const tipText = entries[0].v < 4 ? tt().weakTip(entries[0].lbl) : tt().allStrong;

    const body = $id('r4-body');
    body.innerHTML = `
      <div class="r4-res-wrap">
        <div style="font-size:3.2rem;">${emoji}</div>
        <h3 style="margin:4px 0;color:#C4126B;font-size:1.18rem;">${title}</h3>
        <div class="r4-res-score">${total} / 20</div>
        <div style="font-size:0.86rem;font-weight:800;color:#008A45;margin-bottom:8px;">${rew}</div>

        <div class="r4-sk-grid">
          <div class="r4-sk-card">${tt().skL}<strong>${skillScores.L}/5</strong></div>
          <div class="r4-sk-card">${tt().skS}<strong>${skillScores.S}/5</strong></div>
          <div class="r4-sk-card">${tt().skR}<strong>${skillScores.R}/5</strong></div>
          <div class="r4-sk-card">${tt().skW}<strong>${skillScores.W}/5</strong></div>
        </div>

        <div class="r4-tip-box">${tipText}</div>

        <div class="result-actions" style="margin-bottom:12px;">
          <button id="r4-btn-retry" class="primary-btn" type="button">${tt().btnRetry}</button>
          <button id="r4-btn-other" class="secondary-btn" type="button">${tt().btnOther}</button>
        </div>

        <div style="text-align:left;font-size:0.82rem;font-weight:900;color:#7B2CBF;margin-bottom:6px;">
          ${missedLog.length ? tt().missedHdr : tt().noMissed}
        </div>
        <div id="r4-miss-list"></div>
      </div>
    `;

    $id('r4-btn-retry').addEventListener('click', () => startSet(activeSetId));
    $id('r4-btn-other').addEventListener('click', () => { viewMode = 'list'; renderSetList(); });

    const ml = $id('r4-miss-list');
    missedLog.forEach((m) => {
      const ref = m.ref;
      const mean = lang === 'en' ? (ref.en || ref.vi) : (ref.vi || ref.en);
      const row = document.createElement('div');
      row.className = 'r4-miss-row';
      row.innerHTML = `
        <div style="min-width:0;flex:1;">
          <div style="font-size:0.98rem;font-weight:900;color:#1E1038;">${skillLabel(m.skill)} • ${esc(ref.hanzi)}</div>
          <div style="font-size:0.78rem;font-weight:700;color:#5A467A;">${esc(ref.pinyin)} — ${esc(mean)}</div>
        </div>
        <button class="r4-audio-btn" style="padding:7px 11px;" type="button">🔊</button>
      `;
      row.querySelector('button').addEventListener('click', () => speakZh(ref.hanzi, false));
      ml.appendChild(row);
    });
  }

  // ===== KHỞI TẠO =====
  function initR4Addon() {
    injectStyles();
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensureHubButton() || tries > 55) clearInterval(timer);
    }, 180);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateHubButton();
          if ($id('modal-r4') && !$id('modal-r4').classList.contains('hidden')) {
            if (viewMode === 'list') renderSetList();
            else if (viewMode === 'result') renderResult();
          }
        }, 35);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initR4Addon);
  } else {
    initR4Addon();
  }
})();
