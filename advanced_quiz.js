// ===== LEARN CHINESE HSK 1 - UPDATE 1.5 (4-SKILL CUMULATIVE QUIZ) =====
(function () {
  const AQ_TEXT = {
    vi: {
      badgeImgToZh: '🖼️ Nhìn hình chọn chữ Hán',
      badgeZhToImg: '👀 Nhìn chữ chọn hình',
      badgeZhToTr: '💬 Dịch Trung → Việt',
      badgeTrToZh: '💬 Dịch Việt → Trung',
      badgeSpeak: '🎙️ Luyện đọc (đạt ≥ 80%)',
      badgeListen: '🎧 Nghe & Chọn đáp án',
      reviewOldTag: (stage) => `🔄 Ôn bài cũ (Màn ${stage})`,
      imgToZhPrompt: 'Hình này trong tiếng Trung là gì?',
      zhToImgPrompt: 'Nghe & chọn đúng hình minh họa:',
      zhToTrPrompt: 'Chọn câu dịch tiếng Việt đúng:',
      trToZhPrompt: 'Chọn câu tiếng Trung đúng:',
      speakPrompt: 'Bấm 🔊 nghe mẫu rồi bấm Micro để đọc to rõ từ này:',
      speakBtnIdle: '🎙️ Bấm để đọc',
      speakBtnListening: '🔴 Đang nghe bé đọc...',
      speakSampleBtn: '🔊 Nghe mẫu',
      speakScorePass: (pct) => `🎉 Tuyệt vời! Độ chính xác ${pct}% (Đạt ≥ 80%)`,
      speakScoreRetry: (pct, heard) => `💡 Đạt ${pct}% (cần ≥ 80%). Máy nghe: "${heard}". Thử đọc chậm & rõ hơn nhé!`,
      speakNoSpeech: '🤔 Chưa nghe rõ giọng bé. Đưa máy lại gần rồi bấm Micro đọc lại nhé!',
      speakUnsupported: '⚠️ Trình duyệt/chế độ này chưa bật nhận diện giọng nói. Bé bấm nút bên dưới để đổi sang câu chọn đáp án nhé!',
      speakFallbackBtn: '🔄 Đổi sang câu chọn đáp án',
      correct: '🎉 Chính xác! Giỏi quá!',
      wrong: '💡 Gần đúng rồi, nhớ câu này nhé!',
      passNote: '🎯 Mục tiêu mở màn: Đúng 8/8 câu'
    },
    en: {
      badgeImgToZh: '🖼️ Picture → Chinese',
      badgeZhToImg: '👀 Chinese → Picture',
      badgeZhToTr: '💬 Translate ZH → EN',
      badgeTrToZh: '💬 Translate EN → ZH',
      badgeSpeak: '🎙️ Speak Out Loud (≥ 80%)',
      badgeListen: '🎧 Listen & Match',
      reviewOldTag: (stage) => `🔄 Review (Stage ${stage})`,
      imgToZhPrompt: 'Pick the Chinese word for this picture:',
      zhToImgPrompt: 'Listen and pick the matching picture:',
      zhToTrPrompt: 'Pick the correct English translation:',
      trToZhPrompt: 'Pick the correct Chinese sentence:',
      speakPrompt: 'Tap 🔊 to listen, then tap the Mic and say this word clearly:',
      speakBtnIdle: '🎙️ Tap to Speak',
      speakBtnListening: '🔴 Listening...',
      speakSampleBtn: '🔊 Listen',
      speakScorePass: (pct) => `🎉 Awesome! Accuracy ${pct}% (≥ 80% Passed)`,
      speakScoreRetry: (pct, heard) => `💡 Accuracy ${pct}% (need ≥ 80%). Heard: "${heard}". Try again slowly!`,
      speakNoSpeech: '🤔 Could not hear clearly. Tap the Mic and try again!',
      speakUnsupported: '⚠️ Voice recognition is unavailable on this browser/mode. Tap below to switch to a listening choice question!',
      speakFallbackBtn: '🔄 Switch to Choice Question',
      correct: '🎉 Awesome! Correct!',
      wrong: '💡 Almost! Remember this one!',
      passNote: '🎯 Unlock goal: Score 8/8'
    }
  };

  // Nhóm chữ đồng âm tuyệt đối để không chấm oan khi bé đọc đúng (VD: 他 vs 她, 1 vs 一)
  const HOMOPHONE_GROUPS = [
    '他她它', '的得地', '做坐', '在再', '么吗', '两俩'
  ];

  const DIGIT_TO_ZH = {
    '0': '零', '1': '一', '2': '二', '3': '三', '4': '四',
    '5': '五', '6': '六', '7': '七', '8': '八', '9': '九'
  };

  let advQuestions = [];
  let advIndex = 0;
  let advScore = 0;
  let advWrongItems = [];
  let advLocked = false;
  let activeRecognition = null;
  let speakFailCount = 0;
  let isListeningMic = false;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function aqt() {
    return AQ_TEXT[getLang()] || AQ_TEXT.vi;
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

  function speakZhSafe(textOrWord) {
    if (!textOrWord) return;
    if (typeof textOrWord === 'object' && typeof speakWordChinese === 'function') {
      speakWordChinese(textOrWord);
      return;
    }
    const str = typeof textOrWord === 'string' ? textOrWord : textOrWord.hanzi;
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

  function stopActiveRecognition() {
    isListeningMic = false;
    if (activeRecognition) {
      try { activeRecognition.onresult = null; activeRecognition.onerror = null; activeRecognition.onend = null; activeRecognition.abort(); } catch (e) {}
      activeRecognition = null;
    }
  }

  // ===== CHẤM ĐIỂM GIỌNG ĐỌC TIẾNG TRUNG (0 - 100%) =====
  function convertArabicNumbersToZh(str) {
    let s = String(str || '').replace(/10/g, '十');
    return s.replace(/[0-9]/g, (d) => DIGIT_TO_ZH[d] || d);
  }

  function cleanChineseForCompare(str) {
    return convertArabicNumbersToZh(str)
      .replace(/[^\u4e00-\u9fff]/g, '');
  }

  function isSameOrHomophoneChar(a, b) {
    if (a === b) return true;
    for (const grp of HOMOPHONE_GROUPS) {
      if (grp.includes(a) && grp.includes(b)) return true;
    }
    return false;
  }

  function charEditDistance(s1, s2) {
    const a = Array.from(s1);
    const b = Array.from(s2);
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = isSameOrHomophoneChar(a[i - 1], b[j - 1]) ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[a.length][b.length];
  }

  function scoreChineseSpeech(targetHanzi, transcriptsList) {
    const target = cleanChineseForCompare(targetHanzi);
    if (!target) return { score: 0, bestHeard: '' };

    let bestScore = 0;
    let bestHeard = '';

    transcriptsList.forEach((raw) => {
      const heard = cleanChineseForCompare(raw);
      if (!heard) return;
      if (!bestHeard) bestHeard = raw;

      let score = 0;
      const dist = charEditDistance(target, heard);
      const maxLen = Math.max(target.length, heard.length);
      score = Math.round(((maxLen - dist) / maxLen) * 100);

      // Nếu bé đọc thêm 1-2 âm đệm nhưng chứa trọn từ gốc (VD: "苹果啊")
      if (heard.length > target.length) {
        const targetArr = Array.from(target);
        const heardArr = Array.from(heard);
        for (let start = 0; start <= heardArr.length - targetArr.length; start++) {
          let allMatch = true;
          for (let k = 0; k < targetArr.length; k++) {
            if (!isSameOrHomophoneChar(targetArr[k], heardArr[start + k])) {
              allMatch = false;
              break;
            }
          }
          if (allMatch) {
            const extra = heardArr.length - targetArr.length;
            score = Math.max(score, extra <= 2 ? 92 : 82);
            break;
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestHeard = raw;
      }
    });

    return { score: Math.min(100, Math.max(0, bestScore)), bestHeard };
  }

  // ===== TẠO BỘ 8 CÂU HỎI CUỐN CHIẾU (ÔN CŨ + HỌC MỚI + 4 KỸ NĂNG) =====
  function getPreviousStageWords(currentOrder) {
    if (typeof islandsData === 'undefined' || !Array.isArray(islandsData)) return [];
    const prev = [];
    islandsData.forEach((isl) => {
      if (isl.order < currentOrder) {
        (isl.words || []).forEach((w) => {
          prev.push({ ...w, _stageOrder: isl.order, _isOldReview: true });
        });
      }
    });

    // Ưu tiên đẩy các từ bé hay làm sai lên đầu
    const mistakes = (typeof state !== 'undefined' && state && state.mistakeStats) ? state.mistakeStats : {};
    const missed = shuffleArr(prev.filter((w) => mistakes[w.id] && mistakes[w.id].count > 0));
    const normal = shuffleArr(prev.filter((w) => !mistakes[w.id] || !mistakes[w.id].count));
    return missed.concat(normal);
  }

  function pickMatchingSentences(currentWords, prevWords) {
    const bank = Array.isArray(window.HSK1_SENTENCES) ? window.HSK1_SENTENCES : [];
    const curHanziSet = new Set(currentWords.map((w) => w.hanzi));
    const prevHanziSet = new Set(prevWords.map((w) => w.hanzi));

    const scored = bank.map((s) => {
      let curHits = 0;
      let prevHits = 0;
      (s.kw || []).forEach((k) => {
        if (curHanziSet.has(k)) curHits += 1;
        else if (prevHanziSet.has(k)) prevHits += 1;
      });
      return { sentence: s, curHits, prevHits };
    });

    const strong = shuffleArr(scored.filter((x) => x.curHits > 0)).sort((a, b) => (b.curHits + b.prevHits) - (a.curHits + a.prevHits));
    const secondary = shuffleArr(scored.filter((x) => x.curHits === 0 && x.prevHits > 0));
    const fallback = shuffleArr(scored.filter((x) => x.curHits === 0 && x.prevHits === 0));

    return strong.concat(secondary, fallback).map((x) => x.sentence);
  }

  function hasDistinctIcons(wordsList) {
    const icons = new Set(wordsList.map((w) => w.icon).filter((ic) => ic && ic !== '🌟'));
    return icons.size >= 4;
  }

  function buildDistinctIconDistractors(targetWord, pool) {
    const chosen = [targetWord];
    const usedIcons = new Set([targetWord.icon]);
    const candidates = shuffleArr(pool.filter((w) => w.id !== targetWord.id));

    for (const c of candidates) {
      if (chosen.length >= 4) break;
      if (c.icon && !usedIcons.has(c.icon)) {
        chosen.push(c);
        usedIcons.add(c.icon);
      }
    }
    return chosen.length === 4 ? shuffleArr(chosen) : null;
  }

  function buildAdvancedQuizSet(island) {
    const curWords = (island.words || []).map((w) => ({
      ...w,
      _stageOrder: island.order,
      _isOldReview: false
    }));
    const prevWords = getPreviousStageWords(island.order);
    const combinedPool = curWords.concat(prevWords);

    // Chọn 6 từ (4 từ màn mới + 2 từ màn cũ nếu có)
    const oldCount = prevWords.length >= 2 ? 2 : prevWords.length;
    const pickedOld = prevWords.slice(0, oldCount);
    const pickedCur = shuffleArr(curWords).slice(0, Math.min(6 - oldCount, curWords.length));

    // Đảm bảo đủ 6 từ
    let selectedWords = shuffleArr(pickedCur.concat(pickedOld));
    while (selectedWords.length < 6 && curWords.length > 0) {
      const extra = curWords[selectedWords.length % curWords.length];
      selectedWords.push(extra);
    }

    const canDoImage = hasDistinctIcons(combinedPool);
    const questions = [];

    // 1) 2 câu Hình ảnh 2 chiều (1 câu Nhìn hình chọn chữ + 1 câu Nhìn chữ chọn hình)
    const wImg1 = selectedWords[0];
    const img1Opts = canDoImage ? buildDistinctIconDistractors(wImg1, combinedPool) : null;
    if (img1Opts && wImg1.icon && wImg1.icon !== '🌟') {
      questions.push({
        type: 'img_to_hanzi',
        word: wImg1,
        options: img1Opts,
        reviewStage: wImg1._isOldReview ? wImg1._stageOrder : null,
        logItem: wImg1
      });
    } else {
      questions.push({
        type: 'listen_choice',
        word: wImg1,
        options: shuffleArr([wImg1, ...shuffleArr(combinedPool.filter((x) => x.id !== wImg1.id)).slice(0, 3)]),
        reviewStage: wImg1._isOldReview ? wImg1._stageOrder : null,
        logItem: wImg1
      });
    }

    const wImg2 = selectedWords[1];
    const img2Opts = canDoImage ? buildDistinctIconDistractors(wImg2, combinedPool) : null;
    if (img2Opts && wImg2.icon && wImg2.icon !== '🌟') {
      questions.push({
        type: 'hanzi_to_img',
        word: wImg2,
        options: img2Opts,
        reviewStage: wImg2._isOldReview ? wImg2._stageOrder : null,
        logItem: wImg2
      });
    } else {
      questions.push({
        type: 'listen_choice',
        word: wImg2,
        options: shuffleArr([wImg2, ...shuffleArr(combinedPool.filter((x) => x.id !== wImg2.id)).slice(0, 3)]),
        reviewStage: wImg2._isOldReview ? wImg2._stageOrder : null,
        logItem: wImg2
      });
    }

    // 2) 2 câu Dịch câu 2 chiều (1 Trung -> Việt/Anh, 1 Việt/Anh -> Trung)
    const matchedSentences = pickMatchingSentences(curWords, prevWords);
    if (matchedSentences.length >= 4) {
      const s1 = matchedSentences[0];
      const s1Dist = shuffleArr(matchedSentences.filter((x) => x.id !== s1.id)).slice(0, 3);
      questions.push({
        type: 'zh_to_trans',
        sentence: s1,
        options: shuffleArr([s1, ...s1Dist]),
        reviewStage: null,
        logItem: {
          id: s1.id,
          hanzi: s1.hanzi,
          pinyin: s1.pinyin,
          meaning: { vi: s1.vi, en: s1.en },
          icon: s1.icon || '💬'
        }
      });

      const s2 = matchedSentences[1];
      const s2Dist = shuffleArr(matchedSentences.filter((x) => x.id !== s2.id)).slice(0, 3);
      questions.push({
        type: 'trans_to_zh',
        sentence: s2,
        options: shuffleArr([s2, ...s2Dist]),
        reviewStage: null,
        logItem: {
          id: s2.id,
          hanzi: s2.hanzi,
          pinyin: s2.pinyin,
          meaning: { vi: s2.vi, en: s2.en },
          icon: s2.icon || '💬'
        }
      });
    }

    // 3) 2 câu Nghe / Ôn tập từ vựng (bao gồm từ cũ & mới)
    [selectedWords[2], selectedWords[3]].forEach((w) => {
      if (!w) return;
      const dist = shuffleArr(combinedPool.filter((x) => x.id !== w.id)).slice(0, 3);
      questions.push({
        type: 'listen_choice',
        word: w,
        options: shuffleArr([w, ...dist]),
        reviewStage: w._isOldReview ? w._stageOrder : null,
        logItem: w
      });
    });

    // 4) 2 câu Thu âm luyện đọc (≥ 80%)
    [selectedWords[4], selectedWords[5]].forEach((w) => {
      if (!w) return;
      const fallbackDist = shuffleArr(combinedPool.filter((x) => x.id !== w.id)).slice(0, 3);
      questions.push({
        type: 'speak_zh',
        word: w,
        fallbackOptions: shuffleArr([w, ...fallbackDist]),
        reviewStage: w._isOldReview ? w._stageOrder : null,
        logItem: w
      });
    });

    // Xáo trộn nhẹ để các dạng câu xen kẽ sinh động (nhưng giữ câu đọc không đứng liên tiếp nhau)
    const nonSpeak = shuffleArr(questions.filter((q) => q.type !== 'speak_zh'));
    const speakQs = questions.filter((q) => q.type === 'speak_zh');
    const ordered = [...nonSpeak];
    if (speakQs[0]) ordered.splice(2, 0, speakQs[0]);
    if (speakQs[1]) ordered.splice(Math.min(6, ordered.length), 0, speakQs[1]);

    return ordered.slice(0, 8);
  }

  // ===== CHÈN CSS =====
  function injectAdvQuizStyles() {
    if ($id('update-1-5-aq-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-1-5-aq-styles';
    style.textContent = `
      .aq-root {
        width: 100%;
        max-width: 520px;
        margin: 0 auto;
      }
      .aq-top-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
      }
      .aq-step-pill {
        background: rgba(255, 255, 255, 0.16);
        color: #FFFFFF;
        font-weight: 900;
        font-size: 0.86rem;
        padding: 5px 12px;
        border-radius: 999px;
      }
      .aq-goal-pill {
        color: #FFD166;
        font-weight: 800;
        font-size: 0.8rem;
      }
      .aq-progress-track {
        width: 100%;
        height: 10px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 12px;
      }
      .aq-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #FF2E93, #00F0FF);
        transition: width 0.25s ease;
      }
      .aq-badges-row {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        margin-bottom: 10px;
      }
      .aq-type-badge {
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 0.8rem;
        font-weight: 900;
        padding: 5px 12px;
        border-radius: 999px;
      }
      .aq-old-badge {
        background: #FFD166;
        color: #2B1200;
        font-size: 0.78rem;
        font-weight: 900;
        padding: 5px 11px;
        border-radius: 999px;
      }
      .aq-question-card {
        background: linear-gradient(165deg, #FFFFFF, #F5EEFF);
        color: #1E1038;
        border: 3px solid #00F0FF;
        border-radius: 24px;
        padding: 18px 14px;
        text-align: center;
        margin-bottom: 14px;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35);
      }
      .aq-prompt-sub {
        font-size: 0.86rem;
        font-weight: 800;
        color: #6B5A8E;
        margin-bottom: 8px;
      }
      .aq-giant-icon {
        font-size: 4.5rem;
        line-height: 1.1;
        margin: 6px 0;
      }
      .aq-hanzi-big {
        font-size: 2.6rem;
        font-weight: 900;
        color: #1E1038;
        line-height: 1.2;
        margin: 6px 0 2px;
      }
      .aq-sentence-big {
        font-size: 1.5rem;
        font-weight: 900;
        color: #1E1038;
        line-height: 1.3;
        margin: 8px 0 4px;
      }
      .aq-pinyin-sub {
        font-size: 0.96rem;
        font-weight: 800;
        color: #C4126B;
      }
      .aq-meaning-hint {
        font-size: 0.96rem;
        font-weight: 800;
        color: #463269;
        margin-top: 4px;
      }
      .aq-audio-btn {
        border: none;
        background: linear-gradient(135deg, #00B4D8, #0077B6);
        color: #FFFFFF;
        font-size: 1.05rem;
        font-weight: 900;
        padding: 9px 18px;
        border-radius: 999px;
        cursor: pointer;
        margin-bottom: 6px;
        box-shadow: 0 4px 12px rgba(0, 180, 216, 0.35);
      }
      .aq-options-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }
      .aq-options-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .aq-opt-btn {
        border: 2.5px solid #DFCEF7;
        background: #FFFFFF;
        color: #1E1038;
        border-radius: 18px;
        padding: 13px 10px;
        cursor: pointer;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        font-weight: 800;
        transition: transform 0.12s ease;
      }
      .aq-opt-btn:active { transform: scale(0.96); }
      .aq-opt-btn.correct {
        background: #DCFFE9 !important;
        border-color: #00C853 !important;
        color: #006B34 !important;
      }
      .aq-opt-btn.wrong {
        background: #FFE3E8 !important;
        border-color: #FF4D6D !important;
        color: #B81437 !important;
      }
      .aq-opt-hanzi { font-size: 1.75rem; font-weight: 900; line-height: 1.15; }
      .aq-opt-pinyin { font-size: 0.82rem; font-weight: 800; color: #C4126B; }
      .aq-opt-giant-icon { font-size: 3.1rem; line-height: 1.15; }
      .aq-opt-sentence { font-size: 0.96rem; font-weight: 800; line-height: 1.3; }

      /* Khu thu âm giọng nói */
      .aq-speak-panel {
        background: rgba(255, 255, 255, 0.08);
        border: 2px solid rgba(0, 240, 255, 0.4);
        border-radius: 22px;
        padding: 16px 14px;
        text-align: center;
      }
      .aq-mic-btn {
        width: 100%;
        border: none;
        border-radius: 18px;
        padding: 16px 14px;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 1.1rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 6px 20px rgba(255, 46, 147, 0.45);
      }
      .aq-mic-btn.listening {
        background: linear-gradient(135deg, #FF1744, #FF6D00);
        animation: aqPulse 1s infinite;
      }
      @keyframes aqPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.03); }
      }
      .aq-meter-wrap {
        width: 100%;
        height: 14px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 999px;
        overflow: hidden;
        margin: 12px 0 8px;
      }
      .aq-meter-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #FF4D6D, #FFD166, #00E676);
        transition: width 0.35s ease;
      }
      .aq-fallback-btn {
        margin-top: 10px;
        width: 100%;
        border: 2px dashed #FFD166;
        background: rgba(255, 209, 102, 0.14);
        color: #FFD166;
        font-weight: 900;
        font-size: 0.88rem;
        padding: 10px;
        border-radius: 14px;
        cursor: pointer;
      }
      .aq-feedback {
        text-align: center;
        font-weight: 900;
        font-size: 1rem;
        min-height: 28px;
        margin-top: 12px;
        line-height: 1.35;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureAdvQuizContainer() {
    const viewQuiz = $id('view-quiz');
    if (!viewQuiz) return null;

    // Ẩn khung quiz 5 câu cũ để nhường chỗ cho khung 4 kỹ năng mới
    ['quiz-progress-text', 'quiz-options', 'quiz-feedback'].forEach((id) => {
      const el = $id(id);
      if (el) el.classList.add('hidden');
    });
    const oldBox = viewQuiz.querySelector('.quiz-box');
    if (oldBox) oldBox.classList.add('hidden');

    let root = $id('adv-quiz-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'adv-quiz-root';
      root.className = 'aq-root';
      viewQuiz.appendChild(root);
    }
    root.classList.remove('hidden');
    return root;
  }

  // ===== CHẠY BÀI KIỂM TRA NÂNG CAO =====
  function startAdvancedQuiz() {
    if (typeof currentIsland === 'undefined' || !currentIsland) return;
    stopActiveRecognition();
    injectAdvQuizStyles();

    advQuestions = buildAdvancedQuizSet(currentIsland);
    advIndex = 0;
    advScore = 0;
    advWrongItems = [];
    advLocked = false;

    if (typeof showView === 'function') showView('quiz');
    renderAdvQuizQuestion();
  }

  function renderAdvQuizQuestion() {
    const root = ensureAdvQuizContainer();
    const q = advQuestions[advIndex];
    if (!root || !q) return;

    stopActiveRecognition();
    advLocked = false;
    speakFailCount = 0;

    const total = advQuestions.length;
    const pct = Math.round(((advIndex + 1) / total) * 100);
    const lang = getLang();

    let badgeText = aqt().badgeListen;
    if (q.type === 'img_to_hanzi') badgeText = aqt().badgeImgToZh;
    if (q.type === 'hanzi_to_img') badgeText = aqt().badgeZhToImg;
    if (q.type === 'zh_to_trans') badgeText = aqt().badgeZhToTr;
    if (q.type === 'trans_to_zh') badgeText = aqt().badgeTrToZh;
    if (q.type === 'speak_zh') badgeText = aqt().badgeSpeak;

    root.innerHTML = `
      <div class="aq-top-bar">
        <span class="aq-step-pill">${advIndex + 1} / ${total}</span>
        <span class="aq-goal-pill">${aqt().passNote}</span>
      </div>
      <div class="aq-progress-track">
        <div class="aq-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="aq-badges-row">
        <span class="aq-type-badge">${badgeText}</span>
        ${q.reviewStage ? `<span class="aq-old-badge">${aqt().reviewOldTag(q.reviewStage)}</span>` : ''}
      </div>
      <div id="aq-card" class="aq-question-card"></div>
      <div id="aq-interact"></div>
      <div id="aq-feedback" class="aq-feedback"></div>
    `;

    const cardEl = $id('aq-card');
    const interactEl = $id('aq-interact');

    // 1. Nhìn hình chọn chữ Hán
    if (q.type === 'img_to_hanzi') {
      cardEl.innerHTML = `
        <div class="aq-prompt-sub">${aqt().imgToZhPrompt}</div>
        <div class="aq-giant-icon">${esc(q.word.icon)}</div>
      `;
      const grid = document.createElement('div');
      grid.className = 'aq-options-grid';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'aq-opt-btn';
        btn.dataset.id = opt.id;
        btn.innerHTML = `
          <span class="aq-opt-hanzi">${esc(opt.hanzi)}</span>
          <span class="aq-opt-pinyin">${esc(opt.pinyin || '')}</span>
        `;
        btn.addEventListener('click', () => handleChoiceAnswer(btn, opt.id === q.word.id, q.word.id, q.word));
        grid.appendChild(btn);
      });
      interactEl.appendChild(grid);
      return;
    }

    // 2. Nhìn chữ Hán (kèm âm thanh) chọn hình
    if (q.type === 'hanzi_to_img') {
      cardEl.innerHTML = `
        <button id="aq-btn-audio" class="aq-audio-btn" type="button">🔊 ${aqt().speakSampleBtn}</button>
        <div class="aq-hanzi-big">${esc(q.word.hanzi)}</div>
        <div class="aq-prompt-sub">${aqt().zhToImgPrompt}</div>
      `;
      $id('aq-btn-audio').addEventListener('click', () => speakZhSafe(q.word));
      speakZhSafe(q.word);

      const grid = document.createElement('div');
      grid.className = 'aq-options-grid';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'aq-opt-btn';
        btn.dataset.id = opt.id;
        btn.innerHTML = `<span class="aq-opt-giant-icon">${esc(opt.icon)}</span>`;
        btn.addEventListener('click', () => handleChoiceAnswer(btn, opt.id === q.word.id, q.word.id, q.word));
        grid.appendChild(btn);
      });
      interactEl.appendChild(grid);
      return;
    }

    // 3. Dịch câu Trung -> Việt / Anh
    if (q.type === 'zh_to_trans') {
      cardEl.innerHTML = `
        <button id="aq-btn-audio" class="aq-audio-btn" type="button">🔊 ${aqt().speakSampleBtn}</button>
        <div class="aq-sentence-big">${esc(q.sentence.hanzi)}</div>
        <div class="aq-pinyin-sub">${esc(q.sentence.pinyin)}</div>
        <div class="aq-prompt-sub" style="margin-top:6px;">${aqt().zhToTrPrompt}</div>
      `;
      $id('aq-btn-audio').addEventListener('click', () => speakZhSafe(q.sentence.hanzi));
      speakZhSafe(q.sentence.hanzi);

      const list = document.createElement('div');
      list.className = 'aq-options-list';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'aq-opt-btn';
        btn.dataset.id = opt.id;
        btn.innerHTML = `<span class="aq-opt-sentence">${esc(opt.icon || '💬')} ${esc(opt[lang] || opt.vi)}</span>`;
        btn.addEventListener('click', () => handleChoiceAnswer(btn, opt.id === q.sentence.id, q.sentence.id, q.sentence.hanzi));
        list.appendChild(btn);
      });
      interactEl.appendChild(list);
      return;
    }

    // 4. Dịch câu Việt / Anh -> Trung
    if (q.type === 'trans_to_zh') {
      cardEl.innerHTML = `
        <div class="aq-prompt-sub">${aqt().trToZhPrompt}</div>
        <div class="aq-sentence-big">${esc(q.sentence.icon || '💬')} ${esc(q.sentence[lang] || q.sentence.vi)}</div>
      `;

      const list = document.createElement('div');
      list.className = 'aq-options-list';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'aq-opt-btn';
        btn.dataset.id = opt.id;
        btn.innerHTML = `
          <span class="aq-opt-sentence" style="font-size:1.12rem;">${esc(opt.hanzi)}</span>
          <span class="aq-opt-pinyin">${esc(opt.pinyin)}</span>
        `;
        btn.addEventListener('click', () => handleChoiceAnswer(btn, opt.id === q.sentence.id, q.sentence.id, q.sentence.hanzi));
        list.appendChild(btn);
      });
      interactEl.appendChild(list);
      return;
    }

    // 5. Thu âm luyện đọc (≥ 80%)
    if (q.type === 'speak_zh') {
      const meaningStr = (q.word.meaning && (q.word.meaning[lang] || q.word.meaning.vi)) || '';
      cardEl.innerHTML = `
        <div class="aq-prompt-sub">${aqt().speakPrompt}</div>
        <div class="aq-hanzi-big">${esc(q.word.icon || '🎙️')} ${esc(q.word.hanzi)}</div>
        <div class="aq-pinyin-sub">${esc(q.word.pinyin || '')}</div>
        <div class="aq-meaning-hint">${esc(meaningStr)}</div>
        <button id="aq-btn-audio" class="aq-audio-btn" style="margin-top:10px;margin-bottom:0;" type="button">${aqt().speakSampleBtn}</button>
      `;
      $id('aq-btn-audio').addEventListener('click', () => speakZhSafe(q.word));
      speakZhSafe(q.word);

      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      interactEl.innerHTML = `
        <div class="aq-speak-panel">
          <button id="aq-btn-mic" class="aq-mic-btn" type="button">${aqt().speakBtnIdle}</button>
          <div class="aq-meter-wrap">
            <div id="aq-meter-fill" class="aq-meter-fill"></div>
          </div>
          <button id="aq-btn-fallback" class="aq-fallback-btn hidden" type="button">${aqt().speakFallbackBtn}</button>
        </div>
      `;

      const fallbackBtn = $id('aq-btn-fallback');
      fallbackBtn.addEventListener('click', () => {
        stopActiveRecognition();
        q.type = 'listen_choice';
        q.options = q.fallbackOptions;
        renderAdvQuizQuestion();
      });

      if (!SpeechRec) {
        $id('aq-btn-mic').disabled = true;
        $id('aq-btn-mic').style.opacity = '0.5';
        $id('aq-feedback').textContent = aqt().speakUnsupported;
        $id('aq-feedback').style.color = '#FFD166';
        fallbackBtn.classList.remove('hidden');
        return;
      }

      $id('aq-btn-mic').addEventListener('click', () => startVoiceRecognition(q, SpeechRec));
      return;
    }

    // 6. Nghe & chọn nghĩa chuẩn (mặc định / fallback)
    cardEl.innerHTML = `
      <button id="aq-btn-audio" class="aq-audio-btn" type="button">🔊 ${aqt().speakSampleBtn}</button>
      <div class="aq-hanzi-big">${esc(q.word.hanzi)}</div>
    `;
    $id('aq-btn-audio').addEventListener('click', () => speakZhSafe(q.word));
    speakZhSafe(q.word);

    const grid = document.createElement('div');
    grid.className = 'aq-options-grid';
    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'aq-opt-btn';
      btn.dataset.id = opt.id;
      btn.innerHTML = `
        <span style="font-size:1.7rem;">${esc(opt.icon || '🌟')}</span>
        <span class="aq-opt-sentence">${esc((opt.meaning && (opt.meaning[lang] || opt.meaning.vi)) || '')}</span>
      `;
      btn.addEventListener('click', () => handleChoiceAnswer(btn, opt.id === q.word.id, q.word.id, q.word));
      grid.appendChild(btn);
    });
    interactEl.appendChild(grid);
  }

  function startVoiceRecognition(q, SpeechRec) {
    if (advLocked) return;
    if (isListeningMic) {
      stopActiveRecognition();
      const micBtn = $id('aq-btn-mic');
      if (micBtn) {
        micBtn.classList.remove('listening');
        micBtn.textContent = aqt().speakBtnIdle;
      }
      return;
    }

    if (window.speechSynthesis) window.speechSynthesis.cancel();

    const micBtn = $id('aq-btn-mic');
    const fb = $id('aq-feedback');
    const meter = $id('aq-meter-fill');
    const fallbackBtn = $id('aq-btn-fallback');

    try {
      const rec = new SpeechRec();
      activeRecognition = rec;
      rec.lang = 'zh-CN';
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      rec.continuous = false;

      isListeningMic = true;
      micBtn.classList.add('listening');
      micBtn.textContent = aqt().speakBtnListening;
      fb.textContent = '';

      let gotResult = false;

      rec.onresult = (event) => {
        gotResult = true;
        const transcripts = [];
        if (event.results && event.results[0]) {
          for (let i = 0; i < event.results[0].length; i++) {
            transcripts.push(event.results[0][i].transcript);
          }
        }

        const { score, bestHeard } = scoreChineseSpeech(q.word.hanzi, transcripts);
        if (meter) meter.style.width = `${score}%`;

        if (score >= 80) {
          advLocked = true;
          advScore += 1;
          if (typeof playSfx === 'function') playSfx('correct');
          fb.textContent = aqt().speakScorePass(score);
          fb.style.color = '#00E676';
          micBtn.disabled = true;

          setTimeout(() => goNextAdvQuestion(), 1250);
        } else {
          speakFailCount += 1;
          if (typeof playSfx === 'function') playSfx('wrong');
          fb.textContent = aqt().speakScoreRetry(score, bestHeard || '...');
          fb.style.color = '#FF77C8';
          speakZhSafe(q.word);
          if (speakFailCount >= 3 && fallbackBtn) {
            fallbackBtn.classList.remove('hidden');
          }
        }
      };

      rec.onerror = (err) => {
        isListeningMic = false;
        if (micBtn) {
          micBtn.classList.remove('listening');
          micBtn.textContent = aqt().speakBtnIdle;
        }
        const code = err && err.error;
        if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') {
          fb.textContent = aqt().speakUnsupported;
          fb.style.color = '#FFD166';
          if (fallbackBtn) fallbackBtn.classList.remove('hidden');
        } else if (!gotResult) {
          speakFailCount += 1;
          fb.textContent = aqt().speakNoSpeech;
          fb.style.color = '#FFD166';
          if (speakFailCount >= 2 && fallbackBtn) fallbackBtn.classList.remove('hidden');
        }
      };

      rec.onend = () => {
        isListeningMic = false;
        activeRecognition = null;
        if (micBtn && !advLocked) {
          micBtn.classList.remove('listening');
          micBtn.textContent = aqt().speakBtnIdle;
        }
      };

      rec.start();
    } catch (e) {
      isListeningMic = false;
      fb.textContent = aqt().speakUnsupported;
      fb.style.color = '#FFD166';
      if (fallbackBtn) fallbackBtn.classList.remove('hidden');
    }
  }

  function handleChoiceAnswer(clickedBtn, isCorrect, correctId, speakTarget) {
    if (advLocked) return;
    advLocked = true;

    const allBtns = Array.from(document.querySelectorAll('#aq-interact .aq-opt-btn'));
    allBtns.forEach((b) => (b.disabled = true));

    const fb = $id('aq-feedback');
    const currentQ = advQuestions[advIndex];

    if (isCorrect) {
      clickedBtn.classList.add('correct');
      advScore += 1;
      if (typeof playSfx === 'function') playSfx('correct');
      fb.textContent = aqt().correct;
      fb.style.color = '#00E676';
    } else {
      clickedBtn.classList.add('wrong');
      advWrongItems.push(currentQ.logItem);
      if (typeof playSfx === 'function') playSfx('wrong');
      fb.textContent = aqt().wrong;
      fb.style.color = '#FF4D6D';

      allBtns.forEach((b) => {
        if (b.dataset.id === String(correctId)) {
          b.classList.add('correct');
        }
      });
      speakZhSafe(speakTarget);
    }

    setTimeout(() => goNextAdvQuestion(), 1250);
  }

  function goNextAdvQuestion() {
    advIndex += 1;
    if (advIndex < advQuestions.length) {
      renderAdvQuizQuestion();
    } else {
      finishAdvancedQuiz();
    }
  }

  function finishAdvancedQuiz() {
    stopActiveRecognition();

    // Đẩy kết quả về đúng biến toàn cục của app.js để hiển thị màn hình kết quả & mở khóa màn mới
    if (typeof quizQuestions !== 'undefined') {
      quizQuestions = advQuestions.map((q) => q.logItem);
    }
    if (typeof quizScore !== 'undefined') {
      quizScore = advScore;
    }
    if (typeof quizWrongWords !== 'undefined') {
      quizWrongWords = advWrongItems;
    }
    if (typeof showQuizResult === 'function') {
      showQuizResult();
    }
  }

  // ===== GHI ĐÈ HÀM START QUIZ CỦA APP.JS =====
  function hookAdvancedQuiz() {
    injectAdvQuizStyles();
    window.startQuiz = startAdvancedQuiz;
    window.renderQuizQuestion = renderAdvQuizQuestion;

    const backBtn = $id('btn-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => stopActiveRecognition());
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hookAdvancedQuiz);
  } else {
    hookAdvancedQuiz();
  }
})();
