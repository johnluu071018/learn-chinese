// ===== LEARN CHINESE - UPDATE 3.1.1 (COHESIVE DIALOGUE VIEW FOR 100 REAL-LIFE TOPICS) =====
(function () {
  const LT_STORAGE_KEY = 'hsk_life_topics_v1';
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  const CAT_LABELS = {
    food:      { icon: '🍜', vi: 'Ăn uống',     en: 'Food & Drink' },
    shop:      { icon: '🛍️', vi: 'Mua sắm',     en: 'Shopping' },
    transport: { icon: '🚇', vi: 'Giao thông',  en: 'Transport' },
    travel:    { icon: '✈️', vi: 'Du lịch',     en: 'Travel' },
    health:    { icon: '🏥', vi: 'Sức khỏe',    en: 'Health' },
    home:      { icon: '🏠', vi: 'Đời sống',    en: 'Daily Life' },
    finance:   { icon: '💳', vi: 'Ngân hàng',   en: 'Banking' },
    work:      { icon: '💼', vi: 'Công sở',     en: 'Work & Study' },
    social:    { icon: '🤝', vi: 'Xã hội',      en: 'Social' },
    leisure:   { icon: '🎉', vi: 'Giải trí',    en: 'Leisure' }
  };

  const LT_TEXT = {
    vi: {
      heroTitle: '💬 Chủ Đề Hội Thoại Thực Tế',
      heroSub: (tCnt, sCnt, done) => `${tCnt} tình huống hội thoại liền mạch (lộ trình 100 chủ đề) • ${sCnt} lượt thoại • Đã đọc chuẩn ${done} câu`,
      searchPh: 'Tìm chủ đề hoặc câu thoại (cà phê, lẩu, dị ứng, pinyin...)...',
      catAll: (n) => `📚 Tất cả (${n})`,
      catFav: (n) => `⭐ Đã lưu (${n})`,
      cardMeta: (done, tot) => `${done}/${tot} câu chuẩn`,
      emptySearch: 'Không tìm thấy chủ đề hoặc câu thoại nào khớp!',
      emptyFav: 'Bạn chưa lưu câu thoại nào. Bấm biểu tượng ☆ ở từng câu để lưu nhanh nhé!',
      favModalTitle: '⭐ Câu Thoại Giao Tiếp Đã Lưu',
      prevTopic: '◀️ Chủ đề trước',
      nextTopic: 'Chủ đề tiếp ▶️',
      autoStart: '▶️ Nghe cả đoạn',
      autoStop: '⏹️ Dừng phát',
      biOn: '🔊 Trung + Việt',
      biOff: '🔊 Chỉ Trung',
      voiceAuto: '🔊 Giọng: Tự động',
      voiceOnline: '🌐 Giọng: Online',
      hideMean: '👁️ Hiện nghĩa',
      showMean: '🙈 Ẩn nghĩa',
      btnListen: '🔊 Nghe',
      btnSlow: '🐢 Chậm',
      btnSpeak: '🎙️ Đọc theo',
      btnListening: '🔴 Đang nghe...',
      okBadge: '✅ Chuẩn',
      sPass: (p) => `🎉 Quá chuẩn (${p}%)!`,
      sRetry: (p, h) => `💡 Đạt ${p}% (cần ≥ 80%). Máy nghe: "${h}". Đọc chậm rõ lại nhé!`,
      sNoSpeech: '🤔 Chưa nghe rõ giọng, bấm nút Đọc theo thử lại nhé!',
      sNoSupport: '⚠️ Trình duyệt này không hỗ trợ nhận diện giọng nói. Hãy bấm 🔊 Nghe và đọc nhẩm theo!',
      rewardToast: '🌟 Xuất sắc! Bạn vừa đọc chuẩn thêm 5 câu hội thoại (+2 ⭐)!',
      searchResTitle: (n) => `🔍 Tìm thấy ${n} câu thoại khớp trong các chủ đề:`
    },
    en: {
      heroTitle: '💬 Real-Life Chinese Dialogues',
      heroSub: (tCnt, sCnt, done) => `${tCnt} cohesive dialogues (100-topic roadmap) • ${sCnt} lines • ${done} mastered`,
      searchPh: 'Search topics or dialogue lines (café, hotpot, allergy...)...',
      catAll: (n) => `📚 All (${n})`,
      catFav: (n) => `⭐ Saved (${n})`,
      cardMeta: (done, tot) => `${done}/${tot} mastered`,
      emptySearch: 'No matching topics or lines found!',
      emptyFav: 'No saved lines yet. Tap ☆ on any line to bookmark it!',
      favModalTitle: '⭐ Saved Real-Life Lines',
      prevTopic: '◀️ Prev Topic',
      nextTopic: 'Next Topic ▶️',
      autoStart: '▶️ Play Dialogue',
      autoStop: '⏹️ Stop',
      biOn: '🔊 ZH + EN',
      biOff: '🔊 ZH Only',
      voiceAuto: '🔊 ZH: Auto',
      voiceOnline: '🌐 ZH: Online',
      hideMean: '👁️ Meaning On',
      showMean: '🙈 Meaning Off',
      btnListen: '🔊 Listen',
      btnSlow: '🐢 Slow',
      btnSpeak: '🎙️ Speak',
      btnListening: '🔴 Listening...',
      okBadge: '✅ Done',
      sPass: (p) => `🎉 Spot on (${p}%)!`,
      sRetry: (p, h) => `💡 ${p}% (need ≥ 80%). Heard: "${h}". Try speaking clearly!`,
      sNoSpeech: '🤔 Could not hear clearly, tap Speak to try again!',
      sNoSupport: '⚠️ Speech recognition unavailable here. Tap Listen and shadow aloud!',
      rewardToast: '🌟 Awesome! 5 more real-life lines mastered (+2 ⭐)!',
      searchResTitle: (n) => `🔍 Found ${n} matching lines across topics:`
    }
  };

  const HOMOPHONES = ['他她它', '的得地', '做坐', '在再', '么吗', '两俩'];
  const DIGITS_ZH = { '0': '零', '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六', '7': '七', '8': '八', '9': '九' };

  let ltState = loadLtState();
  let activeCat = 'all';
  let searchQuery = '';
  let modalMode = 'topic';
  let activeTopicIdx = 0;
  let hideMeaning = false;
  let bilingualAuto = true;

  let autoActive = false;
  let autoTimer = null;
  let playingSid = null;
  let playTok = 0;
  let ltAudio = null;
  let cachedVoices = [];
  let activeRec = null;
  let activeRecId = null;
  let feedbackMap = {};

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }
  function tt() {
    return LT_TEXT[getLang()] || LT_TEXT.vi;
  }
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function normSearch(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/ü/g, 'u').trim();
  }

  function loadLtState() {
    try {
      const raw = localStorage.getItem(LT_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          spoken: p.spoken && typeof p.spoken === 'object' ? p.spoken : {},
          favs: p.favs && typeof p.favs === 'object' ? p.favs : {},
          voiceMode: p.voiceMode === 'online' ? 'online' : 'auto',
          rewardMilestones: Number(p.rewardMilestones) || 0
        };
      }
    } catch (e) {}
    return { spoken: {}, favs: {}, voiceMode: 'auto', rewardMilestones: 0 };
  }
  function saveLtState() {
    localStorage.setItem(LT_STORAGE_KEY, JSON.stringify(ltState));
  }

  function getBank() {
    return Array.isArray(window.LIFE_TOPICS_BANK) ? window.LIFE_TOPICS_BANK : [];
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
  function ensureAudioEl() {
    if (!ltAudio) {
      ltAudio = new Audio();
      ltAudio.preload = 'auto';
      ltAudio.setAttribute('playsinline', '');
    }
    return ltAudio;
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
  function stopAudioAndAuto() {
    playTok += 1;
    autoActive = false;
    playingSid = null;
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    if (ltAudio) { try { ltAudio.onended = null; ltAudio.onerror = null; ltAudio.pause(); } catch (e) {} }
    if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    if (activeRec) {
      try { activeRec.onresult = null; activeRec.onerror = null; activeRec.onend = null; activeRec.abort(); } catch (e) {}
      activeRec = null;
    }
    activeRecId = null;
  }
  function playOnlineZh(text, slow, tok, cb) {
    if (tok !== playTok) return;
    const a = ensureAudioEl();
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
      a.playbackRate = slow ? 0.72 : 1.0;
      wd = setTimeout(() => fin(false), Math.max(4800, text.length * 520 + 2800));
      const p = a.play();
      if (p && p.catch) p.catch(() => fin(false));
    } catch (e) { fin(false); }
  }
  function speakNative(text, langCode, rate, pitch, tok, cb) {
    if (tok !== playTok || !('speechSynthesis' in window) || !text) { if (cb) cb(false); return; }
    const go = () => {
      if (tok !== playTok) return;
      const u = new SpeechSynthesisUtterance(text);
      const v = pickBestVoice(langCode);
      if (v) { u.voice = v; u.lang = v.lang || langCode; } else u.lang = langCode;
      u.rate = rate;
      u.pitch = pitch || 1;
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
      wd = setTimeout(() => fin(true), Math.max(4200, text.length * 460 + 2400));
      window.speechSynthesis.speak(u);
    };
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      autoTimer = setTimeout(go, 70);
    } else go();
  }
  function speakSmart(text, langCode, slow, side, tok, cb) {
    if (tok !== playTok) return;
    const isZh = String(langCode || '').toLowerCase().startsWith('zh');
    const pitch = side === 'B' ? 0.9 : 1.08;
    if (!isZh) {
      speakNative(text, langCode, 0.94, 1, tok, () => { if (tok === playTok && cb) cb(); });
      return;
    }
    const rate = slow ? 0.56 : 0.85;
    if (ltState.voiceMode === 'online' || !pickBestVoice('zh-CN')) {
      playOnlineZh(text, slow, tok, (ok) => {
        if (tok !== playTok) return;
        if (ok) { if (cb) cb(); } else speakNative(text, 'zh-CN', rate, pitch, tok, () => { if (tok === playTok && cb) cb(); });
      });
    } else {
      speakNative(text, 'zh-CN', rate, pitch, tok, (ok) => {
        if (tok !== playTok) return;
        if (ok) { if (cb) cb(); } else playOnlineZh(text, slow, tok, () => { if (tok === playTok && cb) cb(); });
      });
    }
  }

  function playOnePhrase(s, slow = false) {
    unlockIOSAudio();
    stopAudioAndAuto();
    updateAutoBtn();
    const tok = ++playTok;
    highlightPlaying(s.id, false);
    speakSmart(s.zh, 'zh-CN', slow, s.side, tok, () => {
      if (tok === playTok) highlightPlaying(null, false);
    });
  }

  function highlightPlaying(sid, scroll = false) {
    playingSid = sid;
    document.querySelectorAll('.lt-phrase-card').forEach((el) => {
      el.classList.toggle('playing', el.dataset.sid === sid);
    });
    if (sid && scroll) {
      const el = document.querySelector(`.lt-phrase-card[data-sid="${sid}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function startAutoPlayList(phrases) {
    if (!phrases.length) return;
    unlockIOSAudio();
    stopAudioAndAuto();
    autoActive = true;
    const tok = ++playTok;
    updateAutoBtn();
    const lang = getLang();
    let idx = 0;

    function next() {
      if (!autoActive || tok !== playTok || idx >= phrases.length) {
        stopAudioAndAuto();
        highlightPlaying(null, false);
        updateAutoBtn();
        return;
      }
      const p = phrases[idx];
      highlightPlaying(p.id, true);
      speakSmart(p.zh, 'zh-CN', false, p.side, tok, () => {
        if (!autoActive || tok !== playTok) return;
        if (bilingualAuto) {
          autoTimer = setTimeout(() => {
            if (!autoActive || tok !== playTok) return;
            speakSmart(lang === 'en' ? p.en : p.vi, lang === 'en' ? 'en-US' : 'vi-VN', false, p.side, tok, () => {
              if (!autoActive || tok !== playTok) return;
              idx += 1;
              autoTimer = setTimeout(next, 620);
            });
          }, 300);
        } else {
          idx += 1;
          autoTimer = setTimeout(next, 750);
        }
      });
    }
    next();
  }

  // ===== CHẤM ĐIỂM ĐỌC THEO =====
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
      const pct = Math.round(((maxL - dp[a.length][b.length]) / maxL) * 100);
      if (pct > best) { best = pct; bestH = raw; }
    });
    return { score: Math.min(100, Math.max(0, best)), heard: bestH };
  }

  function grantMilestoneIfNeeded() {
    const ms = Math.floor(Object.keys(ltState.spoken).length / 5);
    if (ms > ltState.rewardMilestones) {
      ltState.rewardMilestones = ms;
      saveLtState();
      if (typeof state !== 'undefined' && state) {
        state.totalStars = (state.totalStars || 0) + 2;
        if (typeof window.saveState === 'function') window.saveState();
        if (typeof updateHeaderUI === 'function') updateHeaderUI();
        if (typeof touchStudyStreak === 'function') touchStudyStreak();
      }
      if (typeof playSfx === 'function') playSfx('win');
      const toast = $id('lt-toast');
      if (toast) {
        toast.textContent = tt().rewardToast;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3400);
      }
    }
  }

  function startShadowing(phrase) {
    const same = activeRecId === phrase.id;
    stopAudioAndAuto();
    updateAutoBtn();
    if (same) { renderModalPhrases(); return; }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      feedbackMap[phrase.id] = { ok: false, text: tt().sNoSupport };
      renderModalPhrases();
      return;
    }
    try {
      const rec = new SpeechRec();
      activeRec = rec;
      activeRecId = phrase.id;
      rec.lang = 'zh-CN';
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      feedbackMap[phrase.id] = null;
      renderModalPhrases();

      let got = false;
      rec.onresult = (ev) => {
        got = true;
        const list = [];
        if (ev.results && ev.results[0]) for (let i = 0; i < ev.results[0].length; i++) list.push(ev.results[0][i].transcript);
        const { score, heard } = scoreSpeech(phrase.zh, list);
        if (score >= 80) {
          ltState.spoken[phrase.id] = Date.now();
          saveLtState();
          feedbackMap[phrase.id] = { ok: true, text: tt().sPass(score) };
          if (typeof playSfx === 'function') playSfx('correct');
          grantMilestoneIfNeeded();
          renderPanel();
        } else {
          feedbackMap[phrase.id] = { ok: false, text: tt().sRetry(score, heard || '...') };
          if (typeof playSfx === 'function') playSfx('wrong');
        }
        renderModalPhrases();
      };
      rec.onerror = (err) => {
        activeRec = null; activeRecId = null;
        const c = err && err.error;
        if (c === 'not-allowed' || c === 'service-not-allowed') feedbackMap[phrase.id] = { ok: false, text: tt().sNoSupport };
        else if (!got) feedbackMap[phrase.id] = { ok: false, text: tt().sNoSpeech };
        renderModalPhrases();
      };
      rec.onend = () => { activeRec = null; activeRecId = null; renderModalPhrases(); };
      rec.start();
    } catch (e) {
      activeRecId = null;
      feedbackMap[phrase.id] = { ok: false, text: tt().sNoSupport };
      renderModalPhrases();
    }
  }

  // ===== CHÈN CSS (PHONG CÁCH HỘI THOẠI 2 VAI A / B) =====
  function injectStyles() {
    const old = $id('update-3-1-lt-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'update-3-1-lt-styles';
    style.textContent = `
      .lt-hero {
        background: linear-gradient(145deg, rgba(48, 16, 94, 0.96), rgba(0, 119, 182, 0.92));
        border: 2px solid #00F0FF;
        border-radius: 22px;
        padding: 15px 15px;
        color: #FFFFFF;
        margin-bottom: 12px;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.3);
      }
      .lt-hero h2 { margin: 0 0 4px; font-size: 1.08rem; color: #FFFFFF; }
      .lt-hero p { margin: 0; font-size: 0.8rem; font-weight: 700; color: #CCF4FF; line-height: 1.4; }

      .lt-search {
        width: 100%;
        box-sizing: border-box;
        padding: 11px 14px;
        border: 2px solid rgba(0, 240, 255, 0.5);
        background: rgba(255, 255, 255, 0.96);
        border-radius: 15px;
        font-size: 0.92rem;
        font-weight: 800;
        color: #1E1038;
        margin-bottom: 10px;
        outline: none;
      }
      .lt-cat-strip {
        display: flex;
        gap: 7px;
        overflow-x: auto;
        padding-bottom: 7px;
        margin-bottom: 10px;
        -webkit-overflow-scrolling: touch;
      }
      .lt-cat-pill {
        border: 1.5px solid rgba(255, 255, 255, 0.25);
        background: rgba(255, 255, 255, 0.1);
        color: #E5D9FF;
        font-size: 0.8rem;
        font-weight: 800;
        padding: 8px 12px;
        border-radius: 999px;
        white-space: nowrap;
        cursor: pointer;
        flex-shrink: 0;
      }
      .lt-cat-pill.active {
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        border-color: #FFD166;
        color: #FFFFFF;
      }

      .lt-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }
      .lt-topic-card {
        border: 2px solid rgba(0, 240, 255, 0.35);
        background: linear-gradient(150deg, rgba(40, 16, 82, 0.95), rgba(22, 8, 52, 0.96));
        border-radius: 18px;
        padding: 13px 10px;
        color: #FFFFFF;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 4px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.26);
        transition: transform 0.12s ease;
      }
      .lt-topic-card:active { transform: scale(0.96); }
      .lt-topic-card.all-done { border-color: #00E676; }
      .lt-tc-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
      .lt-tc-num {
        font-size: 0.7rem; font-weight: 900; color: #00F0FF;
        background: rgba(0, 240, 255, 0.14); padding: 2px 7px; border-radius: 999px;
      }
      .lt-tc-icon { font-size: 1.85rem; line-height: 1; }
      .lt-tc-title { font-size: 0.9rem; font-weight: 900; color: #FFFFFF; line-height: 1.28; margin-top: 3px; }
      .lt-tc-meta { font-size: 0.73rem; font-weight: 700; color: #C7B8E8; margin-top: auto; }
      .lt-topic-card.all-done .lt-tc-meta { color: #00E676; }

      .lt-search-box {
        background: rgba(255, 255, 255, 0.96);
        border-radius: 18px;
        padding: 12px;
        margin-top: 12px;
        color: #1E1038;
      }

      /* Modal Hội thoại 2 vai */
      .lt-modal { z-index: 72; }
      .lt-modal-box {
        max-width: 520px;
        max-height: 92vh;
        display: flex;
        flex-direction: column;
      }
      .lt-nav-bar { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 8px; }
      .lt-nav-btn {
        border: 1.5px solid #DFCEF7; background: #F6F0FF; color: #1E1038;
        font-size: 0.76rem; font-weight: 900; padding: 7px 10px; border-radius: 10px; cursor: pointer;
      }
      .lt-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
      .lt-ctrls { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; margin-bottom: 9px; }
      .lt-ctrl-btn {
        border: 1.5px solid #DFCEF7; background: #F7F2FF; color: #1E1038;
        font-size: 0.76rem; font-weight: 800; padding: 8px 6px; border-radius: 11px; cursor: pointer;
      }
      .lt-ctrl-btn.primary { border: none; background: linear-gradient(135deg, #00B4D8, #0077B6); color: #FFFFFF; }
      .lt-ctrl-btn.stop { border: none; background: linear-gradient(135deg, #FF1744, #FF6D00); color: #FFFFFF; }
      .lt-ctrl-btn.on { background: #EDE0FF; border-color: #9B5DE5; color: #6B21A8; }

      .lt-toast {
        background: linear-gradient(135deg, #00C853, #00897B);
        color: #FFFFFF; font-size: 0.82rem; font-weight: 900;
        text-align: center; padding: 8px 10px; border-radius: 12px; margin-bottom: 8px;
      }
      .lt-phrase-list {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 9px;
        padding-right: 2px;
      }
      .lt-phrase-card {
        background: #FAF7FF;
        border: 1.5px solid #E3D2FA;
        border-radius: 16px;
        padding: 10px 12px;
      }
      .lt-phrase-card.side-A {
        border-left: 5px solid #FF2E93;
        background: #FFF7FC;
        margin-right: 10px;
      }
      .lt-phrase-card.side-B {
        border-left: 5px solid #00B4D8;
        background: #F2FAFF;
        margin-left: 10px;
      }
      .lt-phrase-card.playing {
        border: 2.5px solid #FFB703 !important;
        background: #FFFBEA !important;
        box-shadow: 0 4px 14px rgba(255, 183, 3, 0.24);
      }
      .lt-phrase-card.mastered {
        border-color: #00C853;
      }
      .lt-speaker-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 4px;
      }
      .lt-speaker-pill {
        font-size: 0.72rem;
        font-weight: 900;
        padding: 2px 9px;
        border-radius: 999px;
      }
      .lt-speaker-pill.A { background: #FFE3F1; color: #C4126B; }
      .lt-speaker-pill.B { background: #DCF4FF; color: #0077B6; }

      .lt-p-zh { font-size: 1.2rem; font-weight: 900; color: #1E1038; line-height: 1.3; cursor: pointer; }
      .lt-p-py { font-size: 0.84rem; font-weight: 800; color: #C4126B; margin-top: 2px; }
      .lt-p-mean { font-size: 0.86rem; font-weight: 800; color: #463269; margin-top: 4px; line-height: 1.35; }
      .lt-blur { filter: blur(5px); user-select: none; cursor: pointer; }
      .lt-p-acts { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
      .lt-act {
        border: none; border-radius: 10px; padding: 6px 10px;
        font-size: 0.77rem; font-weight: 800; cursor: pointer;
      }
      .lt-act.l { background: #E4F7FF; color: #0077B6; }
      .lt-act.s { background: #FFF2DC; color: #B45309; }
      .lt-act.m { background: #FFE6F2; color: #C4126B; }
      .lt-act.m.on { background: #FF1744; color: #FFFFFF; }
      .lt-ok-pill {
        margin-left: auto; font-size: 0.72rem; font-weight: 900;
        color: #008A45; background: #DFF8EA; padding: 3px 8px; border-radius: 999px;
      }
    `;
    document.head.appendChild(style);
  }

  function ensurePanel() {
    const viewMap = $id('view-map');
    if (!viewMap) return false;
    if (!$id('life-topics-panel')) {
      const p = document.createElement('div');
      p.id = 'life-topics-panel';
      viewMap.appendChild(p);
    }
    renderPanel();
    return true;
  }

  function renderPanel() {
    const panel = $id('life-topics-panel');
    if (!panel) return;
    const bank = getBank();
    const lang = getLang();

    const totalPhrases = bank.reduce((sum, tp) => sum + tp.phrases.length, 0);
    const totalDone = Object.keys(ltState.spoken).length;
    const favCount = Object.keys(ltState.favs).length;

    const presentCats = [];
    bank.forEach((tp) => {
      if (tp.cat && !presentCats.includes(tp.cat)) presentCats.push(tp.cat);
    });

    const catPillsHtml = [
      `<button class="lt-cat-pill${activeCat === 'all' ? ' active' : ''}" data-cat="all" type="button">${tt().catAll(bank.length)}</button>`,
      `<button class="lt-cat-pill" data-cat="__fav" type="button">${tt().catFav(favCount)}</button>`,
      ...presentCats.map((ck) => {
        const meta = CAT_LABELS[ck] || { icon: '💬', vi: ck, en: ck };
        const cnt = bank.filter((tp) => tp.cat === ck).length;
        return `<button class="lt-cat-pill${activeCat === ck ? ' active' : ''}" data-cat="${ck}" type="button">${meta.icon} ${esc(lang === 'en' ? meta.en : meta.vi)} (${cnt})</button>`;
      })
    ].join('');

    const q = searchQuery.trim();
    const nq = normSearch(q);

    const visibleTopics = bank.filter((tp) => {
      if (activeCat !== 'all' && tp.cat !== activeCat) return false;
      if (!q) return true;
      const inTitle = normSearch(tp.title.vi).includes(nq) || normSearch(tp.title.en).includes(nq);
      const inPhrases = tp.phrases.some((p) =>
        p.zh.includes(q) || normSearch(p.py).includes(nq) || normSearch(p.vi).includes(nq) || normSearch(p.en).includes(nq)
      );
      return inTitle || inPhrases;
    });

    let matchedPhrases = [];
    if (q.length >= 2) {
      bank.forEach((tp, tIdx) => {
        tp.phrases.forEach((p) => {
          if (p.zh.includes(q) || normSearch(p.py).includes(nq) || normSearch(p.vi).includes(nq) || normSearch(p.en).includes(nq)) {
            matchedPhrases.push({ ...p, _tTitle: lang === 'en' ? tp.title.en : tp.title.vi, _tIcon: tp.icon, _tIdx: tIdx });
          }
        });
      });
    }

    const cardsHtml = visibleTopics.length
      ? visibleTopics.map((tp) => {
          const origIdx = bank.indexOf(tp);
          const done = tp.phrases.filter((p) => !!ltState.spoken[p.id]).length;
          const allDone = done >= tp.phrases.length && tp.phrases.length > 0;
          return `
            <button class="lt-topic-card${allDone ? ' all-done' : ''}" data-tidx="${origIdx}" type="button">
              <div class="lt-tc-top">
                <span class="lt-tc-num">#${origIdx + 1}</span>
                <span class="lt-tc-icon">${esc(tp.icon)}</span>
              </div>
              <div class="lt-tc-title">${esc(lang === 'en' ? tp.title.en : tp.title.vi)}</div>
              <div class="lt-tc-meta">${allDone ? '✅ ' : '💬 '}${tt().cardMeta(done, tp.phrases.length)}</div>
            </button>
          `;
        }).join('')
      : `<div style="grid-column:1/-1;text-align:center;color:#D7C7FF;font-weight:800;padding:24px 10px;">${tt().emptySearch}</div>`;

    const existingSearch = $id('lt-search-input');
    const keepFocus = document.activeElement === existingSearch;
    const selPos = existingSearch ? existingSearch.selectionStart : null;

    panel.innerHTML = `
      <div class="lt-hero">
        <h2>${tt().heroTitle}</h2>
        <p>${tt().heroSub(bank.length, totalPhrases, totalDone)}</p>
      </div>
      <input id="lt-search-input" class="lt-search" type="search" placeholder="${esc(tt().searchPh)}" value="${esc(searchQuery)}" autocomplete="off" />
      <div class="lt-cat-strip">${catPillsHtml}</div>
      <div class="lt-grid">${cardsHtml}</div>
      ${matchedPhrases.length ? `
        <div class="lt-search-box">
          <div style="font-size:0.82rem;font-weight:900;color:#7B2CBF;margin-bottom:8px;">${tt().searchResTitle(matchedPhrases.length)}</div>
          <div id="lt-search-hits" style="display:flex;flex-direction:column;gap:7px;"></div>
        </div>
      ` : ''}
    `;

    const inp = $id('lt-search-input');
    if (keepFocus && inp) {
      inp.focus();
      if (selPos !== null) inp.setSelectionRange(selPos, selPos);
    }
    inp.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderPanel();
    });

    panel.querySelectorAll('.lt-cat-pill').forEach((b) => {
      b.addEventListener('click', () => {
        const c = b.dataset.cat;
        if (c === '__fav') { openFavModal(); return; }
        activeCat = c;
        renderPanel();
      });
    });

    panel.querySelectorAll('.lt-topic-card').forEach((c) => {
      c.addEventListener('click', () => openTopicModal(Number(c.dataset.tidx)));
    });

    if (matchedPhrases.length) {
      const hitsWrap = $id('lt-search-hits');
      matchedPhrases.slice(0, 20).forEach((p) => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F7F2FF;border:1.5px solid #E3D2FA;border-radius:12px;padding:8px 10px;';
        row.innerHTML = `
          <div style="min-width:0;flex:1;">
            <div style="font-size:0.7rem;font-weight:800;color:#7B2CBF;">${esc(p._tIcon)} ${esc(p._tTitle)}</div>
            <div style="font-size:1rem;font-weight:900;color:#1E1038;">${esc(p.zh)}</div>
            <div class="dt-py" style="font-size:0.78rem;font-weight:800;">${esc(p.py)}</div>
            <div style="font-size:0.8rem;font-weight:700;color:#463269;">${esc(lang === 'en' ? p.en : p.vi)}</div>
          </div>
          <button class="lt-act l" type="button">🔊</button>
        `;
        row.querySelector('button').addEventListener('click', () => playOnePhrase(p, false));
        hitsWrap.appendChild(row);
      });
    }
  }

  function ensureModal() {
    if ($id('modal-life-topic')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-life-topic';
    modal.className = 'modal lt-modal hidden';
    modal.innerHTML = `
      <div class="modal-content lt-modal-box">
        <div class="modal-header">
          <h2 id="lt-modal-title"></h2>
          <button id="btn-close-lt" class="close-btn" type="button">✕</button>
        </div>

        <div id="lt-nav-bar" class="lt-nav-bar">
          <button id="lt-btn-prev-tp" class="lt-nav-btn" type="button"></button>
          <span id="lt-tp-pos" style="font-size:0.82rem;font-weight:900;color:#7B2CBF;"></span>
          <button id="lt-btn-next-tp" class="lt-nav-btn" type="button"></button>
        </div>

        <div id="lt-toast" class="lt-toast hidden"></div>

        <div class="lt-ctrls">
          <button id="lt-btn-auto" class="lt-ctrl-btn primary" type="button"></button>
          <button id="lt-btn-bi" class="lt-ctrl-btn" type="button"></button>
          <button id="lt-btn-voice" class="lt-ctrl-btn" type="button"></button>
          <button id="lt-btn-hide" class="lt-ctrl-btn" type="button"></button>
        </div>

        <div id="lt-phrase-list" class="lt-phrase-list"></div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-lt').addEventListener('click', () => {
      stopAudioAndAuto();
      $id('modal-life-topic').classList.add('hidden');
      renderPanel();
    });
    $id('lt-btn-prev-tp').addEventListener('click', () => {
      if (activeTopicIdx > 0) { stopAudioAndAuto(); activeTopicIdx -= 1; renderModal(); }
    });
    $id('lt-btn-next-tp').addEventListener('click', () => {
      if (activeTopicIdx + 1 < getBank().length) { stopAudioAndAuto(); activeTopicIdx += 1; renderModal(); }
    });
    $id('lt-btn-auto').addEventListener('click', () => {
      if (autoActive) { stopAudioAndAuto(); highlightPlaying(null, false); updateAutoBtn(); }
      else startAutoPlayList(getCurrentModalPhrases());
    });
    $id('lt-btn-bi').addEventListener('click', () => {
      bilingualAuto = !bilingualAuto;
      renderModalControls();
    });
    $id('lt-btn-voice').addEventListener('click', () => {
      ltState.voiceMode = ltState.voiceMode === 'online' ? 'auto' : 'online';
      saveLtState();
      renderModalControls();
    });
    $id('lt-btn-hide').addEventListener('click', () => {
      hideMeaning = !hideMeaning;
      renderModalControls();
      renderModalPhrases();
    });
  }

  function getCurrentModalPhrases() {
    const bank = getBank();
    if (modalMode === 'fav') {
      const out = [];
      bank.forEach((tp) => tp.phrases.forEach((p) => { if (ltState.favs[p.id]) out.push(p); }));
      return out;
    }
    const tp = bank[activeTopicIdx];
    return tp ? tp.phrases : [];
  }

  function openTopicModal(idx) {
    ensureModal();
    stopAudioAndAuto();
    modalMode = 'topic';
    activeTopicIdx = Math.max(0, Math.min(idx, getBank().length - 1));
    $id('modal-life-topic').classList.remove('hidden');
    renderModal();
  }

  function openFavModal() {
    ensureModal();
    stopAudioAndAuto();
    modalMode = 'fav';
    $id('modal-life-topic').classList.remove('hidden');
    renderModal();
  }

  function updateAutoBtn() {
    const b = $id('lt-btn-auto');
    if (!b) return;
    b.textContent = autoActive ? tt().autoStop : tt().autoStart;
    b.className = 'lt-ctrl-btn ' + (autoActive ? 'stop' : 'primary');
  }

  function renderModalControls() {
    updateAutoBtn();
    const bi = $id('lt-btn-bi');
    bi.textContent = bilingualAuto ? tt().biOn : tt().biOff;
    bi.classList.toggle('on', bilingualAuto);

    const vc = $id('lt-btn-voice');
    const isOnl = ltState.voiceMode === 'online';
    vc.textContent = isOnl ? tt().voiceOnline : tt().voiceAuto;
    vc.classList.toggle('on', isOnl);

    const hd = $id('lt-btn-hide');
    hd.textContent = hideMeaning ? tt().showMean : tt().hideMean;
    hd.classList.toggle('on', hideMeaning);
  }

  function renderModal() {
    const bank = getBank();
    const lang = getLang();
    const navBar = $id('lt-nav-bar');

    if (modalMode === 'fav') {
      $id('lt-modal-title').textContent = tt().favModalTitle;
      navBar.classList.add('hidden');
    } else {
      const tp = bank[activeTopicIdx];
      if (!tp) return;
      $id('lt-modal-title').textContent = `${tp.icon} ${lang === 'en' ? tp.title.en : tp.title.vi}`;
      navBar.classList.remove('hidden');
      const prev = $id('lt-btn-prev-tp');
      const next = $id('lt-btn-next-tp');
      prev.textContent = tt().prevTopic;
      next.textContent = tt().nextTopic;
      prev.disabled = activeTopicIdx <= 0;
      next.disabled = activeTopicIdx >= bank.length - 1;
      $id('lt-tp-pos').textContent = `#${activeTopicIdx + 1} / ${bank.length}`;
    }

    renderModalControls();
    renderModalPhrases();
    const listEl = $id('lt-phrase-list');
    if (listEl) listEl.scrollTop = 0;
  }

  function renderModalPhrases() {
    const listEl = $id('lt-phrase-list');
    if (!listEl) return;
    const phrases = getCurrentModalPhrases();
    const lang = getLang();
    listEl.innerHTML = '';

    if (!phrases.length) {
      listEl.innerHTML = `<div style="text-align:center;color:#6B5A8E;font-weight:800;padding:24px 12px;">${tt().emptyFav}</div>`;
      return;
    }

    phrases.forEach((p, idx) => {
      const isDone = !!ltState.spoken[p.id];
      const isFav = !!ltState.favs[p.id];
      const isRec = activeRecId === p.id;
      const fb = feedbackMap[p.id];
      const side = p.side === 'B' ? 'B' : 'A';
      const speakerLabel = p.speaker ? (lang === 'en' ? p.speaker.en : p.speaker.vi) : '';

      const card = document.createElement('div');
      card.className = `lt-phrase-card side-${side}` + (isDone ? ' mastered' : '') + (playingSid === p.id ? ' playing' : '');
      card.dataset.sid = p.id;
      card.innerHTML = `
        <div class="lt-speaker-row">
          ${speakerLabel
            ? `<span class="lt-speaker-pill ${side}">#${idx + 1} • ${esc(speakerLabel)}</span>`
            : `<span style="font-size:0.74rem;font-weight:900;color:#8474A6;">#${idx + 1}</span>`}
          <button class="lt-fav-btn" style="border:none;background:transparent;font-size:1.2rem;cursor:pointer;padding:0 2px;" type="button">${isFav ? '⭐' : '☆'}</button>
        </div>
        <div class="lt-p-zh">${esc(p.zh)}</div>
        <div class="lt-p-py dt-py${hideMeaning ? ' lt-blur' : ''}">${esc(p.py)}</div>
        <div class="lt-p-mean${hideMeaning ? ' lt-blur' : ''}">${esc(lang === 'en' ? p.en : p.vi)}</div>
        <div class="lt-p-acts">
          <button class="lt-act l" type="button">${tt().btnListen}</button>
          <button class="lt-act s" type="button">${tt().btnSlow}</button>
          <button class="lt-act m${isRec ? ' on' : ''}" type="button">${isRec ? tt().btnListening : tt().btnSpeak}</button>
          ${isDone ? `<span class="lt-ok-pill">${tt().okBadge}</span>` : ''}
        </div>
        ${fb ? `<div style="margin-top:6px;font-size:0.8rem;font-weight:800;color:${fb.ok ? '#008A45' : '#C4126B'};">${esc(fb.text)}</div>` : ''}
      `;

      card.querySelector('.lt-p-zh').addEventListener('click', () => playOnePhrase(p, false));
      card.querySelector('.lt-act.l').addEventListener('click', () => playOnePhrase(p, false));
      card.querySelector('.lt-act.s').addEventListener('click', () => playOnePhrase(p, true));
      card.querySelector('.lt-act.m').addEventListener('click', () => startShadowing(p));
      card.querySelector('.lt-fav-btn').addEventListener('click', () => {
        if (ltState.favs[p.id]) delete ltState.favs[p.id];
        else ltState.favs[p.id] = Date.now();
        saveLtState();
        renderModalPhrases();
        renderPanel();
      });

      if (hideMeaning) {
        card.querySelectorAll('.lt-blur').forEach((el) => {
          el.addEventListener('click', () => el.classList.toggle('lt-blur'));
        });
      }
      listEl.appendChild(card);
    });
  }

  function initLifeTopics() {
    injectStyles();
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensurePanel() || tries > 50) clearInterval(timer);
    }, 180);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          renderPanel();
          if ($id('modal-life-topic') && !$id('modal-life-topic').classList.contains('hidden')) renderModal();
        }, 40);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLifeTopics);
  } else {
    initLifeTopics();
  }
})();
