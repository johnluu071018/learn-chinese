// ===== LEARN CHINESE HSK 1 - UPDATE 1.2.1 (2-IN-1 DICTIONARY & STUDY COLLECTION) =====
(function () {
  const DICT_STORAGE_KEY = 'hsk1_kids_dict_v1';

  const DICT_TEXT = {
    vi: {
      btnDict: '📖 Từ điển 2 trong 1',
      btnStudyHub: (n) => `📚 Từ đã tra (${n})`,
      modalTitle: '📖 Từ Điển 2 Trong 1',
      tabSearch: '🔍 Tra từ',
      tabSaved: (n) => `📚 Kho từ đã tra (${n})`,
      placeholder: 'Gõ tiếng Việt, Anh, Pinyin hoặc chữ Hán...',
      btnOnline: '🌐 Dịch',
      hintIdle: 'Tra nhanh 150 từ HSK 1 (offline) hoặc bấm "🌐 Dịch" để tra mọi từ mới (VD: khủng long, trà sữa, car...).',
      secLocal: (n) => `📚 Trong 150 từ HSK 1 (${n})`,
      secOnline: '🌐 Kết quả dịch Online',
      noLocal: 'Chưa có từ này trong 150 từ HSK 1.',
      promptOnline: (q) => `🌐 Bấm dịch online "${q}" (có nghe đọc & tập tô)`,
      translating: '⏳ Đang dịch sang tiếng Trung...',
      onlineErr: 'Không thể dịch lúc này. Hãy kiểm tra mạng Wi-Fi/4G rồi thử lại nhé!',
      noHanziResult: 'Chưa tìm được chữ Hán phù hợp cho từ này. Bạn thử gõ rõ nghĩa hơn (VD: "xe hơi", "con mèo") nhé!',
      autoSavedBadge: '✓ Đã tự lưu vào Kho từ đã tra',
      inCollection: '✓ Đã trong kho',
      addToCollection: '➕ Lưu học',
      listenShort: '🔊 Nghe',
      traceShort: '✏️ Tập tô',
      stagePrefix: 'Màn',
      onlineBadge: 'Từ mới Online',
      savedEmpty: 'Chưa có từ nào trong kho. Khi bạn tra từ online hoặc bấm Nghe / Lưu trong Từ điển, các từ sẽ tự động gom về đây để học tổng hợp!',
      btnStartFlashcard: '🎓 Học thẻ tổng hợp',
      btnStartQuiz: '🎯 Ôn trắc nghiệm',
      btnClearAll: '🧹 Xóa tất cả từ đã tra',
      confirmClearAll: 'Bạn có chắc muốn xóa toàn bộ danh sách từ đã tra không?',
      needMoreWords: 'Cần có ít nhất 1 từ trong kho để bắt đầu học nhé!',
      studyTitle: '🎓 Học Tổng Hợp Từ Đã Tra',
      studyListenZh: '🔊 Nghe tiếng Trung',
      studyTrace: '✏️ Tập tô chữ này',
      studyPrev: '⬅️ Trước',
      studyNext: 'Tiếp ➡️',
      studyGoQuiz: '🎯 Làm trắc nghiệm các từ này',
      quizTitle: '🎯 Ôn Tập Từ Đã Tra',
      quizPrompt: '🎧 Nghe và chọn nghĩa đúng',
      quizCorrect: '🎉 Chính xác! Giỏi quá!',
      quizWrong: '💡 Nhớ từ này nhé!',
      quizDoneTitle: (score, total) => `Hoàn thành: ${score} / ${total}`,
      quizWinSub: 'Tuyệt vời! Bé nhận thêm +1 ⭐ thưởng!',
      quizTrySub: 'Cố thêm chút nữa là thuộc hết luôn nhé!',
      quizAgain: '🔄 Ôn lại',
      quizBackCards: '🎓 Về học thẻ',
      noHanziTrace: 'Từ này không có chữ Hán để tập tô.'
    },
    en: {
      btnDict: '📖 2-in-1 Dictionary',
      btnStudyHub: (n) => `📚 Searched (${n})`,
      modalTitle: '📖 2-in-1 Dictionary',
      tabSearch: '🔍 Search',
      tabSaved: (n) => `📚 Searched Words (${n})`,
      placeholder: 'Type English, Vietnamese, Pinyin or Hanzi...',
      btnOnline: '🌐 Translate',
      hintIdle: 'Instant offline search for 150 HSK 1 words, or tap "🌐 Translate" for any new word (e.g. car, dinosaur, milk tea...).',
      secLocal: (n) => `📚 In HSK 1 Vocabulary (${n})`,
      secOnline: '🌐 Online Translation',
      noLocal: 'Not found in the 150 HSK 1 words.',
      promptOnline: (q) => `🌐 Translate "${q}" online (listen & trace)`,
      translating: '⏳ Translating to Chinese...',
      onlineErr: 'Could not translate right now. Please check your internet connection and try again!',
      noHanziResult: 'Could not find Chinese characters for this word. Try a clearer word or check your spelling!',
      autoSavedBadge: '✓ Auto-saved to Searched Words',
      inCollection: '✓ In Study List',
      addToCollection: '➕ Save',
      listenShort: '🔊 Listen',
      traceShort: '✏️ Trace',
      stagePrefix: 'Stage',
      onlineBadge: 'Online Word',
      savedEmpty: 'No searched words yet. Words you translate online or tap Listen / Save in the Dictionary will be collected here for review!',
      btnStartFlashcard: '🎓 Study Flashcards',
      btnStartQuiz: '🎯 Quick Quiz',
      btnClearAll: '🧹 Clear All Searched Words',
      confirmClearAll: 'Are you sure you want to clear all searched words?',
      needMoreWords: 'Add at least 1 word to your list to start studying!',
      studyTitle: '🎓 Study Searched Words',
      studyListenZh: '🔊 Listen (Chinese)',
      studyTrace: '✏️ Trace Character',
      studyPrev: '⬅️ Prev',
      studyNext: 'Next ➡️',
      studyGoQuiz: '🎯 Quiz These Words',
      quizTitle: '🎯 Searched Words Quiz',
      quizPrompt: '🎧 Listen and pick the meaning',
      quizCorrect: '🎉 Awesome! Correct!',
      quizWrong: '💡 Remember this one!',
      quizDoneTitle: (score, total) => `Score: ${score} / ${total}`,
      quizWinSub: 'Awesome! You earned +1 ⭐ bonus!',
      quizTrySub: 'Great effort! Practice once more to master them!',
      quizAgain: '🔄 Try Again',
      quizBackCards: '🎓 Back to Cards',
      noHanziTrace: 'No Chinese characters to trace in this result.'
    }
  };

  let searchedWords = loadSearchedWords();
  let activeDictTab = 'search';
  let onlineResult = null;
  let onlineLoading = false;
  let onlineError = '';

  // Study / Quiz state
  let studyList = [];
  let studyCardIdx = 0;
  let dQuizQuestions = [];
  let dQuizIdx = 0;
  let dQuizScore = 0;
  let dQuizLocked = false;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function dt() {
    return DICT_TEXT[getLang()] || DICT_TEXT.vi;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/ü/g, 'u')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractHanzi(str) {
    return Array.from(String(str || '')).filter((ch) => /[\u4e00-\u9fff]/.test(ch)).join('');
  }

  function hasVietnameseAccents(str) {
    return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(str || '');
  }

  function getMeaningText(word) {
    if (!word) return '';
    if (typeof word.meaning === 'string') return word.meaning;
    const lang = getLang();
    return (word.meaning && (word.meaning[lang] || word.meaning.vi || word.meaning.en)) || '';
  }

  function loadSearchedWords() {
    try {
      const raw = localStorage.getItem(DICT_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveSearchedWords() {
    localStorage.setItem(DICT_STORAGE_KEY, JSON.stringify(searchedWords));
    updateDictHubBar();
  }

  function isInSearched(hanzi) {
    const clean = String(hanzi || '').trim();
    return searchedWords.some((w) => w.hanzi === clean);
  }

  function addSearchedWord(wordObj) {
    if (!wordObj || !wordObj.hanzi) return;
    const cleanHanzi = String(wordObj.hanzi).trim();
    if (!cleanHanzi) return;

    const existingIdx = searchedWords.findIndex((w) => w.hanzi === cleanHanzi);
    const record = {
      id: wordObj.id || ('dw_' + Date.now() + '_' + Math.floor(Math.random() * 1000)),
      hanzi: cleanHanzi,
      pinyin: wordObj.pinyin || '',
      meaning: typeof wordObj.meaning === 'object' && wordObj.meaning
        ? { vi: wordObj.meaning.vi || wordObj.meaning.en || '', en: wordObj.meaning.en || wordObj.meaning.vi || '' }
        : { vi: String(wordObj.meaning || ''), en: String(wordObj.meaning || '') },
      icon: wordObj.icon || (wordObj.source === 'online' ? '🌐' : '🌟'),
      source: wordObj.source || 'hsk1',
      stageOrder: wordObj.stageOrder || wordObj._stageOrder || null,
      addedAt: Date.now()
    };

    if (existingIdx !== -1) {
      const prev = searchedWords[existingIdx];
      if (!record.meaning.vi && prev.meaning && prev.meaning.vi) record.meaning.vi = prev.meaning.vi;
      if (!record.meaning.en && prev.meaning && prev.meaning.en) record.meaning.en = prev.meaning.en;
      if (!record.pinyin && prev.pinyin) record.pinyin = prev.pinyin;
      searchedWords.splice(existingIdx, 1);
    }

    searchedWords.unshift(record);
    if (searchedWords.length > 150) {
      searchedWords = searchedWords.slice(0, 150);
    }
    saveSearchedWords();
  }

  function removeSearchedWord(hanzi) {
    searchedWords = searchedWords.filter((w) => w.hanzi !== hanzi);
    saveSearchedWords();
  }

  function getAllLocalHskWords() {
    if (typeof islandsData === 'undefined' || !Array.isArray(islandsData)) return [];
    const list = [];
    islandsData.forEach((isl) => {
      (isl.words || []).forEach((w) => {
        list.push({ ...w, _stageOrder: isl.order, source: 'hsk1' });
      });
    });
    return list;
  }

  function speakZhSafe(word) {
    if (typeof speakWordChinese === 'function') {
      speakWordChinese(word);
      return;
    }
    if ('speechSynthesis' in window && word && word.hanzi) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word.hanzi);
      u.lang = 'zh-CN';
      u.rate = 0.82;
      window.speechSynthesis.speak(u);
    }
  }

  function speakMeaningSafe(word) {
    if (typeof speakWordMeaning === 'function') {
      speakWordMeaning(word);
      return;
    }
    const text = getMeaningText(word);
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = getLang() === 'en' ? 'en-US' : 'vi-VN';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  }

  function openTraceSafe(word) {
    const clean = extractHanzi(word && word.hanzi);
    if (!clean) {
      alert(dt().noHanziTrace);
      return;
    }
    if (typeof openTraceModal === 'function') {
      openTraceModal({
        hanzi: clean,
        pinyin: (word && word.pinyin) || '',
        audio: (word && word.audio) || null
      });
    }
  }

  function sfxSafe(kind) {
    if (typeof playSfx === 'function') playSfx(kind);
  }

  function shuffleArr(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ===== DỊCH ONLINE CHUẨN CHỮ HÁN + PINYIN =====
  async function fetchGoogleTranslate(query, sl, tl) {
    const url =
      'https://translate.googleapis.com/translate_a/single?client=gtx' +
      `&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}` +
      `&dt=t&dt=rm&dt=bd&q=${encodeURIComponent(query)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('GT failed');
    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('Invalid GT');

    let translated = data[0]
      .filter((seg) => seg && typeof seg[0] === 'string')
      .map((seg) => seg[0])
      .join('')
      .trim();

    let targetRomaji = '';
    let sourceRomaji = '';
    data[0].forEach((seg) => {
      if (seg && typeof seg[2] === 'string' && seg[2].trim()) targetRomaji = seg[2].trim();
      if (seg && typeof seg[3] === 'string' && seg[3].trim()) sourceRomaji = seg[3].trim();
    });

    // Nếu kết quả chính chưa ra chữ Hán, kiểm tra danh sách từ điển (dt=bd) đi kèm
    if (tl === 'zh-CN' && !extractHanzi(translated) && Array.isArray(data[1])) {
      for (const group of data[1]) {
        if (Array.isArray(group) && Array.isArray(group[1])) {
          const hit = group[1].find((item) => typeof item === 'string' && extractHanzi(item).length > 0);
          if (hit) {
            translated = hit.trim();
            targetRomaji = '';
            break;
          }
        }
      }
    }

    return { translated, targetRomaji, sourceRomaji };
  }

  async function fetchMyMemoryFallback(query, pair) {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=${encodeURIComponent(pair)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('MM failed');
    const data = await res.json();
    const text = data && data.responseData && data.responseData.translatedText;
    if (text && extractHanzi(text).length > 0) return text.trim();

    if (Array.isArray(data && data.matches)) {
      const hit = data.matches.find((m) => m && m.translation && extractHanzi(m.translation).length > 0);
      if (hit) return hit.translation.trim();
    }
    return text ? text.trim() : '';
  }

  async function fetchPinyinForHanzi(hanzi) {
    try {
      const r = await fetchGoogleTranslate(hanzi, 'zh-CN', 'en');
      return r.sourceRomaji || '';
    } catch (e) {
      return '';
    }
  }

  async function translateWordOnline(rawQuery) {
    const q = rawQuery.trim();
    if (!q) return;

    onlineLoading = true;
    onlineError = '';
    onlineResult = null;
    renderDictContent();

    const isInputChinese = extractHanzi(q).length > 0;
    const uiLang = getLang();

    try {
      let hanzi = '';
      let pinyin = '';
      let meaningVi = '';
      let meaningEn = '';

      if (isInputChinese) {
        hanzi = q;
        try {
          const rMain = await fetchGoogleTranslate(q, 'zh-CN', uiLang === 'en' ? 'en' : 'vi');
          pinyin = rMain.sourceRomaji || '';
          meaningVi = rMain.translated;
          meaningEn = rMain.translated;
        } catch (e) {
          const fb = await fetchMyMemoryFallback(q, uiLang === 'en' ? 'zh-CN|en' : 'zh-CN|vi');
          meaningVi = fb;
          meaningEn = fb;
        }
      } else {
        // Chuyển chữ thường để tránh lỗi bàn phím iPhone viết hoa chữ cái đầu (VD: "Car") bị dịch sai thành tên riêng
        const qLower = q.toLowerCase();
        meaningVi = q;
        meaningEn = q;

        // Xác định thứ tự ngôn ngữ nguồn ưu tiên
        let candidateLangs;
        if (hasVietnameseAccents(q)) {
          candidateLangs = ['vi', 'auto'];
        } else if (uiLang === 'en') {
          candidateLangs = ['en', 'vi', 'auto'];
        } else {
          candidateLangs = ['vi', 'en', 'auto'];
        }

        // 1. Thử dịch qua Google Translate theo từng ngôn ngữ cho đến khi có chữ Hán thật
        for (const sl of candidateLangs) {
          try {
            const r = await fetchGoogleTranslate(qLower, sl, 'zh-CN');
            if (extractHanzi(r.translated).length > 0) {
              hanzi = r.translated;
              pinyin = r.targetRomaji || '';
              break;
            }
          } catch (e) {}
        }

        // 2. Dự phòng qua MyMemory nếu chưa có chữ Hán
        if (!extractHanzi(hanzi)) {
          const pairs = hasVietnameseAccents(q)
            ? ['vi|zh-CN']
            : (uiLang === 'en' ? ['en|zh-CN', 'vi|zh-CN'] : ['vi|zh-CN', 'en|zh-CN']);

          for (const pair of pairs) {
            try {
              const fb = await fetchMyMemoryFallback(qLower, pair);
              if (extractHanzi(fb).length > 0) {
                hanzi = fb;
                break;
              }
            } catch (e) {}
          }
        }

        // Nếu vẫn không ra chữ Hán thì báo lỗi, không lưu rác vào Kho từ đã tra
        if (!extractHanzi(hanzi)) {
          onlineError = dt().noHanziResult;
          sfxSafe('wrong');
          return;
        }

        // Nếu đã có chữ Hán nhưng thiếu Pinyin thì lấy bổ sung Pinyin
        if (!pinyin) {
          pinyin = await fetchPinyinForHanzi(hanzi);
        }
      }

      onlineResult = {
        id: 'online_' + Date.now(),
        hanzi,
        pinyin,
        meaning: { vi: meaningVi, en: meaningEn },
        icon: '🌐',
        source: 'online',
        stageOrder: null
      };

      // Chỉ tự động lưu vào Kho từ đã tra khi kết quả có chữ Hán hợp lệ
      addSearchedWord(onlineResult);
      sfxSafe('correct');
      speakZhSafe(onlineResult);
    } catch (err) {
      onlineError = dt().onlineErr;
      sfxSafe('wrong');
    } finally {
      onlineLoading = false;
      renderDictContent();
    }
  }

  // ===== CHÈN CSS =====
  function injectDictStyles() {
    if ($id('update-1-2-dict-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-1-2-dict-styles';
    style.textContent = `
      #modal-trace { z-index: 95 !important; }
      .dict-hub-bar {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 10px;
        margin: -10px 0 18px;
      }
      .dict-hub-btn {
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-radius: 16px;
        padding: 11px 10px;
        font-size: 0.86rem;
        font-weight: 900;
        cursor: pointer;
        color: #FFFFFF;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        transition: transform 0.14s ease;
      }
      .dict-hub-btn:active { transform: scale(0.96); }
      .dict-hub-search {
        background: linear-gradient(135deg, rgba(0, 210, 255, 0.88), rgba(58, 123, 213, 0.94));
        border-color: #00F0FF;
        box-shadow: 0 4px 14px rgba(0, 240, 255, 0.28);
      }
      .dict-hub-study {
        background: linear-gradient(135deg, rgba(255, 46, 147, 0.88), rgba(155, 93, 229, 0.95));
        border-color: #FF77C8;
        box-shadow: 0 4px 14px rgba(255, 46, 147, 0.3);
      }
      .dict-modal { z-index: 55; }
      .dict-study-modal { z-index: 68; }
      .dict-modal-box {
        max-width: 500px;
        max-height: 88vh;
        display: flex;
        flex-direction: column;
      }
      .dict-version-pill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #7B2CBF;
        background: #F4EBFF;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .dict-tabs {
        display: flex;
        gap: 6px;
        background: #F4EBFF;
        padding: 4px;
        border-radius: 14px;
        margin-bottom: 12px;
      }
      .dict-tab-btn {
        flex: 1;
        border: none;
        background: transparent;
        color: #5A467A;
        font-size: 0.84rem;
        font-weight: 800;
        padding: 9px 8px;
        border-radius: 10px;
        cursor: pointer;
      }
      .dict-tab-btn.active {
        background: #FFFFFF;
        color: #C4126B;
        box-shadow: 0 2px 8px rgba(30, 16, 56, 0.12);
      }
      .dict-search-bar {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
      }
      .dict-input {
        flex: 1;
        min-width: 0;
        padding: 11px 12px;
        border: 2px solid #D8C5F5;
        border-radius: 14px;
        font-size: 0.96rem;
        font-weight: 700;
        color: #1E1038;
        outline: none;
      }
      .dict-input:focus { border-color: #FF2E93; }
      .dict-online-btn {
        border: none;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-weight: 900;
        font-size: 0.88rem;
        padding: 0 14px;
        border-radius: 14px;
        cursor: pointer;
        white-space: nowrap;
      }
      .dict-body {
        overflow-y: auto;
        flex: 1;
        padding-right: 2px;
      }
      .dict-hint-box {
        text-align: center;
        background: #F7F1FF;
        color: #5A467A;
        font-size: 0.88rem;
        font-weight: 700;
        padding: 16px 12px;
        border-radius: 16px;
        line-height: 1.45;
      }
      .dict-sec-title {
        font-size: 0.84rem;
        font-weight: 900;
        color: #7B2CBF;
        margin: 10px 0 8px;
      }
      .dict-sec-title:first-child { margin-top: 0; }
      .dict-card {
        background: #F8F4FF;
        border: 1.5px solid #E3D2FA;
        border-radius: 16px;
        padding: 11px 12px;
        margin-bottom: 9px;
      }
      .dict-card.online-card {
        background: linear-gradient(155deg, #FFF5FB, #F2FAFF);
        border: 2px solid #00B4D8;
      }
      .dict-card-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
      }
      .dict-hanzi-line {
        font-size: 1.45rem;
        font-weight: 900;
        color: #1E1038;
        line-height: 1.15;
      }
      .dict-pinyin {
        font-size: 0.86rem;
        font-weight: 800;
        color: #C4126B;
        margin-top: 2px;
      }
      .dict-meaning {
        font-size: 0.92rem;
        font-weight: 800;
        color: #463269;
        margin-top: 4px;
      }
      .dict-badge {
        font-size: 0.72rem;
        font-weight: 800;
        color: #7B2CBF;
        background: #FFFFFF;
        border: 1px solid #DFCEF7;
        padding: 3px 8px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .dict-autosaved {
        font-size: 0.76rem;
        font-weight: 800;
        color: #008A45;
        margin-top: 5px;
      }
      .dict-card-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 9px;
      }
      .dict-act-btn {
        border: none;
        border-radius: 10px;
        padding: 7px 11px;
        font-size: 0.82rem;
        font-weight: 800;
        cursor: pointer;
      }
      .dict-act-listen { background: #E4F7FF; color: #0077B6; }
      .dict-act-trace { background: #FFE6F2; color: #C4126B; }
      .dict-act-save { background: #EDE2FF; color: #6B21A8; }
      .dict-act-saved { background: #DFF8EA; color: #008A45; }
      .dict-act-del { background: #FFE3E8; color: #C4126B; margin-left: auto; }
      .dict-prompt-online-btn {
        width: 100%;
        border: 2px dashed #00B4D8;
        background: #F0FBFF;
        color: #0077B6;
        font-weight: 900;
        font-size: 0.9rem;
        padding: 12px;
        border-radius: 14px;
        cursor: pointer;
        margin-top: 6px;
      }
      .dict-study-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-bottom: 12px;
      }
      .dict-study-cta {
        border: none;
        border-radius: 14px;
        padding: 12px 10px;
        font-size: 0.88rem;
        font-weight: 900;
        color: #FFFFFF;
        cursor: pointer;
      }
      .dict-cta-cards { background: linear-gradient(135deg, #FF2E93, #9B5DE5); }
      .dict-cta-quiz { background: linear-gradient(135deg, #00B4D8, #0077B6); }
      .dict-clear-btn {
        width: 100%;
        margin-top: 8px;
        border: 1.5px solid #E5D4FA;
        background: #FAF6FF;
        color: #6B5A8E;
        font-size: 0.84rem;
        font-weight: 800;
        padding: 9px;
        border-radius: 12px;
        cursor: pointer;
      }

      /* Màn hình Học Tổng Hợp (Flashcard + Trắc nghiệm) */
      .dstudy-box { max-width: 480px; }
      .dstudy-progress-wrap {
        width: 100%;
        height: 10px;
        background: #EFE4FF;
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 6px;
      }
      .dstudy-progress-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #FF2E93, #00F0FF);
        transition: width 0.25s ease;
      }
      .dstudy-counter {
        text-align: center;
        font-size: 0.84rem;
        font-weight: 800;
        color: #7B2CBF;
        margin-bottom: 12px;
      }
      .dstudy-card {
        background: linear-gradient(160deg, #FFFFFF, #F5EEFF);
        border: 3px solid #FF2E93;
        border-radius: 24px;
        padding: 20px 14px;
        text-align: center;
        margin-bottom: 12px;
        box-shadow: 0 8px 20px rgba(255, 46, 147, 0.16);
      }
      .dstudy-icon { font-size: 2.3rem; line-height: 1.1; }
      .dstudy-hanzi {
        font-size: 3.1rem;
        font-weight: 900;
        color: #1E1038;
        margin: 8px 0 4px;
        cursor: pointer;
        line-height: 1.15;
      }
      .dstudy-pinyin {
        font-size: 1.15rem;
        font-weight: 800;
        color: #C4126B;
        margin-bottom: 10px;
      }
      .dstudy-meaning-btn {
        border: 1.5px solid #DFCEF7;
        background: #FFFFFF;
        color: #1E1038;
        font-size: 1.08rem;
        font-weight: 900;
        padding: 9px 16px;
        border-radius: 14px;
        cursor: pointer;
        margin-bottom: 14px;
      }
      .dstudy-card-btns {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      .dstudy-nav {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-bottom: 10px;
      }
      .dstudy-nav button {
        border: 2px solid #DFCEF7;
        background: #F6F0FF;
        color: #1E1038;
        font-weight: 900;
        font-size: 0.92rem;
        padding: 11px;
        border-radius: 14px;
        cursor: pointer;
      }
      .dstudy-nav button:disabled { opacity: 0.4; cursor: not-allowed; }
      .dquiz-result { text-align: center; padding: 14px 6px; }
      .dquiz-result-emoji { font-size: 3.8rem; }
      .dquiz-result h3 { margin: 8px 0 4px; color: #C4126B; font-size: 1.35rem; }
      .dquiz-result p { margin: 0 0 16px; color: #463269; font-weight: 800; }
    `;
    document.head.appendChild(style);
  }

  // ===== THANH NÚT TRÊN MÀN HÌNH CHÍNH =====
  function ensureDictHubBar() {
    if ($id('dict-hub-bar')) return true;
    const arcadeHub = $id('arcade-hub');
    const islandList = $id('island-list');
    const anchor = arcadeHub || islandList;
    if (!anchor || !anchor.parentNode) return false;

    const bar = document.createElement('div');
    bar.id = 'dict-hub-bar';
    bar.className = 'dict-hub-bar';
    bar.innerHTML = `
      <button id="btn-open-dict" class="dict-hub-btn dict-hub-search" type="button"></button>
      <button id="btn-open-dict-saved" class="dict-hub-btn dict-hub-study" type="button"></button>
    `;

    if (arcadeHub) {
      arcadeHub.parentNode.insertBefore(bar, arcadeHub.nextSibling);
    } else {
      islandList.parentNode.insertBefore(bar, islandList);
    }

    $id('btn-open-dict').addEventListener('click', () => openDictModal('search'));
    $id('btn-open-dict-saved').addEventListener('click', () => openDictModal('saved'));
    updateDictHubBar();
    return true;
  }

  function updateDictHubBar() {
    const b1 = $id('btn-open-dict');
    const b2 = $id('btn-open-dict-saved');
    if (b1) b1.textContent = dt().btnDict;
    if (b2) b2.textContent = dt().btnStudyHub(searchedWords.length);
  }

  // ===== MODAL TỪ ĐIỂN 2 TRONG 1 & KHO TỪ ĐÃ TRA =====
  function ensureDictModal() {
    if ($id('modal-dict')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-dict';
    modal.className = 'modal dict-modal hidden';
    modal.innerHTML = `
      <div class="modal-content dict-modal-box">
        <div class="modal-header">
          <h2 id="dict-modal-title"></h2>
          <button id="btn-close-dict" class="close-btn" type="button">✕</button>
        </div>

        <div class="dict-tabs">
          <button id="dtab-search" class="dict-tab-btn" type="button"></button>
          <button id="dtab-saved" class="dict-tab-btn" type="button"></button>
        </div>

        <div id="dict-search-wrap" class="dict-search-bar">
          <input id="dict-search-input" class="dict-input" type="search" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" />
          <button id="btn-dict-online" class="dict-online-btn" type="button"></button>
        </div>

        <div id="dict-body" class="dict-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-dict').addEventListener('click', () => $id('modal-dict').classList.add('hidden'));
    $id('dtab-search').addEventListener('click', () => switchDictTab('search'));
    $id('dtab-saved').addEventListener('click', () => switchDictTab('saved'));

    $id('dict-search-input').addEventListener('input', () => {
      onlineResult = null;
      onlineError = '';
      renderDictContent();
    });

    $id('dict-search-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const q = $id('dict-search-input').value.trim();
        if (q) translateWordOnline(q);
      }
    });

    $id('btn-dict-online').addEventListener('click', () => {
      const q = $id('dict-search-input').value.trim();
      if (q) translateWordOnline(q);
    });
  }

  function openDictModal(initialTab = 'search') {
    ensureDictModal();
    $id('modal-dict').classList.remove('hidden');
    switchDictTab(initialTab);
    if (initialTab === 'search') {
      setTimeout(() => $id('dict-search-input').focus(), 120);
    }
  }

  function switchDictTab(tab) {
    activeDictTab = tab;
    $id('dict-modal-title').innerHTML = `${dt().modalTitle}<span class="dict-version-pill">v1.2.1</span>`;
    $id('dtab-search').textContent = dt().tabSearch;
    $id('dtab-saved').textContent = dt().tabSaved(searchedWords.length);
    $id('dtab-search').classList.toggle('active', tab === 'search');
    $id('dtab-saved').classList.toggle('active', tab === 'saved');

    $id('dict-search-wrap').classList.toggle('hidden', tab !== 'search');
    $id('dict-search-input').placeholder = dt().placeholder;
    $id('btn-dict-online').textContent = dt().btnOnline;

    renderDictContent();
  }

  function buildWordCard(word, opts = {}) {
    const card = document.createElement('div');
    card.className = 'dict-card' + (opts.isOnline ? ' online-card' : '');

    const inSaved = isInSearched(word.hanzi);
    const hasHanzi = extractHanzi(word.hanzi).length > 0;
    const badgeText = word.stageOrder || word._stageOrder
      ? `${dt().stagePrefix} ${word.stageOrder || word._stageOrder}`
      : dt().onlineBadge;

    card.innerHTML = `
      <div class="dict-card-top">
        <div>
          <div class="dict-hanzi-line">${esc(word.icon || '🌟')} ${esc(word.hanzi)}</div>
          ${word.pinyin ? `<div class="dict-pinyin">${esc(word.pinyin)}</div>` : ''}
          <div class="dict-meaning">${esc(getMeaningText(word))}</div>
        </div>
        <span class="dict-badge">${esc(badgeText)}</span>
      </div>
      ${opts.showAutoSaved ? `<div class="dict-autosaved">${dt().autoSavedBadge}</div>` : ''}
      <div class="dict-card-actions">
        <button class="dict-act-btn dict-act-listen" type="button">${dt().listenShort}</button>
        ${hasHanzi ? `<button class="dict-act-btn dict-act-trace" type="button">${dt().traceShort}</button>` : ''}
        ${opts.showSaveBtn
          ? `<button class="dict-act-btn ${inSaved ? 'dict-act-saved' : 'dict-act-save'}" type="button">${inSaved ? dt().inCollection : dt().addToCollection}</button>`
          : ''}
        ${opts.showDeleteBtn
          ? `<button class="dict-act-btn dict-act-del" type="button">✕</button>`
          : ''}
      </div>
    `;

    card.querySelector('.dict-act-listen').addEventListener('click', () => {
      speakZhSafe(word);
      if (opts.autoSaveOnAction) {
        addSearchedWord(word);
        renderDictContent();
      }
    });

    const traceBtn = card.querySelector('.dict-act-trace');
    if (traceBtn) {
      traceBtn.addEventListener('click', () => {
        if (opts.autoSaveOnAction) {
          addSearchedWord(word);
          renderDictContent();
        }
        openTraceSafe(word);
      });
    }

    const saveBtn = card.querySelector('.dict-act-save, .dict-act-saved');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        if (isInSearched(word.hanzi)) {
          removeSearchedWord(word.hanzi);
        } else {
          addSearchedWord(word);
          sfxSafe('correct');
        }
        renderDictContent();
      });
    }

    const delBtn = card.querySelector('.dict-act-del');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        removeSearchedWord(word.hanzi);
        renderDictContent();
      });
    }

    return card;
  }

  function renderDictContent() {
    const body = $id('dict-body');
    if (!body) return;
    $id('dtab-saved').textContent = dt().tabSaved(searchedWords.length);
    body.innerHTML = '';

    if (activeDictTab === 'saved') {
      renderSavedTab(body);
      return;
    }

    const rawQ = ($id('dict-search-input') && $id('dict-search-input').value.trim()) || '';

    if (onlineLoading) {
      body.innerHTML = `<div class="dict-hint-box">${dt().translating}</div>`;
      return;
    }

    if (onlineError) {
      const errBox = document.createElement('div');
      errBox.className = 'dict-hint-box';
      errBox.style.color = '#C4126B';
      errBox.textContent = onlineError;
      body.appendChild(errBox);
    }

    if (onlineResult) {
      const sec = document.createElement('div');
      sec.className = 'dict-sec-title';
      sec.textContent = dt().secOnline;
      body.appendChild(sec);
      body.appendChild(buildWordCard(onlineResult, { isOnline: true, showAutoSaved: true }));
    }

    if (!rawQ) {
      if (!onlineResult) {
        const hint = document.createElement('div');
        hint.className = 'dict-hint-box';
        hint.textContent = dt().hintIdle;
        body.appendChild(hint);
      }
      return;
    }

    const normQ = normalizeText(rawQ);
    const allLocal = getAllLocalHskWords();
    const matches = allLocal.filter((w) => {
      const hanziMatch = w.hanzi && w.hanzi.includes(rawQ);
      const pinyinMatch = normalizeText(w.pinyin).includes(normQ);
      const viMatch = normalizeText(w.meaning && w.meaning.vi).includes(normQ);
      const enMatch = normalizeText(w.meaning && w.meaning.en).includes(normQ);
      return hanziMatch || pinyinMatch || viMatch || enMatch;
    });

    if (matches.length > 0) {
      const sec = document.createElement('div');
      sec.className = 'dict-sec-title';
      sec.textContent = dt().secLocal(matches.length);
      body.appendChild(sec);

      matches.slice(0, 20).forEach((w) => {
        body.appendChild(buildWordCard(w, { showSaveBtn: true, autoSaveOnAction: true }));
      });
    } else if (!onlineResult && !onlineError) {
      const empty = document.createElement('div');
      empty.className = 'dict-hint-box';
      empty.textContent = dt().noLocal;
      body.appendChild(empty);
    }

    if (!onlineResult) {
      const onlineBtn = document.createElement('button');
      onlineBtn.type = 'button';
      onlineBtn.className = 'dict-prompt-online-btn';
      onlineBtn.textContent = dt().promptOnline(rawQ);
      onlineBtn.addEventListener('click', () => translateWordOnline(rawQ));
      body.appendChild(onlineBtn);
    }
  }

  function renderSavedTab(body) {
    if (!searchedWords.length) {
      body.innerHTML = `<div class="dict-hint-box">${dt().savedEmpty}</div>`;
      return;
    }

    const ctaWrap = document.createElement('div');
    ctaWrap.className = 'dict-study-actions';
    ctaWrap.innerHTML = `
      <button id="btn-dict-flashcards" class="dict-study-cta dict-cta-cards" type="button">${dt().btnStartFlashcard}</button>
      <button id="btn-dict-quiz" class="dict-study-cta dict-cta-quiz" type="button">${dt().btnStartQuiz}</button>
    `;
    body.appendChild(ctaWrap);

    $id('btn-dict-flashcards').addEventListener('click', () => openDictStudyModal('flashcard'));
    $id('btn-dict-quiz').addEventListener('click', () => openDictStudyModal('quiz'));

    searchedWords.forEach((w) => {
      body.appendChild(buildWordCard(w, {
        isOnline: w.source === 'online',
        showDeleteBtn: true
      }));
    });

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'dict-clear-btn';
    clearBtn.textContent = dt().btnClearAll;
    clearBtn.addEventListener('click', () => {
      if (!confirm(dt().confirmClearAll)) return;
      searchedWords = [];
      saveSearchedWords();
      renderDictContent();
    });
    body.appendChild(clearBtn);
  }

  // ===== MÀN HÌNH HỌC TỔNG HỢP TỪ ĐÃ TRA (FLASHCARD + TRẮC NGHIỆM) =====
  function ensureDictStudyModal() {
    if ($id('modal-dict-study')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-dict-study';
    modal.className = 'modal dict-study-modal hidden';
    modal.innerHTML = `
      <div class="modal-content dstudy-box">
        <div class="modal-header">
          <h2 id="dstudy-title"></h2>
          <button id="btn-close-dstudy" class="close-btn" type="button">✕</button>
        </div>
        <div id="dstudy-content"></div>
      </div>
    `;
    document.body.appendChild(modal);
    $id('btn-close-dstudy').addEventListener('click', () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      $id('modal-dict-study').classList.add('hidden');
    });
  }

  function openDictStudyModal(mode = 'flashcard') {
    if (!searchedWords.length) {
      alert(dt().needMoreWords);
      return;
    }
    ensureDictStudyModal();
    $id('modal-dict-study').classList.remove('hidden');

    if (mode === 'quiz') {
      startDictQuiz();
    } else {
      studyList = [...searchedWords];
      studyCardIdx = 0;
      renderDictFlashcard(true);
    }
  }

  function renderDictFlashcard(autoSpeak = false) {
    const word = studyList[studyCardIdx];
    if (!word) return;

    $id('dstudy-title').textContent = dt().studyTitle;
    const pct = Math.round(((studyCardIdx + 1) / studyList.length) * 100);
    const hasHanzi = extractHanzi(word.hanzi).length > 0;

    const wrap = $id('dstudy-content');
    wrap.innerHTML = `
      <div class="dstudy-progress-wrap">
        <div class="dstudy-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="dstudy-counter">${studyCardIdx + 1} / ${studyList.length}</div>

      <div class="dstudy-card">
        <div class="dstudy-icon">${esc(word.icon || '🌟')}</div>
        <div id="dstudy-hanzi" class="dstudy-hanzi">${esc(word.hanzi)}</div>
        <div class="dstudy-pinyin">${esc(word.pinyin || '')}</div>
        <button id="dstudy-meaning-btn" class="dstudy-meaning-btn" type="button">${esc(getMeaningText(word))}</button>
        <div class="dstudy-card-btns">
          <button id="dstudy-listen-btn" class="dict-act-btn dict-act-listen" type="button">${dt().studyListenZh}</button>
          ${hasHanzi ? `<button id="dstudy-trace-btn" class="dict-act-btn dict-act-trace" type="button">${dt().studyTrace}</button>` : ''}
        </div>
      </div>

      <div class="dstudy-nav">
        <button id="dstudy-prev" type="button" ${studyCardIdx === 0 ? 'disabled' : ''}>${dt().studyPrev}</button>
        <button id="dstudy-next" type="button" ${studyCardIdx === studyList.length - 1 ? 'disabled' : ''}>${dt().studyNext}</button>
      </div>

      <button id="dstudy-go-quiz" class="dict-study-cta dict-cta-quiz" style="width:100%;" type="button">${dt().studyGoQuiz}</button>
    `;

    $id('dstudy-hanzi').addEventListener('click', () => speakZhSafe(word));
    $id('dstudy-listen-btn').addEventListener('click', () => speakZhSafe(word));
    $id('dstudy-meaning-btn').addEventListener('click', () => speakMeaningSafe(word));

    const tBtn = $id('dstudy-trace-btn');
    if (tBtn) tBtn.addEventListener('click', () => openTraceSafe(word));

    $id('dstudy-prev').addEventListener('click', () => {
      if (studyCardIdx > 0) {
        studyCardIdx -= 1;
        renderDictFlashcard(true);
      }
    });

    $id('dstudy-next').addEventListener('click', () => {
      if (studyCardIdx < studyList.length - 1) {
        studyCardIdx += 1;
        renderDictFlashcard(true);
      }
    });

    $id('dstudy-go-quiz').addEventListener('click', startDictQuiz);

    if (autoSpeak) speakZhSafe(word);
  }

  function startDictQuiz() {
    dQuizQuestions = shuffleArr(searchedWords).slice(0, Math.min(8, searchedWords.length));
    dQuizIdx = 0;
    dQuizScore = 0;
    dQuizLocked = false;
    renderDictQuizQuestion();
  }

  function renderDictQuizQuestion() {
    const word = dQuizQuestions[dQuizIdx];
    const total = dQuizQuestions.length;
    dQuizLocked = false;

    $id('dstudy-title').textContent = dt().quizTitle;
    const pct = Math.round(((dQuizIdx + 1) / total) * 100);

    const otherSaved = searchedWords.filter((w) => w.hanzi !== word.hanzi);
    const localFiller = getAllLocalHskWords().filter(
      (w) => w.hanzi !== word.hanzi && !otherSaved.some((s) => s.hanzi === w.hanzi)
    );
    const distractors = shuffleArr(otherSaved)
      .concat(shuffleArr(localFiller))
      .slice(0, 3);
    const options = shuffleArr([word, ...distractors]);

    const wrap = $id('dstudy-content');
    wrap.innerHTML = `
      <div class="dstudy-progress-wrap">
        <div class="dstudy-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="dstudy-counter">${dQuizIdx + 1} / ${total}</div>

      <div class="startup-question-box">
        <button id="dquiz-audio" class="quiz-audio-btn startup-audio-btn" type="button">🔊</button>
        <div class="startup-hanzi">${esc(word.hanzi)}</div>
        <div class="startup-audio-hint">${dt().quizPrompt}</div>
      </div>

      <div id="dquiz-options" class="quiz-options"></div>
      <div id="dquiz-feedback" class="quiz-feedback startup-feedback"></div>
    `;

    $id('dquiz-audio').addEventListener('click', () => speakZhSafe(word));
    speakZhSafe(word);

    const optWrap = $id('dquiz-options');
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.innerHTML = `
        <span class="opt-icon">${esc(opt.icon || '🌟')}</span>
        <span class="opt-label">${esc(getMeaningText(opt))}</span>
      `;
      btn.addEventListener('click', () => handleDictQuizAnswer(btn, opt, word));
      optWrap.appendChild(btn);
    });
  }

  function handleDictQuizAnswer(clickedBtn, chosen, correct) {
    if (dQuizLocked) return;
    dQuizLocked = true;

    const allBtns = Array.from($id('dquiz-options').querySelectorAll('.quiz-option-btn'));
    allBtns.forEach((b) => (b.disabled = true));

    if (chosen.hanzi === correct.hanzi) {
      clickedBtn.classList.add('correct');
      dQuizScore += 1;
      sfxSafe('correct');
      $id('dquiz-feedback').textContent = dt().quizCorrect;
      $id('dquiz-feedback').style.color = '#00A859';
    } else {
      clickedBtn.classList.add('wrong');
      sfxSafe('wrong');
      $id('dquiz-feedback').textContent = dt().quizWrong;
      $id('dquiz-feedback').style.color = '#E63946';

      const correctLabel = getMeaningText(correct);
      allBtns.forEach((b) => {
        if (b.querySelector('.opt-label').textContent === correctLabel) {
          b.classList.add('correct');
        }
      });
      speakZhSafe(correct);
    }

    setTimeout(() => {
      dQuizIdx += 1;
      if (dQuizIdx < dQuizQuestions.length) {
        renderDictQuizQuestion();
      } else {
        showDictQuizResult();
      }
    }, 1150);
  }

  function showDictQuizResult() {
    const total = dQuizQuestions.length;
    const passed = dQuizScore >= Math.ceil(total * 0.8);

    if (passed) {
      if (typeof state !== 'undefined' && state) {
        state.totalStars = (state.totalStars || 0) + 1;
        if (typeof saveState === 'function') saveState();
        if (typeof updateHeaderUI === 'function') updateHeaderUI();
        if (typeof touchStudyStreak === 'function') touchStudyStreak();
      }
      sfxSafe('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    }

    const wrap = $id('dstudy-content');
    wrap.innerHTML = `
      <div class="dquiz-result">
        <div class="dquiz-result-emoji">${passed ? '🏆' : '💪'}</div>
        <h3>${dt().quizDoneTitle(dQuizScore, total)}</h3>
        <p>${passed ? dt().quizWinSub : dt().quizTrySub}</p>
        <div class="dict-study-actions">
          <button id="dquiz-btn-again" class="dict-study-cta dict-cta-quiz" type="button">${dt().quizAgain}</button>
          <button id="dquiz-btn-cards" class="dict-study-cta dict-cta-cards" type="button">${dt().quizBackCards}</button>
        </div>
      </div>
    `;

    $id('dquiz-btn-again').addEventListener('click', startDictQuiz);
    $id('dquiz-btn-cards').addEventListener('click', () => {
      studyList = [...searchedWords];
      studyCardIdx = 0;
      renderDictFlashcard(true);
    });
  }

  // ===== KHỞI TẠO & ĐỒNG BỘ NGÔN NGỮ =====
  function initDictAddon() {
    injectDictStyles();

    let attempts = 0;
    const mountTimer = setInterval(() => {
      attempts += 1;
      if (ensureDictHubBar() || attempts > 40) {
        clearInterval(mountTimer);
      }
    }, 150);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateDictHubBar();
          if ($id('modal-dict') && !$id('modal-dict').classList.contains('hidden')) {
            switchDictTab(activeDictTab);
          }
        }, 20);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDictAddon);
  } else {
    initDictAddon();
  }
})();
