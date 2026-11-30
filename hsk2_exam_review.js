// ===== LEARN CHINESE HSK 2 - UPDATE 3.3 (10 FOUR-SKILL REVIEW SETS + 5 OFFICIAL HSK 2 MOCK EXAMS) =====
(function () {
  const H2E_KEY = 'hsk2_kids_exam_v1';

  const T = {
    vi: {
      rTitle: '🧩 10 Bộ Đề Ôn 4 Kỹ Năng HSK 2',
      rSub: (d) => `Hoàn thành ${d}/10 bộ (cần đạt ≥ 16/20 câu mỗi bộ — Nghe, Đọc, Nói, Viết).`,
      rSetName: (n) => `Bộ Đề Ôn HSK 2 — Số ${n}`,
      rSetDesc: '20 câu tổng hợp • Nghe • Đọc • Nói • Viết',
      rBack: '⬅️ Danh sách 10 bộ',
      rPass: '🏆 XUẤT SẮC! VƯỢT QUA BỘ ĐỀ (+5 ⭐)!',
      rFail: '💪 Chưa đạt 16/20! Ôn lại rồi thử lần nữa nhé!',
      rRetry: '🔄 Làm lại bộ này',
      skillListen: '👂 NGHE HIỂU',
      skillRead: '📖 ĐỌC HIỂU & NGỮ PHÁP',
      skillSpeak: '🎙️ PHẢN XẠ NÓI',
      skillWrite: '✍️ TẬP VIẾT HÁN TỰ',
      btnListen: '🔊 Nghe âm thanh',
      btnSlow: '🐢 Nghe chậm',
      btnMic: '🎙️ Bấm để đọc tiếng Trung',
      btnListening: '🔴 Đang nghe...',
      btnSkip: '⏭️ Bỏ qua câu này',
      btnDemo: '👀 Xem nét mẫu',
      btnNext: 'Câu tiếp theo ▶️',
      sPass: (p) => `🎉 Quá chuẩn (${p}%)!`,
      sRetry: (p, h) => `💡 Đạt ${p}% (cần ≥ 80%). Máy nghe: "${h}". Thử lại nhé!`,
      sNoMic: '⚠️ Trình duyệt không hỗ trợ micro. Bạn có thể bấm Bỏ qua.',
      sNoSpeech: '🤔 Chưa nghe rõ giọng, bấm thử lại nhé!',
      writeHint: (ch, w) => `Viết chữ "${ch}" trong từ "${w}"`,
      rightAns: '✅ Chính xác!',
      wrongAns: (a) => `❌ Chưa đúng! Đáp án: ${a}`,
      // Exam
      eTitle: '🎓 Thi Thử Chứng Chỉ HSK 2 (Chuẩn 60 Câu)',
      eSub: (d) => `Đã đậu ${d}/5 đề (cần đậu ≥ 3 đề, mỗi đề ≥ 120/200 điểm • 55 phút).`,
      eCertBtn: '🏅 Xem Chứng Nhận HSK 2',
      eCertLocked: (n) => `🔒 Đậu thêm ${Math.max(0, 3 - n)} đề để mở Chứng Nhận HSK 2`,
      eCardTitle: (n) => `Đề Thi Thử HSK 2 — Đề Số ${n}`,
      eCardMeta: '60 câu (Nghe 35 • Đọc 25) • 200 điểm • 55 phút',
      ePassedTag: (s) => `✅ ĐẬU ${s}/200`,
      eFailedTag: (s) => `❌ ${s}/200`,
      eNewTag: 'Chưa thi',
      eStart: '🚀 Bắt đầu thi',
      eSubmit: '📩 Nộp bài',
      eConfirmSub: (un) => un > 0 ? `Bạn còn ${un} câu chưa trả lời. Vẫn muốn nộp bài ngay?` : 'Xác nhận nộp bài thi HSK 2 để chấm điểm?',
      eTimeUp: '⏰ Hết giờ làm bài! Hệ thống tự động chấm điểm.',
      eListenSec: 'PHẦN 1: NGHE HIỂU (35 câu • 100 điểm)',
      eReadSec: 'PHẦN 2: ĐỌC HIỂU (25 câu • 100 điểm)',
      eTrue: '✓ ĐÚNG',
      eFalse: '✗ SAI',
      ePrev: '◀️ Câu trước',
      eNext: 'Câu sau ▶️',
      eGridBtn: '📋 Danh sách câu',
      eResultPass: '🎉 CHÚC MỪNG! BẠN ĐÃ ĐẬU HSK 2!',
      eResultFail: '💪 CHƯA ĐẠT 120/200! CỐ GẮNG LẦN SAU NHÉ!',
      eListenScore: 'Điểm Nghe',
      eReadScore: 'Điểm Đọc',
      eTotalScore: 'Tổng Điểm',
      eWrongTitle: (n) => `🔍 Xem lại ${n} câu làm sai / bỏ trống:`,
      ePerfect: '🌟 Tuyệt đối 200/200! Không sai câu nào!',
      eBackList: '⬅️ Chọn đề khác',
      certTitle: 'CHỨNG NHẬN HOÀN THÀNH HSK 2',
      certSub: 'Đã vượt qua kỳ thi sát hạch mô phỏng chuẩn HSK 2 (60 câu / 200 điểm)',
      certBest: (s) => `Điểm cao nhất: ${s}/200`,
      certPassed: (n) => `Số đề đạt chuẩn: ${n}/5 đề`,
      certNext: '🔓 Sẵn sàng chinh phục lộ trình HSK 3!',
      vAuto: '🔊 Giọng: Tự động',
      vOnline: '🌐 Giọng: Online',
      pListenTF: 'Nghe câu tiếng Trung rồi chọn Đúng hoặc Sai với nghĩa hiển thị:',
      pListenMC: 'Nghe tiếng Trung rồi chọn nghĩa đúng nhất:',
      pListenDlg: 'Nghe đoạn hội thoại 2 người rồi trả lời câu hỏi:',
      pReadBlank: 'Chọn từ HSK 2 thích hợp điền vào chỗ trống:',
      pReadTF: 'Đọc đoạn hội thoại và xét câu kết luận bên dưới Đúng hay Sai:',
      pReadDlg: 'Đọc đoạn hội thoại và chọn đáp án đúng:'
    },
    en: {
      rTitle: '🧩 HSK 2 — 10 Four-Skill Review Sets',
      rSub: (d) => `Completed ${d}/10 sets (need ≥ 16/20 per set — Listen, Read, Speak, Write).`,
      rSetName: (n) => `HSK 2 Review Set #${n}`,
      rSetDesc: '20 mixed questions • Listen • Read • Speak • Write',
      rBack: '⬅️ All 10 Sets',
      rPass: '🏆 AWESOME! REVIEW SET PASSED (+5 ⭐)!',
      rFail: '💪 Need ≥ 16/20 to pass! Review and try again!',
      rRetry: '🔄 Retry Set',
      skillListen: '👂 LISTENING',
      skillRead: '📖 READING & GRAMMAR',
      skillSpeak: '🎙️ SPEAKING',
      skillWrite: '✍️ HANZI WRITING',
      btnListen: '🔊 Play Audio',
      btnSlow: '🐢 Slow',
      btnMic: '🎙️ Tap to Speak Chinese',
      btnListening: '🔴 Listening...',
      btnSkip: '⏭️ Skip Question',
      btnDemo: '👀 Show Strokes',
      btnNext: 'Next Question ▶️',
      sPass: (p) => `🎉 Spot on (${p}%)!`,
      sRetry: (p, h) => `💡 ${p}% (need ≥ 80%). Heard: "${h}". Try again!`,
      sNoMic: '⚠️ Speech recognition unavailable. You can tap Skip.',
      sNoSpeech: '🤔 Could not hear clearly, please try again!',
      writeHint: (ch, w) => `Write "${ch}" from "${w}"`,
      rightAns: '✅ Correct!',
      wrongAns: (a) => `❌ Incorrect! Answer: ${a}`,
      eTitle: '🎓 HSK 2 Official Mock Exam (60 Qs)',
      eSub: (d) => `Passed ${d}/5 exams (pass ≥ 3 exams with ≥ 120/200 • 55 mins).`,
      eCertBtn: '🏅 View HSK 2 Certificate',
      eCertLocked: (n) => `🔒 Pass ${Math.max(0, 3 - n)} more exam(s) to unlock Certificate`,
      eCardTitle: (n) => `HSK 2 Mock Exam — Test #${n}`,
      eCardMeta: '60 Qs (Listening 35 • Reading 25) • 200 pts • 55 mins',
      ePassedTag: (s) => `✅ PASSED ${s}/200`,
      eFailedTag: (s) => `❌ ${s}/200`,
      eNewTag: 'Not taken',
      eStart: '🚀 Start Exam',
      eSubmit: '📩 Submit',
      eConfirmSub: (un) => un > 0 ? `You still have ${un} unanswered question(s). Submit now?` : 'Submit your HSK 2 exam for grading?',
      eTimeUp: '⏰ Time is up! Grading your exam automatically.',
      eListenSec: 'PART 1: LISTENING (35 Qs • 100 pts)',
      eReadSec: 'PART 2: READING (25 Qs • 100 pts)',
      eTrue: '✓ TRUE',
      eFalse: '✗ FALSE',
      ePrev: '◀️ Prev',
      eNext: 'Next ▶️',
      eGridBtn: '📋 Questions',
      eResultPass: '🎉 CONGRATS! YOU PASSED HSK 2!',
      eResultFail: '💪 BELOW 120/200! KEEP PRACTICING!',
      eListenScore: 'Listening',
      eReadScore: 'Reading',
      eTotalScore: 'Total Score',
      eWrongTitle: (n) => `🔍 Review ${n} missed / skipped question(s):`,
      ePerfect: '🌟 Perfect 200/200! Zero mistakes!',
      eBackList: '⬅️ Exam List',
      certTitle: 'HSK 2 COMPLETION CERTIFICATE',
      certSub: 'Successfully passed the official-format HSK 2 mock examination (60 Qs / 200 pts)',
      certBest: (s) => `Highest Score: ${s}/200`,
      certPassed: (n) => `Exams Passed: ${n}/5`,
      certNext: '🔓 Ready to advance to HSK 3!',
      vAuto: '🔊 ZH: Auto',
      vOnline: '🌐 ZH: Online',
      pListenTF: 'Listen to the Chinese audio and judge if the meaning matches:',
      pListenMC: 'Listen to the Chinese audio and pick the right meaning:',
      pListenDlg: 'Listen to the 2-speaker dialogue and answer the question:',
      pReadBlank: 'Choose the right HSK 2 word to fill in the blank:',
      pReadTF: 'Read the dialogue and judge if the statement below is True or False:',
      pReadDlg: 'Read the dialogue and choose the best answer:'
    }
  };

  let store = loadStore();

  // Review10 runtime
  let rSetNum = 1;
  let rQs = [];
  let rIdx = 0;
  let rScore = 0;
  let rAnswered = false;
  let rWriter = null;
  let rRec = null;

  // Exam5 runtime
  let eNum = 1;
  let eQs = [];
  let eIdx = 0;
  let eAns = {};
  let eSecsLeft = 55 * 60;
  let eTimer = null;
  let eShowGrid = false;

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
  function H2P() {
    return window.HSK2_PRACTICE || null;
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(H2E_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          reviewBest: p.reviewBest && typeof p.reviewBest === 'object' ? p.reviewBest : {},
          examResults: p.examResults && typeof p.examResults === 'object' ? p.examResults : {},
          certIssuedAt: p.certIssuedAt || null
        };
      }
    } catch (e) {}
    return { reviewBest: {}, examResults: {}, certIssuedAt: null };
  }
  function saveStore() {
    localStorage.setItem(H2E_KEY, JSON.stringify(store));
    if (H2P() && H2P().refreshHub) H2P().refreshHub();
  }

  function getAllWords() {
    const out = [];
    (window.HSK2_ISLANDS || []).forEach((st) => st.words.forEach((w) => out.push(w)));
    return out;
  }
  function getAllTalk() {
    const out = [];
    (window.HSK2_DAILY_TALK || []).forEach((tp) => tp.sentences.forEach((s) => out.push(s)));
    return out;
  }
  function getDialogues() {
    return Array.isArray(window.HSK2_EXAM_DIALOGUES) ? window.HSK2_EXAM_DIALOGUES : [];
  }

  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }
  function shuffleWith(arr, rnd) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function pickDistractors(pool, excludeVal, count, keyFn, rnd) {
    const seen = new Set([excludeVal]);
    const res = [];
    for (const item of shuffleWith(pool, rnd)) {
      const val = keyFn(item);
      if (!seen.has(val)) {
        seen.add(val);
        res.push(item);
        if (res.length >= count) break;
      }
    }
    return res;
  }

  function stopExamAudio() {
    if (H2P() && H2P().stopAllAudio) H2P().stopAllAudio();
    if (rRec) {
      try { rRec.onresult = null; rRec.onerror = null; rRec.onend = null; rRec.abort(); } catch (e) {}
      rRec = null;
    }
  }
  function stopExamTimer() {
    if (eTimer) { clearInterval(eTimer); eTimer = null; }
  }

  function playDialogueAudio(lineA, lineB, qZh, slow = false) {
    const p = H2P();
    if (!p) return;
    p.unlockIOSAudio();
    stopExamAudio();
    const tok = p.nextPlayTok();
    const rate = slow ? 0.62 : 0.86;
    p.speakSmart(lineA, 'zh-CN', rate, tok, () => {
      if (p.getPlayTok() !== tok) return;
      setTimeout(() => {
        if (p.getPlayTok() !== tok) return;
        p.speakSmart(lineB, 'zh-CN', rate, tok, () => {
          if (!qZh || p.getPlayTok() !== tok) return;
          setTimeout(() => {
            if (p.getPlayTok() !== tok) return;
            p.speakSmart(qZh, 'zh-CN', rate, tok);
          }, 420);
        });
      }, 420);
    });
  }

  // ===== CSS & MODAL =====
  function injectStyles() {
    if ($id('update-3-3-h2e-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-3-3-h2e-styles';
    style.textContent = `
      .h2e-modal { z-index: 78; }
      .h2e-box { max-width: 530px; max-height: 92vh; display: flex; flex-direction: column; }
      .h2e-body { overflow-y: auto; flex: 1; padding-right: 2px; }
      .h2e-card {
        background: #FAF7FF; border: 1.5px solid #E3D2FA; border-radius: 15px;
        padding: 11px 12px; margin-bottom: 9px;
      }
      .h2e-card.passed { border-color: #00C853; background: #F1FFF7; }
      .h2e-opt {
        width: 100%; border: 2px solid #DFCEF7; background: #FFFFFF; color: #1E1038;
        font-size: 0.9rem; font-weight: 800; padding: 11px 12px; border-radius: 13px;
        text-align: left; cursor: pointer; margin-bottom: 8px; display: block;
      }
      .h2e-opt.selected { border-color: #9B5DE5; background: #F2E7FF; color: #5B1999; }
      .h2e-opt.correct { border-color: #00C853; background: #DFF8EA; color: #006B35; }
      .h2e-opt.wrong { border-color: #FF1744; background: #FFE6EC; color: #B80028; }
      .h2e-tf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin: 8px 0; }
      .h2e-tf-btn {
        border: 2px solid #DFCEF7; background: #FFFFFF; color: #1E1038;
        font-size: 1rem; font-weight: 900; padding: 15px 10px; border-radius: 14px; cursor: pointer;
      }
      .h2e-tf-btn.selected { border-color: #9B5DE5; background: #F2E7FF; color: #5B1999; }
      .h2e-tf-btn.correct { border-color: #00C853; background: #DFF8EA; color: #006B35; }
      .h2e-tf-btn.wrong { border-color: #FF1744; background: #FFE6EC; color: #B80028; }

      .h2e-topbar {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        background: #1E1038; color: #FFFFFF; border-radius: 13px; padding: 8px 11px; margin-bottom: 9px;
      }
      .h2e-qgrid {
        display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px;
        background: #F7F2FF; border: 1.5px solid #DFCEF7; border-radius: 13px; padding: 8px; margin-bottom: 9px;
      }
      .h2e-qdot {
        border: 1.5px solid #D8C5F5; background: #FFFFFF; color: #463269;
        font-size: 0.74rem; font-weight: 900; padding: 6px 2px; border-radius: 8px; cursor: pointer;
      }
      .h2e-qdot.ans { background: #DFF8EA; border-color: #00C853; color: #006B35; }
      .h2e-qdot.cur { background: #FF2E93; border-color: #FF2E93; color: #FFFFFF; }

      .h2e-cert {
        background: linear-gradient(155deg, #FFFDF4, #FFF3CC);
        border: 4px double #D97706; border-radius: 20px; padding: 20px 15px;
        text-align: center; color: #2B1200;
      }
      .h2e-pad {
        width: 220px; height: 220px; margin: 8px auto; background: #FFFFFF;
        border: 3px solid #9B5DE5; border-radius: 16px; overflow: hidden;
        background-image:
          linear-gradient(to right, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%),
          linear-gradient(to bottom, transparent 49.5%, #EFE4FF 49.5%, #EFE4FF 50.5%, transparent 50.5%);
      }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    if ($id('modal-h2e-main')) return;
    const m = document.createElement('div');
    m.id = 'modal-h2e-main';
    m.className = 'modal h2e-modal hidden';
    m.innerHTML = `
      <div class="modal-content h2e-box">
        <div class="modal-header">
          <h2 id="h2e-title"></h2>
          <button id="btn-close-h2e" class="close-btn" type="button">✕</button>
        </div>
        <div id="h2e-body" class="h2e-body"></div>
      </div>
    `;
    document.body.appendChild(m);
    $id('btn-close-h2e').addEventListener('click', () => {
      stopExamAudio();
      stopExamTimer();
      $id('modal-h2e-main').classList.add('hidden');
      if (H2P() && H2P().refreshHub) H2P().refreshHub();
    });
  }

  // =========================================================================
  // PHẦN A: 10 BỘ ĐỀ ÔN 4 KỸ NĂNG HSK 2 (20 CÂU / BỘ)
  // =========================================================================
  function buildReviewSetQuestions(setNum) {
    const words = getAllWords();
    const talks = getAllTalk();
    const dlgs = getDialogues();
    const rnd = seededRand(setNum * 7919 + 2026);
    const qs = [];

    const wSlice = words.slice((setNum - 1) * 15, (setNum - 1) * 15 + 15);
    const wPool = wSlice.length >= 10 ? wSlice : shuffleWith(words, rnd).slice(0, 15);
    const tSlice = talks.slice((setNum - 1) * 12, (setNum - 1) * 12 + 12);
    const tPool = tSlice.length >= 6 ? tSlice : shuffleWith(talks, rnd).slice(0, 12);
    const dPool = shuffleWith(dlgs, rnd);

    // 1) 5 câu Nghe hiểu (3 từ vựng + 2 hội thoại)
    for (let i = 0; i < 3; i++) {
      const w = wPool[i % wPool.length];
      const dist = pickDistractors(words, w.hanzi, 3, (x) => x.hanzi, rnd);
      const opts = shuffleWith([w, ...dist], rnd);
      qs.push({
        skill: 'listen',
        kind: 'listen_word',
        audioZh: w.ex ? w.ex.zh : w.hanzi,
        subAudioZh: w.hanzi,
        optsVi: opts.map((x) => `${x.hanzi} — ${x.meaning.vi}`),
        optsEn: opts.map((x) => `${x.hanzi} — ${x.meaning.en}`),
        ans: opts.findIndex((x) => x.hanzi === w.hanzi)
      });
    }
    for (let i = 0; i < 2; i++) {
      const d = dPool[i % dPool.length];
      qs.push({
        skill: 'listen',
        kind: 'listen_dlg',
        lineA: d.a,
        lineB: d.b,
        qZh: d.qZh,
        qVi: d.qVi,
        qEn: d.qEn,
        optsVi: d.optsVi,
        optsEn: d.optsEn,
        ans: d.ans
      });
    }

    // 2) 6 câu Đọc hiểu & Ngữ pháp (4 điền từ vào câu + 2 đọc hội thoại Đúng/Sai)
    for (let i = 3; i < 7; i++) {
      const w = wPool[i % wPool.length];
      const blankSent = (w.ex && w.ex.zh && w.ex.zh.includes(w.hanzi))
        ? w.ex.zh.replace(w.hanzi, ' ______ ')
        : `______ (${w.pinyin})`;
      const dist = pickDistractors(words, w.hanzi, 3, (x) => x.hanzi, rnd);
      const opts = shuffleWith([w, ...dist], rnd);
      qs.push({
        skill: 'read',
        kind: 'read_blank',
        sentZh: blankSent,
        hintVi: w.ex ? w.ex.vi : w.meaning.vi,
        hintEn: w.ex ? w.ex.en : w.meaning.en,
        optsVi: opts.map((x) => `${x.hanzi} (${x.pinyin})`),
        optsEn: opts.map((x) => `${x.hanzi} (${x.pinyin})`),
        ans: opts.findIndex((x) => x.hanzi === w.hanzi)
      });
    }
    for (let i = 2; i < 4; i++) {
      const d = dPool[i % dPool.length];
      qs.push({
        skill: 'read',
        kind: 'read_tf',
        lineA: d.a,
        lineB: d.b,
        stmtZh: d.stmtZh,
        ansBool: d.stmtTrue
      });
    }

    // 3) 4 câu Phản xạ Nói (2 từ + 2 câu giao tiếp HSK 2)
    for (let i = 7; i < 9; i++) {
      const w = wPool[i % wPool.length];
      qs.push({
        skill: 'speak',
        kind: 'speak_item',
        zh: w.hanzi,
        py: w.pinyin,
        vi: w.meaning.vi,
        en: w.meaning.en
      });
    }
    for (let i = 0; i < 2; i++) {
      const s = tPool[i % tPool.length];
      qs.push({
        skill: 'speak',
        kind: 'speak_item',
        zh: s.zh,
        py: s.py,
        vi: s.vi,
        en: s.en
      });
    }

    // 4) 5 câu Viết / Nhận diện chữ Hán (3 câu viết nét HanziWriter + 2 câu chọn đúng Hán tự theo nghĩa)
    for (let i = 9; i < 12; i++) {
      const w = wPool[i % wPool.length];
      const chars = Array.from(w.hanzi).filter((c) => /[\u4e00-\u9fff]/.test(c));
      const ch = chars[0] || w.hanzi[0];
      qs.push({
        skill: 'write',
        kind: 'write_trace',
        char: ch,
        wordZh: w.hanzi,
        py: w.pinyin,
        vi: w.meaning.vi,
        en: w.meaning.en
      });
    }
    for (let i = 12; i < 14; i++) {
      const w = wPool[i % wPool.length];
      const dist = pickDistractors(words, w.hanzi, 3, (x) => x.hanzi, rnd);
      const opts = shuffleWith([w, ...dist], rnd);
      qs.push({
        skill: 'write',
        kind: 'write_pick',
        vi: w.meaning.vi,
        en: w.meaning.en,
        py: w.pinyin,
        optsVi: opts.map((x) => x.hanzi),
        optsEn: opts.map((x) => x.hanzi),
        ans: opts.findIndex((x) => x.hanzi === w.hanzi)
      });
    }

    return qs;
  }

  function openReview10Modal() {
    ensureModal();
    stopExamAudio();
    stopExamTimer();
    $id('modal-h2e-main').classList.remove('hidden');
    renderReviewMenu();
  }

  function renderReviewMenu() {
    stopExamAudio();
    const done = Object.values(store.reviewBest).filter((n) => Number(n) >= 16).length;
    $id('h2e-title').textContent = tt().rTitle;

    let html = `<div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:10px;">${tt().rSub(done)}</div>`;
    for (let n = 1; n <= 10; n++) {
      const best = Number(store.reviewBest[`h2r_${n}`]) || 0;
      const ok = best >= 16;
      html += `
        <button class="h2e-card${ok ? ' passed' : ''}" data-rset="${n}" style="width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;cursor:pointer;" type="button">
          <div>
            <div style="font-size:0.93rem;font-weight:900;color:#1E1038;">${tt().rSetName(n)}</div>
            <div style="font-size:0.76rem;font-weight:700;color:#5A467A;">${tt().rSetDesc}</div>
          </div>
          <span style="font-size:0.78rem;font-weight:900;padding:4px 10px;border-radius:999px;background:${ok ? '#DFF8EA' : '#EFE4FF'};color:${ok ? '#008A45' : '#7B2CBF'};">
            ${ok ? '✅ ' : ''}${best}/20
          </span>
        </button>
      `;
    }
    $id('h2e-body').innerHTML = html;
    $id('h2e-body').querySelectorAll('[data-rset]').forEach((b) => b.addEventListener('click', () => startReviewSet(Number(b.dataset.rset))));
  }

  function startReviewSet(n) {
    stopExamAudio();
    rSetNum = n;
    rQs = buildReviewSetQuestions(n);
    rIdx = 0;
    rScore = 0;
    renderReviewQuestion();
  }

  function renderReviewQuestion() {
    stopExamAudio();
    if (rIdx >= rQs.length) { finishReviewSet(); return; }
    rAnswered = false;
    const q = rQs[rIdx];
    const lang = getLang();
    const skillLbl = q.skill === 'listen' ? tt().skillListen
      : q.skill === 'read' ? tt().skillRead
      : q.skill === 'speak' ? tt().skillSpeak : tt().skillWrite;

    $id('h2e-title').textContent = `${tt().rSetName(rSetNum)} (${rIdx + 1}/${rQs.length})`;

    let qHtml = '';
    if (q.kind === 'listen_word') {
      qHtml = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:8px;">${tt().pListenMC}</div>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button id="h2r-play" class="h2p-btn primary" type="button">${tt().btnListen}</button>
            <button id="h2r-slow" class="h2p-btn" type="button">${tt().btnSlow}</button>
          </div>
        </div>
        <div id="h2r-opts">${(lang === 'en' ? q.optsEn : q.optsVi).map((o, i) => `<button class="h2e-opt" data-oi="${i}" type="button">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}</div>
      `;
    } else if (q.kind === 'listen_dlg') {
      qHtml = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:6px;">${tt().pListenDlg}</div>
          <div style="font-size:1rem;font-weight:900;color:#1E1038;margin-bottom:8px;">❓ ${esc(q.qZh)}</div>
          <div style="font-size:0.8rem;font-weight:700;color:#7B2CBF;margin-bottom:8px;">${esc(lang === 'en' ? q.qEn : q.qVi)}</div>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button id="h2r-play" class="h2p-btn primary" type="button">${tt().btnListen}</button>
            <button id="h2r-slow" class="h2p-btn" type="button">${tt().btnSlow}</button>
          </div>
        </div>
        <div id="h2r-opts">${(lang === 'en' ? q.optsEn : q.optsVi).map((o, i) => `<button class="h2e-opt" data-oi="${i}" type="button">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}</div>
      `;
    } else if (q.kind === 'read_blank') {
      qHtml = `
        <div class="h2e-card">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:6px;">${tt().pReadBlank}</div>
          <div style="font-size:1.18rem;font-weight:900;color:#1E1038;line-height:1.4;">${esc(q.sentZh)}</div>
          <div style="font-size:0.82rem;font-weight:700;color:#5A467A;margin-top:5px;">💡 ${esc(lang === 'en' ? q.hintEn : q.hintVi)}</div>
        </div>
        <div id="h2r-opts">${(lang === 'en' ? q.optsEn : q.optsVi).map((o, i) => `<button class="h2e-opt" data-oi="${i}" type="button">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}</div>
      `;
    } else if (q.kind === 'read_tf') {
      qHtml = `
        <div class="h2e-card">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:6px;">${tt().pReadTF}</div>
          <div style="font-size:1rem;font-weight:800;color:#1E1038;margin-bottom:4px;">👤 A: ${esc(q.lineA)}</div>
          <div style="font-size:1rem;font-weight:800;color:#0077B6;margin-bottom:8px;">🧑 B: ${esc(q.lineB)}</div>
          <div style="padding-top:8px;border-top:1.5px dashed #DFCEF7;font-size:1.05rem;font-weight:900;color:#C4126B;">★ ${esc(q.stmtZh)}</div>
        </div>
        <div class="h2e-tf-grid">
          <button class="h2e-tf-btn" data-tf="1" type="button">${tt().eTrue}</button>
          <button class="h2e-tf-btn" data-tf="0" type="button">${tt().eFalse}</button>
        </div>
      `;
    } else if (q.kind === 'speak_item') {
      qHtml = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:1.6rem;font-weight:900;color:#1E1038;">${esc(q.zh)}</div>
          <div class="dt-py" style="font-size:0.92rem;font-weight:800;margin-top:2px;">${esc(q.py)}</div>
          <div style="font-size:0.88rem;font-weight:800;color:#463269;margin-top:4px;">${esc(lang === 'en' ? q.en : q.vi)}</div>
          <div style="display:flex;justify-content:center;gap:8px;margin-top:9px;">
            <button id="h2r-play" class="h2p-act l" type="button">${tt().btnListen}</button>
            <button id="h2r-slow" class="h2p-act s" type="button">${tt().btnSlow}</button>
          </div>
        </div>
        <button id="h2r-mic" class="primary-btn full-btn" style="padding:13px;margin-bottom:8px;" type="button">${tt().btnMic}</button>
        <button id="h2r-skip" class="h2p-btn" style="width:100%;" type="button">${tt().btnSkip}</button>
      `;
    } else if (q.kind === 'write_trace') {
      qHtml = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:0.86rem;font-weight:900;color:#7B2CBF;">${tt().writeHint(q.char, q.wordZh)} (${esc(q.py)})</div>
          <div style="font-size:0.86rem;font-weight:800;color:#463269;margin-top:2px;">${esc(lang === 'en' ? q.en : q.vi)}</div>
          <div id="h2r-pad" class="h2e-pad"></div>
          <div style="display:flex;justify-content:center;gap:8px;margin-top:6px;">
            <button id="h2r-demo" class="h2p-btn" type="button">${tt().btnDemo}</button>
            <button id="h2r-skip" class="h2p-btn" type="button">${tt().btnSkip}</button>
          </div>
        </div>
      `;
    } else if (q.kind === 'write_pick') {
      qHtml = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:1.15rem;font-weight:900;color:#1E1038;">${esc(lang === 'en' ? q.en : q.vi)}</div>
          <div class="dt-py" style="font-size:0.92rem;font-weight:800;margin-top:3px;">${esc(q.py)}</div>
        </div>
        <div id="h2r-opts" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          ${(lang === 'en' ? q.optsEn : q.optsVi).map((o, i) => `<button class="h2e-opt" style="text-align:center;font-size:1.45rem;margin:0;" data-oi="${i}" type="button">${esc(o)}</button>`).join('')}
        </div>
      `;
    }

    $id('h2e-body').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <button id="h2r-back" class="h2p-btn" style="padding:6px 10px;" type="button">${tt().rBack}</button>
        <span style="font-size:0.78rem;font-weight:900;color:#FFFFFF;background:linear-gradient(135deg,#FF2E93,#9B5DE5);padding:4px 10px;border-radius:999px;">${skillLbl}</span>
        <span style="font-size:0.84rem;font-weight:900;color:#008A45;">✅ ${rScore}/${rIdx}</span>
      </div>
      ${qHtml}
      <div id="h2r-fb" style="text-align:center;font-size:0.88rem;font-weight:900;min-height:22px;margin:8px 0;"></div>
      <button id="h2r-next" class="primary-btn full-btn hidden" type="button">${tt().btnNext}</button>
    `;

    $id('h2r-back').addEventListener('click', renderReviewMenu);
    $id('h2r-next').addEventListener('click', () => { rIdx += 1; renderReviewQuestion(); });

    const doneQ = (ok, msg) => {
      if (rAnswered) return;
      rAnswered = true;
      if (ok) { rScore += 1; if (typeof playSfx === 'function') playSfx('correct'); }
      else { if (typeof playSfx === 'function') playSfx('wrong'); }
      const fb = $id('h2r-fb');
      if (fb) { fb.textContent = msg; fb.style.color = ok ? '#008A45' : '#C4126B'; }
      $id('h2r-next').classList.remove('hidden');
    };

    if (q.kind === 'listen_word') {
      const p = H2P();
      $id('h2r-play').addEventListener('click', () => p && p.quickSpeakZh(q.subAudioZh, false));
      $id('h2r-slow').addEventListener('click', () => p && p.quickSpeakZh(q.subAudioZh, true));
      if (p) p.quickSpeakZh(q.subAudioZh, false);
    }
    if (q.kind === 'listen_dlg') {
      $id('h2r-play').addEventListener('click', () => playDialogueAudio(q.lineA, q.lineB, q.qZh, false));
      $id('h2r-slow').addEventListener('click', () => playDialogueAudio(q.lineA, q.lineB, q.qZh, true));
      playDialogueAudio(q.lineA, q.lineB, q.qZh, false);
    }
    if (q.kind === 'listen_word' || q.kind === 'listen_dlg' || q.kind === 'read_blank' || q.kind === 'write_pick') {
      $id('h2e-body').querySelectorAll('[data-oi]').forEach((b) => b.addEventListener('click', () => {
        if (rAnswered) return;
        const pick = Number(b.dataset.oi);
        const ok = pick === q.ans;
        b.classList.add(ok ? 'correct' : 'wrong');
        const rightBtn = $id('h2e-body').querySelector(`[data-oi="${q.ans}"]`);
        if (rightBtn) rightBtn.classList.add('correct');
        const opts = lang === 'en' ? q.optsEn : q.optsVi;
        doneQ(ok, ok ? tt().rightAns : tt().wrongAns(opts[q.ans]));
      }));
    }
    if (q.kind === 'read_tf') {
      $id('h2e-body').querySelectorAll('[data-tf]').forEach((b) => b.addEventListener('click', () => {
        if (rAnswered) return;
        const val = b.dataset.tf === '1';
        const ok = val === q.ansBool;
        b.classList.add(ok ? 'correct' : 'wrong');
        const rightBtn = $id('h2e-body').querySelector(`[data-tf="${q.ansBool ? '1' : '0'}"]`);
        if (rightBtn) rightBtn.classList.add('correct');
        doneQ(ok, ok ? tt().rightAns : tt().wrongAns(q.ansBool ? tt().eTrue : tt().eFalse));
      }));
    }
    if (q.kind === 'speak_item') {
      const p = H2P();
      $id('h2r-play').addEventListener('click', () => p && p.quickSpeakZh(q.zh, false));
      $id('h2r-slow').addEventListener('click', () => p && p.quickSpeakZh(q.zh, true));
      $id('h2r-skip').addEventListener('click', () => doneQ(false, tt().wrongAns(q.zh)));
      const micBtn = $id('h2r-mic');
      micBtn.addEventListener('click', () => {
        if (rAnswered) return;
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) { $id('h2r-fb').textContent = tt().sNoMic; $id('h2r-fb').style.color = '#C4126B'; return; }
        stopExamAudio();
        try {
          const rec = new SpeechRec();
          rRec = rec;
          rec.lang = 'zh-CN'; rec.interimResults = false; rec.maxAlternatives = 5;
          micBtn.textContent = tt().btnListening;
          let got = false;
          rec.onresult = (ev) => {
            got = true;
            const trs = [];
            if (ev.results && ev.results[0]) for (let i = 0; i < ev.results[0].length; i++) trs.push(ev.results[0][i].transcript);
            const { score, heard } = p.scoreSpeech(q.zh, trs);
            if (score >= 80) doneQ(true, tt().sPass(score));
            else {
              if (typeof playSfx === 'function') playSfx('wrong');
              $id('h2r-fb').textContent = tt().sRetry(score, heard || '...');
              $id('h2r-fb').style.color = '#C4126B';
            }
          };
          rec.onerror = () => { micBtn.textContent = tt().btnMic; if (!got) $id('h2r-fb').textContent = tt().sNoSpeech; };
          rec.onend = () => { rRec = null; if (!rAnswered) micBtn.textContent = tt().btnMic; };
          rec.start();
        } catch (e) { $id('h2r-fb').textContent = tt().sNoMic; }
      });
      if (p) p.quickSpeakZh(q.zh, false);
    }
    if (q.kind === 'write_trace') {
      $id('h2r-skip').addEventListener('click', () => doneQ(false, tt().wrongAns(q.char)));
      if (typeof HanziWriter !== 'undefined') {
        const startPad = () => {
          const pad = $id('h2r-pad');
          if (!pad) return;
          pad.innerHTML = '';
          rWriter = HanziWriter.create('h2r-pad', q.char, {
            width: 220, height: 220, padding: 12,
            showOutline: true, showCharacter: false,
            strokeColor: '#1E1038', outlineColor: '#E5D6FA',
            drawingColor: '#FF2E93', drawingWidth: 20, showHintAfterMisses: 2
          });
          rWriter.quiz({ onComplete: () => doneQ(true, tt().rightAns) });
        };
        $id('h2r-demo').addEventListener('click', () => { if (rWriter) rWriter.animateCharacter({ onComplete: startPad }); });
        startPad();
      } else {
        doneQ(true, tt().rightAns);
      }
    }
  }

  function finishReviewSet() {
    stopExamAudio();
    const key = `h2r_${rSetNum}`;
    const prev = Number(store.reviewBest[key]) || 0;
    const passed = rScore >= 16;
    if (rScore > prev) { store.reviewBest[key] = rScore; saveStore(); }
    if (passed && prev < 16) {
      if (H2P()) H2P().grantStars(5);
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    }
    $id('h2e-body').innerHTML = `
      <div style="text-align:center;padding:16px 8px;">
        <div style="font-size:3rem;">${passed ? '🏆' : '💪'}</div>
        <h3 style="margin:6px 0;color:${passed ? '#008A45' : '#C4126B'};">${passed ? tt().rPass : tt().rFail}</h3>
        <div style="font-size:2.1rem;font-weight:900;color:#1E1038;margin-bottom:14px;">${rScore} / ${rQs.length}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button id="h2r-retry" class="h2p-btn primary" type="button">${tt().rRetry}</button>
          <button id="h2r-all" class="h2p-btn" type="button">${tt().rBack}</button>
        </div>
      </div>
    `;
    $id('h2r-retry').addEventListener('click', () => startReviewSet(rSetNum));
    $id('h2r-all').addEventListener('click', renderReviewMenu);
  }

  // =========================================================================
  // PHẦN B: 5 ĐỀ THI THỬ CHỨNG CHỈ HSK 2 CHUẨN (60 CÂU / 200 ĐIỂM / 55 PHÚT)
  // =========================================================================
  function buildOfficialExam(examNum) {
    const words = getAllWords();
    const talks = getAllTalk();
    const dlgs = getDialogues();
    const rnd = seededRand(examNum * 13337 + 888);

    const shWords = shuffleWith(words, rnd);
    const shTalks = shuffleWith(talks, rnd);
    const shDlgs = shuffleWith(dlgs, rnd);
    const qs = [];

    // --- PHẦN 1: NGHE HIỂU (35 CÂU = 100 ĐIỂM) ---
    // Q1–Q10: Nghe câu HSK 2 -> Đúng / Sai với nghĩa hiển thị
    for (let i = 0; i < 10; i++) {
      const s = shTalks[i % shTalks.length];
      const isTrue = rnd() >= 0.5;
      const other = shTalks[(i + 23) % shTalks.length];
      qs.push({
        sec: 'listen',
        kind: 'l_tf',
        audioZh: s.zh,
        dispVi: isTrue ? s.vi : other.vi,
        dispEn: isTrue ? s.en : other.en,
        ans: isTrue ? '1' : '0',
        explainZh: s.zh,
        explainVi: s.vi,
        explainEn: s.en
      });
    }
    // Q11–Q20: Nghe từ + câu ví dụ HSK 2 -> Chọn nghĩa đúng (A/B/C/D)
    for (let i = 0; i < 10; i++) {
      const w = shWords[i % shWords.length];
      const dist = pickDistractors(words, w.hanzi, 3, (x) => x.hanzi, rnd);
      const opts = shuffleWith([w, ...dist], rnd);
      qs.push({
        sec: 'listen',
        kind: 'l_mc',
        audioZh: `${w.hanzi}。${w.ex ? w.ex.zh : ''}`,
        optsVi: opts.map((x) => `${x.meaning.vi} (${x.hanzi})`),
        optsEn: opts.map((x) => `${x.meaning.en} (${x.hanzi})`),
        ans: String(opts.findIndex((x) => x.hanzi === w.hanzi)),
        explainZh: `${w.hanzi} (${w.pinyin})`,
        explainVi: w.meaning.vi,
        explainEn: w.meaning.en
      });
    }
    // Q21–Q35: Nghe 15 đoạn hội thoại 2 người -> Trả lời câu hỏi (A/B/C)
    for (let i = 0; i < 15; i++) {
      const d = shDlgs[i % shDlgs.length];
      qs.push({
        sec: 'listen',
        kind: 'l_dlg',
        lineA: d.a,
        lineB: d.b,
        qZh: d.qZh,
        qVi: d.qVi,
        qEn: d.qEn,
        optsVi: d.optsVi,
        optsEn: d.optsEn,
        ans: String(d.ans),
        explainZh: `${d.a} / ${d.b}`,
        explainVi: `${d.qVi} → ${d.optsVi[d.ans]}`,
        explainEn: `${d.qEn} → ${d.optsEn[d.ans]}`
      });
    }

    // --- PHẦN 2: ĐỌC HIỂU (25 CÂU = 100 ĐIỂM) ---
    // Q36–Q45: Điền từ HSK 2 vào chỗ trống trong câu
    for (let i = 15; i < 25; i++) {
      const w = shWords[i % shWords.length];
      const sentZh = (w.ex && w.ex.zh && w.ex.zh.includes(w.hanzi))
        ? w.ex.zh.replace(w.hanzi, ' ______ ')
        : `______ (${w.pinyin})`;
      const dist = pickDistractors(words, w.hanzi, 3, (x) => x.hanzi, rnd);
      const opts = shuffleWith([w, ...dist], rnd);
      qs.push({
        sec: 'read',
        kind: 'r_blank',
        sentZh,
        hintVi: w.ex ? w.ex.vi : w.meaning.vi,
        hintEn: w.ex ? w.ex.en : w.meaning.en,
        optsVi: opts.map((x) => `${x.hanzi} (${x.pinyin})`),
        optsEn: opts.map((x) => `${x.hanzi} (${x.pinyin})`),
        ans: String(opts.findIndex((x) => x.hanzi === w.hanzi)),
        explainZh: w.ex ? w.ex.zh : w.hanzi,
        explainVi: `${w.hanzi}: ${w.meaning.vi}`,
        explainEn: `${w.hanzi}: ${w.meaning.en}`
      });
    }
    // Q46–Q55: Đọc hội thoại -> Xét câu kết luận Đúng / Sai
    for (let i = 15; i < 25; i++) {
      const d = shDlgs[i % shDlgs.length];
      qs.push({
        sec: 'read',
        kind: 'r_tf',
        lineA: d.a,
        lineB: d.b,
        stmtZh: d.stmtZh,
        ans: d.stmtTrue ? '1' : '0',
        explainZh: d.stmtZh,
        explainVi: d.stmtTrue ? 'ĐÚNG' : 'SAI',
        explainEn: d.stmtTrue ? 'TRUE' : 'FALSE'
      });
    }
    // Q56–Q60: Đọc hiểu hội thoại chọn đáp án A/B/C
    for (let i = 20; i < 25; i++) {
      const d = shDlgs[i % shDlgs.length];
      qs.push({
        sec: 'read',
        kind: 'r_dlg',
        lineA: d.a,
        lineB: d.b,
        qZh: d.qZh,
        qVi: d.qVi,
        qEn: d.qEn,
        optsVi: d.optsVi,
        optsEn: d.optsEn,
        ans: String(d.ans),
        explainZh: d.qZh,
        explainVi: d.optsVi[d.ans],
        explainEn: d.optsEn[d.ans]
      });
    }

    return qs;
  }

  function openExam5Modal() {
    ensureModal();
    stopExamAudio();
    stopExamTimer();
    $id('modal-h2e-main').classList.remove('hidden');
    renderExamMenu();
  }

  function renderExamMenu() {
    stopExamAudio();
    stopExamTimer();
    const passedCount = Object.values(store.examResults).filter((r) => r && r.passed).length;
    const unlockedCert = passedCount >= 3;

    $id('h2e-title').textContent = tt().eTitle;

    let html = `
      <div style="font-size:0.82rem;font-weight:800;color:#5A467A;margin-bottom:8px;">${tt().eSub(passedCount)}</div>
      <button id="h2e-cert-btn" class="primary-btn full-btn" style="margin-bottom:11px;${unlockedCert ? 'background:linear-gradient(135deg,#FFB703,#FB8500);color:#2B1200;' : 'opacity:0.55;'}" type="button" ${unlockedCert ? '' : 'disabled'}>
        ${unlockedCert ? tt().eCertBtn : tt().eCertLocked(passedCount)}
      </button>
    `;

    for (let n = 1; n <= 5; n++) {
      const r = store.examResults[`h2e_${n}`];
      const badge = r
        ? (r.passed ? `<span style="background:#DFF8EA;color:#008A45;padding:3px 9px;border-radius:999px;font-size:0.74rem;font-weight:900;">${tt().ePassedTag(r.total)}</span>`
                    : `<span style="background:#FFE6EC;color:#C4126B;padding:3px 9px;border-radius:999px;font-size:0.74rem;font-weight:900;">${tt().eFailedTag(r.total)}</span>`)
        : `<span style="background:#EFE4FF;color:#7B2CBF;padding:3px 9px;border-radius:999px;font-size:0.74rem;font-weight:900;">${tt().eNewTag}</span>`;

      html += `
        <div class="h2e-card${r && r.passed ? ' passed' : ''}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div>
            <div style="font-size:0.93rem;font-weight:900;color:#1E1038;">${tt().eCardTitle(n)}</div>
            <div style="font-size:0.75rem;font-weight:700;color:#5A467A;margin:2px 0 4px;">${tt().eCardMeta}</div>
            ${badge}
          </div>
          <button class="h2p-btn primary" data-start-e="${n}" style="white-space:nowrap;padding:10px 12px;" type="button">${tt().eStart}</button>
        </div>
      `;
    }

    $id('h2e-body').innerHTML = html;
    if (unlockedCert) $id('h2e-cert-btn').addEventListener('click', renderHsk2Certificate);
    $id('h2e-body').querySelectorAll('[data-start-e]').forEach((b) => b.addEventListener('click', () => startOfficialExam(Number(b.dataset.startE))));
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startOfficialExam(num) {
    stopExamAudio();
    stopExamTimer();
    eNum = num;
    eQs = buildOfficialExam(num);
    eIdx = 0;
    eAns = {};
    eSecsLeft = 55 * 60;
    eShowGrid = false;

    eTimer = setInterval(() => {
      eSecsLeft -= 1;
      const tEl = $id('h2e-clock');
      if (tEl) tEl.textContent = `⏱️ ${formatTimer(Math.max(0, eSecsLeft))}`;
      if (eSecsLeft <= 0) {
        stopExamTimer();
        alert(tt().eTimeUp);
        gradeOfficialExam();
      }
    }, 1000);

    renderExamQuestion();
  }

  function renderExamQuestion() {
    stopExamAudio();
    const q = eQs[eIdx];
    if (!q) return;
    const lang = getLang();
    const curVal = eAns[eIdx];
    const p = H2P();
    const vOnline = p && p.getVoiceMode() === 'online';

    $id('h2e-title').textContent = `${tt().eCardTitle(eNum)}`;

    const gridHtml = eShowGrid
      ? `<div class="h2e-qgrid">${eQs.map((_, i) => `<button class="h2e-qdot${eAns[i] !== undefined ? ' ans' : ''}${i === eIdx ? ' cur' : ''}" data-jmp="${i}" type="button">${i + 1}</button>`).join('')}</div>`
      : '';

    let qContent = '';
    if (q.kind === 'l_tf') {
      qContent = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:6px;">${tt().pListenTF}</div>
          <div style="display:flex;justify-content:center;gap:8px;margin-bottom:10px;">
            <button id="h2e-play" class="h2p-btn primary" type="button">${tt().btnListen}</button>
            <button id="h2e-slow" class="h2p-btn" type="button">${tt().btnSlow}</button>
          </div>
          <div style="font-size:1.05rem;font-weight:900;color:#1E1038;background:#FFFFFF;padding:10px;border-radius:12px;border:1.5px dashed #DFCEF7;">
            "${esc(lang === 'en' ? q.dispEn : q.dispVi)}"
          </div>
        </div>
        <div class="h2e-tf-grid">
          <button class="h2e-tf-btn${curVal === '1' ? ' selected' : ''}" data-pick="1" type="button">${tt().eTrue}</button>
          <button class="h2e-tf-btn${curVal === '0' ? ' selected' : ''}" data-pick="0" type="button">${tt().eFalse}</button>
        </div>
      `;
    } else if (q.kind === 'l_mc') {
      const opts = lang === 'en' ? q.optsEn : q.optsVi;
      qContent = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:8px;">${tt().pListenMC}</div>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button id="h2e-play" class="h2p-btn primary" type="button">${tt().btnListen}</button>
            <button id="h2e-slow" class="h2p-btn" type="button">${tt().btnSlow}</button>
          </div>
        </div>
        ${opts.map((o, i) => `<button class="h2e-opt${curVal === String(i) ? ' selected' : ''}" data-pick="${i}" type="button">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}
      `;
    } else if (q.kind === 'l_dlg') {
      const opts = lang === 'en' ? q.optsEn : q.optsVi;
      qContent = `
        <div class="h2e-card" style="text-align:center;">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:5px;">${tt().pListenDlg}</div>
          <div style="font-size:1.02rem;font-weight:900;color:#1E1038;margin-bottom:3px;">❓ ${esc(q.qZh)}</div>
          <div style="font-size:0.78rem;font-weight:700;color:#5A467A;margin-bottom:8px;">${esc(lang === 'en' ? q.qEn : q.qVi)}</div>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button id="h2e-play" class="h2p-btn primary" type="button">${tt().btnListen}</button>
            <button id="h2e-slow" class="h2p-btn" type="button">${tt().btnSlow}</button>
          </div>
        </div>
        ${opts.map((o, i) => `<button class="h2e-opt${curVal === String(i) ? ' selected' : ''}" data-pick="${i}" type="button">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}
      `;
    } else if (q.kind === 'r_blank') {
      const opts = lang === 'en' ? q.optsEn : q.optsVi;
      qContent = `
        <div class="h2e-card">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:6px;">${tt().pReadBlank}</div>
          <div style="font-size:1.18rem;font-weight:900;color:#1E1038;line-height:1.45;">${esc(q.sentZh)}</div>
          <div style="font-size:0.8rem;font-weight:700;color:#5A467A;margin-top:5px;">💡 ${esc(lang === 'en' ? q.hintEn : q.hintVi)}</div>
        </div>
        ${opts.map((o, i) => `<button class="h2e-opt${curVal === String(i) ? ' selected' : ''}" data-pick="${i}" type="button">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}
      `;
    } else if (q.kind === 'r_tf') {
      qContent = `
        <div class="h2e-card">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:6px;">${tt().pReadTF}</div>
          <div style="font-size:1rem;font-weight:800;color:#1E1038;margin-bottom:4px;">👤 A: ${esc(q.lineA)}</div>
          <div style="font-size:1rem;font-weight:800;color:#0077B6;margin-bottom:8px;">🧑 B: ${esc(q.lineB)}</div>
          <div style="padding-top:8px;border-top:1.5px dashed #DFCEF7;font-size:1.06rem;font-weight:900;color:#C4126B;">★ ${esc(q.stmtZh)}</div>
        </div>
        <div class="h2e-tf-grid">
          <button class="h2e-tf-btn${curVal === '1' ? ' selected' : ''}" data-pick="1" type="button">${tt().eTrue}</button>
          <button class="h2e-tf-btn${curVal === '0' ? ' selected' : ''}" data-pick="0" type="button">${tt().eFalse}</button>
        </div>
      `;
    } else if (q.kind === 'r_dlg') {
      const opts = lang === 'en' ? q.optsEn : q.optsVi;
      qContent = `
        <div class="h2e-card">
          <div style="font-size:0.78rem;font-weight:800;color:#7B2CBF;margin-bottom:6px;">${tt().pReadDlg}</div>
          <div style="font-size:1rem;font-weight:800;color:#1E1038;margin-bottom:4px;">👤 A: ${esc(q.lineA)}</div>
          <div style="font-size:1rem;font-weight:800;color:#0077B6;margin-bottom:8px;">🧑 B: ${esc(q.lineB)}</div>
          <div style="padding-top:8px;border-top:1.5px dashed #DFCEF7;font-size:1.02rem;font-weight:900;color:#C4126B;">❓ ${esc(q.qZh)}</div>
        </div>
        ${opts.map((o, i) => `<button class="h2e-opt${curVal === String(i) ? ' selected' : ''}" data-pick="${i}" type="button">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}
      `;
    }

    $id('h2e-body').innerHTML = `
      <div class="h2e-topbar">
        <span style="font-size:0.84rem;font-weight:900;color:#00F0FF;">Q ${eIdx + 1}/${eQs.length}</span>
        <span id="h2e-clock" style="font-size:0.88rem;font-weight:900;color:#FFD166;">⏱️ ${formatTimer(eSecsLeft)}</span>
        <button id="h2e-sub-top" style="border:none;background:#00E676;color:#052E16;font-size:0.78rem;font-weight:900;padding:5px 10px;border-radius:9px;cursor:pointer;" type="button">${tt().eSubmit}</button>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
        <span style="font-size:0.74rem;font-weight:900;color:#7B2CBF;">${q.sec === 'listen' ? tt().eListenSec : tt().eReadSec}</span>
        <div style="display:flex;gap:5px;">
          ${q.sec === 'listen' ? `<button id="h2e-vmode" class="h2p-btn${vOnline ? ' on' : ''}" style="padding:5px 8px;font-size:0.72rem;" type="button">${vOnline ? tt().vOnline : tt().vAuto}</button>` : ''}
          <button id="h2e-toggle-grid" class="h2p-btn${eShowGrid ? ' on' : ''}" style="padding:5px 8px;font-size:0.72rem;" type="button">${tt().eGridBtn}</button>
        </div>
      </div>

      ${gridHtml}
      ${qContent}

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
        <button id="h2e-prev" class="h2p-btn" type="button" ${eIdx <= 0 ? 'disabled' : ''}>${tt().ePrev}</button>
        <button id="h2e-next" class="h2p-btn primary" type="button" ${eIdx >= eQs.length - 1 ? 'disabled' : ''}>${tt().eNext}</button>
      </div>
    `;

    $id('h2e-toggle-grid').addEventListener('click', () => { eShowGrid = !eShowGrid; renderExamQuestion(); });
    if ($id('h2e-vmode')) {
      $id('h2e-vmode').addEventListener('click', () => { if (p) p.toggleVoiceMode(); renderExamQuestion(); });
    }
    $id('h2e-prev').addEventListener('click', () => { if (eIdx > 0) { eIdx -= 1; renderExamQuestion(); } });
    $id('h2e-next').addEventListener('click', () => { if (eIdx + 1 < eQs.length) { eIdx += 1; renderExamQuestion(); } });
    $id('h2e-sub-top').addEventListener('click', () => {
      const un = eQs.length - Object.keys(eAns).length;
      if (confirm(tt().eConfirmSub(un))) gradeOfficialExam();
    });

    $id('h2e-body').querySelectorAll('[data-jmp]').forEach((b) => b.addEventListener('click', () => {
      eIdx = Number(b.dataset.jmp);
      eShowGrid = false;
      renderExamQuestion();
    }));

    $id('h2e-body').querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => {
      eAns[eIdx] = b.dataset.pick;
      renderExamQuestion();
    }));

    if (q.kind === 'l_tf' || q.kind === 'l_mc') {
      $id('h2e-play').addEventListener('click', () => p && p.quickSpeakZh(q.audioZh, false));
      $id('h2e-slow').addEventListener('click', () => p && p.quickSpeakZh(q.audioZh, true));
    } else if (q.kind === 'l_dlg') {
      $id('h2e-play').addEventListener('click', () => playDialogueAudio(q.lineA, q.lineB, q.qZh, false));
      $id('h2e-slow').addEventListener('click', () => playDialogueAudio(q.lineA, q.lineB, q.qZh, true));
    }
  }

  function gradeOfficialExam() {
    stopExamAudio();
    stopExamTimer();

    let lRight = 0;
    let rRight = 0;
    const wrongList = [];

    eQs.forEach((q, i) => {
      const ok = eAns[i] === q.ans;
      if (ok) {
        if (q.sec === 'listen') lRight += 1;
        else rRight += 1;
      } else {
        wrongList.push({ num: i + 1, q, picked: eAns[i] });
      }
    });

    const listenScore = Math.round((lRight / 35) * 100);
    const readScore = Math.round((rRight / 25) * 100);
    const total = listenScore + readScore;
    const passed = total >= 120;

    const key = `h2e_${eNum}`;
    const prev = store.examResults[key];
    const wasPassed = !!(prev && prev.passed);

    if (!prev || total >= (prev.total || 0)) {
      store.examResults[key] = { total, listenScore, readScore, passed, date: Date.now() };
    }
    const passedTotal = Object.values(store.examResults).filter((r) => r && r.passed).length;
    if (passedTotal >= 3 && !store.certIssuedAt) store.certIssuedAt = Date.now();
    saveStore();

    if (passed && !wasPassed) {
      if (H2P()) H2P().grantStars(10);
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    }

    const lang = getLang();
    const wrongsHtml = wrongList.length
      ? wrongList.slice(0, 30).map((w) => `
          <div class="h2e-card" style="border-color:#FFB3C6;background:#FFF5F8;padding:8px 10px;">
            <div style="font-size:0.78rem;font-weight:900;color:#C4126B;">#${w.num} • ${esc(w.q.explainZh)}</div>
            <div style="font-size:0.8rem;font-weight:800;color:#1E1038;margin-top:2px;">✅ ${esc(lang === 'en' ? w.q.explainEn : w.q.explainVi)}</div>
          </div>
        `).join('')
      : `<div class="h2e-card passed" style="text-align:center;font-weight:900;color:#008A45;">${tt().ePerfect}</div>`;

    $id('h2e-body').innerHTML = `
      <div style="text-align:center;padding:8px 4px;">
        <div style="font-size:2.8rem;">${passed ? '🎓' : '💪'}</div>
        <h3 style="margin:4px 0;color:${passed ? '#008A45' : '#C4126B'};">${passed ? tt().eResultPass : tt().eResultFail}</h3>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0;">
          <div class="h2e-card" style="margin:0;padding:9px 4px;">
            <div style="font-size:0.72rem;font-weight:800;color:#5A467A;">${tt().eListenScore}</div>
            <div style="font-size:1.2rem;font-weight:900;color:#0077B6;">${listenScore}/100</div>
          </div>
          <div class="h2e-card" style="margin:0;padding:9px 4px;">
            <div style="font-size:0.72rem;font-weight:800;color:#5A467A;">${tt().eReadScore}</div>
            <div style="font-size:1.2rem;font-weight:900;color:#7B2CBF;">${readScore}/100</div>
          </div>
          <div class="h2e-card${passed ? ' passed' : ''}" style="margin:0;padding:9px 4px;">
            <div style="font-size:0.72rem;font-weight:800;color:#5A467A;">${tt().eTotalScore}</div>
            <div style="font-size:1.25rem;font-weight:900;color:${passed ? '#008A45' : '#C4126B'};">${total}/200</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
          <button id="h2e-back-list" class="h2p-btn" type="button">${tt().eBackList}</button>
          ${passedTotal >= 3 ? `<button id="h2e-open-cert" class="h2p-btn primary" type="button">${tt().eCertBtn}</button>`
                             : `<button id="h2e-retry-e" class="h2p-btn primary" type="button">${tt().eStart}</button>`}
        </div>
      </div>
      ${wrongList.length ? `<div style="font-size:0.84rem;font-weight:900;color:#C4126B;margin-bottom:6px;">${tt().eWrongTitle(wrongList.length)}</div>` : ''}
      ${wrongsHtml}
    `;

    $id('h2e-back-list').addEventListener('click', renderExamMenu);
    if ($id('h2e-open-cert')) $id('h2e-open-cert').addEventListener('click', renderHsk2Certificate);
    if ($id('h2e-retry-e')) $id('h2e-retry-e').addEventListener('click', () => startOfficialExam(eNum));
  }

  function renderHsk2Certificate() {
    let studentName = 'HSK 2 Champion';
    try {
      const prof = JSON.parse(localStorage.getItem('hsk1_kids_profile_v1') || '{}');
      if (prof && prof.name) studentName = prof.name;
    } catch (e) {}

    const results = Object.values(store.examResults).filter(Boolean);
    const best = results.reduce((m, r) => Math.max(m, Number(r.total) || 0), 0);
    const passedN = results.filter((r) => r.passed).length;
    const dateStr = new Date(store.certIssuedAt || Date.now()).toLocaleDateString(getLang() === 'en' ? 'en-US' : 'vi-VN');

    $id('h2e-body').innerHTML = `
      <div class="h2e-cert">
        <div style="font-size:2.8rem;">🏅</div>
        <div style="font-size:0.78rem;font-weight:900;letter-spacing:0.12em;color:#B45309;">LEARN CHINESE ACADEMY</div>
        <h2 style="margin:6px 0;font-size:1.2rem;color:#7C2D12;">${tt().certTitle}</h2>
        <div style="font-size:1.55rem;font-weight:900;color:#C4126B;margin:10px 0;">${esc(studentName)}</div>
        <p style="font-size:0.84rem;font-weight:700;color:#5A467A;margin:0 0 10px;">${tt().certSub}</p>
        <div style="font-size:0.9rem;font-weight:900;color:#008A45;">${tt().certBest(best)} • ${tt().certPassed(passedN)}</div>
        <div style="font-size:0.76rem;font-weight:700;color:#8474A6;margin-top:6px;">📅 ${esc(dateStr)}</div>
        <div style="margin-top:12px;padding:8px;border-radius:12px;background:#DFF8EA;color:#006B35;font-size:0.84rem;font-weight:900;">${tt().certNext}</div>
      </div>
      <button id="h2e-cert-back" class="h2p-btn" style="width:100%;margin-top:10px;" type="button">${tt().eBackList}</button>
    `;
    $id('h2e-cert-back').addEventListener('click', renderExamMenu);
  }

  // ===== ĐĂNG KÝ VÀO HSK 2 PRACTICE HUB =====
  function initH2ExamReview() {
    injectStyles();
    let tries = 0;
    const t = setInterval(() => {
      tries += 1;
      if (window.HSK2_PRACTICE && window.HSK2_PRACTICE.registerExamModule) {
        clearInterval(t);
        window.HSK2_PRACTICE.registerExamModule({
          openReview10: openReview10Modal,
          openExam5: openExam5Modal
        });
        window.HSK2_PRACTICE.refreshHub();
      } else if (tries > 50) {
        clearInterval(t);
      }
    }, 150);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initH2ExamReview);
  else initH2ExamReview();
})();
