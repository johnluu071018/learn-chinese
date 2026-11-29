// ===== LEARN CHINESE HSK 1 - UPDATE 2.2.2 (FIX IOS CHINESE VOICE + ONLINE MP3 FALLBACK) =====
(function () {
  const POD_SETTINGS_KEY = 'hsk1_kids_podcast_v1';
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  const POD_TEXT = {
    vi: {
      hubBtn: '🎧 Ôn Tập Dạng Podcast (Nghe Tự Động)',
      modalTitle: '🎧 Podcast Ôn Tập',
      playlistLabel: '📻 Chọn danh sách phát:',
      plLearned: (n) => `📖 Từ đã học (${n} từ)`,
      plMissed: (n) => `⚠️ Từ hay sai (${n} từ)`,
      plSearched: (n) => `⭐ Từ đã tra (${n} từ)`,
      plAllHsk1: (n) => `📚 Toàn bộ HSK 1 (${n} từ)`,
      plSentences: (n) => `💬 Câu giao tiếp HSK 1 (${n} câu)`,
      plStage: (ord, title, n) => `Màn ${ord}: ${title} (${n} từ)`,
      trackPos: (cur, total) => `Từ ${cur} / ${total}`,
      statusPaused: '⏸️ Đang tạm dừng — bấm ▶️ để nghe tự động',
      statusSpeakingZh: (rep, total) => `🔊 Đang đọc tiếng Trung (${rep}/${total})...`,
      statusSpeakingMeaning: '🇻🇳 Đang đọc nghĩa tiếng Việt...',
      statusNextGap: '⏭️ Chuẩn bị sang từ tiếp theo...',
      statusFinished: '🎉 Đã nghe hết danh sách phát!',
      tapReplayHint: 'Chạm vào thẻ chữ Hán để nghe lại từ này ngay',
      scrollBelowHint: '⬇️ Vuốt xuống để đổi danh sách phát & xem toàn bộ từ',
      btnPrev: '⏮️ Trước',
      btnNext: 'Tiếp ⏭️',
      optRep: (n) => `🔁 Đọc Trung x${n}`,
      optMeaningOn: '🗣️ Kèm nghĩa: Bật',
      optMeaningOff: '🗣️ Chỉ tiếng Trung',
      optSpeedSlow: '🐢 Tốc độ: Chậm',
      optSpeedNormal: '⚡ Tốc độ: Chuẩn',
      optShuffleOn: '🔀 Trộn: Bật',
      optShuffleOff: '🔀 Trộn: Tắt',
      optLoopOn: '🔂 Lặp list: Bật',
      optLoopOff: '🔂 Lặp list: Tắt',
      optVoiceAuto: '🔊 Giọng Trung: Tự động',
      optVoiceOnline: '🌐 Giọng Trung: Online',
      queueTitle: (n) => `📋 Danh sách phát (${n} mục — chạm để nhảy tới)`,
      emptyList: 'Danh sách này chưa có từ nào!',
      rewardToast: '🌟 Tuyệt vời! Bé vừa nghe trọn tập Podcast (+1 ⭐)!'
    },
    en: {
      hubBtn: '🎧 Podcast Audio Review (Auto-Play)',
      modalTitle: '🎧 Review Podcast',
      playlistLabel: '📻 Choose Playlist:',
      plLearned: (n) => `📖 Learned Words (${n})`,
      plMissed: (n) => `⚠️ Frequently Missed (${n})`,
      plSearched: (n) => `⭐ Searched Words (${n})`,
      plAllHsk1: (n) => `📚 All HSK 1 Words (${n})`,
      plSentences: (n) => `💬 HSK 1 Sentences (${n})`,
      plStage: (ord, title, n) => `Stage ${ord}: ${title} (${n})`,
      trackPos: (cur, total) => `Track ${cur} / ${total}`,
      statusPaused: '⏸️ Paused — tap ▶️ for hands-free listening',
      statusSpeakingZh: (rep, total) => `🔊 Speaking Chinese (${rep}/${total})...`,
      statusSpeakingMeaning: '🇬🇧 Speaking English meaning...',
      statusNextGap: '⏭️ Moving to next track...',
      statusFinished: '🎉 Finished the entire playlist!',
      tapReplayHint: 'Tap the Hanzi card to replay this word',
      scrollBelowHint: '⬇️ Scroll down to switch playlist or pick a word',
      btnPrev: '⏮️ Prev',
      btnNext: 'Next ⏭️',
      optRep: (n) => `🔁 Repeat ZH x${n}`,
      optMeaningOn: '🗣️ Read Meaning: On',
      optMeaningOff: '🗣️ Chinese Only',
      optSpeedSlow: '🐢 Speed: Slow',
      optSpeedNormal: '⚡ Speed: Normal',
      optShuffleOn: '🔀 Shuffle: On',
      optShuffleOff: '🔀 Shuffle: Off',
      optLoopOn: '🔂 Loop: On',
      optLoopOff: '🔂 Loop: Off',
      optVoiceAuto: '🔊 ZH Voice: Auto',
      optVoiceOnline: '🌐 ZH Voice: Online',
      queueTitle: (n) => `📋 Playlist (${n} items — tap to jump)`,
      emptyList: 'No items in this playlist yet!',
      rewardToast: '🌟 Awesome! You finished a Podcast episode (+1 ⭐)!'
    }
  };

  let podCfg = loadPodSettings();
  let selectedPlaylistId = 'learned';
  let playlistItems = [];
  let currentIdx = 0;
  let isPlaying = false;
  let playToken = 0;
  let stepTimer = null;
  let wakeLockRef = null;
  let sessionListenedIds = new Set();
  let currentStatusText = '';
  let cachedVoices = [];
  let podAudio = null;

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function pdt() {
    return POD_TEXT[getLang()] || POD_TEXT.vi;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadPodSettings() {
    const def = { zhRepeats: 2, readMeaning: true, slowSpeed: false, shuffle: false, loop: false, zhVoiceMode: 'auto' };
    try {
      const raw = localStorage.getItem(POD_SETTINGS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return {
        zhRepeats: [1, 2, 3].includes(Number(p.zhRepeats)) ? Number(p.zhRepeats) : 2,
        readMeaning: p.readMeaning !== false,
        slowSpeed: !!p.slowSpeed,
        shuffle: !!p.shuffle,
        loop: !!p.loop,
        zhVoiceMode: p.zhVoiceMode === 'online' ? 'online' : 'auto'
      };
    } catch (e) {
      return def;
    }
  }

  function savePodSettings() {
    localStorage.setItem(POD_SETTINGS_KEY, JSON.stringify(podCfg));
  }

  function shuffleArr(arr) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  // ===== BỘ CHỌN GIỌNG ĐỌC CHUẨN IOS + AUDIO ONLINE DỰ PHÒNG =====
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
    try {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    } catch (e) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickBestVoice(langCode) {
    const list = refreshVoices();
    if (!list.length) return null;
    const lower = String(langCode || '').toLowerCase();

    if (lower.startsWith('zh')) {
      return (
        list.find((v) => /zh[-_](cn|hans)/i.test(v.lang) && /tingting|yu-?shu|li-?mu/i.test(v.name)) ||
        list.find((v) => /zh[-_](cn|hans)/i.test(v.lang)) ||
        list.find((v) => /zh[-_](tw|hk|hant)/i.test(v.lang)) ||
        list.find((v) => /^zh/i.test(v.lang)) ||
        list.find((v) => /chinese|mandarin|tingting|meijia|sinji/i.test(v.name)) ||
        null
      );
    }

    const prefix = lower.split('-')[0];
    return (
      list.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === lower) ||
      list.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function ensurePodAudio() {
    if (!podAudio) {
      podAudio = new Audio();
      podAudio.preload = 'auto';
      podAudio.setAttribute('playsinline', '');
    }
    return podAudio;
  }

  function unlockAudioForIOS() {
    try {
      const a = ensurePodAudio();
      if (!a.__unlocked) {
        a.src = SILENT_WAV;
        const p = a.play();
        if (p && typeof p.then === 'function') {
          p.then(() => { a.pause(); a.__unlocked = true; }).catch(() => {});
        } else {
          a.__unlocked = true;
        }
      }
    } catch (e) {}
    try {
      if ('speechSynthesis' in window && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch (e) {}
  }

  function stopPodAudioOnly() {
    if (!podAudio) return;
    try {
      podAudio.onended = null;
      podAudio.onerror = null;
      podAudio.pause();
    } catch (e) {}
  }

  function playChineseOnlineAudio(text, slow, token, onDone) {
    if (token !== playToken) return;
    const a = ensurePodAudio();
    let settled = false;
    let wd = null;

    const finish = (ok) => {
      if (settled) return;
      settled = true;
      if (wd) clearTimeout(wd);
      a.onended = null;
      a.onerror = null;
      if (token === playToken && onDone) onDone(ok);
    };

    try {
      a.pause();
      a.onended = () => finish(true);
      a.onerror = () => finish(false);
      a.src = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&le=zh`;
      a.playbackRate = slow ? 0.72 : 1.0;

      const estMs = Math.max(4500, Math.min(14000, text.length * 520 + 2800));
      wd = setTimeout(() => finish(false), estMs);

      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => finish(false));
      }
    } catch (e) {
      finish(false);
    }
  }

  function speakViaNativeSynth(text, langCode, rate, token, onResult) {
    if (token !== playToken) return;
    if (!('speechSynthesis' in window) || !text) {
      if (onResult) onResult(false);
      return;
    }

    const startSpeak = () => {
      if (token !== playToken) return;
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      } catch (e) {}

      const u = new SpeechSynthesisUtterance(text);
      const voice = pickBestVoice(langCode);
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang || langCode;
      } else {
        u.lang = langCode;
      }
      u.rate = rate;
      u.volume = 1;

      const startedAt = Date.now();
      let settled = false;
      let wd = null;

      const finish = (ok) => {
        if (settled) return;
        settled = true;
        if (wd) clearTimeout(wd);
        if (token === playToken && onResult) onResult(ok);
      };

      u.onend = () => {
        // Nếu iOS kết thúc quá nhanh (< 130ms) tức là đã bỏ qua âm thanh trong im lặng
        const elapsed = Date.now() - startedAt;
        finish(elapsed >= 130);
      };
      u.onerror = () => finish(false);

      const estMs = Math.max(4000, Math.min(12000, text.length * 460 + 2200));
      wd = setTimeout(() => finish(true), estMs);

      window.speechSynthesis.speak(u);
    };

    // Chỉ gọi cancel() khi thực sự đang có câu khác đọc dở để tránh lỗi iOS nuốt tiếng
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      stepTimer = setTimeout(startSpeak, 70);
    } else {
      startSpeak();
    }
  }

  function speakSmart(text, langCode, rate, token, onComplete) {
    if (token !== playToken) return;
    const isZh = String(langCode || '').toLowerCase().startsWith('zh');

    if (!isZh) {
      speakViaNativeSynth(text, langCode, rate, token, () => {
        if (token === playToken && onComplete) onComplete();
      });
      return;
    }

    // Chế độ Online: ưu tiên phát MP3 tiếng Trung chuẩn, lỗi mạng mới quay về giọng máy
    if (podCfg.zhVoiceMode === 'online') {
      playChineseOnlineAudio(text, podCfg.slowSpeed, token, (ok) => {
        if (token !== playToken) return;
        if (ok) {
          if (onComplete) onComplete();
        } else {
          speakViaNativeSynth(text, 'zh-CN', rate, token, () => {
            if (token === playToken && onComplete) onComplete();
          });
        }
      });
      return;
    }

    // Chế độ Tự động: nếu máy không có giọng tiếng Trung -> phát Online ngay;
    // nếu máy có giọng nhưng iOS nuốt tiếng/lỗi -> tự nhảy sang Online
    const zhVoice = pickBestVoice('zh-CN');
    if (!zhVoice) {
      playChineseOnlineAudio(text, podCfg.slowSpeed, token, (ok) => {
        if (token !== playToken) return;
        if (ok) {
          if (onComplete) onComplete();
        } else {
          speakViaNativeSynth(text, 'zh-CN', rate, token, () => {
            if (token === playToken && onComplete) onComplete();
          });
        }
      });
      return;
    }

    speakViaNativeSynth(text, 'zh-CN', rate, token, (ok) => {
      if (token !== playToken) return;
      if (ok) {
        if (onComplete) onComplete();
      } else {
        playChineseOnlineAudio(text, podCfg.slowSpeed, token, () => {
          if (token === playToken && onComplete) onComplete();
        });
      }
    });
  }

  // ===== LẤY DỮ LIỆU CÁC DANH SÁCH PHÁT =====
  function normWord(w, stageOrder = null) {
    return {
      id: w.id || ('w_' + w.hanzi),
      hanzi: w.hanzi || '',
      pinyin: w.pinyin || '',
      vi: (w.meaning && w.meaning.vi) || (typeof w.meaning === 'string' ? w.meaning : '') || w.vi || '',
      en: (w.meaning && w.meaning.en) || (typeof w.meaning === 'string' ? w.meaning : '') || w.en || '',
      icon: w.icon || '🎧',
      stageOrder: stageOrder || w._stageOrder || w.stageOrder || null
    };
  }

  function getAvailablePlaylists() {
    const lang = getLang();
    const lists = [];
    const allIslands = (typeof islandsData !== 'undefined' && Array.isArray(islandsData)) ? islandsData : [];

    const learnedSet = new Set();
    if (typeof state !== 'undefined' && state && state.islandsProgress) {
      Object.values(state.islandsProgress).forEach((p) => {
        if (p && Array.isArray(p.learnedIds)) p.learnedIds.forEach((id) => learnedSet.add(id));
      });
    }
    let learnedItems = [];
    allIslands.forEach((isl) => {
      (isl.words || []).forEach((w) => {
        if (learnedSet.has(w.id)) learnedItems.push(normWord(w, isl.order));
      });
    });
    if (!learnedItems.length && allIslands[0]) {
      learnedItems = (allIslands[0].words || []).map((w) => normWord(w, allIslands[0].order));
    }
    lists.push({
      id: 'learned',
      label: pdt().plLearned(learnedItems.length),
      items: learnedItems
    });

    const mistakes = (typeof state !== 'undefined' && state && state.mistakeStats) ? state.mistakeStats : {};
    const missedItems = [];
    allIslands.forEach((isl) => {
      (isl.words || []).forEach((w) => {
        if (mistakes[w.id] && mistakes[w.id].count > 0) {
          missedItems.push(normWord(w, isl.order));
        }
      });
    });
    if (missedItems.length) {
      lists.push({
        id: 'missed',
        label: pdt().plMissed(missedItems.length),
        items: missedItems
      });
    }

    try {
      const rawDict = localStorage.getItem('hsk1_kids_dict_v1');
      if (rawDict) {
        const parsed = JSON.parse(rawDict);
        if (Array.isArray(parsed) && parsed.length) {
          lists.push({
            id: 'searched',
            label: pdt().plSearched(parsed.length),
            items: parsed.map((w) => normWord(w))
          });
        }
      }
    } catch (e) {}

    const allWords = [];
    allIslands.forEach((isl) => {
      (isl.words || []).forEach((w) => allWords.push(normWord(w, isl.order)));
    });
    if (allWords.length) {
      lists.push({
        id: 'all_hsk1',
        label: pdt().plAllHsk1(allWords.length),
        items: allWords
      });
    }

    if (Array.isArray(window.HSK1_SENTENCES) && window.HSK1_SENTENCES.length) {
      const sentItems = window.HSK1_SENTENCES.map((s) => ({
        id: s.id,
        hanzi: s.hanzi,
        pinyin: s.pinyin || '',
        vi: s.vi || '',
        en: s.en || s.vi || '',
        icon: s.icon || '💬',
        stageOrder: null
      }));
      lists.push({
        id: 'sentences',
        label: pdt().plSentences(sentItems.length),
        items: sentItems
      });
    }

    allIslands.forEach((isl) => {
      const title = (isl.title && (isl.title[lang] || isl.title.vi)) || `#${isl.order}`;
      const stageWords = (isl.words || []).map((w) => normWord(w, isl.order));
      lists.push({
        id: `stage_${isl.order}`,
        label: pdt().plStage(isl.order, title, stageWords.length),
        items: stageWords
      });
    });

    return lists;
  }

  function loadSelectedPlaylist(resetIndex = true) {
    const allLists = getAvailablePlaylists();
    let chosen = allLists.find((l) => l.id === selectedPlaylistId) || allLists[0];
    if (!chosen) {
      playlistItems = [];
      currentIdx = 0;
      return;
    }
    selectedPlaylistId = chosen.id;
    playlistItems = podCfg.shuffle ? shuffleArr(chosen.items) : [...chosen.items];
    if (resetIndex || currentIdx >= playlistItems.length) {
      currentIdx = 0;
    }
    sessionListenedIds = new Set();
  }

  // ===== GIỮ MÀN HÌNH SÁNG & QUẢN LÝ PHÁT =====
  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !wakeLockRef) {
        wakeLockRef = await navigator.wakeLock.request('screen');
        wakeLockRef.addEventListener('release', () => { wakeLockRef = null; });
      }
    } catch (e) {}
  }

  function releaseWakeLock() {
    try {
      if (wakeLockRef) {
        wakeLockRef.release();
        wakeLockRef = null;
      }
    } catch (e) {}
  }

  function stopPlayback(updateUI = true) {
    playToken += 1;
    isPlaying = false;
    if (stepTimer) {
      clearTimeout(stepTimer);
      stepTimer = null;
    }
    stopPodAudioOnly();
    if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    releaseWakeLock();
    currentStatusText = pdt().statusPaused;
    if (updateUI) updatePlayerStateUI();
  }

  function updateMediaSession(item) {
    try {
      if (!('mediaSession' in navigator) || !item) return;
      const lang = getLang();
      const meaning = lang === 'en' ? (item.en || item.vi) : (item.vi || item.en);
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `${item.hanzi} (${item.pinyin})`,
        artist: meaning,
        album: 'HSK 1 Podcast'
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => stepTrack(-1));
      navigator.mediaSession.setActionHandler('nexttrack', () => stepTrack(1));
      navigator.mediaSession.setActionHandler('pause', () => stopPlayback(true));
      navigator.mediaSession.setActionHandler('play', () => startPlayingCurrent());
    } catch (e) {}
  }

  function playSinglePreview(item) {
    if (!item) return;
    unlockAudioForIOS();
    const wasPlaying = isPlaying;
    stopPlayback(false);
    const token = ++playToken;
    const zhRate = podCfg.slowSpeed ? 0.56 : 0.84;
    currentStatusText = pdt().statusSpeakingZh(1, 1);
    updatePlayerStateUI();
    speakSmart(item.hanzi, 'zh-CN', zhRate, token, () => {
      if (wasPlaying) {
        startPlayingCurrent();
      } else {
        currentStatusText = pdt().statusPaused;
        updatePlayerStateUI();
      }
    });
  }

  function startPlayingCurrent() {
    if (!playlistItems.length) return;
    if (currentIdx < 0 || currentIdx >= playlistItems.length) currentIdx = 0;

    unlockAudioForIOS();
    playToken += 1;
    const myToken = playToken;
    if (stepTimer) {
      clearTimeout(stepTimer);
      stepTimer = null;
    }
    stopPodAudioOnly();

    isPlaying = true;
    requestWakeLock();

    const item = playlistItems[currentIdx];
    const lang = getLang();
    const meaningText = lang === 'en' ? (item.en || item.vi) : (item.vi || item.en);
    const zhRate = podCfg.slowSpeed ? 0.56 : 0.84;
    const totalReps = podCfg.zhRepeats || 2;

    updateMediaSession(item);
    renderNowPlayingCard();
    highlightActiveQueueRow();

    let repCount = 0;

    function runZhRep() {
      if (myToken !== playToken) return;
      repCount += 1;
      currentStatusText = pdt().statusSpeakingZh(repCount, totalReps);
      updatePlayerStateUI();

      speakSmart(item.hanzi, 'zh-CN', zhRate, myToken, () => {
        if (myToken !== playToken) return;
        if (repCount < totalReps) {
          stepTimer = setTimeout(runZhRep, 520);
        } else {
          runMeaningPhase();
        }
      });
    }

    function runMeaningPhase() {
      if (myToken !== playToken) return;
      sessionListenedIds.add(item.id);

      if (podCfg.readMeaning && meaningText) {
        currentStatusText = pdt().statusSpeakingMeaning;
        updatePlayerStateUI();
        stepTimer = setTimeout(() => {
          if (myToken !== playToken) return;
          speakSmart(meaningText, lang === 'en' ? 'en-US' : 'vi-VN', 0.94, myToken, () => {
            if (myToken !== playToken) return;
            scheduleAdvanceToNext();
          });
        }, 380);
      } else {
        scheduleAdvanceToNext();
      }
    }

    function scheduleAdvanceToNext() {
      if (myToken !== playToken) return;
      currentStatusText = pdt().statusNextGap;
      updatePlayerStateUI();

      stepTimer = setTimeout(() => {
        if (myToken !== playToken) return;
        if (currentIdx + 1 < playlistItems.length) {
          currentIdx += 1;
          startPlayingCurrent();
        } else {
          handleFinishedPlaylist();
          if (podCfg.loop) {
            currentIdx = 0;
            startPlayingCurrent();
          } else {
            stopPlayback(false);
            currentStatusText = pdt().statusFinished;
            updatePlayerStateUI();
          }
        }
      }, 900);
    }

    runZhRep();
  }

  function handleFinishedPlaylist() {
    if (playlistItems.length < 5 || sessionListenedIds.size < 5) return;
    sessionListenedIds = new Set();

    if (typeof state !== 'undefined' && state) {
      state.totalStars = (state.totalStars || 0) + 1;
      if (typeof saveState === 'function') saveState();
      if (typeof updateHeaderUI === 'function') updateHeaderUI();
      if (typeof touchStudyStreak === 'function') touchStudyStreak();
    }
    if (typeof playSfx === 'function') playSfx('win');

    const toast = $id('pod-toast');
    if (toast) {
      toast.textContent = pdt().rewardToast;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3600);
    }
  }

  function stepTrack(delta) {
    if (!playlistItems.length) return;
    unlockAudioForIOS();
    const nextIdx = currentIdx + delta;

    if (nextIdx < 0) {
      currentIdx = podCfg.loop ? playlistItems.length - 1 : 0;
    } else if (nextIdx >= playlistItems.length) {
      currentIdx = podCfg.loop ? 0 : playlistItems.length - 1;
    } else {
      currentIdx = nextIdx;
    }

    if (isPlaying) {
      startPlayingCurrent();
    } else {
      renderNowPlayingCard();
      highlightActiveQueueRow();
      playSinglePreview(playlistItems[currentIdx]);
    }
  }

  function scrollPlayerToTop() {
    const area = $id('pod-scroll-area');
    if (area) area.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function jumpToTrack(idx) {
    if (idx < 0 || idx >= playlistItems.length) return;
    unlockAudioForIOS();
    currentIdx = idx;
    scrollPlayerToTop();
    startPlayingCurrent();
  }

  // ===== CHÈN CSS =====
  function injectPodcastStyles() {
    const old = $id('update-2-2-pod-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'update-2-2-pod-styles';
    style.textContent = `
      #view-map.nav-tab-lessons #pod-hub-bar,
      #view-map.nav-tab-games #pod-hub-bar,
      #view-map.nav-tab-dict #pod-hub-bar {
        display: none !important;
      }
      #view-map.nav-tab-practice #pod-hub-bar {
        display: block !important;
        margin: 0 0 14px !important;
      }
      #view-map.nav-tab-practice #pod-hub-bar button {
        padding: 18px 16px !important;
        font-size: 0.98rem !important;
        border-radius: 20px !important;
      }

      .pod-hub-bar { margin: -8px 0 18px; }
      .pod-hub-btn {
        width: 100%;
        border: 2px solid #FF77C8;
        border-radius: 16px;
        padding: 12px 14px;
        background: linear-gradient(135deg, rgba(155, 93, 229, 0.95), rgba(255, 46, 147, 0.92));
        color: #FFFFFF;
        font-size: 0.92rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(255, 46, 147, 0.32);
        transition: transform 0.14s ease;
      }
      .pod-hub-btn:active { transform: scale(0.97); }

      .pod-modal {
        z-index: 67;
        padding: 10px !important;
      }
      .pod-modal-box {
        width: 100% !important;
        max-width: 520px !important;
        height: 94vh;
        height: 94dvh;
        max-height: 94dvh !important;
        padding: 14px 14px 12px !important;
        display: flex;
        flex-direction: column;
      }
      .pod-modal-box .modal-header {
        margin-bottom: 8px;
        flex-shrink: 0;
      }
      .pod-version-pill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #7B2CBF;
        background: #F4EBFF;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .pod-toast {
        background: linear-gradient(135deg, #00C853, #00897B);
        color: #FFFFFF;
        font-size: 0.82rem;
        font-weight: 900;
        text-align: center;
        padding: 8px 10px;
        border-radius: 12px;
        margin-bottom: 8px;
        flex-shrink: 0;
      }
      .pod-scroll-area {
        overflow-y: auto;
        flex: 1;
        min-height: 0;
        padding-right: 2px;
        -webkit-overflow-scrolling: touch;
      }

      .pod-hero-screen {
        min-height: calc(94vh - 86px);
        min-height: calc(94dvh - 86px);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding-bottom: 6px;
        box-sizing: border-box;
      }
      .pod-stage-card {
        flex: 1;
        display: flex;
        flex-direction: column;
        background: linear-gradient(155deg, #250D4D, #13062B);
        border: 2.5px solid #00F0FF;
        border-radius: 24px;
        padding: 16px 14px 15px;
        text-align: center;
        color: #FFFFFF;
        margin-bottom: 10px;
        box-shadow: 0 10px 24px rgba(19, 6, 43, 0.35);
      }
      .pod-stage-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
        flex-shrink: 0;
      }
      .pod-track-pill {
        background: rgba(255, 255, 255, 0.16);
        color: #B8F3FF;
        font-size: 0.82rem;
        font-weight: 900;
        padding: 5px 12px;
        border-radius: 999px;
      }
      .pod-wave {
        display: inline-flex;
        align-items: flex-end;
        gap: 3px;
        height: 18px;
      }
      .pod-wave span {
        width: 4px;
        height: 6px;
        border-radius: 999px;
        background: #FF2E93;
        transition: height 0.2s ease;
      }
      .pod-stage-card.is-playing .pod-wave span {
        animation: podWaveAnim 0.85s ease-in-out infinite;
      }
      .pod-stage-card.is-playing .pod-wave span:nth-child(2) {
        background: #00F0FF;
        animation-delay: 0.18s;
      }
      .pod-stage-card.is-playing .pod-wave span:nth-child(3) {
        background: #FFD166;
        animation-delay: 0.34s;
      }
      .pod-stage-card.is-playing .pod-wave span:nth-child(4) {
        background: #00E676;
        animation-delay: 0.5s;
      }
      @keyframes podWaveAnim {
        0%, 100% { height: 6px; }
        50% { height: 18px; }
      }

      .pod-now-box {
        flex: 1;
        min-height: 250px;
        background: #FFFFFF;
        border-radius: 20px;
        padding: 20px 16px;
        margin-bottom: 12px;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: transform 0.12s ease;
      }
      .pod-now-box:active { transform: scale(0.985); }
      .pod-now-icon {
        font-size: 3.2rem;
        line-height: 1.1;
        margin-bottom: 8px;
      }
      .pod-now-hanzi {
        font-size: 3.9rem;
        font-weight: 900;
        color: #1E1038;
        line-height: 1.15;
        word-break: break-word;
      }
      .pod-now-hanzi.long-text {
        font-size: 2.05rem;
        line-height: 1.28;
      }
      .pod-now-pinyin {
        font-size: 1.5rem;
        font-weight: 900;
        color: #C4126B;
        margin-top: 8px;
      }
      .pod-now-meaning {
        width: 100%;
        font-size: 1.35rem;
        font-weight: 900;
        color: #2B1650;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 2px dashed #E5D6FA;
        line-height: 1.3;
      }
      .pod-now-submeaning {
        font-size: 1rem;
        font-weight: 700;
        color: #7A689C;
        margin-top: 4px;
      }
      .pod-tap-hint {
        font-size: 0.76rem;
        font-weight: 700;
        color: #9A8BB8;
        margin-top: 12px;
      }

      .pod-progress-track {
        width: 100%;
        height: 7px;
        background: rgba(255, 255, 255, 0.18);
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 8px;
        flex-shrink: 0;
      }
      .pod-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #FF2E93, #00F0FF);
        transition: width 0.25s ease;
      }
      .pod-status-line {
        font-size: 0.84rem;
        font-weight: 800;
        color: #FFD166;
        min-height: 22px;
        margin-bottom: 12px;
        flex-shrink: 0;
      }

      .pod-main-controls {
        display: grid;
        grid-template-columns: 1fr 1.25fr 1fr;
        gap: 10px;
        align-items: center;
        flex-shrink: 0;
      }
      .pod-ctrl-nav {
        border: 2px solid rgba(255, 255, 255, 0.28);
        background: rgba(255, 255, 255, 0.13);
        color: #FFFFFF;
        font-size: 0.94rem;
        font-weight: 900;
        padding: 14px 8px;
        border-radius: 16px;
        cursor: pointer;
        transition: transform 0.12s ease;
      }
      .pod-ctrl-nav:active:not(:disabled) { transform: scale(0.94); }
      .pod-ctrl-nav:disabled { opacity: 0.35; cursor: not-allowed; }
      .pod-ctrl-play {
        border: none;
        background: linear-gradient(135deg, #FF2E93, #FF9F1C);
        color: #FFFFFF;
        font-size: 1.7rem;
        font-weight: 900;
        padding: 14px 10px;
        border-radius: 999px;
        cursor: pointer;
        box-shadow: 0 6px 20px rgba(255, 46, 147, 0.5);
        transition: transform 0.12s ease;
      }
      .pod-ctrl-play:active { transform: scale(0.94); }
      .pod-ctrl-play.playing {
        background: linear-gradient(135deg, #00C853, #00B4D8);
        box-shadow: 0 6px 20px rgba(0, 200, 83, 0.45);
      }

      .pod-opts-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 6px;
        margin-bottom: 6px;
        flex-shrink: 0;
      }
      .pod-opt-chip {
        border: 1.5px solid #DFCEF7;
        background: #F7F2FF;
        color: #463269;
        font-size: 0.74rem;
        font-weight: 800;
        padding: 8px 6px;
        border-radius: 11px;
        cursor: pointer;
      }
      .pod-opt-chip.on {
        background: #EDE0FF;
        border-color: #9B5DE5;
        color: #6B21A8;
      }
      .pod-scroll-hint {
        text-align: center;
        font-size: 0.74rem;
        font-weight: 800;
        color: #8474A6;
        padding: 2px 0 0;
        flex-shrink: 0;
      }

      .pod-below-section {
        margin-top: 14px;
        padding-top: 14px;
        border-top: 2px dashed #E5D6FA;
      }
      .pod-pl-label {
        font-size: 0.82rem;
        font-weight: 900;
        color: #5A467A;
        margin-bottom: 5px;
      }
      .pod-pl-select {
        width: 100%;
        padding: 10px 12px;
        border: 2px solid #D8C5F5;
        border-radius: 13px;
        font-size: 0.88rem;
        font-weight: 800;
        color: #1E1038;
        background: #FFFFFF;
        margin-bottom: 12px;
        outline: none;
      }
      .pod-queue-title {
        font-size: 0.82rem;
        font-weight: 900;
        color: #7B2CBF;
        margin-bottom: 7px;
      }
      .pod-queue-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding-bottom: 10px;
      }
      .pod-q-row {
        width: 100%;
        border: 1.5px solid #E5D6FA;
        background: #FAF7FF;
        border-radius: 13px;
        padding: 9px 11px;
        display: flex;
        align-items: center;
        gap: 9px;
        text-align: left;
        cursor: pointer;
      }
      .pod-q-row.active {
        border: 2px solid #FF2E93;
        background: #FFF0F7;
      }
      .pod-q-num {
        width: 24px;
        font-size: 0.78rem;
        font-weight: 900;
        color: #7A689C;
        text-align: center;
        flex-shrink: 0;
      }
      .pod-q-row.active .pod-q-num { color: #FF2E93; }
      .pod-q-main { min-width: 0; flex: 1; }
      .pod-q-zh {
        font-size: 0.98rem;
        font-weight: 900;
        color: #1E1038;
      }
      .pod-q-py {
        font-size: 0.78rem;
        font-weight: 800;
        margin-left: 5px;
      }
      .pod-q-mean {
        font-size: 0.78rem;
        font-weight: 700;
        color: #5A467A;
        margin-top: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pod-q-icon {
        font-size: 1rem;
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(style);
  }

  function ensurePodcastHubBtn() {
    if ($id('pod-hub-bar')) return true;
    const islandList = $id('island-list');
    if (!islandList || !islandList.parentNode) return false;

    const bar = document.createElement('div');
    bar.id = 'pod-hub-bar';
    bar.className = 'pod-hub-bar';
    bar.innerHTML = `<button id="btn-open-podcast" class="pod-hub-btn" type="button"></button>`;

    islandList.parentNode.insertBefore(bar, islandList);
    $id('btn-open-podcast').addEventListener('click', openPodcastModal);
    updatePodcastHubBtn();
    return true;
  }

  function updatePodcastHubBtn() {
    const btn = $id('btn-open-podcast');
    if (btn) btn.textContent = pdt().hubBtn;
  }

  function ensurePodcastModal() {
    if ($id('modal-podcast')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-podcast';
    modal.className = 'modal pod-modal hidden';
    modal.innerHTML = `
      <div class="modal-content pod-modal-box">
        <div class="modal-header">
          <h2 id="pod-modal-title"></h2>
          <button id="btn-close-pod" class="close-btn" type="button">✕</button>
        </div>

        <div id="pod-toast" class="pod-toast hidden"></div>

        <div id="pod-scroll-area" class="pod-scroll-area">
          <div class="pod-hero-screen">
            <div id="pod-stage-card" class="pod-stage-card">
              <div class="pod-stage-top">
                <span id="pod-track-pill" class="pod-track-pill"></span>
                <div class="pod-wave"><span></span><span></span><span></span><span></span></div>
              </div>

              <div id="pod-now-box" class="pod-now-box">
                <div id="pod-now-icon" class="pod-now-icon">🎧</div>
                <div id="pod-now-hanzi" class="pod-now-hanzi"></div>
                <div id="pod-now-pinyin" class="pod-now-pinyin dt-py"></div>
                <div id="pod-now-meaning" class="pod-now-meaning"></div>
                <div id="pod-now-submeaning" class="pod-now-submeaning"></div>
                <div id="pod-tap-hint" class="pod-tap-hint"></div>
              </div>

              <div class="pod-progress-track">
                <div id="pod-progress-fill" class="pod-progress-fill" style="width:0%"></div>
              </div>
              <div id="pod-status-line" class="pod-status-line"></div>

              <div class="pod-main-controls">
                <button id="pod-btn-prev" class="pod-ctrl-nav" type="button"></button>
                <button id="pod-btn-play" class="pod-ctrl-play" type="button">▶️</button>
                <button id="pod-btn-next" class="pod-ctrl-nav" type="button"></button>
              </div>
            </div>

            <div class="pod-opts-grid">
              <button id="pod-opt-rep" class="pod-opt-chip" type="button"></button>
              <button id="pod-opt-meaning" class="pod-opt-chip" type="button"></button>
              <button id="pod-opt-speed" class="pod-opt-chip" type="button"></button>
              <button id="pod-opt-shuffle" class="pod-opt-chip" type="button"></button>
              <button id="pod-opt-loop" class="pod-opt-chip" type="button"></button>
              <button id="pod-opt-voice" class="pod-opt-chip" type="button"></button>
            </div>

            <div id="pod-scroll-hint" class="pod-scroll-hint"></div>
          </div>

          <div class="pod-below-section">
            <div id="pod-pl-label" class="pod-pl-label"></div>
            <select id="pod-pl-select" class="pod-pl-select"></select>

            <div id="pod-queue-title" class="pod-queue-title"></div>
            <div id="pod-queue-list" class="pod-queue-list"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-pod').addEventListener('click', () => {
      stopPlayback(true);
      $id('modal-podcast').classList.add('hidden');
    });

    $id('pod-pl-select').addEventListener('change', (e) => {
      const wasPlaying = isPlaying;
      stopPlayback(false);
      selectedPlaylistId = e.target.value;
      loadSelectedPlaylist(true);
      renderAllPodcastUI();
      scrollPlayerToTop();
      if (wasPlaying && playlistItems.length) startPlayingCurrent();
    });

    $id('pod-now-box').addEventListener('click', () => {
      if (playlistItems[currentIdx]) playSinglePreview(playlistItems[currentIdx]);
    });

    $id('pod-btn-prev').addEventListener('click', () => stepTrack(-1));
    $id('pod-btn-next').addEventListener('click', () => stepTrack(1));
    $id('pod-btn-play').addEventListener('click', () => {
      if (isPlaying) {
        stopPlayback(true);
      } else {
        startPlayingCurrent();
      }
    });

    $id('pod-opt-rep').addEventListener('click', () => {
      podCfg.zhRepeats = (podCfg.zhRepeats % 3) + 1;
      savePodSettings();
      renderOptionChips();
    });

    $id('pod-opt-meaning').addEventListener('click', () => {
      podCfg.readMeaning = !podCfg.readMeaning;
      savePodSettings();
      renderOptionChips();
    });

    $id('pod-opt-speed').addEventListener('click', () => {
      podCfg.slowSpeed = !podCfg.slowSpeed;
      savePodSettings();
      renderOptionChips();
    });

    $id('pod-opt-shuffle').addEventListener('click', () => {
      const wasPlaying = isPlaying;
      stopPlayback(false);
      podCfg.shuffle = !podCfg.shuffle;
      savePodSettings();
      loadSelectedPlaylist(true);
      renderAllPodcastUI();
      if (wasPlaying && playlistItems.length) startPlayingCurrent();
    });

    $id('pod-opt-loop').addEventListener('click', () => {
      podCfg.loop = !podCfg.loop;
      savePodSettings();
      renderOptionChips();
      updatePlayerStateUI();
    });

    $id('pod-opt-voice').addEventListener('click', () => {
      podCfg.zhVoiceMode = podCfg.zhVoiceMode === 'online' ? 'auto' : 'online';
      savePodSettings();
      renderOptionChips();
    });
  }

  function openPodcastModal() {
    ensurePodcastModal();
    refreshVoices();
    loadSelectedPlaylist(false);
    currentStatusText = pdt().statusPaused;
    $id('modal-podcast').classList.remove('hidden');
    renderAllPodcastUI();
    const area = $id('pod-scroll-area');
    if (area) area.scrollTop = 0;
  }

  function renderAllPodcastUI() {
    $id('pod-modal-title').innerHTML = `${pdt().modalTitle}<span class="pod-version-pill">v2.2.2</span>`;
    $id('pod-pl-label').textContent = pdt().playlistLabel;
    $id('pod-scroll-hint').textContent = pdt().scrollBelowHint;

    const select = $id('pod-pl-select');
    const lists = getAvailablePlaylists();
    select.innerHTML = '';
    lists.forEach((pl) => {
      const opt = document.createElement('option');
      opt.value = pl.id;
      opt.textContent = pl.label;
      select.appendChild(opt);
    });
    select.value = selectedPlaylistId;

    $id('pod-btn-prev').textContent = pdt().btnPrev;
    $id('pod-btn-next').textContent = pdt().btnNext;
    $id('pod-tap-hint').textContent = pdt().tapReplayHint;

    renderOptionChips();
    renderNowPlayingCard();
    renderQueueList();
    updatePlayerStateUI();
  }

  function renderOptionChips() {
    const repBtn = $id('pod-opt-rep');
    const meanBtn = $id('pod-opt-meaning');
    const spdBtn = $id('pod-opt-speed');
    const shufBtn = $id('pod-opt-shuffle');
    const loopBtn = $id('pod-opt-loop');
    const voiceBtn = $id('pod-opt-voice');

    if (repBtn) {
      repBtn.textContent = pdt().optRep(podCfg.zhRepeats);
      repBtn.classList.add('on');
    }
    if (meanBtn) {
      meanBtn.textContent = podCfg.readMeaning ? pdt().optMeaningOn : pdt().optMeaningOff;
      meanBtn.classList.toggle('on', podCfg.readMeaning);
    }
    if (spdBtn) {
      spdBtn.textContent = podCfg.slowSpeed ? pdt().optSpeedSlow : pdt().optSpeedNormal;
      spdBtn.classList.toggle('on', podCfg.slowSpeed);
    }
    if (shufBtn) {
      shufBtn.textContent = podCfg.shuffle ? pdt().optShuffleOn : pdt().optShuffleOff;
      shufBtn.classList.toggle('on', podCfg.shuffle);
    }
    if (loopBtn) {
      loopBtn.textContent = podCfg.loop ? pdt().optLoopOn : pdt().optLoopOff;
      loopBtn.classList.toggle('on', podCfg.loop);
    }
    if (voiceBtn) {
      voiceBtn.textContent = podCfg.zhVoiceMode === 'online' ? pdt().optVoiceOnline : pdt().optVoiceAuto;
      voiceBtn.classList.toggle('on', podCfg.zhVoiceMode === 'online');
    }
  }

  function renderNowPlayingCard() {
    const item = playlistItems[currentIdx];
    const total = playlistItems.length;

    if (!item) {
      $id('pod-track-pill').textContent = '0 / 0';
      $id('pod-now-icon').textContent = '🎧';
      $id('pod-now-hanzi').textContent = pdt().emptyList;
      $id('pod-now-hanzi').classList.add('long-text');
      $id('pod-now-pinyin').textContent = '';
      $id('pod-now-meaning').textContent = '';
      $id('pod-now-submeaning').textContent = '';
      $id('pod-progress-fill').style.width = '0%';
      return;
    }

    const lang = getLang();
    const primaryMeaning = lang === 'en' ? (item.en || item.vi) : (item.vi || item.en);
    const secondaryMeaning = lang === 'en' ? item.vi : item.en;

    $id('pod-track-pill').textContent = pdt().trackPos(currentIdx + 1, total);
    $id('pod-now-icon').textContent = item.icon || '🎧';

    const hzEl = $id('pod-now-hanzi');
    hzEl.textContent = item.hanzi;
    hzEl.classList.toggle('long-text', item.hanzi.length > 4);

    const pyEl = $id('pod-now-pinyin');
    delete pyEl.dataset.toneRaw;
    pyEl.textContent = item.pinyin || '';

    $id('pod-now-meaning').textContent = primaryMeaning;
    const subEl = $id('pod-now-submeaning');
    subEl.textContent = (secondaryMeaning && secondaryMeaning !== primaryMeaning) ? secondaryMeaning : '';

    const pct = total ? Math.round(((currentIdx + 1) / total) * 100) : 0;
    $id('pod-progress-fill').style.width = `${pct}%`;
  }

  function updatePlayerStateUI() {
    const stageCard = $id('pod-stage-card');
    const playBtn = $id('pod-btn-play');
    const prevBtn = $id('pod-btn-prev');
    const nextBtn = $id('pod-btn-next');
    const statusEl = $id('pod-status-line');

    if (stageCard) stageCard.classList.toggle('is-playing', isPlaying);
    if (playBtn) {
      playBtn.textContent = isPlaying ? '⏸️' : '▶️';
      playBtn.classList.toggle('playing', isPlaying);
      playBtn.disabled = !playlistItems.length;
    }
    if (prevBtn) prevBtn.disabled = !playlistItems.length || (!podCfg.loop && currentIdx <= 0);
    if (nextBtn) nextBtn.disabled = !playlistItems.length || (!podCfg.loop && currentIdx >= playlistItems.length - 1);
    if (statusEl) statusEl.textContent = currentStatusText || pdt().statusPaused;
  }

  function renderQueueList() {
    const titleEl = $id('pod-queue-title');
    const listEl = $id('pod-queue-list');
    if (!titleEl || !listEl) return;

    titleEl.textContent = pdt().queueTitle(playlistItems.length);
    listEl.innerHTML = '';

    if (!playlistItems.length) {
      listEl.innerHTML = `<div style="text-align:center;color:#6B5A8E;font-weight:700;padding:16px;">${pdt().emptyList}</div>`;
      return;
    }

    const lang = getLang();
    playlistItems.forEach((item, idx) => {
      const meaning = lang === 'en' ? (item.en || item.vi) : (item.vi || item.en);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'pod-q-row' + (idx === currentIdx ? ' active' : '');
      row.dataset.idx = String(idx);
      row.innerHTML = `
        <span class="pod-q-num">${idx === currentIdx ? '🔊' : (idx + 1)}</span>
        <div class="pod-q-main">
          <div>
            <span class="pod-q-zh">${esc(item.hanzi)}</span>
            <span class="pod-q-py dt-py">${esc(item.pinyin)}</span>
          </div>
          <div class="pod-q-mean">${esc(meaning)}</div>
        </div>
        <span class="pod-q-icon">${esc(item.icon || '🎧')}</span>
      `;
      row.addEventListener('click', () => jumpToTrack(idx));
      listEl.appendChild(row);
    });
  }

  function highlightActiveQueueRow() {
    document.querySelectorAll('#pod-queue-list .pod-q-row').forEach((row) => {
      const idx = Number(row.dataset.idx);
      const isActive = idx === currentIdx;
      row.classList.toggle('active', isActive);
      const numEl = row.querySelector('.pod-q-num');
      if (numEl) numEl.textContent = isActive ? '🔊' : String(idx + 1);
    });
  }

  function initPodcastAddon() {
    injectPodcastStyles();

    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensurePodcastHubBtn() || tries > 55) {
        clearInterval(timer);
      }
    }, 180);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updatePodcastHubBtn();
          if ($id('modal-podcast') && !$id('modal-podcast').classList.contains('hidden')) {
            renderAllPodcastUI();
          }
        }, 35);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPodcastAddon);
  } else {
    initPodcastAddon();
  }
})();
