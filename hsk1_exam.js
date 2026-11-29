// ===== LEARN CHINESE HSK 1 - UPDATE 2.4 (OFFICIAL HSK 1 MOCK EXAM ENGINE & HSK 2 GATE) =====
(function () {
  const EXAM_STORAGE_KEY = 'hsk1_kids_exam_v1';
  const EXAM_DURATION_SEC = 35 * 60; // 35 phút chuẩn thi HSK 1
  const PASS_TOTAL = 150;            // >= 150/200
  const PASS_PART = 60;              // Nghe >= 60/100 và Đọc >= 60/100
  const REQUIRED_PASSES = 3;         // Đậu 3/5 đề để mở khóa HSK 2

  const EX_TEXT = {
    vi: {
      hubBtn: (p, total, unlocked) => unlocked
        ? `🎓 Thi Chứng Chỉ HSK 1 (🔓 Đã mở HSK 2)`
        : `🎓 Thi Thử Chứng Chỉ HSK 1 (${p}/${REQUIRED_PASSES} đề mở HSK 2)`,
      gateLockedTitle: '🔒 Cổng Lên Cấp Độ HSK 2',
      gateLockedSub: (p) => `Đậu ${REQUIRED_PASSES}/5 Đề Thi HSK 1 (≥150/200đ, Nghe & Đọc ≥60đ) để mở khóa HSK 2. Hiện tại: ${p}/${REQUIRED_PASSES} đề.`,
      gateOpenExamBtn: '🎓 Vào Phòng Thi HSK 1',
      gateUnlockedTitle: '🔓 CHÚC MỪNG! ĐÃ MỞ KHÓA HSK 2!',
      gateUnlockedSub: 'Bé đã vượt qua kỳ sát hạch chứng chỉ HSK 1 và sẵn sàng bước sang giáo trình HSK 2!',
      gateCertBtn: '🏅 Xem Chứng Nhận HSK 1',
      modalTitle: '🎓 Phòng Thi Chứng Chỉ HSK 1',
      lobbyRule: `Cấu trúc chuẩn thi thật: 40 câu (20 Nghe + 20 Đọc) • 200 điểm • 35 phút. Điều kiện mở khóa HSK 2: Đậu 3/5 đề (mỗi đề ≥ 150/200đ, không kỹ năng nào dưới 60/100đ).`,
      progressUnlocked: '🔓 ĐÃ MỞ KHÓA HSK 2 — Sẵn sàng lên cấp!',
      progressLocked: (p) => `Tiến độ mở khóa HSK 2: Đã đậu ${p} / ${REQUIRED_PASSES} đề`,
      lvlBase: '🌱 Chuẩn nền tảng',
      lvlReal: '🔥 Chuẩn thi thật',
      lvlFinal: '🏆 Sát hạch cuối',
      examMeta: '40 câu • 200 điểm • 35 phút',
      passedBadge: '✅ ĐÃ ĐẬU',
      failedBadge: '❌ CHƯA ĐẬU',
      notTaken: 'Chưa thi',
      scoreMini: (t, l, r) => `${t}/200 (Nghe ${l} • Đọc ${r})`,
      startExamBtn: 'Vào thi ▶️',
      retakeBtn: 'Thi lại 🔄',
      confirmExit: 'Bạn đang làm bài thi dở, thoát ra sẽ mất kết quả bài này. Vẫn thoát?',
      confirmSubmitUnanswered: (n) => `Còn ${n} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài ngay?`,
      confirmSubmitAll: 'Bạn đã làm đủ 40/40 câu. Nộp bài chấm điểm ngay?',
      btnQuit: '✕ Thoát',
      btnGrid: '📋 Bảng câu',
      btnSubmit: '📩 Nộp bài',
      btnPrev: '◀️ Trước',
      btnNext: 'Tiếp ▶️',
      secL1: '🎧 NGHE PHẦN I (Câu 1–5): Nghe & chọn Đúng / Sai',
      secL2: '🎧 NGHE PHẦN II (Câu 6–10): Nghe câu & chọn ý đúng',
      secL3: '🎧 NGHE PHẦN III (Câu 11–15): Nghe hội thoại 2 người',
      secL4: '🎧 NGHE PHẦN IV (Câu 16–20): Nghe đoạn nói & trả lời',
      secR1: '📖 ĐỌC PHẦN I (Câu 21–25): Đọc từ & chọn Đúng / Sai',
      secR2: '📖 ĐỌC PHẦN II (Câu 26–30): Đọc câu & chọn nghĩa khớp',
      secR3: '📖 ĐỌC PHẦN III (Câu 31–35): Chọn câu trả lời đối đáp đúng',
      secR4: '📖 ĐỌC PHẦN IV (Câu 36–40): Điền từ đúng vào chỗ trống',
      playAudioLeft: (n) => `🔊 Nghe băng (${n}/2 lượt)`,
      playAudioDone: '🔇 Đã hết 2 lượt nghe',
      speakingA: '👩 Người A đang nói...',
      speakingB: '👨 Người B đang nói...',
      speakingQ: '❓ Câu hỏi...',
      trueLabel: '✅ Đúng khớp (√)',
      falseLabel: '❌ Sai rồi (×)',
      readNoAudioNote: 'Phần Đọc hiểu không phát âm thanh (đúng quy chế thi HSK 1)',
      gridTitle: '📋 Bảng 40 Câu Hỏi (chạm để nhảy tới)',
      gridAnswered: 'Đã làm',
      gridUnanswered: 'Chưa làm',
      resPassTitle: '🎉 CHÚC MỪNG! ĐÃ ĐẬU ĐỀ THI HSK 1!',
      resFailTitle: '💪 CHƯA ĐẠT — CẦN ÔN TẬP THÊM!',
      resListenScore: '🎧 Nghe hiểu',
      resReadScore: '📖 Đọc hiểu',
      resPassReason: 'Đạt yêu cầu ≥ 150/200đ và cả 2 kỹ năng ≥ 60/100đ (+5 ⭐)!',
      resFailTotal: (t) => `Tổng điểm ${t}/200 chưa đạt mốc tối thiểu 150/200đ.`,
      resFailListen: (l) => `Điểm Nghe hiểu (${l}/100) chưa đạt tối thiểu 60/100đ.`,
      resFailRead: (r) => `Điểm Đọc hiểu (${r}/100) chưa đạt tối thiểu 60/100đ.`,
      diagListenBtn: '🎧 Ôn Nghe với Podcast ngay',
      diagTalkBtn: '🗣️ Luyện Giao Tiếp HSK 1',
      diagReadBtn: '🧩 Ôn Đọc trong 10 Bộ Đề 4 Kỹ Năng',
      revTabWrong: (n) => `❌ Câu sai (${n})`,
      revTabAll: '📋 Tất cả 40 câu',
      yourAns: 'Bạn chọn:',
      correctAns: 'Đáp án đúng:',
      noChoice: 'Chưa chọn',
      perfectNoWrong: '🌟 Tuyệt đối 200/200! Không sai một câu nào!',
      certTitle: 'CHỨNG NHẬN HOÀN THÀNH HSK 1',
      certSub: 'CHINESE PROFICIENCY LEVEL 1 CERTIFICATE',
      certAwardTo: 'Trao tặng cho học viên xuất sắc:',
      certDefaultName: 'Học viên HSK 1',
      certBody: (passed, avg) => `Đã xuất sắc vượt qua ${passed}/5 Đề Thi Chứng Chỉ HSK 1 chuẩn 40 câu với điểm trung bình ${avg}/200 và chính thức đủ điều kiện lên cấp độ HSK 2.`,
      certDate: (d) => `Ngày cấp: ${d}`,
      certStatus: '🔓 TRẠNG THÁI: ĐÃ MỞ KHÓA HSK 2',
      certScreenshotTip: '💡 Bố mẹ có thể chụp màn hình giấy chứng nhận này làm kỷ niệm cho bé!',
      parentOverrideLabel: '🔓 Mở khóa thủ công HSK 2 (bỏ qua điều kiện 3/5 đề)',
      loadingMsg: 'Đang tải dữ liệu đề thi HSK 1...'
    },
    en: {
      hubBtn: (p, total, unlocked) => unlocked
        ? `🎓 HSK 1 Official Mock Exam (🔓 HSK 2 Unlocked)`
        : `🎓 HSK 1 Mock Exam (${p}/${REQUIRED_PASSES} to unlock HSK 2)`,
      gateLockedTitle: '🔒 HSK 2 Level Gate',
      gateLockedSub: (p) => `Pass ${REQUIRED_PASSES}/5 HSK 1 Mock Exams (≥150/200, Listen & Read ≥60) to unlock HSK 2. Progress: ${p}/${REQUIRED_PASSES}.`,
      gateOpenExamBtn: '🎓 Enter HSK 1 Exam Hall',
      gateUnlockedTitle: '🔓 CONGRATS! HSK 2 UNLOCKED!',
      gateUnlockedSub: 'You have passed the HSK 1 proficiency exams and are ready for HSK 2!',
      gateCertBtn: '🏅 View HSK 1 Certificate',
      modalTitle: '🎓 HSK 1 Mock Exam Hall',
      lobbyRule: `Official format: 40 Qs (20 Listen + 20 Read) • 200 pts • 35 mins. Unlock HSK 2 by passing 3/5 exams (≥150/200 total, ≥60/100 each section).`,
      progressUnlocked: '🔓 HSK 2 UNLOCKED — Ready for the next level!',
      progressLocked: (p) => `HSK 2 Unlock Progress: Passed ${p} / ${REQUIRED_PASSES} exams`,
      lvlBase: '🌱 Foundation',
      lvlReal: '🔥 Official Standard',
      lvlFinal: '🏆 Final Assessment',
      examMeta: '40 Qs • 200 pts • 35 mins',
      passedBadge: '✅ PASSED',
      failedBadge: '❌ NOT PASSED',
      notTaken: 'Not taken',
      scoreMini: (t, l, r) => `${t}/200 (Listen ${l} • Read ${r})`,
      startExamBtn: 'Start ▶️',
      retakeBtn: 'Retake 🔄',
      confirmExit: 'Exit exam now? Your current progress in this exam will be lost.',
      confirmSubmitUnanswered: (n) => `You have ${n} unanswered questions. Submit anyway?`,
      confirmSubmitAll: 'All 40 questions answered. Submit exam for grading now?',
      btnQuit: '✕ Exit',
      btnGrid: '📋 Map',
      btnSubmit: '📩 Submit',
      btnPrev: '◀️ Prev',
      btnNext: 'Next ▶️',
      secL1: '🎧 LISTENING PART I (Q1–5): Listen & True / False',
      secL2: '🎧 LISTENING PART II (Q6–10): Listen & Match Meaning',
      secL3: '🎧 LISTENING PART III (Q11–15): Short Dialogue (A–B)',
      secL4: '🎧 LISTENING PART IV (Q16–20): Listen & Answer Question',
      secR1: '📖 READING PART I (Q21–25): Read & True / False',
      secR2: '📖 READING PART II (Q26–30): Read Sentence & Match',
      secR3: '📖 READING PART III (Q31–35): Match Q&A Response',
      secR4: '📖 READING PART IV (Q36–40): Fill in the Blank',
      playAudioLeft: (n) => `🔊 Play Audio (${n}/2 left)`,
      playAudioDone: '🔇 0 plays remaining',
      speakingA: '👩 Speaker A...',
      speakingB: '👨 Speaker B...',
      speakingQ: '❓ Question...',
      trueLabel: '✅ True (√)',
      falseLabel: '❌ False (×)',
      readNoAudioNote: 'No audio in Reading section (official HSK 1 exam rule)',
      gridTitle: '📋 Question Navigator (1–40)',
      gridAnswered: 'Answered',
      gridUnanswered: 'Unanswered',
      resPassTitle: '🎉 CONGRATULATIONS! EXAM PASSED!',
      resFailTitle: '💪 NOT PASSED — REVIEW & TRY AGAIN!',
      resListenScore: '🎧 Listening',
      resReadScore: '📖 Reading',
      resPassReason: 'Met ≥ 150/200 total and ≥ 60/100 in both skills (+5 ⭐)!',
      resFailTotal: (t) => `Total score ${t}/200 is below the required 150/200.`,
      resFailListen: (l) => `Listening (${l}/100) is below the minimum 60/100.`,
      resFailRead: (r) => `Reading (${r}/100) is below the minimum 60/100.`,
      diagListenBtn: '🎧 Review Listening via Podcast',
      diagTalkBtn: '🗣️ Practice Daily Conversations',
      diagReadBtn: '🧩 Practice Reading in 10 Review Sets',
      revTabWrong: (n) => `❌ Missed (${n})`,
      revTabAll: '📋 All 40 Questions',
      yourAns: 'Your answer:',
      correctAns: 'Correct:',
      noChoice: 'Skipped',
      perfectNoWrong: '🌟 Perfect 200/200! Not a single mistake!',
      certTitle: 'HSK 1 COMPLETION CERTIFICATE',
      certSub: 'CHINESE PROFICIENCY LEVEL 1',
      certAwardTo: 'Proudly awarded to:',
      certDefaultName: 'HSK 1 Student',
      certBody: (passed, avg) => `Successfully passed ${passed}/5 Official-Style HSK 1 Exams (40 questions each) with an average score of ${avg}/200, qualifying for Level HSK 2.`,
      certDate: (d) => `Issued on: ${d}`,
      certStatus: '🔓 STATUS: HSK 2 UNLOCKED',
      certScreenshotTip: '💡 Screenshot this certificate to save and share!',
      parentOverrideLabel: '🔓 Manually unlock HSK 2 (bypass 3/5 exams)',
      loadingMsg: 'Loading HSK 1 exam data...'
    }
  };

  let examStore = loadExamStore();
  let viewMode = 'lobby'; // 'lobby' | 'exam' | 'result' | 'cert'
  let activeExamId = 1;
  let examQuestions = [];
  let userAnswers = [];
  let audioPlaysUsed = [];
  let qIdx = 0;
  let timeLeftSec = EXAM_DURATION_SEC;
  let timerInterval = null;
  let audioToken = 0;
  let showGridOverlay = false;
  let revFilter = 'wrong'; // 'wrong' | 'all'
  let lastResult = null;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }
  function et() {
    return EX_TEXT[getLang()] || EX_TEXT.vi;
  }
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadExamStore() {
    try {
      const raw = localStorage.getItem(EXAM_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          results: p.results && typeof p.results === 'object' ? p.results : {},
          hsk2Unlocked: !!p.hsk2Unlocked,
          unlockedAt: p.unlockedAt || null,
          parentOverride: !!p.parentOverride
        };
      }
    } catch (e) {}
    return { results: {}, hsk2Unlocked: false, unlockedAt: null, parentOverride: false };
  }

  function saveExamStore() {
    localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(examStore));
    updateExamHubAndGateUI();
  }

  function getPassedExamsCount() {
    return Object.values(examStore.results).filter((r) => r && r.passed).length;
  }

  function isHsk2Unlocked() {
    return !!examStore.parentOverride || !!examStore.hsk2Unlocked || getPassedExamsCount() >= REQUIRED_PASSES;
  }

  function getAverageBestScore() {
    const passedList = Object.values(examStore.results).filter((r) => r && r.passed);
    if (!passedList.length) return 0;
    const sum = passedList.reduce((acc, r) => acc + (Number(r.total) || 0), 0);
    return Math.round(sum / passedList.length);
  }

  function getStudentProfileSafe() {
    try {
      const raw = localStorage.getItem('hsk1_kids_profile_v1');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  // ===== TẠO BỘ 40 CÂU HỎI CHUẨN CHO TỪNG ĐỀ (1..5) =====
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

  function getAllWords() {
    const out = [];
    if (typeof islandsData !== 'undefined' && Array.isArray(islandsData)) {
      islandsData.forEach((isl) => {
        (isl.words || []).forEach((w) => {
          out.push({
            id: w.id,
            hanzi: w.hanzi,
            pinyin: w.pinyin || '',
            vi: (w.meaning && w.meaning.vi) || '',
            en: (w.meaning && w.meaning.en) || (w.meaning && w.meaning.vi) || '',
            icon: w.icon || '🌟'
          });
        });
      });
    }
    return out;
  }

  function getAllSentences() {
    if (!Array.isArray(window.HSK1_SENTENCES)) return [];
    return window.HSK1_SENTENCES.map((s) => ({
      id: s.id,
      hanzi: s.hanzi,
      pinyin: s.pinyin || '',
      vi: s.vi || '',
      en: s.en || s.vi || '',
      icon: s.icon || '💬'
    }));
  }

  function buildExam40(examId) {
    const bank = Array.isArray(window.HSK1_EXAM_BANK) ? window.HSK1_EXAM_BANK : [];
    const curBank = bank.find((b) => b.id === examId);
    const allWords = getAllWords();
    const allSents = getAllSentences();
    if (!curBank || allWords.length < 100 || allSents.length < 50) return [];

    const idx = examId - 1;
    const rnd = mulberry32(31000 + examId * 4999);
    const wordsShuf = seededShuffle(allWords, 912345);
    const sentsShuf = seededShuffle(allSents, 954321);

    // Chia không trùng cho 5 đề: mỗi đề 20 từ riêng + 10 câu riêng
    const wSlice = wordsShuf.slice(idx * 20, idx * 20 + 20);
    const sSlice = sentsShuf.slice(idx * 10, idx * 10 + 10);

    const qs = [];

    // 1) NGHE PHẦN I (Câu 1-5): Nghe từ + nhìn hình/nghĩa -> Đúng / Sai
    for (let i = 0; i < 5; i++) {
      const w = wSlice[i];
      const isMatch = (i + examId) % 2 === 0;
      const shown = isMatch ? w : wSlice[10 + i];
      qs.push({
        num: qs.length + 1,
        part: 'L',
        sec: 'L1',
        audioLines: [{ text: w.hanzi, speaker: 'A' }],
        shown,
        correctIdx: isMatch ? 0 : 1, // 0 = True, 1 = False
        transcript: `${w.hanzi} (${w.pinyin})`,
        meaningVi: w.vi,
        meaningEn: w.en
      });
    }

    // 2) NGHE PHẦN II (Câu 6-10): Nghe câu ngắn -> chọn 1 trong 3 nghĩa/hình (A, B, C)
    for (let i = 0; i < 5; i++) {
      const s = sSlice[i];
      const dist = seededShuffle(allSents.filter((x) => x.id !== s.id), Math.floor(rnd() * 99999)).slice(0, 2);
      const opts = seededShuffle([s, ...dist], Math.floor(rnd() * 99999));
      qs.push({
        num: qs.length + 1,
        part: 'L',
        sec: 'L2',
        audioLines: [{ text: s.hanzi, speaker: 'A' }],
        opts: opts.map((o) => ({ icon: o.icon, vi: o.vi, en: o.en })),
        correctIdx: opts.findIndex((o) => o.id === s.id),
        transcript: `${s.hanzi} (${s.pinyin})`,
        meaningVi: s.vi,
        meaningEn: s.en
      });
    }

    // 3) NGHE PHẦN III (Câu 11-15): Nghe hội thoại 2 người A-B
    curBank.l3.forEach((d) => {
      qs.push({
        num: qs.length + 1,
        part: 'L',
        sec: 'L3',
        audioLines: [
          { text: d.a, speaker: 'A' },
          { text: d.b, speaker: 'B' }
        ],
        opts: d.opts,
        correctIdx: d.ans,
        transcript: `A: ${d.a} | B: ${d.b}`,
        meaningVi: d.opts[d.ans].vi,
        meaningEn: d.opts[d.ans].en
      });
    });

    // 4) NGHE PHẦN IV (Câu 16-20): Nghe đoạn nói + câu hỏi ngắn -> chọn A, B, C
    curBank.l4.forEach((d) => {
      qs.push({
        num: qs.length + 1,
        part: 'L',
        sec: 'L4',
        audioLines: [
          { text: d.speak, speaker: 'A' },
          { text: d.q, speaker: 'Q' }
        ],
        opts: d.opts,
        correctIdx: d.ans,
        transcript: `${d.speak} ❓ ${d.q}`,
        meaningVi: `${d.opts[d.ans].zh} (${d.opts[d.ans].vi})`,
        meaningEn: `${d.opts[d.ans].zh} (${d.opts[d.ans].en})`
      });
    });

    // 5) ĐỌC PHẦN I (Câu 21-25): Đọc từ + hình/nghĩa -> Đúng / Sai
    for (let i = 0; i < 5; i++) {
      const w = wSlice[5 + i];
      const isMatch = (i + examId) % 2 === 1;
      const shown = isMatch ? w : wSlice[15 + i];
      qs.push({
        num: qs.length + 1,
        part: 'R',
        sec: 'R1',
        word: w,
        shown,
        correctIdx: isMatch ? 0 : 1,
        transcript: `${w.hanzi} (${w.pinyin})`,
        meaningVi: w.vi,
        meaningEn: w.en
      });
    }

    // 6) ĐỌC PHẦN II (Câu 26-30): Đọc câu ngắn -> chọn nghĩa khớp A, B, C
    for (let i = 0; i < 5; i++) {
      const s = sSlice[5 + i];
      const dist = seededShuffle(allSents.filter((x) => x.id !== s.id), Math.floor(rnd() * 99999)).slice(0, 2);
      const opts = seededShuffle([s, ...dist], Math.floor(rnd() * 99999));
      qs.push({
        num: qs.length + 1,
        part: 'R',
        sec: 'R2',
        sent: s,
        opts: opts.map((o) => ({ icon: o.icon, vi: o.vi, en: o.en })),
        correctIdx: opts.findIndex((o) => o.id === s.id),
        transcript: `${s.hanzi} (${s.pinyin})`,
        meaningVi: s.vi,
        meaningEn: s.en
      });
    }

    // 7) ĐỌC PHẦN III (Câu 31-35): Ghép câu hỏi & câu trả lời đối đáp
    curBank.r3.forEach((d) => {
      qs.push({
        num: qs.length + 1,
        part: 'R',
        sec: 'R3',
        qText: d.q,
        qPy: d.py,
        opts: d.opts,
        correctIdx: d.ans,
        transcript: `${d.q} → ${d.opts[d.ans].zh}`,
        meaningVi: d.opts[d.ans].vi,
        meaningEn: d.opts[d.ans].en
      });
    });

    // 8) ĐỌC PHẦN IV (Câu 36-40): Điền từ vào chỗ trống
    curBank.r4.forEach((d) => {
      qs.push({
        num: qs.length + 1,
        part: 'R',
        sec: 'R4',
        sent: d.sent,
        py: d.py,
        opts: d.opts,
        correctIdx: d.ans,
        transcript: d.sent.replace('____', d.opts[d.ans].zh),
        meaningVi: d.vi,
        meaningEn: d.en
      });
    });

    return qs;
  }

  // ===== ÂM THANH 2 GIỌNG CHO NGHE HIỂU =====
  function stopExamAudio() {
    audioToken += 1;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function speakChain(lines, statusEl, onDone) {
    stopExamAudio();
    const myTok = audioToken;
    if (!('speechSynthesis' in window) || !lines || !lines.length) {
      if (onDone) onDone();
      return;
    }

    let idx = 0;
    function nextLine() {
      if (myTok !== audioToken) return;
      if (idx >= lines.length) {
        if (statusEl) statusEl.textContent = '';
        if (onDone) onDone();
        return;
      }
      const line = lines[idx];
      if (statusEl) {
        if (line.speaker === 'A') statusEl.textContent = lines.length > 1 ? et().speakingA : '🔊 ...';
        else if (line.speaker === 'B') statusEl.textContent = et().speakingB;
        else statusEl.textContent = et().speakingQ;
      }

      setTimeout(() => {
        if (myTok !== audioToken) return;
        const u = new SpeechSynthesisUtterance(line.text);
        u.lang = 'zh-CN';
        u.rate = 0.84;
        // Tạo 2 sắc thái giọng khác nhau cho hội thoại A - B
        u.pitch = line.speaker === 'B' ? 0.82 : (line.speaker === 'Q' ? 1.05 : 1.15);

        let settled = false;
        let wd = null;
        const fin = () => {
          if (settled) return;
          settled = true;
          if (wd) clearTimeout(wd);
          idx += 1;
          setTimeout(nextLine, 360);
        };
        u.onend = fin;
        u.onerror = fin;
        wd = setTimeout(fin, Math.max(3500, line.text.length * 420 + 1800));
        window.speechSynthesis.speak(u);
      }, 70);
    }
    nextLine();
  }

  function replaySimpleZh(text) {
    stopExamAudio();
    if (!text || !('speechSynthesis' in window)) return;
    const clean = text.replace(/\(.*?\)/g, '').replace(/[A-B]:/g, '').replace(/[|❓→]/g, '，');
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'zh-CN';
    u.rate = 0.84;
    window.speechSynthesis.speak(u);
  }

  // ===== ĐỒNG HỒ 35 PHÚT =====
  function stopExamTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function startExamTimer() {
    stopExamTimer();
    timerInterval = setInterval(() => {
      timeLeftSec -= 1;
      const el = $id('ex-timer');
      if (el) {
        el.textContent = `⏱️ ${formatMMSS(timeLeftSec)}`;
        el.classList.toggle('urgent', timeLeftSec <= 300);
      }
      if (timeLeftSec <= 0) {
        stopExamTimer();
        gradeAndShowResult();
      }
    }, 1000);
  }

  // ===== CHÈN CSS =====
  function injectExamStyles() {
    if ($id('update-2-4-exam-styles')) return;
    const style = document.createElement('style');
    style.id = 'update-2-4-exam-styles';
    style.textContent = `
      /* Đồng bộ Thanh Menu Đáy (ui_nav.js) */
      #view-map.nav-tab-lessons #exam-hub-bar,
      #view-map.nav-tab-games #exam-hub-bar,
      #view-map.nav-tab-dict #exam-hub-bar {
        display: none !important;
      }
      #view-map.nav-tab-practice #exam-hub-bar {
        display: block !important;
        margin: 0 0 14px !important;
      }
      #view-map.nav-tab-practice #exam-hub-bar button {
        padding: 18px 16px !important;
        font-size: 0.98rem !important;
        border-radius: 20px !important;
      }

      /* Thẻ Cổng HSK 2 chỉ hiện ở cuối tab Bài học */
      #view-map.nav-tab-practice #hsk2-gate-card,
      #view-map.nav-tab-games #hsk2-gate-card,
      #view-map.nav-tab-dict #hsk2-gate-card {
        display: none !important;
      }

      .exam-hub-bar { margin: -8px 0 18px; }
      .exam-hub-btn {
        width: 100%;
        border: 2.5px solid #FFD166;
        border-radius: 16px;
        padding: 13px 14px;
        background: linear-gradient(135deg, #D90429, #9B5DE5);
        color: #FFFFFF;
        font-size: 0.92rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 5px 18px rgba(217, 4, 41, 0.35);
      }
      .exam-hub-btn:active { transform: scale(0.97); }

      .hsk2-gate-card {
        margin: 18px 0 6px;
        padding: 16px 14px;
        border-radius: 22px;
        background: linear-gradient(145deg, rgba(45, 17, 89, 0.96), rgba(20, 7, 44, 0.98));
        border: 2.5px solid #FFD166;
        text-align: center;
        color: #FFFFFF;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
      }
      .hsk2-gate-card.unlocked {
        border-color: #00E676;
        background: linear-gradient(145deg, rgba(0, 120, 72, 0.92), rgba(20, 24, 68, 0.96));
      }
      .hsk2-gate-title { font-size: 1.05rem; font-weight: 900; color: #FFD166; margin-bottom: 5px; }
      .hsk2-gate-card.unlocked .hsk2-gate-title { color: #00E676; }
      .hsk2-gate-sub { font-size: 0.82rem; font-weight: 700; color: #E2D5FF; line-height: 1.4; margin-bottom: 11px; }
      .hsk2-gate-btn {
        border: none;
        border-radius: 14px;
        padding: 11px 18px;
        background: linear-gradient(135deg, #FFD166, #FF9F1C);
        color: #2B1200;
        font-size: 0.9rem;
        font-weight: 900;
        cursor: pointer;
      }

      /* Modal Phòng Thi */
      .ex-modal { z-index: 70; }
      .ex-box {
        max-width: 530px;
        max-height: 92vh;
        display: flex;
        flex-direction: column;
      }
      .ex-vpill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #D90429;
        background: #FFE5EA;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .ex-rule-box {
        background: #FFF7E0;
        border: 1.5px solid #FFE08A;
        color: #7C3E00;
        font-size: 0.78rem;
        font-weight: 800;
        padding: 9px 11px;
        border-radius: 13px;
        line-height: 1.4;
        margin-bottom: 10px;
      }
      .ex-unlock-banner {
        background: linear-gradient(135deg, #F4EBFF, #E0F7FF);
        border: 2px solid #9B5DE5;
        border-radius: 14px;
        padding: 10px 12px;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .ex-unlock-banner.done {
        background: linear-gradient(135deg, #E2F8EB, #D6F5FF);
        border-color: #00C853;
      }
      .ex-unlock-txt { font-size: 0.84rem; font-weight: 900; color: #1E1038; }
      .ex-cert-mini-btn {
        border: none;
        background: linear-gradient(135deg, #FFB703, #FB8500);
        color: #2B1200;
        font-size: 0.78rem;
        font-weight: 900;
        padding: 7px 10px;
        border-radius: 10px;
        cursor: pointer;
        white-space: nowrap;
      }

      .ex-list { overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }
      .ex-card {
        width: 100%;
        border: 2px solid #E3D2FA;
        background: #FAF7FF;
        border-radius: 16px;
        padding: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        text-align: left;
        cursor: pointer;
      }
      .ex-card.passed { border-color: #00C853; background: #F0FFF6; }
      .ex-card-left { min-width: 0; flex: 1; }
      .ex-lvl-pill {
        display: inline-block;
        font-size: 0.68rem;
        font-weight: 900;
        padding: 2px 8px;
        border-radius: 999px;
        margin-bottom: 4px;
      }
      .ex-lvl-base { background: #E2F8EB; color: #008A45; }
      .ex-lvl-real { background: #FFF2DC; color: #B45309; }
      .ex-lvl-final { background: #FFE6F2; color: #C4126B; }
      .ex-card-title { font-size: 0.94rem; font-weight: 900; color: #1E1038; }
      .ex-card-meta { font-size: 0.76rem; font-weight: 700; color: #5A467A; margin-top: 2px; }
      .ex-card-right { display: flex; flex-direction: column; align-items: flex-end; gap: 5px; flex-shrink: 0; }
      .ex-status-tag { font-size: 0.72rem; font-weight: 900; padding: 2px 8px; border-radius: 999px; background: #EFE4FF; color: #7B2CBF; }
      .ex-card.passed .ex-status-tag { background: #D8F8E5; color: #008A45; }
      .ex-go-btn {
        background: linear-gradient(135deg, #D90429, #9B5DE5);
        color: #FFFFFF;
        font-size: 0.78rem;
        font-weight: 900;
        padding: 6px 11px;
        border-radius: 10px;
      }

      /* Giao diện Đang Thi */
      .ex-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        background: #1E1038;
        color: #FFFFFF;
        border-radius: 14px;
        padding: 8px 10px;
        margin-bottom: 9px;
      }
      .ex-timer { font-size: 0.95rem; font-weight: 900; color: #00F0FF; }
      .ex-timer.urgent { color: #FF4D6D; }
      .ex-top-btn {
        border: 1px solid rgba(255,255,255,0.25);
        background: rgba(255,255,255,0.12);
        color: #FFFFFF;
        font-size: 0.76rem;
        font-weight: 800;
        padding: 6px 9px;
        border-radius: 9px;
        cursor: pointer;
      }
      .ex-top-btn.submit {
        border: none;
        background: linear-gradient(135deg, #00C853, #00B4D8);
      }
      .ex-sec-banner {
        font-size: 0.78rem;
        font-weight: 900;
        color: #FFFFFF;
        background: linear-gradient(135deg, #7B2CBF, #0077B6);
        padding: 6px 10px;
        border-radius: 10px;
        text-align: center;
        margin-bottom: 9px;
      }
      .ex-sec-banner.reading { background: linear-gradient(135deg, #FB8500, #D90429); }

      .ex-q-scroll { overflow-y: auto; flex: 1; padding-right: 2px; }
      .ex-q-card {
        background: linear-gradient(160deg, #FFFFFF, #F6F0FF);
        border: 2.5px solid #9B5DE5;
        border-radius: 18px;
        padding: 16px 12px;
        text-align: center;
        margin-bottom: 11px;
      }
      .ex-q-num { font-size: 0.78rem; font-weight: 900; color: #7B2CBF; margin-bottom: 6px; }
      .ex-audio-btn {
        border: none;
        background: linear-gradient(135deg, #00B4D8, #0077B6);
        color: #FFFFFF;
        font-size: 0.94rem;
        font-weight: 900;
        padding: 11px 18px;
        border-radius: 999px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 180, 216, 0.35);
      }
      .ex-audio-btn:disabled { background: #C8BED9; color: #6B5A8E; box-shadow: none; cursor: not-allowed; }
      .ex-audio-status { font-size: 0.82rem; font-weight: 900; color: #C4126B; min-height: 20px; margin-top: 6px; }
      .ex-read-note { font-size: 0.72rem; font-weight: 700; color: #8474A6; margin-top: 6px; }

      .ex-opts { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
      .ex-opts.tf-grid { display: grid; grid-template-columns: 1fr 1fr; }
      .ex-opt-btn {
        border: 2px solid #DFCEF7;
        background: #FFFFFF;
        color: #1E1038;
        border-radius: 14px;
        padding: 12px 11px;
        text-align: left;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 800;
      }
      .ex-opts.tf-grid .ex-opt-btn { justify-content: center; text-align: center; padding: 15px 8px; font-size: 0.96rem; }
      .ex-opt-btn.selected {
        border: 2.5px solid #FF2E93;
        background: #FFF0F7;
        box-shadow: 0 3px 12px rgba(255, 46, 147, 0.2);
      }
      .ex-opt-letter {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: #EFE4FF;
        color: #7B2CBF;
        font-size: 0.84rem;
        font-weight: 900;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .ex-opt-btn.selected .ex-opt-letter { background: #FF2E93; color: #FFFFFF; }

      .ex-nav-footer {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        padding-top: 6px;
        border-top: 1.5px solid #EFE4FF;
      }
      .ex-nav-btn {
        border: 2px solid #D8C5F5;
        background: #F7F2FF;
        color: #1E1038;
        font-size: 0.88rem;
        font-weight: 900;
        padding: 11px;
        border-radius: 13px;
        cursor: pointer;
      }
      .ex-nav-btn.primary {
        border: none;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
      }
      .ex-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }

      /* Bảng nhảy nhanh 40 câu */
      .ex-grid-panel {
        background: #FAF7FF;
        border: 2px solid #9B5DE5;
        border-radius: 16px;
        padding: 10px;
        margin-bottom: 10px;
      }
      .ex-grid-cells {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        gap: 5px;
        margin-top: 8px;
      }
      .ex-cell {
        border: 1.5px solid #DFCEF7;
        background: #FFFFFF;
        color: #5A467A;
        font-size: 0.76rem;
        font-weight: 900;
        padding: 7px 0;
        border-radius: 8px;
        cursor: pointer;
      }
      .ex-cell.answered { background: #E2F8EB; border-color: #00C853; color: #008A45; }
      .ex-cell.current { border: 2px solid #FF2E93; background: #FFF0F7; color: #C4126B; }

      /* Báo cáo điểm & Chẩn đoán */
      .ex-res-scroll { overflow-y: auto; flex: 1; text-align: center; }
      .ex-big-score { font-size: 2.35rem; font-weight: 900; color: #1E1038; margin: 2px 0; }
      .ex-part-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0; }
      .ex-part-box { background: #FAF7FF; border: 2px solid #DFCEF7; border-radius: 14px; padding: 10px; }
      .ex-part-box.ok { border-color: #00C853; background: #F0FFF6; }
      .ex-part-box.low { border-color: #FF4D6D; background: #FFF2F5; }
      .ex-reason-box {
        font-size: 0.82rem;
        font-weight: 800;
        padding: 9px 11px;
        border-radius: 12px;
        margin-bottom: 10px;
        line-height: 1.4;
      }
      .ex-reason-box.pass { background: #E2F8EB; color: #007A3D; }
      .ex-reason-box.fail { background: #FFE6EC; color: #B81437; }
      .ex-diag-btns { display: flex; flex-direction: column; gap: 7px; margin-bottom: 12px; }
      .ex-diag-btn {
        border: none;
        border-radius: 12px;
        padding: 11px;
        background: linear-gradient(135deg, #00B4D8, #7B2CBF);
        color: #FFFFFF;
        font-size: 0.86rem;
        font-weight: 900;
        cursor: pointer;
      }
      .ex-rev-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }
      .ex-rev-tab {
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #5A467A;
        font-size: 0.8rem;
        font-weight: 800;
        padding: 8px;
        border-radius: 10px;
        cursor: pointer;
      }
      .ex-rev-tab.active { background: #1E1038; border-color: #1E1038; color: #FFFFFF; }
      .ex-rev-item {
        text-align: left;
        background: #FAF7FF;
        border: 1.5px solid #E3D2FA;
        border-radius: 12px;
        padding: 9px 10px;
        margin-bottom: 7px;
      }
      .ex-rev-item.wrong { border-color: #FF4D6D; background: #FFF4F6; }
      .ex-rev-item.ok { border-color: #00C853; background: #F2FFF7; }

      /* Giấy Chứng Nhận HSK 1 */
      .ex-cert-card {
        background: linear-gradient(155deg, #FFFDF5, #FFF3CC);
        border: 5px double #D97706;
        border-radius: 22px;
        padding: 20px 16px;
        text-align: center;
        color: #2B1200;
        margin-bottom: 12px;
        box-shadow: 0 10px 26px rgba(217, 119, 6, 0.25);
      }
      .ex-cert-seal { font-size: 3.4rem; margin-bottom: 4px; }
      .ex-cert-h1 { font-size: 1.2rem; font-weight: 900; color: #B45309; letter-spacing: 0.04em; margin: 0; }
      .ex-cert-sub { font-size: 0.72rem; font-weight: 800; color: #92400E; margin: 3px 0 12px; }
      .ex-cert-name {
        font-size: 1.65rem;
        font-weight: 900;
        color: #C4126B;
        margin: 6px 0 10px;
        padding-bottom: 6px;
        border-bottom: 2px dashed #F59E0B;
      }
      .ex-cert-body { font-size: 0.86rem; font-weight: 700; color: #4A2500; line-height: 1.48; margin: 0 0 12px; }
      .ex-cert-status {
        display: inline-block;
        background: linear-gradient(135deg, #00C853, #00897B);
        color: #FFFFFF;
        font-size: 0.8rem;
        font-weight: 900;
        padding: 6px 14px;
        border-radius: 999px;
        margin-bottom: 8px;
      }
      .ex-cert-date { font-size: 0.78rem; font-weight: 800; color: #92400E; }
    `;
    document.head.appendChild(style);
  }

  // ===== NÚT MỞ PHÒNG THI + CỔNG HSK 2 =====
  function ensureExamHubAndGateUI() {
    const islandList = $id('island-list');
    if (!islandList || !islandList.parentNode) return false;

    if (!$id('exam-hub-bar')) {
      const bar = document.createElement('div');
      bar.id = 'exam-hub-bar';
      bar.className = 'exam-hub-bar';
      bar.innerHTML = `<button id="btn-open-hsk1-exam" class="exam-hub-btn" type="button"></button>`;
      islandList.parentNode.insertBefore(bar, islandList);
      $id('btn-open-hsk1-exam').addEventListener('click', () => openExamModal('lobby'));
    }

    if (!$id('hsk2-gate-card')) {
      const gate = document.createElement('div');
      gate.id = 'hsk2-gate-card';
      gate.className = 'hsk2-gate-card';
      islandList.parentNode.insertBefore(gate, islandList.nextSibling);
    }

    updateExamHubAndGateUI();
    return true;
  }

  function updateExamHubAndGateUI() {
    const passed = getPassedExamsCount();
    const unlocked = isHsk2Unlocked();

    const hubBtn = $id('btn-open-hsk1-exam');
    if (hubBtn) hubBtn.textContent = et().hubBtn(passed, 5, unlocked);

    const gate = $id('hsk2-gate-card');
    if (gate) {
      gate.classList.toggle('unlocked', unlocked);
      gate.innerHTML = unlocked
        ? `
          <div class="hsk2-gate-title">${et().gateUnlockedTitle}</div>
          <div class="hsk2-gate-sub">${et().gateUnlockedSub}</div>
          <button id="btn-gate-cert" class="hsk2-gate-btn" type="button">${et().gateCertBtn}</button>
        `
        : `
          <div class="hsk2-gate-title">${et().gateLockedTitle}</div>
          <div class="hsk2-gate-sub">${et().gateLockedSub(passed)}</div>
          <button id="btn-gate-exam" class="hsk2-gate-btn" type="button">${et().gateOpenExamBtn}</button>
        `;

      const certBtn = $id('btn-gate-cert');
      if (certBtn) certBtn.addEventListener('click', () => openExamModal('cert'));
      const exBtn = $id('btn-gate-exam');
      if (exBtn) exBtn.addEventListener('click', () => openExamModal('lobby'));
    }
  }

  // ===== CÔNG TẮC MỞ KHÓA THỦ CÔNG HSK 2 TRONG GÓC BỐ MẸ =====
  function ensureParentHsk2Override() {
    const parentControls = $id('parent-controls');
    if (!parentControls || $id('ex-parent-override-row')) return;

    const row = document.createElement('label');
    row.id = 'ex-parent-override-row';
    row.className = 'ppro-switch-row';
    row.style.marginBottom = '10px';
    row.innerHTML = `
      <span id="ex-parent-override-lbl">${et().parentOverrideLabel}</span>
      <input id="ex-parent-override-chk" type="checkbox" ${examStore.parentOverride ? 'checked' : ''} />
    `;
    const ppro = $id('ppro-panel');
    if (ppro && ppro.parentNode === parentControls) {
      parentControls.insertBefore(row, ppro.nextSibling);
    } else {
      parentControls.appendChild(row);
    }
    $id('ex-parent-override-chk').addEventListener('change', (e) => {
      examStore.parentOverride = !!e.target.checked;
      if (examStore.parentOverride && !examStore.unlockedAt) examStore.unlockedAt = Date.now();
      saveExamStore();
    });
  }

  // ===== MODAL PHÒNG THI =====
  function ensureExamModal() {
    if ($id('modal-hsk1-exam')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-hsk1-exam';
    modal.className = 'modal ex-modal hidden';
    modal.innerHTML = `
      <div class="modal-content ex-box">
        <div class="modal-header">
          <h2 id="ex-modal-title"></h2>
          <button id="btn-close-ex" class="close-btn" type="button">✕</button>
        </div>
        <div id="ex-body" style="display:flex;flex-direction:column;flex:1;min-height:0;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-ex').addEventListener('click', () => {
      if (viewMode === 'exam' && !confirm(et().confirmExit)) return;
      stopExamTimer();
      stopExamAudio();
      $id('modal-hsk1-exam').classList.add('hidden');
    });
  }

  function openExamModal(mode = 'lobby') {
    ensureExamModal();
    viewMode = mode;
    $id('modal-hsk1-exam').classList.remove('hidden');
    renderExamModal();
  }

  function renderExamModal() {
    $id('ex-modal-title').innerHTML = `${et().modalTitle}<span class="ex-vpill">v2.4</span>`;
    if (viewMode === 'lobby') renderLobby();
    else if (viewMode === 'exam') renderActiveExam();
    else if (viewMode === 'result') renderResult();
    else renderCertificate();
  }

  // ===== 1. SẢNH CHỌN 5 BỘ ĐỀ THI =====
  function renderLobby() {
    stopExamTimer();
    stopExamAudio();
    const body = $id('ex-body');
    const bank = Array.isArray(window.HSK1_EXAM_BANK) ? window.HSK1_EXAM_BANK : [];
    if (!bank.length || getAllWords().length < 100) {
      body.innerHTML = `<p style="text-align:center;color:#5A467A;font-weight:800;">${et().loadingMsg}</p>`;
      return;
    }

    const passed = getPassedExamsCount();
    const unlocked = isHsk2Unlocked();
    const lang = getLang();

    body.innerHTML = `
      <div class="ex-rule-box">${et().lobbyRule}</div>
      <div class="ex-unlock-banner${unlocked ? ' done' : ''}">
        <span class="ex-unlock-txt">${unlocked ? et().progressUnlocked : et().progressLocked(passed)}</span>
        ${unlocked ? `<button id="ex-btn-view-cert" class="ex-cert-mini-btn" type="button">${et().gateCertBtn}</button>` : ''}
      </div>
      <div id="ex-list" class="ex-list"></div>
    `;

    const certBtn = $id('ex-btn-view-cert');
    if (certBtn) certBtn.addEventListener('click', () => { viewMode = 'cert'; renderExamModal(); });

    const listEl = $id('ex-list');
    bank.forEach((b) => {
      const rec = examStore.results[b.id];
      const isPass = !!(rec && rec.passed);
      const lvlCls = b.level === 'base' ? 'ex-lvl-base' : (b.level === 'real' ? 'ex-lvl-real' : 'ex-lvl-final');
      const lvlTxt = b.level === 'base' ? et().lvlBase : (b.level === 'real' ? et().lvlReal : et().lvlFinal);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'ex-card' + (isPass ? ' passed' : '');
      card.innerHTML = `
        <div class="ex-card-left">
          <span class="ex-lvl-pill ${lvlCls}">${lvlTxt}</span>
          <div class="ex-card-title">${esc(b.title[lang] || b.title.vi)}</div>
          <div class="ex-card-meta">${rec ? et().scoreMini(rec.total, rec.listen, rec.read) : et().examMeta}</div>
        </div>
        <div class="ex-card-right">
          <span class="ex-status-tag">${rec ? (isPass ? et().passedBadge : et().failedBadge) : et().notTaken}</span>
          <span class="ex-go-btn">${rec ? et().retakeBtn : et().startExamBtn}</span>
        </div>
      `;
      card.addEventListener('click', () => startExam(b.id));
      listEl.appendChild(card);
    });
  }

  // ===== 2. BẮT ĐẦU & LÀM BÀI THI 40 CÂU / 35 PHÚT =====
  function startExam(examId) {
    stopExamTimer();
    stopExamAudio();
    activeExamId = examId;
    examQuestions = buildExam40(examId);
    if (examQuestions.length < 40) return;

    userAnswers = new Array(examQuestions.length).fill(null);
    audioPlaysUsed = new Array(examQuestions.length).fill(0);
    qIdx = 0;
    timeLeftSec = EXAM_DURATION_SEC;
    showGridOverlay = false;
    viewMode = 'exam';

    renderActiveExam();
    startExamTimer();
  }

  function getSecTitle(sec) {
    const map = { L1: et().secL1, L2: et().secL2, L3: et().secL3, L4: et().secL4, R1: et().secR1, R2: et().secR2, R3: et().secR3, R4: et().secR4 };
    return map[sec] || '';
  }

  function renderActiveExam() {
    stopExamAudio();
    const q = examQuestions[qIdx];
    if (!q) return;

    const lang = getLang();
    const total = examQuestions.length;
    const isReading = q.part === 'R';
    const playsLeft = Math.max(0, 2 - audioPlaysUsed[qIdx]);

    const body = $id('ex-body');
    body.innerHTML = `
      <div class="ex-topbar">
        <button id="ex-btn-quit" class="ex-top-btn" type="button">${et().btnQuit}</button>
        <span id="ex-timer" class="ex-timer${timeLeftSec <= 300 ? ' urgent' : ''}">⏱️ ${formatMMSS(timeLeftSec)}</span>
        <div style="display:flex;gap:5px;">
          <button id="ex-btn-grid" class="ex-top-btn" type="button">${et().btnGrid}</button>
          <button id="ex-btn-submit" class="ex-top-btn submit" type="button">${et().btnSubmit}</button>
        </div>
      </div>

      <div id="ex-grid-wrap" class="ex-grid-panel${showGridOverlay ? '' : ' hidden'}"></div>

      <div class="ex-sec-banner${isReading ? ' reading' : ''}">${getSecTitle(q.sec)}</div>

      <div class="ex-q-scroll">
        <div id="ex-q-card" class="ex-q-card"></div>
        <div id="ex-opts" class="ex-opts"></div>
      </div>

      <div class="ex-nav-footer">
        <button id="ex-btn-prev" class="ex-nav-btn" type="button" ${qIdx <= 0 ? 'disabled' : ''}>${et().btnPrev}</button>
        <button id="ex-btn-next" class="ex-nav-btn primary" type="button">
          ${qIdx === total - 1 ? et().btnSubmit : et().btnNext}
        </button>
      </div>
    `;

    // Render Bảng nhảy 40 câu nếu đang mở
    if (showGridOverlay) renderQuestionGrid();

    // Render nội dung câu hỏi
    const card = $id('ex-q-card');
    const optsEl = $id('ex-opts');

    if (q.part === 'L') {
      const showCardExtra = q.sec === 'L1'
        ? `<div style="font-size:3.2rem;margin:10px 0 4px;">${esc(q.shown.icon)}</div>
           <div style="font-size:1.12rem;font-weight:900;color:#1E1038;">${esc(lang === 'en' ? q.shown.en : q.shown.vi)}</div>`
        : '';
      card.innerHTML = `
        <div class="ex-q-num">Câu ${q.num} / ${total} (5 điểm)</div>
        <button id="ex-play-audio" class="ex-audio-btn" type="button" ${playsLeft <= 0 ? 'disabled' : ''}>
          ${playsLeft > 0 ? et().playAudioLeft(playsLeft) : et().playAudioDone}
        </button>
        <div id="ex-audio-status" class="ex-audio-status"></div>
        ${showCardExtra}
      `;

      const audioBtn = $id('ex-play-audio');
      audioBtn.addEventListener('click', () => {
        const left = 2 - audioPlaysUsed[qIdx];
        if (left <= 0) return;
        audioPlaysUsed[qIdx] += 1;
        const afterLeft = 2 - audioPlaysUsed[qIdx];
        audioBtn.textContent = afterLeft > 0 ? et().playAudioLeft(afterLeft) : et().playAudioDone;
        if (afterLeft <= 0) audioBtn.disabled = true;
        speakChain(q.audioLines, $id('ex-audio-status'));
      });
    } else if (q.sec === 'R1') {
      card.innerHTML = `
        <div class="ex-q-num">Câu ${q.num} / ${total} (5 điểm)</div>
        <div style="font-size:2.3rem;font-weight:900;color:#1E1038;">${esc(q.word.hanzi)}</div>
        <div class="dt-py" style="font-size:1rem;font-weight:800;margin-bottom:8px;">${esc(q.word.pinyin)}</div>
        <div style="font-size:2.9rem;margin:4px 0;">${esc(q.shown.icon)}</div>
        <div style="font-size:1.05rem;font-weight:900;color:#463269;">${esc(lang === 'en' ? q.shown.en : q.shown.vi)}</div>
        <div class="ex-read-note">${et().readNoAudioNote}</div>
      `;
    } else if (q.sec === 'R2') {
      card.innerHTML = `
        <div class="ex-q-num">Câu ${q.num} / ${total} (5 điểm)</div>
        <div style="font-size:1.45rem;font-weight:900;color:#1E1038;line-height:1.3;">${esc(q.sent.hanzi)}</div>
        <div class="dt-py" style="font-size:0.95rem;font-weight:800;margin-top:4px;">${esc(q.sent.pinyin)}</div>
        <div class="ex-read-note">${et().readNoAudioNote}</div>
      `;
    } else if (q.sec === 'R3') {
      card.innerHTML = `
        <div class="ex-q-num">Câu ${q.num} / ${total} (5 điểm)</div>
        <div style="font-size:1.45rem;font-weight:900;color:#1E1038;line-height:1.3;">❓ ${esc(q.qText)}</div>
        <div class="dt-py" style="font-size:0.95rem;font-weight:800;margin-top:4px;">${esc(q.qPy)}</div>
        <div class="ex-read-note">${et().readNoAudioNote}</div>
      `;
    } else if (q.sec === 'R4') {
      card.innerHTML = `
        <div class="ex-q-num">Câu ${q.num} / ${total} (5 điểm)</div>
        <div style="font-size:1.45rem;font-weight:900;color:#1E1038;line-height:1.35;">${esc(q.sent)}</div>
        <div class="dt-py" style="font-size:0.92rem;font-weight:800;margin-top:4px;">${esc(q.py)}</div>
        <div class="ex-read-note">${et().readNoAudioNote}</div>
      `;
    }

    // Render Đáp án
    if (q.sec === 'L1' || q.sec === 'R1') {
      optsEl.classList.add('tf-grid');
      [et().trueLabel, et().falseLabel].forEach((lbl, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ex-opt-btn' + (userAnswers[qIdx] === idx ? ' selected' : '');
        b.textContent = lbl;
        b.addEventListener('click', () => selectOption(idx));
        optsEl.appendChild(b);
      });
    } else {
      const letters = ['A', 'B', 'C'];
      q.opts.forEach((opt, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ex-opt-btn' + (userAnswers[qIdx] === idx ? ' selected' : '');
        let contentHtml = '';
        if (q.sec === 'L2' || q.sec === 'L3' || q.sec === 'R2') {
          contentHtml = `<span>${esc(opt.icon || '💬')} ${esc(lang === 'en' ? opt.en : opt.vi)}</span>`;
        } else if (q.sec === 'L4' || q.sec === 'R3') {
          contentHtml = `<div><div style="font-size:1.05rem;font-weight:900;">${esc(opt.zh)}</div><div class="dt-py" style="font-size:0.8rem;">${esc(opt.py)}</div></div>`;
        } else {
          contentHtml = `<div><span style="font-size:1.15rem;font-weight:900;">${esc(opt.zh)}</span> <span class="dt-py" style="font-size:0.86rem;margin-left:5px;">(${esc(opt.py)})</span></div>`;
        }
        b.innerHTML = `<span class="ex-opt-letter">${letters[idx]}</span><div style="flex:1;">${contentHtml}</div>`;
        b.addEventListener('click', () => selectOption(idx));
        optsEl.appendChild(b);
      });
    }

    // Gắn sự kiện điều hướng
    $id('ex-btn-quit').addEventListener('click', () => {
      if (!confirm(et().confirmExit)) return;
      stopExamTimer();
      stopExamAudio();
      viewMode = 'lobby';
      renderExamModal();
    });
    $id('ex-btn-grid').addEventListener('click', () => {
      showGridOverlay = !showGridOverlay;
      const gw = $id('ex-grid-wrap');
      gw.classList.toggle('hidden', !showGridOverlay);
      if (showGridOverlay) renderQuestionGrid();
    });
    $id('ex-btn-submit').addEventListener('click', tryConfirmSubmit);
    $id('ex-btn-prev').addEventListener('click', () => {
      if (qIdx > 0) { qIdx -= 1; renderActiveExam(); }
    });
    $id('ex-btn-next').addEventListener('click', () => {
      if (qIdx + 1 < total) { qIdx += 1; renderActiveExam(); }
      else tryConfirmSubmit();
    });
  }

  function selectOption(idx) {
    userAnswers[qIdx] = idx;
    const btns = document.querySelectorAll('#ex-opts .ex-opt-btn');
    btns.forEach((b, i) => b.classList.toggle('selected', i === idx));
    if (showGridOverlay) renderQuestionGrid();
  }

  function renderQuestionGrid() {
    const gw = $id('ex-grid-wrap');
    if (!gw) return;
    const doneCnt = userAnswers.filter((a) => a !== null).length;
    gw.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:900;color:#463269;">
        <span>${et().gridTitle}</span>
        <span>${et().gridAnswered}: ${doneCnt}/40</span>
      </div>
      <div id="ex-grid-cells" class="ex-grid-cells"></div>
    `;
    const cells = $id('ex-grid-cells');
    examQuestions.forEach((q, i) => {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'ex-cell' + (userAnswers[i] !== null ? ' answered' : '') + (i === qIdx ? ' current' : '');
      c.textContent = String(i + 1);
      c.addEventListener('click', () => {
        qIdx = i;
        showGridOverlay = false;
        renderActiveExam();
      });
      cells.appendChild(c);
    });
  }

  function tryConfirmSubmit() {
    const unanswered = userAnswers.filter((a) => a === null).length;
    const msg = unanswered > 0 ? et().confirmSubmitUnanswered(unanswered) : et().confirmSubmitAll;
    if (!confirm(msg)) return;
    gradeAndShowResult();
  }

  // ===== 3. CHẤM ĐIỂM & CHẨN ĐOÁN ĐẠT / CHƯA ĐẠT =====
  function gradeAndShowResult() {
    stopExamTimer();
    stopExamAudio();

    let listenCorrect = 0;
    let readCorrect = 0;
    const details = [];

    examQuestions.forEach((q, i) => {
      const ua = userAnswers[i];
      const ok = ua === q.correctIdx;
      if (ok) {
        if (q.part === 'L') listenCorrect += 1;
        else readCorrect += 1;
      }
      details.push({ q, ua, ok });
    });

    const listenScore = listenCorrect * 5;
    const readScore = readCorrect * 5;
    const totalScore = listenScore + readScore;
    const passed = totalScore >= PASS_TOTAL && listenScore >= PASS_PART && readScore >= PASS_PART;

    const prevRec = examStore.results[activeExamId];
    const shouldSave = !prevRec || totalScore >= prevRec.total || (passed && !prevRec.passed);
    if (shouldSave) {
      examStore.results[activeExamId] = {
        total: totalScore,
        listen: listenScore,
        read: readScore,
        passed: passed || !!(prevRec && prevRec.passed),
        date: Date.now()
      };
    }

    let justUnlockedHsk2 = false;
    if (!examStore.hsk2Unlocked && getPassedExamsCount() >= REQUIRED_PASSES) {
      examStore.hsk2Unlocked = true;
      examStore.unlockedAt = Date.now();
      justUnlockedHsk2 = true;
    }
    saveExamStore();

    if (passed) {
      if (typeof state !== 'undefined' && state) {
        state.totalStars = (state.totalStars || 0) + 5;
        if (typeof saveState === 'function') saveState();
        if (typeof updateHeaderUI === 'function') updateHeaderUI();
        if (typeof touchStudyStreak === 'function') touchStudyStreak();
      }
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();
    } else if (typeof playSfx === 'function') {
      playSfx('wrong');
    }

    lastResult = { examId: activeExamId, totalScore, listenScore, readScore, passed, details, justUnlockedHsk2 };
    revFilter = 'wrong';
    viewMode = 'result';
    renderExamModal();
  }

  function formatOptionLabel(q, idx) {
    if (idx === null || idx === undefined) return et().noChoice;
    if (q.sec === 'L1' || q.sec === 'R1') return idx === 0 ? et().trueLabel : et().falseLabel;
    const opt = q.opts[idx];
    if (!opt) return et().noChoice;
    const lang = getLang();
    if (opt.zh) return `${opt.zh} (${opt.py || ''})`;
    return `${opt.icon || ''} ${lang === 'en' ? opt.en : opt.vi}`;
  }

  function renderResult() {
    if (!lastResult) { viewMode = 'lobby'; renderLobby(); return; }
    const r = lastResult;
    const wrongList = r.details.filter((d) => !d.ok);

    const reasons = [];
    if (r.passed) {
      reasons.push(et().resPassReason);
    } else {
      if (r.totalScore < PASS_TOTAL) reasons.push(et().resFailTotal(r.totalScore));
      if (r.listenScore < PASS_PART) reasons.push(et().resFailListen(r.listenScore));
      if (r.readScore < PASS_PART) reasons.push(et().resFailRead(r.readScore));
    }

    const body = $id('ex-body');
    body.innerHTML = `
      <div class="ex-res-scroll">
        <div style="font-size:3.2rem;">${r.passed ? '🏆' : '💪'}</div>
        <h3 style="margin:4px 0;color:${r.passed ? '#008A45' : '#C4126B'};font-size:1.15rem;">
          ${r.passed ? et().resPassTitle : et().resFailTitle}
        </h3>
        <div class="ex-big-score">${r.totalScore} / 200</div>

        <div class="ex-part-grid">
          <div class="ex-part-box ${r.listenScore >= PASS_PART ? 'ok' : 'low'}">
            <div style="font-size:0.78rem;font-weight:800;color:#5A467A;">${et().resListenScore}</div>
            <div style="font-size:1.25rem;font-weight:900;color:#1E1038;">${r.listenScore} / 100</div>
          </div>
          <div class="ex-part-box ${r.readScore >= PASS_PART ? 'ok' : 'low'}">
            <div style="font-size:0.78rem;font-weight:800;color:#5A467A;">${et().resReadScore}</div>
            <div style="font-size:1.25rem;font-weight:900;color:#1E1038;">${r.readScore} / 100</div>
          </div>
        </div>

        <div class="ex-reason-box ${r.passed ? 'pass' : 'fail'}">${reasons.join('<br>')}</div>

        ${isHsk2Unlocked()
          ? `<button id="ex-res-cert" class="primary-btn full-btn" style="margin-bottom:10px;" type="button">${et().gateCertBtn}</button>`
          : ''
        }

        ${!r.passed ? `
          <div class="ex-diag-btns">
            ${r.listenScore <= r.readScore
              ? `<button id="ex-diag-pod" class="ex-diag-btn" type="button">${et().diagListenBtn}</button>
                 <button id="ex-diag-talk" class="ex-diag-btn" type="button">${et().diagTalkBtn}</button>`
              : `<button id="ex-diag-r4" class="ex-diag-btn" type="button">${et().diagReadBtn}</button>`
            }
          </div>
        ` : ''}

        <div class="result-actions" style="margin-bottom:12px;">
          <button id="ex-res-retry" class="primary-btn" type="button">${et().retakeBtn}</button>
          <button id="ex-res-lobby" class="secondary-btn" type="button">📋 5 Đề Thi</button>
        </div>

        <div class="ex-rev-tabs">
          <button id="ex-rt-wrong" class="ex-rev-tab${revFilter === 'wrong' ? ' active' : ''}" type="button">${et().revTabWrong(wrongList.length)}</button>
          <button id="ex-rt-all" class="ex-rev-tab${revFilter === 'all' ? ' active' : ''}" type="button">${et().revTabAll}</button>
        </div>
        <div id="ex-rev-list"></div>
      </div>
    `;

    const certBtn = $id('ex-res-cert');
    if (certBtn) certBtn.addEventListener('click', () => { viewMode = 'cert'; renderExamModal(); });

    const diagPod = $id('ex-diag-pod');
    if (diagPod) diagPod.addEventListener('click', () => { $id('modal-hsk1-exam').classList.add('hidden'); $id('btn-open-podcast')?.click(); });
    const diagTalk = $id('ex-diag-talk');
    if (diagTalk) diagTalk.addEventListener('click', () => { $id('modal-hsk1-exam').classList.add('hidden'); $id('btn-open-daily-talk')?.click(); });
    const diagR4 = $id('ex-diag-r4');
    if (diagR4) diagR4.addEventListener('click', () => { $id('modal-hsk1-exam').classList.add('hidden'); $id('btn-open-r4')?.click(); });

    $id('ex-res-retry').addEventListener('click', () => startExam(r.examId));
    $id('ex-res-lobby').addEventListener('click', () => { viewMode = 'lobby'; renderExamModal(); });
    $id('ex-rt-wrong').addEventListener('click', () => { revFilter = 'wrong'; renderResult(); });
    $id('ex-rt-all').addEventListener('click', () => { revFilter = 'all'; renderResult(); });

    const listEl = $id('ex-rev-list');
    const items = revFilter === 'wrong' ? wrongList : r.details;
    if (!items.length) {
      listEl.innerHTML = `<div style="padding:14px;font-weight:900;color:#008A45;">${et().perfectNoWrong}</div>`;
      return;
    }

    items.forEach((d) => {
      const q = d.q;
      const row = document.createElement('div');
      row.className = 'ex-rev-item ' + (d.ok ? 'ok' : 'wrong');
      row.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
          <strong style="font-size:0.82rem;color:#1E1038;">${d.ok ? '✅' : '❌'} Câu ${q.num} (${q.part === 'L' ? '🎧' : '📖'})</strong>
          <button class="ex-top-btn" style="background:#E4F7FF;color:#0077B6;border:none;" type="button">🔊</button>
        </div>
        <div style="font-size:0.9rem;font-weight:900;color:#1E1038;">${esc(q.transcript)}</div>
        <div style="font-size:0.78rem;font-weight:700;color:#5A467A;margin-top:2px;">
          ${et().yourAns} <b>${esc(formatOptionLabel(q, d.ua))}</b><br>
          ${et().correctAns} <b style="color:#008A45;">${esc(formatOptionLabel(q, q.correctIdx))}</b>
        </div>
      `;
      row.querySelector('button').addEventListener('click', () => replaySimpleZh(q.transcript));
      listEl.appendChild(row);
    });
  }

  // ===== 4. CHỨNG NHẬN HOÀN THÀNH HSK 1 =====
  function renderCertificate() {
    const prof = getStudentProfileSafe();
    const studentName = (prof && prof.name) ? prof.name : et().certDefaultName;
    const passed = getPassedExamsCount();
    const avg = getAverageBestScore() || 180;
    const dateStr = new Date(examStore.unlockedAt || Date.now()).toLocaleDateString(getLang() === 'en' ? 'en-US' : 'vi-VN');

    const body = $id('ex-body');
    body.innerHTML = `
      <div style="overflow-y:auto;flex:1;">
        <div class="ex-cert-card">
          <div class="ex-cert-seal">🏅</div>
          <h3 class="ex-cert-h1">${et().certTitle}</h3>
          <div class="ex-cert-sub">${et().certSub}</div>
          <div style="font-size:0.82rem;font-weight:800;color:#7C3E00;">${et().certAwardTo}</div>
          <div class="ex-cert-name">${esc(studentName)}</div>
          <p class="ex-cert-body">${et().certBody(passed, avg)}</p>
          <div class="ex-cert-status">${et().certStatus}</div>
          <div class="ex-cert-date">${et().certDate(dateStr)}</div>
        </div>
        <p style="text-align:center;font-size:0.78rem;font-weight:700;color:#5A467A;margin:0 0 10px;">${et().certScreenshotTip}</p>
        <button id="ex-cert-back" class="primary-btn full-btn" type="button">⬅️ ${et().modalTitle}</button>
      </div>
    `;
    $id('ex-cert-back').addEventListener('click', () => { viewMode = 'lobby'; renderExamModal(); });
  }

  // ===== KHỞI TẠO =====
  function initHsk1ExamAddon() {
    injectExamStyles();

    let tries = 0;
    const t = setInterval(() => {
      tries += 1;
      if (ensureExamHubAndGateUI() || tries > 55) clearInterval(t);
    }, 180);

    // Gắn công tắc mở khóa thủ công HSK 2 khi mở Góc Bố Mẹ
    const parentModal = $id('modal-parent');
    if (parentModal) {
      const obs = new MutationObserver(() => {
        ensureParentHsk2Override();
      });
      obs.observe(parentModal, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateExamHubAndGateUI();
          const lbl = $id('ex-parent-override-lbl');
          if (lbl) lbl.textContent = et().parentOverrideLabel;
          if ($id('modal-hsk1-exam') && !$id('modal-hsk1-exam').classList.contains('hidden')) {
            if (viewMode === 'lobby') renderLobby();
            else if (viewMode === 'result') renderResult();
            else if (viewMode === 'cert') renderCertificate();
          }
        }, 35);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHsk1ExamAddon);
  } else {
    initHsk1ExamAddon();
  }
})();
