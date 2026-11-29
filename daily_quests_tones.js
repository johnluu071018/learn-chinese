// ===== LEARN CHINESE HSK 1 - UPDATE 2.0 (DAILY QUESTS + 4-TONE PINYIN + SLOW AUDIO) =====
(function () {
  const DQ_STORAGE_KEY = 'hsk1_kids_daily_quests_v1';

  const U2_TEXT = {
    vi: {
      dqTitle: '🎯 Nhiệm Vụ Hôm Nay',
      dqProgress: (done) => `${done}/3 xong`,
      dqQ1: 'Học 5 thẻ từ (hoặc xong 1 bài test / game)',
      dqQ2: 'Tô hoàn thành 3 lượt viết chữ Hán',
      dqQ3: 'Nghe / đọc chuẩn 3 câu Giao tiếp hoặc Nói',
      dqClaimBtn: '🎁 Mở Rương Quà Ngày (+5 ⭐)',
      dqClaimedBadge: '🎉 Đã nhận Rương Quà +5 ⭐ hôm nay! Hẹn bé ngày mai nhé!',
      slowBtnFull: '🐢 Nghe chậm',
      slowBtnShort: '🐢 Chậm',
      legendT1: '1 ā Ngang',
      legendT2: '2 á Lên',
      legendT3: '3 ǎ Vòng',
      legendT4: '4 à Xuống'
    },
    en: {
      dqTitle: "🎯 Today's Quests",
      dqProgress: (done) => `${done}/3 done`,
      dqQ1: 'Study 5 cards (or finish 1 quiz / game)',
      dqQ2: 'Complete 3 Hanzi stroke practices',
      dqQ3: 'Practice 3 Daily Talk / Speaking items',
      dqClaimBtn: '🎁 Open Daily Chest (+5 ⭐)',
      dqClaimedBadge: '🎉 Claimed +5 ⭐ Daily Chest today! See you tomorrow!',
      slowBtnFull: '🐢 Slow',
      slowBtnShort: '🐢 Slow',
      legendT1: '1 ā High',
      legendT2: '2 á Rising',
      legendT3: '3 ǎ Dip',
      legendT4: '4 à Falling'
    }
  };

  // Bộ toàn bộ âm tiết Pinyin chuẩn để tách chuẩn các từ dính liền (VD: píngguǒ, Zhōngguórén, fànguǎn)
  const VALID_SYLLABLES = new Set((
    'a ai an ang ao e ei en eng er o ou ' +
    'ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ' +
    'pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu ' +
    'ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu ' +
    'fa fan fang fei fen feng fo fou fu ' +
    'da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo ' +
    'ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo ' +
    'na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nun nuo nv nve nue ' +
    'la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lv lve lue ' +
    'ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ' +
    'ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo ' +
    'ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ' +
    'ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ' +
    'qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ' +
    'xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ' +
    'zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo ' +
    'cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ' +
    'sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo ' +
    'ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo ' +
    'za zai zan zang zao ze zei zen zeng zi zong zou zu zuan zui zun zuo ' +
    'ca cai can cang cao ce cei cen ceng ci cong cou cu cuan cui cun cuo ' +
    'sa sai san sang sao se sen seng si song sou su suan sui sun suo ' +
    'ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun ' +
    'wa wai wan wang wei wen weng wo wu'
  ).split(' '));

  const CHAR_NORM_MAP = {
    'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
    'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
    'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
    'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
    'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
    'ǖ': 'v', 'ǘ': 'v', 'ǚ': 'v', 'ǜ': 'v', 'ü': 'v'
  };

  const TONE_REGEX_1 = /[āēīōūǖĀĒĪŌŪǕ]/;
  const TONE_REGEX_2 = /[áéíóúǘÁÉÍÓÚǗ]/;
  const TONE_REGEX_3 = /[ǎěǐǒǔǚǍĚǏǑǓǙ]/;
  const TONE_REGEX_4 = /[àèìòùǜÀÈÌÒÙǛ]/;
  const ANY_TONE_REGEX = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛ]/g;

  const PINYIN_SELECTORS = [
    '#card-pinyin',
    '#trace-pinyin',
    '.dict-pinyin',
    '.dstudy-pinyin',
    '.w-card-pinyin',
    '.aq-pinyin-sub',
    '.aq-opt-pinyin',
    '.dt-py',
    '.sp-ans-py'
  ].join(', ');

  let dq = null;
  let lastTraceDoneKey = '';
  let lastSpPassKey = '';
  let observerScheduled = false;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function ut() {
    return U2_TEXT[getLang()] || U2_TEXT.vi;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function extractHanzi(str) {
    return Array.from(String(str || '')).filter((ch) => /[\u4e00-\u9fff]/.test(ch)).join('');
  }

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  // ===== 1. TÔ MÀU PINYIN 4 THANH ĐIỆU =====
  function detectTone(syllable) {
    if (TONE_REGEX_1.test(syllable)) return 1;
    if (TONE_REGEX_2.test(syllable)) return 2;
    if (TONE_REGEX_3.test(syllable)) return 3;
    if (TONE_REGEX_4.test(syllable)) return 4;
    return 5;
  }

  function segmentPinyinWord(word) {
    const nfc = word.normalize('NFC');
    const chars = Array.from(nfc);
    const norm = chars.map((ch) => {
      const low = ch.toLowerCase();
      return CHAR_NORM_MAP[low] || low;
    }).join('');

    const memo = {};
    function dfs(idx) {
      if (idx === chars.length) return [];
      if (memo[idx] !== undefined) return memo[idx];

      // Cho phép hậu tố cuốn lưỡi 'r' đứng cuối từ (VD: yìdiǎnr, nǎr)
      if (idx === chars.length - 1 && norm[idx] === 'r') {
        memo[idx] = [chars[idx]];
        return memo[idx];
      }

      const maxLen = Math.min(6, chars.length - idx);
      for (let len = maxLen; len >= 1; len--) {
        const subNorm = norm.slice(idx, idx + len);
        if (!VALID_SYLLABLES.has(subNorm)) continue;

        const subOrig = chars.slice(idx, idx + len).join('');
        const toneMarks = subOrig.match(ANY_TONE_REGEX);
        if (toneMarks && toneMarks.length > 1) continue;

        const rest = dfs(idx + len);
        if (rest !== null) {
          const out = [subOrig, ...rest];
          memo[idx] = out;
          return out;
        }
      }

      memo[idx] = null;
      return null;
    }

    const res = dfs(0);
    if (!res) return [nfc];

    // Gộp 'r' cuốn lưỡi vào âm tiết liền trước để cùng màu thanh điệu
    if (res.length >= 2 && res[res.length - 1].toLowerCase() === 'r') {
      res[res.length - 2] += res.pop();
    }
    return res;
  }

  function colorizePinyinString(rawText) {
    const nfc = String(rawText || '').normalize('NFC');
    // Tách khối chữ cái Pinyin và giữ nguyên dấu câu / khoảng trắng
    const tokens = nfc.split(/([A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜ]+)/);

    return tokens.map((tok) => {
      if (!tok) return '';
      if (!/[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜ]/.test(tok)) {
        return esc(tok);
      }
      const syllables = segmentPinyinWord(tok);
      return syllables.map((syl) => {
        const tone = detectTone(syl);
        return `<span class="py-t${tone}">${esc(syl)}</span>`;
      }).join('');
    }).join('');
  }

  function applyToneColorsToAll() {
    document.querySelectorAll(PINYIN_SELECTORS).forEach((el) => {
      const txt = (el.textContent || '').trim();
      if (!txt) return;
      if (el.dataset.toneRaw === txt && el.querySelector('.py-t1, .py-t2, .py-t3, .py-t4, .py-t5')) {
        return;
      }
      el.dataset.toneRaw = txt;
      el.innerHTML = colorizePinyinString(txt);
    });
  }

  // ===== 2. NÚT NGHE CHẬM (FLASHCARD + TỪ ĐIỂN) =====
  function speakSlowChinese(hanziText) {
    const clean = extractHanzi(hanziText) || String(hanziText || '').trim();
    if (!clean || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setTimeout(() => {
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'zh-CN';
      u.rate = 0.52;
      window.speechSynthesis.speak(u);
    }, 60);
  }

  function ensureFlashcardSlowBtnAndLegend() {
    const speakBtn = $id('btn-speak-zh');
    if (speakBtn && !$id('btn-speak-zh-slow')) {
      const slowBtn = document.createElement('button');
      slowBtn.id = 'btn-speak-zh-slow';
      slowBtn.type = 'button';
      slowBtn.className = 'u2-slow-card-btn';
      slowBtn.textContent = ut().slowBtnFull;
      slowBtn.addEventListener('click', () => {
        const hz = $id('card-hanzi') ? $id('card-hanzi').textContent : '';
        speakSlowChinese(hz);
        recordFlashcardInteraction();
      });
      speakBtn.parentNode.insertBefore(slowBtn, speakBtn.nextSibling);
    }

    const cardPinyin = $id('card-pinyin');
    if (cardPinyin && !$id('u2-tone-legend')) {
      const legend = document.createElement('div');
      legend.id = 'u2-tone-legend';
      legend.className = 'u2-tone-legend';
      cardPinyin.parentNode.insertBefore(legend, cardPinyin.nextSibling);
      updateToneLegendText();
    }
  }

  function updateToneLegendText() {
    const legend = $id('u2-tone-legend');
    if (legend) {
      legend.innerHTML = `
        <span class="py-t1">${ut().legendT1}</span>
        <span class="py-t2">${ut().legendT2}</span>
        <span class="py-t3">${ut().legendT3}</span>
        <span class="py-t4">${ut().legendT4}</span>
      `;
    }
    const slowBtn = $id('btn-speak-zh-slow');
    if (slowBtn) slowBtn.textContent = ut().slowBtnFull;
  }

  function injectSlowButtonsInDict() {
    // Trong từng thẻ kết quả của Từ điển 2 trong 1
    document.querySelectorAll('#modal-dict .dict-card').forEach((card) => {
      const actions = card.querySelector('.dict-card-actions');
      const listenBtn = actions && actions.querySelector('.dict-act-listen');
      if (!actions || !listenBtn || actions.querySelector('.u2-dict-slow')) return;

      const hzLine = card.querySelector('.dict-hanzi-line');
      const hz = extractHanzi(hzLine ? hzLine.textContent : '');
      if (!hz) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dict-act-btn u2-dict-slow';
      btn.textContent = ut().slowBtnShort;
      btn.addEventListener('click', () => speakSlowChinese(hz));
      listenBtn.parentNode.insertBefore(btn, listenBtn.nextSibling);
    });

    // Trong màn hình Học thẻ tổng hợp từ đã tra
    const dstudyBtns = document.querySelector('#modal-dict-study .dstudy-card-btns');
    const dstudyListen = $id('dstudy-listen-btn');
    if (dstudyBtns && dstudyListen && !dstudyBtns.querySelector('.u2-dict-slow')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dict-act-btn u2-dict-slow';
      btn.textContent = ut().slowBtnShort;
      btn.addEventListener('click', () => {
        const hzEl = $id('dstudy-hanzi');
        speakSlowChinese(hzEl ? hzEl.textContent : '');
      });
      dstudyListen.parentNode.insertBefore(btn, dstudyListen.nextSibling);
    }
  }

  // ===== 3. NHIỆM VỤ HẰNG NGÀY (3 BƯỚC + RƯƠNG +5 ⭐) =====
  function getCurrentSnapshots() {
    let studyLogsCount = 0;
    try {
      const raw = localStorage.getItem('hsk1_kids_pwa_v1');
      if (raw) {
        const p = JSON.parse(raw);
        if (Array.isArray(p.studyLogs)) studyLogsCount = p.studyLogs.length;
      }
    } catch (e) {}

    let writeRepsTotal = 0;
    try {
      const raw = localStorage.getItem('hsk1_kids_writing_v1');
      if (raw) {
        const p = JSON.parse(raw);
        if (p.reps && typeof p.reps === 'object') {
          writeRepsTotal = Object.values(p.reps).reduce((s, n) => s + (Number(n) || 0), 0);
        }
      }
    } catch (e) {}

    let dtSpokenTotal = 0;
    try {
      const raw = localStorage.getItem('hsk1_kids_daily_talk_v1');
      if (raw) {
        const p = JSON.parse(raw);
        if (p.spoken && typeof p.spoken === 'object') {
          dtSpokenTotal = Object.keys(p.spoken).length;
        }
      }
    } catch (e) {}

    return { studyLogsCount, writeRepsTotal, dtSpokenTotal };
  }

  function loadDailyQuests() {
    const today = getTodayKey();
    const snap = getCurrentSnapshots();
    try {
      const raw = localStorage.getItem(DQ_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.date === today) {
          return {
            date: today,
            studyDone: Number(parsed.studyDone) || 0,
            writeDone: Number(parsed.writeDone) || 0,
            speakDone: Number(parsed.speakDone) || 0,
            claimed: !!parsed.claimed,
            seenCards: Array.isArray(parsed.seenCards) ? parsed.seenCards : [],
            seenTalkIds: Array.isArray(parsed.seenTalkIds) ? parsed.seenTalkIds : [],
            baseStudyLogs: typeof parsed.baseStudyLogs === 'number' ? parsed.baseStudyLogs : snap.studyLogsCount,
            baseWriteReps: typeof parsed.baseWriteReps === 'number' ? parsed.baseWriteReps : snap.writeRepsTotal,
            baseDtSpoken: typeof parsed.baseDtSpoken === 'number' ? parsed.baseDtSpoken : snap.dtSpokenTotal,
            extraTraceDone: Number(parsed.extraTraceDone) || 0,
            extraSpeakPass: Number(parsed.extraSpeakPass) || 0
          };
        }
      }
    } catch (e) {}

    const fresh = {
      date: today,
      studyDone: 0,
      writeDone: 0,
      speakDone: 0,
      claimed: false,
      seenCards: [],
      seenTalkIds: [],
      baseStudyLogs: snap.studyLogsCount,
      baseWriteReps: snap.writeRepsTotal,
      baseDtSpoken: snap.dtSpokenTotal,
      extraTraceDone: 0,
      extraSpeakPass: 0
    };
    localStorage.setItem(DQ_STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }

  function saveDailyQuests() {
    if (!dq) return;
    localStorage.setItem(DQ_STORAGE_KEY, JSON.stringify(dq));
  }

  function ensureFreshDay() {
    if (!dq || dq.date !== getTodayKey()) {
      dq = loadDailyQuests();
    }
  }

  function recordFlashcardInteraction() {
    ensureFreshDay();
    const hz = ($id('card-hanzi') && $id('card-hanzi').textContent || '').trim();
    if (!hz) return;
    if (!dq.seenCards.includes(hz)) {
      dq.seenCards.push(hz);
      dq.studyDone = Math.max(dq.studyDone, dq.seenCards.length);
      saveDailyQuests();
      renderDailyQuestsCard();
    }
  }

  function syncDailyQuestsFromProgress() {
    ensureFreshDay();
    const snap = getCurrentSnapshots();
    let changed = false;

    // 1. Nhiệm vụ Học / Ôn (5 thẻ hoặc xong 1 bài test/game mới trong ngày)
    const logDelta = Math.max(0, snap.studyLogsCount - dq.baseStudyLogs);
    const calcStudy = Math.max(dq.seenCards.length, logDelta > 0 ? 5 : 0);
    if (calcStudy > dq.studyDone) {
      dq.studyDone = calcStudy;
      changed = true;
    }

    // 2. Nhiệm vụ Tập Viết (3 lượt tô chữ Hán)
    const writeDelta = Math.max(0, snap.writeRepsTotal - dq.baseWriteReps);
    const calcWrite = writeDelta + (dq.extraTraceDone || 0);
    if (calcWrite > dq.writeDone) {
      dq.writeDone = calcWrite;
      changed = true;
    }

    // 3. Nhiệm vụ Nghe & Nói (3 câu giao tiếp / speaking practice)
    const dtSpokenDelta = Math.max(0, snap.dtSpokenTotal - dq.baseDtSpoken);
    const calcSpeak = Math.max(dtSpokenDelta, dq.seenTalkIds.length) + (dq.extraSpeakPass || 0);
    if (calcSpeak > dq.speakDone) {
      dq.speakDone = calcSpeak;
      changed = true;
    }

    if (changed) {
      saveDailyQuests();
      renderDailyQuestsCard();
    }
  }

  function checkLiveModalCompletions() {
    ensureFreshDay();
    let changed = false;

    // Theo dõi hoàn thành Tập tô trong #modal-trace (từ Flashcard / Từ điển)
    const traceModal = $id('modal-trace');
    const traceStatus = $id('trace-status');
    const traceTitle = $id('trace-title');
    if (traceModal && !traceModal.classList.contains('hidden') && traceStatus) {
      const txt = traceStatus.textContent || '';
      if (txt.includes('🌟')) {
        const key = `${traceTitle ? traceTitle.textContent : ''}_${txt}`;
        if (key !== lastTraceDoneKey) {
          lastTraceDoneKey = key;
          dq.extraTraceDone = (dq.extraTraceDone || 0) + 1;
          changed = true;
        }
      } else {
        lastTraceDoneKey = '';
      }
    }

    // Theo dõi câu đọc đúng trong Speaking Practice (#modal-speaking-practice)
    const spReveal = $id('sp-answer-reveal');
    const spAnsZh = $id('sp-ans-zh');
    if (spReveal && !spReveal.classList.contains('hidden') && spAnsZh && !spAnsZh.classList.contains('missed')) {
      const key = spAnsZh.textContent + '_' + ($id('sp-body') ? $id('sp-body').querySelector('.sp-step-badge')?.textContent : '');
      if (key !== lastSpPassKey) {
        lastSpPassKey = key;
        dq.extraSpeakPass = (dq.extraSpeakPass || 0) + 1;
        changed = true;
      }
    }

    if (changed) {
      saveDailyQuests();
      syncDailyQuestsFromProgress();
    }
  }

  function claimDailyChest() {
    ensureFreshDay();
    if (dq.claimed) return;
    if (dq.studyDone < 5 || dq.writeDone < 3 || dq.speakDone < 3) return;

    dq.claimed = true;
    saveDailyQuests();

    if (typeof state !== 'undefined' && state) {
      state.totalStars = (state.totalStars || 0) + 5;
      if (typeof saveState === 'function') saveState();
      if (typeof updateHeaderUI === 'function') updateHeaderUI();
      if (typeof touchStudyStreak === 'function') touchStudyStreak();
    }
    if (typeof playSfx === 'function') playSfx('win');
    if (typeof launchFireworks === 'function') launchFireworks();
    renderDailyQuestsCard();
  }

  // ===== CHÈN CSS =====
  function injectUpdate2Styles() {
    if ($id('update-2-0-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-2-0-styles';
    style.textContent = `
      /* === 4 MÀU THANH ĐIỆU PINYIN === */
      .py-t1 { color: #E63946 !important; font-weight: 900; }
      .py-t2 { color: #E67E00 !important; font-weight: 900; }
      .py-t3 { color: #009E49 !important; font-weight: 900; }
      .py-t4 { color: #0077CC !important; font-weight: 900; }
      .py-t5 { color: #7A689C !important; font-weight: 800; }

      .u2-tone-legend {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 0.72rem;
        background: rgba(244, 235, 255, 0.78);
        border-radius: 999px;
        padding: 4px 10px;
        margin: -4px auto 10px;
        width: fit-content;
      }

      /* === NÚT NGHE CHẬM === */
      .u2-slow-card-btn {
        border: 2px solid #FFB703;
        background: linear-gradient(135deg, #FFF4D6, #FFE3A3);
        color: #9A4D00;
        font-size: 0.88rem;
        font-weight: 900;
        padding: 8px 16px;
        border-radius: 999px;
        cursor: pointer;
        margin: 0 auto 10px;
        display: inline-block;
        box-shadow: 0 3px 10px rgba(255, 183, 3, 0.25);
        transition: transform 0.12s ease;
      }
      .u2-slow-card-btn:active { transform: scale(0.95); }
      .u2-dict-slow {
        background: #FFF2DC !important;
        color: #B45309 !important;
      }

      /* === THẺ NHIỆM VỤ HẰNG NGÀY (CHỈ HIỆN Ở TAB BÀI HỌC) === */
      #view-map.nav-tab-practice #dq-card-wrap,
      #view-map.nav-tab-games #dq-card-wrap,
      #view-map.nav-tab-dict #dq-card-wrap {
        display: none !important;
      }
      .dq-card {
        background: linear-gradient(145deg, rgba(41, 16, 82, 0.94), rgba(22, 9, 49, 0.96));
        border: 2px solid rgba(255, 209, 102, 0.65);
        border-radius: 20px;
        padding: 12px 13px;
        margin: 0 0 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
      }
      .dq-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }
      .dq-title {
        font-size: 0.94rem;
        font-weight: 900;
        color: #FFD166;
      }
      .dq-pill {
        font-size: 0.74rem;
        font-weight: 900;
        color: #1E1038;
        background: #FFD166;
        padding: 3px 9px;
        border-radius: 999px;
      }
      .dq-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .dq-row {
        width: 100%;
        border: 1.5px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.06);
        border-radius: 12px;
        padding: 8px 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        text-align: left;
        cursor: pointer;
        color: #FFFFFF;
        transition: transform 0.12s ease;
      }
      .dq-row:active { transform: scale(0.98); }
      .dq-row.done {
        border-color: rgba(0, 230, 118, 0.65);
        background: rgba(0, 200, 83, 0.16);
      }
      .dq-row-left {
        font-size: 0.8rem;
        font-weight: 800;
        line-height: 1.3;
        flex: 1;
      }
      .dq-row-count {
        font-size: 0.76rem;
        font-weight: 900;
        color: #00F0FF;
        background: rgba(0, 240, 255, 0.12);
        padding: 3px 8px;
        border-radius: 999px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .dq-row.done .dq-row-count {
        color: #00E676;
        background: rgba(0, 230, 118, 0.2);
      }
      .dq-claim-btn {
        width: 100%;
        margin-top: 10px;
        border: none;
        border-radius: 14px;
        padding: 12px;
        background: linear-gradient(135deg, #FFD166, #FF9F1C);
        color: #2B1200;
        font-size: 0.94rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 5px 16px rgba(255, 209, 102, 0.45);
        animation: dqGlow 1.3s infinite;
      }
      @keyframes dqGlow {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
      }
      .dq-claimed-box {
        margin-top: 9px;
        text-align: center;
        font-size: 0.8rem;
        font-weight: 800;
        color: #00E676;
        background: rgba(0, 230, 118, 0.12);
        border-radius: 10px;
        padding: 7px 10px;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureDailyQuestsContainer() {
    if ($id('dq-card-wrap')) return true;
    const viewMap = $id('view-map');
    const islandList = $id('island-list');
    if (!viewMap || !islandList) return false;

    const wrap = document.createElement('div');
    wrap.id = 'dq-card-wrap';
    wrap.className = 'dq-card';

    const profileBar = $id('profile-rank-bar');
    if (profileBar && profileBar.parentNode === viewMap) {
      viewMap.insertBefore(wrap, profileBar.nextSibling);
    } else {
      viewMap.insertBefore(wrap, islandList);
    }

    renderDailyQuestsCard();
    return true;
  }

  function renderDailyQuestsCard() {
    const wrap = $id('dq-card-wrap');
    if (!wrap) return;
    ensureFreshDay();

    const sCur = Math.min(5, dq.studyDone);
    const wCur = Math.min(3, dq.writeDone);
    const pCur = Math.min(3, dq.speakDone);

    const q1Ok = sCur >= 5;
    const q2Ok = wCur >= 3;
    const q3Ok = pCur >= 3;
    const doneTotal = (q1Ok ? 1 : 0) + (q2Ok ? 1 : 0) + (q3Ok ? 1 : 0);
    const allReady = doneTotal === 3;

    wrap.innerHTML = `
      <div class="dq-header">
        <span class="dq-title">${ut().dqTitle}</span>
        <span class="dq-pill">${ut().dqProgress(doneTotal)}</span>
      </div>
      <div class="dq-list">
        <button id="dq-go-study" class="dq-row${q1Ok ? ' done' : ''}" type="button">
          <span class="dq-row-left">${q1Ok ? '✅' : '📖'} ${ut().dqQ1}</span>
          <span class="dq-row-count">${sCur}/5</span>
        </button>
        <button id="dq-go-write" class="dq-row${q2Ok ? ' done' : ''}" type="button">
          <span class="dq-row-left">${q2Ok ? '✅' : '✍️'} ${ut().dqQ2}</span>
          <span class="dq-row-count">${wCur}/3</span>
        </button>
        <button id="dq-go-speak" class="dq-row${q3Ok ? ' done' : ''}" type="button">
          <span class="dq-row-left">${q3Ok ? '✅' : '🗣️'} ${ut().dqQ3}</span>
          <span class="dq-row-count">${pCur}/3</span>
        </button>
      </div>
      ${allReady && !dq.claimed ? `<button id="btn-dq-claim" class="dq-claim-btn" type="button">${ut().dqClaimBtn}</button>` : ''}
      ${dq.claimed ? `<div class="dq-claimed-box">${ut().dqClaimedBadge}</div>` : ''}
    `;

    $id('dq-go-study').addEventListener('click', () => {
      const firstUnlocked = document.querySelector('#island-list .island-card:not(.locked)');
      if (firstUnlocked) firstUnlocked.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    $id('dq-go-write').addEventListener('click', () => {
      const btn = $id('btn-open-writing-hub');
      if (btn) btn.click();
    });

    $id('dq-go-speak').addEventListener('click', () => {
      const btn = $id('btn-open-daily-talk');
      if (btn) btn.click();
    });

    const claimBtn = $id('btn-dq-claim');
    if (claimBtn) claimBtn.addEventListener('click', claimDailyChest);
  }

  // ===== THEO DÕI TƯƠNG TÁC & DOM =====
  function runDomEnhancements() {
    observerScheduled = false;
    ensureFlashcardSlowBtnAndLegend();
    applyToneColorsToAll();
    injectSlowButtonsInDict();
    checkLiveModalCompletions();
  }

  function scheduleDomEnhancements() {
    if (observerScheduled) return;
    observerScheduled = true;
    requestAnimationFrame(runDomEnhancements);
  }

  function initUpdate2Addon() {
    dq = loadDailyQuests();
    injectUpdate2Styles();
    ensureFlashcardSlowBtnAndLegend();

    let tries = 0;
    const mountTimer = setInterval(() => {
      tries += 1;
      // Chờ profile-rank-bar gắn xong để đặt ngay dưới nó (hoặc gắn sau 1.2s)
      if (($id('profile-rank-bar') || tries > 8) && ensureDailyQuestsContainer()) {
        clearInterval(mountTimer);
        renderDailyQuestsCard();
      } else if (tries > 40) {
        clearInterval(mountTimer);
      }
    }, 160);

    // Lắng nghe tương tác học thẻ & luyện nghe giao tiếp
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || !target.closest) return;

      if (target.closest('#btn-next, #btn-prev, #btn-speak-zh, #card-hanzi')) {
        setTimeout(recordFlashcardInteraction, 60);
      }

      const dtAction = target.closest('#modal-daily-talk .dt-act-listen, #modal-daily-talk .dt-act-slow, #modal-daily-talk .dt-zh');
      if (dtAction) {
        const card = dtAction.closest('.dt-card');
        const sid = card && card.dataset && card.dataset.sid;
        if (sid) {
          ensureFreshDay();
          if (!dq.seenTalkIds.includes(sid)) {
            dq.seenTalkIds.push(sid);
            saveDailyQuests();
            syncDailyQuestsFromProgress();
          }
        }
      }
    });

    // Tự động tô màu Pinyin & gắn nút 🐢 Chậm mỗi khi nội dung trên màn hình thay đổi
    const obs = new MutationObserver(scheduleDomEnhancements);
    obs.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    // Đồng bộ tiến độ nhiệm vụ mỗi 2 giây
    setInterval(() => {
      syncDailyQuestsFromProgress();
      checkLiveModalCompletions();
    }, 2000);

    // Đồng bộ ngôn ngữ VI / EN
    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateToneLegendText();
          renderDailyQuestsCard();
          document.querySelectorAll('.u2-dict-slow').forEach((b) => {
            b.textContent = ut().slowBtnShort;
          });
        }, 35);
      });
    }

    scheduleDomEnhancements();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUpdate2Addon);
  } else {
    initUpdate2Addon();
  }
})();
