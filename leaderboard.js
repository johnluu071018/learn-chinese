// ===== LEARN CHINESE HSK 1 - UPDATE 2.1 (WEEKLY LEADERBOARD + CHEERS + PROFILE AVATAR) =====
(function () {
  const FIREBASE_DB_URL = 'https://learn-chinese-12950-default-rtdb.asia-southeast1.firebasedatabase.app';
  const PROFILE_KEY = 'hsk1_kids_profile_v1';

  const LB_TEXT = {
    vi: {
      setupBannerTitle: 'Đặt tên & Avatar để lên BXH Lớp!',
      setupBannerBtn: '✨ Tạo hồ sơ',
      rankBtn: '🏆 BXH Lớp',
      rankBtnWithPos: (pos) => `🏆 Hạng #${pos}`,
      editProfileBtn: '✏️ Đổi tên / Ảnh',
      lbTitle: '🏆 Bảng Xếp Hạng Lớp',
      lbSubtitle: 'Cùng thi đua học tiếng Trung & bấm 👏 cổ vũ các bạn mỗi ngày nhé!',
      lbTabAll: '🏆 Tất Cả',
      lbTabWeekly: '🔥 Top Tuần Này',
      lbWeeklyHint: (wk) => `📅 Tuần ${wk} — Tự làm mới sáng Thứ 2 để ai cũng có cơ hội lên Top 1!`,
      lbRefresh: '🔄 Cập nhật',
      lbLoading: '⏳ Đang tải bảng xếp hạng...',
      lbEmpty: 'Chưa có bạn nào trên bảng xếp hạng. Hãy đặt tên để đứng Top 1 đầu tiên nhé!',
      lbError: 'Không thể kết nối bảng xếp hạng. Hãy kiểm tra Wi-Fi/4G rồi bấm Cập nhật!',
      lbYouBadge: 'Bạn',
      lbStageStat: (done, total) => `Màn ${done}/${total}`,
      lbWordsStat: (n) => `${n} từ`,
      lbNotJoined: 'Bé chưa tham gia BXH. Đặt tên & chọn Avatar để lên bảng nhé!',
      lbJoinNow: '🚀 Tham gia BXH ngay',
      cheerBtn: (n) => (n > 0 ? `👏 ${n}` : '👏 Cổ vũ'),
      cheeredBtn: (n) => `👏 Đã cổ vũ (${n})`,
      myCheersBadge: (n) => `👏 ${n} cổ vũ`,
      profileTitle: '👤 Hồ Sơ Của Bé',
      profileSub: 'Tên và Avatar này sẽ hiện trên Bảng Xếp Hạng cùng các bạn trong lớp.',
      nameLabel: 'Tên hoặc biệt danh của bé:',
      namePlaceholder: 'VD: Bông, Ken, Miu...',
      nameRequired: 'Hãy nhập tên của bé trước khi lưu nhé!',
      avatarLabel: 'Chọn ảnh đại diện (Avatar):',
      uploadBtn: '📷 Tải ảnh từ máy lên',
      uploadHint: 'Hoặc chọn nhân vật K-Pop bé đã mở khóa bên dưới:',
      uploadError: 'Không đọc được file ảnh này, bạn thử chọn ảnh khác nhé!',
      saveProfileBtn: '💾 Lưu & Lên Bảng Xếp Hạng',
      laterBtn: 'Để sau',
      savingText: '⏳ Đang lưu...',
      justNow: 'Vừa xong',
      minsAgo: (m) => `${m} phút trước`,
      hoursAgo: (h) => `${h} giờ trước`,
      daysAgo: (d) => `${d} ngày trước`,
      stageLabel: (n) => `Màn ${n}`
    },
    en: {
      setupBannerTitle: 'Set Name & Avatar to join Class Ranking!',
      setupBannerBtn: '✨ Set Up',
      rankBtn: '🏆 Leaderboard',
      rankBtnWithPos: (pos) => `🏆 Rank #${pos}`,
      editProfileBtn: '✏️ Edit Profile',
      lbTitle: '🏆 Class Leaderboard',
      lbSubtitle: 'Climb the ranks and tap 👏 to cheer your classmates every day!',
      lbTabAll: '🏆 All Time',
      lbTabWeekly: '🔥 This Week',
      lbWeeklyHint: (wk) => `📅 Week ${wk} — Resets every Monday morning for a fresh race!`,
      lbRefresh: '🔄 Refresh',
      lbLoading: '⏳ Loading leaderboard...',
      lbEmpty: 'No students on the leaderboard yet. Set your name to claim #1!',
      lbError: 'Could not load leaderboard. Check your internet and tap Refresh!',
      lbYouBadge: 'You',
      lbStageStat: (done, total) => `Stage ${done}/${total}`,
      lbWordsStat: (n) => `${n} words`,
      lbNotJoined: 'You are not on the leaderboard yet. Set a name & avatar to join!',
      lbJoinNow: '🚀 Join Leaderboard',
      cheerBtn: (n) => (n > 0 ? `👏 ${n}` : '👏 Cheer'),
      cheeredBtn: (n) => `👏 Cheered (${n})`,
      myCheersBadge: (n) => `👏 ${n} cheers`,
      profileTitle: '👤 Student Profile',
      profileSub: 'Your name and avatar will be visible to classmates on the Leaderboard.',
      nameLabel: 'Nickname / Name:',
      namePlaceholder: 'e.g. Lily, Leo, Max...',
      nameRequired: 'Please enter a name before saving!',
      avatarLabel: 'Choose Avatar:',
      uploadBtn: '📷 Upload Photo',
      uploadHint: 'Or pick an unlocked K-Pop character below:',
      uploadError: 'Could not load that photo. Please try another image!',
      saveProfileBtn: '💾 Save & Join Ranking',
      laterBtn: 'Later',
      savingText: '⏳ Saving...',
      justNow: 'Just now',
      minsAgo: (m) => `${m}m ago`,
      hoursAgo: (h) => `${h}h ago`,
      daysAgo: (d) => `${d}d ago`,
      stageLabel: (n) => `Stage ${n}`
    }
  };

  let profile = loadProfile();
  let cachedBoard = [];
  let activeBoardTab = 'all'; // 'all' | 'weekly'
  let myCurrentRank = null;
  let lastSyncSignature = '';
  let draftAvatarType = 'stage';
  let draftAvatarStage = 1;
  let draftAvatarData = '';

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function lt() {
    return LB_TEXT[getLang()] || LB_TEXT.vi;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function generatePlayerId() {
    return 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getCurrentWeekKey() {
    const d = new Date();
    const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dayNum = (date.getDay() + 6) % 7;
    date.setDate(date.getDate() - dayNum + 3);
    const firstThu = new Date(date.getFullYear(), 0, 4);
    const firstDayNum = (firstThu.getDay() + 6) % 7;
    firstThu.setDate(firstThu.getDate() - firstDayNum + 3);
    const weekNo = 1 + Math.round((date - firstThu) / 604800000);
    return `${date.getFullYear()}-W${String(weekNo).padStart(2, '0')}`;
  }

  function getMondayStartTs() {
    const now = new Date();
    const dayNum = (now.getDay() + 6) % 7;
    const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayNum, 0, 0, 0, 0);
    return mon.getTime();
  }

  function estimateThisWeekStarsFromLogs(st, maxCap) {
    if (!st || !Array.isArray(st.studyLogs)) return 0;
    const monTs = getMondayStartTs();
    let total = 0;
    st.studyLogs.forEach((log) => {
      if (!log || (Number(log.timestamp) || 0) < monTs) return;
      if (log.type === 'quiz' && log.passed) total += 3;
      else if (log.type === 'warmup') total += 1;
      else if (log.type === 'boss') total += 3;
      else if (log.type === 'memory') total += 2;
    });
    return Math.min(maxCap, total);
  }

  function getStageImgSafe(order) {
    if (typeof STAGE_IMAGES !== 'undefined' && STAGE_IMAGES[order]) {
      return STAGE_IMAGES[order];
    }
    return './images/1.jpg';
  }

  function getUnlockedStagesSafe() {
    if (typeof state !== 'undefined' && state && Array.isArray(state.unlockedIslands) && state.unlockedIslands.length) {
      return [...new Set(state.unlockedIslands)].sort((a, b) => a - b);
    }
    return [1];
  }

  function loadProfile() {
    const curWeek = getCurrentWeekKey();
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.id) {
          return {
            id: parsed.id,
            name: parsed.name || '',
            avatarType: parsed.avatarType === 'custom' ? 'custom' : 'stage',
            avatarStage: Number(parsed.avatarStage) || 1,
            avatarData: parsed.avatarData || '',
            lifetimeStars: typeof parsed.lifetimeStars === 'number' ? parsed.lifetimeStars : null,
            lastObservedStars: typeof parsed.lastObservedStars === 'number' ? parsed.lastObservedStars : null,
            weekKey: typeof parsed.weekKey === 'string' ? parsed.weekKey : null,
            weeklyStars: typeof parsed.weeklyStars === 'number' ? parsed.weeklyStars : null,
            dismissedWelcome: !!parsed.dismissedWelcome
          };
        }
      }
    } catch (e) {}
    return {
      id: generatePlayerId(),
      name: '',
      avatarType: 'stage',
      avatarStage: 1,
      avatarData: '',
      lifetimeStars: null,
      lastObservedStars: null,
      weekKey: curWeek,
      weeklyStars: 0,
      dismissedWelcome: false
    };
  }

  function saveProfileLocal() {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }

  function resolveAvatarSrc(avatarType, avatarStage, avatarData) {
    if (avatarType === 'custom' && avatarData && avatarData.startsWith('data:image/')) {
      return avatarData;
    }
    return getStageImgSafe(Number(avatarStage) || 1);
  }

  function computePlayerStats() {
    const st = (typeof state !== 'undefined' && state) ? state : {};
    const currentStars = Number(st.totalStars) || 0;
    const unlockedArr = getUnlockedStagesSafe();
    const progressObj = st.islandsProgress || {};
    const curWeek = getCurrentWeekKey();

    let completedStages = 0;
    const learnedSet = new Set();
    Object.values(progressObj).forEach((p) => {
      if (p && p.completed) completedStages += 1;
      if (p && Array.isArray(p.learnedIds)) {
        p.learnedIds.forEach((id) => learnedSet.add(id));
      }
    });

    const totalStages = (typeof islandsData !== 'undefined' && Array.isArray(islandsData) && islandsData.length)
      ? islandsData.length
      : 15;

    let dirty = false;

    // 1. Khởi tạo hoặc cập nhật tổng sao tích lũy
    if (profile.lifetimeStars === null || profile.lastObservedStars === null) {
      const spentStars = Array.isArray(st.vouchers)
        ? st.vouchers.reduce((sum, v) => sum + (Number(v.cost) || 0), 0)
        : 0;
      profile.lifetimeStars = currentStars + spentStars;
      profile.lastObservedStars = currentStars;
      dirty = true;
    }

    // 2. Khởi tạo hoặc làm mới sao theo tuần (sáng Thứ 2)
    if (!profile.weekKey || profile.weeklyStars === null) {
      profile.weekKey = curWeek;
      profile.weeklyStars = estimateThisWeekStarsFromLogs(st, profile.lifetimeStars || currentStars);
      dirty = true;
    } else if (profile.weekKey !== curWeek) {
      profile.weekKey = curWeek;
      profile.weeklyStars = 0;
      dirty = true;
    }

    // 3. Cộng sao mới kiếm được vào cả Tổng và Tuần này
    if (currentStars > profile.lastObservedStars) {
      const delta = currentStars - profile.lastObservedStars;
      profile.lifetimeStars += delta;
      profile.weeklyStars = (profile.weeklyStars || 0) + delta;
      profile.lastObservedStars = currentStars;
      dirty = true;
    } else if (currentStars < profile.lastObservedStars) {
      if (currentStars === 0 && unlockedArr.length === 1 && learnedSet.size === 0 && completedStages === 0) {
        profile.lifetimeStars = 0;
        profile.weeklyStars = 0;
      }
      profile.lastObservedStars = currentStars;
      dirty = true;
    }

    if (dirty) saveProfileLocal();

    const streak = (typeof getVisibleStreakCount === 'function')
      ? getVisibleStreakCount()
      : ((st.streak && st.streak.count) || 0);

    return {
      stars: Math.max(profile.lifetimeStars || 0, currentStars),
      weeklyStars: Math.max(0, Number(profile.weeklyStars) || 0),
      weekKey: curWeek,
      completedStages,
      unlockedStages: unlockedArr.length,
      totalStages,
      learnedWords: learnedSet.size,
      streak
    };
  }

  // ===== ĐỒNG BỘ FIREBASE (DÙNG PATCH ĐỂ GIỮ NGUYÊN LƯỢT CỔ VŨ TỪ CÁC BẠN) =====
  async function syncProfileToFirebase(force = false) {
    if (!profile.name || !profile.name.trim()) return false;

    const stats = computePlayerStats();
    const payload = {
      name: profile.name.trim().slice(0, 28),
      avatarType: profile.avatarType,
      avatarStage: profile.avatarStage,
      avatarData: profile.avatarType === 'custom' ? profile.avatarData : '',
      stars: stats.stars,
      weeklyStars: stats.weeklyStars,
      weekKey: stats.weekKey,
      completedStages: stats.completedStages,
      unlockedStages: stats.unlockedStages,
      learnedWords: stats.learnedWords,
      streak: stats.streak,
      updatedAt: Date.now()
    };

    const sig = JSON.stringify({
      n: payload.name,
      at: payload.avatarType,
      as: payload.avatarStage,
      ad: payload.avatarData.length,
      s: payload.stars,
      ws: payload.weeklyStars,
      wk: payload.weekKey,
      cs: payload.completedStages,
      us: payload.unlockedStages,
      lw: payload.learnedWords,
      st: payload.streak
    });

    if (!force && sig === lastSyncSignature) return true;

    try {
      const res = await fetch(`${FIREBASE_DB_URL}/leaderboard/${encodeURIComponent(profile.id)}.json`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Sync failed');
      lastSyncSignature = sig;
      return true;
    } catch (e) {
      return false;
    }
  }

  function getSortedBoard(rawList, mode) {
    const curWeek = getCurrentWeekKey();
    const copy = [...rawList];

    if (mode === 'weekly') {
      copy.sort((a, b) => {
        const aw = a.weekKey === curWeek ? (Number(a.weeklyStars) || 0) : 0;
        const bw = b.weekKey === curWeek ? (Number(b.weeklyStars) || 0) : 0;
        if (bw !== aw) return bw - aw;
        const sDiff = (Number(b.stars) || 0) - (Number(a.stars) || 0);
        if (sDiff !== 0) return sDiff;
        return (Number(b.completedStages) || 0) - (Number(a.completedStages) || 0);
      });
      return copy;
    }

    copy.sort((a, b) => {
      const sDiff = (Number(b.stars) || 0) - (Number(a.stars) || 0);
      if (sDiff !== 0) return sDiff;
      const cDiff = (Number(b.completedStages) || 0) - (Number(a.completedStages) || 0);
      if (cDiff !== 0) return cDiff;
      const wDiff = (Number(b.learnedWords) || 0) - (Number(a.learnedWords) || 0);
      if (wDiff !== 0) return wDiff;
      return (Number(b.streak) || 0) - (Number(a.streak) || 0);
    });
    return copy;
  }

  async function fetchLeaderboardData() {
    const res = await fetch(`${FIREBASE_DB_URL}/leaderboard.json?t=${Date.now()}`, {
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Fetch failed');
    const data = await res.json();
    if (!data || typeof data !== 'object') {
      cachedBoard = [];
      myCurrentRank = null;
      return [];
    }

    const list = Object.keys(data)
      .map((id) => ({ id, ...data[id] }))
      .filter((item) => item && typeof item.name === 'string' && item.name.trim().length > 0);

    cachedBoard = list;

    const allSorted = getSortedBoard(list, 'all');
    const myIdx = allSorted.findIndex((item) => item.id === profile.id);
    myCurrentRank = myIdx !== -1 ? myIdx + 1 : null;
    updateProfileBannerUI();
    return list;
  }

  // ===== CỔ VŨ BẠN CÙNG LỚP (1 LƯỢT / BẠN / NGÀY) =====
  function getCheerKeyForToday() {
    const safeId = String(profile.id || 'guest').replace(/[^a-zA-Z0-9_-]/g, '');
    return `${safeId}_${getTodayKey()}`;
  }

  function getTotalCheers(item) {
    if (!item || !item.cheerBy || typeof item.cheerBy !== 'object') return 0;
    return Object.keys(item.cheerBy).length;
  }

  function hasCheeredToday(item) {
    if (!item || !item.cheerBy || typeof item.cheerBy !== 'object') return false;
    return !!item.cheerBy[getCheerKeyForToday()];
  }

  async function sendCheerToPlayer(item) {
    if (!item || !item.id || item.id === profile.id) return;
    if (hasCheeredToday(item)) return;

    const cheerKey = getCheerKeyForToday();
    if (!item.cheerBy || typeof item.cheerBy !== 'object') item.cheerBy = {};
    item.cheerBy[cheerKey] = true;

    if (typeof playSfx === 'function') playSfx('correct');
    renderLeaderboardRows(cachedBoard);

    try {
      await fetch(
        `${FIREBASE_DB_URL}/leaderboard/${encodeURIComponent(item.id)}/cheerBy/${encodeURIComponent(cheerKey)}.json`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: 'true'
        }
      );
    } catch (e) {}
  }

  function formatRelativeTime(ts) {
    if (!ts) return '';
    const diffMs = Math.max(0, Date.now() - ts);
    const mins = Math.floor(diffMs / 60000);
    if (mins < 2) return lt().justNow;
    if (mins < 60) return lt().minsAgo(mins);
    const hours = Math.floor(mins / 60);
    if (hours < 24) return lt().hoursAgo(hours);
    const days = Math.floor(hours / 24);
    return lt().daysAgo(days);
  }

  // ===== NÉN ẢNH AVATAR TẢI LÊN (128x128 VUÔNG ~12KB) =====
  function compressAvatarFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Read error'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Image error'));
        img.onload = () => {
          const size = 128;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');

          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;

          ctx.fillStyle = '#1A0836';
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ===== CHÈN CSS =====
  function injectLeaderboardStyles() {
    const old = $id('update-1-3-lb-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'update-1-3-lb-styles';
    style.textContent = `
      .profile-rank-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: linear-gradient(135deg, rgba(45, 17, 89, 0.92), rgba(25, 10, 56, 0.95));
        border: 2px solid #00F0FF;
        border-radius: 20px;
        padding: 10px 12px;
        margin: 0 0 14px;
        box-shadow: 0 6px 18px rgba(0, 240, 255, 0.22);
      }
      .prb-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        flex: 1;
        background: transparent;
        border: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
        color: #FFFFFF;
      }
      .prb-avatar {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        object-fit: cover;
        border: 2.5px solid #FF2E93;
        box-shadow: 0 0 10px rgba(255, 46, 147, 0.55);
        flex-shrink: 0;
      }
      .prb-info { min-width: 0; }
      .prb-name {
        font-size: 0.96rem;
        font-weight: 900;
        color: #FFFFFF;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .prb-sub {
        font-size: 0.76rem;
        font-weight: 700;
        color: #B8F3FF;
        margin-top: 2px;
      }
      .prb-rank-btn {
        border: none;
        background: linear-gradient(135deg, #FFD166, #FF9F1C);
        color: #2B1200;
        font-weight: 900;
        font-size: 0.86rem;
        padding: 10px 13px;
        border-radius: 14px;
        cursor: pointer;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(255, 209, 102, 0.4);
        flex-shrink: 0;
      }
      .prb-rank-btn:active { transform: scale(0.95); }

      /* Modal Bảng Xếp Hạng */
      .lb-modal { z-index: 60; }
      .profile-modal { z-index: 65; }
      .lb-modal-box {
        max-width: 500px;
        max-height: 88vh;
        display: flex;
        flex-direction: column;
      }
      .lb-version-pill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #7B2CBF;
        background: #F4EBFF;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .lb-subtitle {
        font-size: 0.84rem;
        font-weight: 700;
        color: #5A467A;
        margin: 0 0 10px;
      }
      .lb-tabs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
        background: #F4EBFF;
        padding: 4px;
        border-radius: 14px;
        margin-bottom: 8px;
      }
      .lb-tab-btn {
        border: none;
        background: transparent;
        color: #5A467A;
        font-size: 0.84rem;
        font-weight: 900;
        padding: 9px 6px;
        border-radius: 10px;
        cursor: pointer;
      }
      .lb-tab-btn.active {
        background: #FFFFFF;
        color: #C4126B;
        box-shadow: 0 2px 8px rgba(30, 16, 56, 0.12);
      }
      .lb-weekly-hint {
        font-size: 0.76rem;
        font-weight: 800;
        color: #B45309;
        background: #FFF7E0;
        border: 1.5px solid #FFE299;
        border-radius: 10px;
        padding: 6px 10px;
        text-align: center;
        margin-bottom: 8px;
      }
      .lb-toolbar {
        display: flex;
        gap: 8px;
        margin-bottom: 10px;
      }
      .lb-tool-btn {
        flex: 1;
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #1E1038;
        font-size: 0.84rem;
        font-weight: 800;
        padding: 9px 10px;
        border-radius: 12px;
        cursor: pointer;
      }
      .lb-tool-btn.primary {
        border: none;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
      }
      .lb-list {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-right: 2px;
      }
      .lb-row {
        display: flex;
        align-items: center;
        gap: 10px;
        background: #F8F4FF;
        border: 1.5px solid #E5D6FA;
        border-radius: 16px;
        padding: 10px 11px;
      }
      .lb-row.rank-1 {
        background: linear-gradient(135deg, #FFF9DB, #FFF1B8);
        border-color: #FFB703;
      }
      .lb-row.rank-2 {
        background: linear-gradient(135deg, #F5F7FA, #E9EEF5);
        border-color: #B8C4D4;
      }
      .lb-row.rank-3 {
        background: linear-gradient(135deg, #FFF1E6, #FFE0C7);
        border-color: #E09F6D;
      }
      .lb-row.is-me {
        border: 2.5px solid #FF2E93;
        box-shadow: 0 4px 14px rgba(255, 46, 147, 0.22);
      }
      .lb-rank-num {
        width: 28px;
        text-align: center;
        font-weight: 900;
        font-size: 1rem;
        color: #6B5A8E;
        flex-shrink: 0;
      }
      .lb-rank-num.medal { font-size: 1.4rem; }
      .lb-avatar {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid #9B5DE5;
        flex-shrink: 0;
        background: #1A0836;
      }
      .lb-row.rank-1 .lb-avatar { border-color: #FFB703; }
      .lb-info { min-width: 0; flex: 1; }
      .lb-name-line {
        display: flex;
        align-items: center;
        gap: 6px;
        font-weight: 900;
        font-size: 0.94rem;
        color: #1E1038;
      }
      .lb-name-text {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lb-me-tag {
        background: #FF2E93;
        color: #FFFFFF;
        font-size: 0.66rem;
        font-weight: 900;
        padding: 2px 7px;
        border-radius: 999px;
        flex-shrink: 0;
      }
      .lb-meta {
        font-size: 0.76rem;
        font-weight: 700;
        color: #5A467A;
        margin-top: 2px;
      }
      .lb-cheer-row {
        margin-top: 5px;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .lb-cheer-btn {
        border: 1.5px solid #FF99C8;
        background: #FFF0F7;
        color: #C4126B;
        font-size: 0.72rem;
        font-weight: 900;
        padding: 3px 9px;
        border-radius: 999px;
        cursor: pointer;
        transition: transform 0.12s ease;
      }
      .lb-cheer-btn:active { transform: scale(0.92); }
      .lb-cheer-btn.cheered {
        border-color: #00C853;
        background: #E2F8EB;
        color: #008A45;
        cursor: default;
      }
      .lb-my-cheers {
        font-size: 0.72rem;
        font-weight: 900;
        color: #C4126B;
        background: #FFE6F2;
        padding: 2px 8px;
        border-radius: 999px;
      }
      .lb-stars-col {
        text-align: right;
        flex-shrink: 0;
      }
      .lb-stars-val {
        font-size: 1.02rem;
        font-weight: 900;
        color: #D97706;
        white-space: nowrap;
      }
      .lb-stars-val.weekly { color: #E63946; }
      .lb-time-val {
        font-size: 0.68rem;
        font-weight: 700;
        color: #8474A6;
        margin-top: 2px;
      }
      .lb-empty-box {
        text-align: center;
        background: #F7F1FF;
        color: #5A467A;
        font-size: 0.9rem;
        font-weight: 700;
        padding: 20px 14px;
        border-radius: 16px;
        line-height: 1.45;
      }
      .lb-join-banner {
        background: #FFF3F8;
        border: 2px dashed #FF2E93;
        border-radius: 14px;
        padding: 12px;
        text-align: center;
        margin-bottom: 10px;
      }
      .lb-join-banner p {
        margin: 0 0 8px;
        font-size: 0.84rem;
        font-weight: 800;
        color: #C4126B;
      }

      /* Modal Hồ Sơ & Chọn Avatar */
      .profile-modal-box {
        max-width: 470px;
        max-height: 90vh;
        overflow-y: auto;
      }
      .profile-preview-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: 4px 0 14px;
      }
      .profile-preview-img {
        width: 92px;
        height: 92px;
        border-radius: 50%;
        object-fit: cover;
        border: 4px solid #FF2E93;
        box-shadow: 0 6px 18px rgba(255, 46, 147, 0.35);
        background: #1A0836;
      }
      .profile-field-label {
        font-size: 0.86rem;
        font-weight: 900;
        color: #1E1038;
        margin: 0 0 6px;
      }
      .profile-name-input {
        width: 100%;
        box-sizing: border-box;
        padding: 12px 14px;
        border: 2px solid #D8C5F5;
        border-radius: 14px;
        font-size: 1rem;
        font-weight: 800;
        color: #1E1038;
        outline: none;
        margin-bottom: 14px;
      }
      .profile-name-input:focus { border-color: #FF2E93; }
      .profile-upload-btn {
        width: 100%;
        border: 2px dashed #00B4D8;
        background: #F0FBFF;
        color: #0077B6;
        font-weight: 900;
        font-size: 0.9rem;
        padding: 11px;
        border-radius: 14px;
        cursor: pointer;
        margin-bottom: 10px;
      }
      .profile-upload-hint {
        font-size: 0.8rem;
        font-weight: 700;
        color: #6B5A8E;
        margin: 0 0 8px;
      }
      .avatar-char-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
        margin-bottom: 16px;
      }
      .avatar-char-btn {
        border: 2.5px solid #E3D2FA;
        background: #F8F4FF;
        border-radius: 14px;
        padding: 6px 4px;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
      }
      .avatar-char-btn.selected {
        border-color: #FF2E93;
        background: #FFF0F7;
        box-shadow: 0 0 12px rgba(255, 46, 147, 0.35);
      }
      .avatar-char-btn img {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        object-fit: cover;
      }
      .avatar-char-btn span {
        font-size: 0.72rem;
        font-weight: 800;
        color: #463269;
      }
      .profile-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .profile-later-btn {
        border: none;
        background: transparent;
        color: #7A689C;
        font-weight: 800;
        font-size: 0.86rem;
        padding: 8px;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== THANH HỒ SƠ & BXH TRÊN MÀN HÌNH CHÍNH =====
  function ensureProfileBannerUI() {
    if ($id('profile-rank-bar')) return true;
    const arcadeHub = $id('arcade-hub');
    const islandList = $id('island-list');
    const anchor = arcadeHub || islandList;
    if (!anchor || !anchor.parentNode) return false;

    const bar = document.createElement('div');
    bar.id = 'profile-rank-bar';
    bar.className = 'profile-rank-bar';
    bar.innerHTML = `
      <button id="prb-profile-btn" class="prb-left" type="button">
        <img id="prb-avatar" class="prb-avatar" src="" alt="Avatar" />
        <div class="prb-info">
          <div id="prb-name" class="prb-name"></div>
          <div id="prb-sub" class="prb-sub"></div>
        </div>
      </button>
      <button id="prb-rank-btn" class="prb-rank-btn" type="button"></button>
    `;

    anchor.parentNode.insertBefore(bar, anchor);

    $id('prb-profile-btn').addEventListener('click', () => openProfileModal(false));
    $id('prb-rank-btn').addEventListener('click', openLeaderboardModal);

    updateProfileBannerUI();
    return true;
  }

  function updateProfileBannerUI() {
    const bar = $id('profile-rank-bar');
    if (!bar) return;

    const avatarEl = $id('prb-avatar');
    const nameEl = $id('prb-name');
    const subEl = $id('prb-sub');
    const rankBtn = $id('prb-rank-btn');

    if (profile.name && profile.name.trim()) {
      const stats = computePlayerStats();
      avatarEl.src = resolveAvatarSrc(profile.avatarType, profile.avatarStage, profile.avatarData);
      nameEl.textContent = profile.name;
      subEl.textContent = `⭐ ${stats.stars} • ${lt().lbStageStat(stats.completedStages, stats.totalStages)} • ${lt().editProfileBtn}`;
      rankBtn.textContent = myCurrentRank ? lt().rankBtnWithPos(myCurrentRank) : lt().rankBtn;
    } else {
      const unlocked = getUnlockedStagesSafe();
      avatarEl.src = getStageImgSafe(unlocked[unlocked.length - 1] || 1);
      nameEl.textContent = lt().setupBannerTitle;
      subEl.textContent = lt().setupBannerBtn;
      rankBtn.textContent = lt().rankBtn;
    }
  }

  // ===== MODAL BẢNG XẾP HẠNG LỚP (TOP TUẦN + TẤT CẢ + CỔ VŨ) =====
  function ensureLeaderboardModal() {
    if ($id('modal-leaderboard')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-leaderboard';
    modal.className = 'modal lb-modal hidden';
    modal.innerHTML = `
      <div class="modal-content lb-modal-box">
        <div class="modal-header">
          <h2 id="lb-modal-title"></h2>
          <button id="btn-close-lb" class="close-btn" type="button">✕</button>
        </div>
        <p id="lb-modal-sub" class="lb-subtitle"></p>

        <div class="lb-tabs">
          <button id="lb-tab-weekly" class="lb-tab-btn" type="button"></button>
          <button id="lb-tab-all" class="lb-tab-btn" type="button"></button>
        </div>
        <div id="lb-weekly-hint" class="lb-weekly-hint hidden"></div>

        <div class="lb-toolbar">
          <button id="btn-lb-edit-profile" class="lb-tool-btn primary" type="button"></button>
          <button id="btn-lb-refresh" class="lb-tool-btn" type="button"></button>
        </div>
        <div id="lb-join-wrap"></div>
        <div id="lb-list" class="lb-list"></div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-lb').addEventListener('click', () => $id('modal-leaderboard').classList.add('hidden'));
    $id('btn-lb-edit-profile').addEventListener('click', () => openProfileModal(false));
    $id('btn-lb-refresh').addEventListener('click', () => loadAndRenderLeaderboard());

    $id('lb-tab-weekly').addEventListener('click', () => {
      activeBoardTab = 'weekly';
      updateBoardTabsUI();
      renderLeaderboardRows(cachedBoard);
    });
    $id('lb-tab-all').addEventListener('click', () => {
      activeBoardTab = 'all';
      updateBoardTabsUI();
      renderLeaderboardRows(cachedBoard);
    });
  }

  function updateBoardTabsUI() {
    const tabW = $id('lb-tab-weekly');
    const tabA = $id('lb-tab-all');
    const hintW = $id('lb-weekly-hint');
    if (tabW) {
      tabW.textContent = lt().lbTabWeekly;
      tabW.classList.toggle('active', activeBoardTab === 'weekly');
    }
    if (tabA) {
      tabA.textContent = lt().lbTabAll;
      tabA.classList.toggle('active', activeBoardTab === 'all');
    }
    if (hintW) {
      hintW.textContent = lt().lbWeeklyHint(getCurrentWeekKey());
      hintW.classList.toggle('hidden', activeBoardTab !== 'weekly');
    }
  }

  function openLeaderboardModal() {
    ensureLeaderboardModal();
    $id('modal-leaderboard').classList.remove('hidden');
    loadAndRenderLeaderboard();
  }

  async function loadAndRenderLeaderboard() {
    $id('lb-modal-title').innerHTML = `${lt().lbTitle}<span class="lb-version-pill">v2.1</span>`;
    $id('lb-modal-sub').textContent = lt().lbSubtitle;
    $id('btn-lb-edit-profile').textContent = profile.name ? lt().editProfileBtn : lt().setupBannerBtn;
    $id('btn-lb-refresh').textContent = lt().lbRefresh;
    updateBoardTabsUI();

    const joinWrap = $id('lb-join-wrap');
    if (!profile.name || !profile.name.trim()) {
      joinWrap.innerHTML = `
        <div class="lb-join-banner">
          <p>${lt().lbNotJoined}</p>
          <button id="btn-lb-join-now" class="primary-btn" style="padding:9px 16px;font-size:0.86rem;" type="button">${lt().lbJoinNow}</button>
        </div>
      `;
      $id('btn-lb-join-now').addEventListener('click', () => openProfileModal(false));
    } else {
      joinWrap.innerHTML = '';
    }

    const listEl = $id('lb-list');
    listEl.innerHTML = `<div class="lb-empty-box">${lt().lbLoading}</div>`;

    try {
      if (profile.name && profile.name.trim()) {
        await syncProfileToFirebase(true);
      }
      const rows = await fetchLeaderboardData();
      renderLeaderboardRows(rows);
    } catch (err) {
      listEl.innerHTML = `<div class="lb-empty-box" style="color:#C4126B;">${lt().lbError}</div>`;
    }
  }

  function renderLeaderboardRows(rawRows) {
    const listEl = $id('lb-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    const rows = getSortedBoard(rawRows || [], activeBoardTab);
    if (!rows.length) {
      listEl.innerHTML = `<div class="lb-empty-box">${lt().lbEmpty}</div>`;
      return;
    }

    const curWeek = getCurrentWeekKey();
    const totalStages = (typeof islandsData !== 'undefined' && Array.isArray(islandsData) && islandsData.length)
      ? islandsData.length
      : 15;

    rows.forEach((item, index) => {
      const rank = index + 1;
      const isMe = item.id === profile.id;
      const row = document.createElement('div');
      row.className = 'lb-row';
      if (rank === 1) row.classList.add('rank-1');
      if (rank === 2) row.classList.add('rank-2');
      if (rank === 3) row.classList.add('rank-3');
      if (isMe) row.classList.add('is-me');

      let rankHtml = `#${rank}`;
      let isMedal = false;
      if (rank === 1) { rankHtml = '🥇'; isMedal = true; }
      else if (rank === 2) { rankHtml = '🥈'; isMedal = true; }
      else if (rank === 3) { rankHtml = '🥉'; isMedal = true; }

      const avatarSrc = resolveAvatarSrc(item.avatarType, item.avatarStage, item.avatarData);
      const completed = Number(item.completedStages) || 0;
      const words = Number(item.learnedWords) || 0;
      const streak = Number(item.streak) || 0;
      const weeklyVal = item.weekKey === curWeek ? (Number(item.weeklyStars) || 0) : 0;
      const cheerCount = getTotalCheers(item);
      const cheered = hasCheeredToday(item);

      const starDisplay = activeBoardTab === 'weekly'
        ? `<div class="lb-stars-val weekly">🔥 +${weeklyVal} ⭐</div>`
        : `<div class="lb-stars-val">⭐ ${Number(item.stars) || 0}</div>`;

      let cheerHtml = '';
      if (isMe) {
        if (cheerCount > 0) {
          cheerHtml = `<div class="lb-cheer-row"><span class="lb-my-cheers">${lt().myCheersBadge(cheerCount)}</span></div>`;
        }
      } else {
        cheerHtml = `
          <div class="lb-cheer-row">
            <button class="lb-cheer-btn${cheered ? ' cheered' : ''}" type="button" ${cheered ? 'disabled' : ''}>
              ${cheered ? lt().cheeredBtn(cheerCount) : lt().cheerBtn(cheerCount)}
            </button>
          </div>
        `;
      }

      row.innerHTML = `
        <div class="lb-rank-num${isMedal ? ' medal' : ''}">${rankHtml}</div>
        <img class="lb-avatar" src="${avatarSrc}" alt="${esc(item.name)}" onerror="this.src='./images/1.jpg'" />
        <div class="lb-info">
          <div class="lb-name-line">
            <span class="lb-name-text">${esc(item.name)}</span>
            ${isMe ? `<span class="lb-me-tag">${lt().lbYouBadge}</span>` : ''}
          </div>
          <div class="lb-meta">
            ${lt().lbStageStat(completed, totalStages)} • ${lt().lbWordsStat(words)}${streak > 0 ? ` • 🔥${streak}` : ''}
          </div>
          ${cheerHtml}
        </div>
        <div class="lb-stars-col">
          ${starDisplay}
          <div class="lb-time-val">${formatRelativeTime(item.updatedAt)}</div>
        </div>
      `;

      const cheerBtn = row.querySelector('.lb-cheer-btn');
      if (cheerBtn && !cheered) {
        cheerBtn.addEventListener('click', () => sendCheerToPlayer(item));
      }

      listEl.appendChild(row);
    });
  }

  // ===== MODAL ĐẶT TÊN & CHỌN AVATAR =====
  function ensureProfileModal() {
    if ($id('modal-profile-setup')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-profile-setup';
    modal.className = 'modal profile-modal hidden';
    modal.innerHTML = `
      <div class="modal-content profile-modal-box">
        <div class="modal-header">
          <h2 id="profile-modal-title"></h2>
          <button id="btn-close-profile" class="close-btn" type="button">✕</button>
        </div>
        <p id="profile-modal-sub" class="lb-subtitle"></p>

        <div class="profile-preview-wrap">
          <img id="profile-preview-img" class="profile-preview-img" src="./images/1.jpg" alt="Preview" />
        </div>

        <div id="profile-name-label" class="profile-field-label"></div>
        <input id="profile-name-input" class="profile-name-input" type="text" maxlength="28" autocomplete="off" />

        <div id="profile-avatar-label" class="profile-field-label"></div>
        <input id="profile-file-input" type="file" accept="image/*" class="hidden" />
        <button id="btn-upload-avatar" class="profile-upload-btn" type="button"></button>
        <p id="profile-upload-hint" class="profile-upload-hint"></p>

        <div id="avatar-char-grid" class="avatar-char-grid"></div>

        <div class="profile-actions">
          <button id="btn-save-profile" class="primary-btn full-btn" type="button"></button>
          <button id="btn-later-profile" class="profile-later-btn" type="button"></button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => {
      profile.dismissedWelcome = true;
      saveProfileLocal();
      $id('modal-profile-setup').classList.add('hidden');
    };

    $id('btn-close-profile').addEventListener('click', closeModal);
    $id('btn-later-profile').addEventListener('click', closeModal);

    $id('btn-upload-avatar').addEventListener('click', () => {
      $id('profile-file-input').value = '';
      $id('profile-file-input').click();
    });

    $id('profile-file-input').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const compressed = await compressAvatarFile(file);
        draftAvatarType = 'custom';
        draftAvatarData = compressed;
        updateProfileDraftPreview();
      } catch (err) {
        alert(lt().uploadError);
      }
    });

    $id('btn-save-profile').addEventListener('click', handleSaveProfile);
    $id('profile-name-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSaveProfile();
    });
  }

  function openProfileModal(isWelcome = false) {
    ensureProfileModal();
    const unlocked = getUnlockedStagesSafe();

    draftAvatarType = profile.avatarType;
    draftAvatarStage = unlocked.includes(profile.avatarStage)
      ? profile.avatarStage
      : (unlocked[unlocked.length - 1] || 1);
    draftAvatarData = profile.avatarData || '';

    $id('profile-modal-title').textContent = lt().profileTitle;
    $id('profile-modal-sub').textContent = lt().profileSub;
    $id('profile-name-label').textContent = lt().nameLabel;
    $id('profile-name-input').placeholder = lt().namePlaceholder;
    $id('profile-name-input').value = profile.name || '';
    $id('profile-avatar-label').textContent = lt().avatarLabel;
    $id('btn-upload-avatar').textContent = lt().uploadBtn;
    $id('profile-upload-hint').textContent = lt().uploadHint;
    $id('btn-save-profile').textContent = lt().saveProfileBtn;
    $id('btn-save-profile').disabled = false;
    $id('btn-later-profile').textContent = lt().laterBtn;
    $id('btn-later-profile').classList.toggle('hidden', !isWelcome && !!profile.name);

    renderUnlockedAvatarChoices();
    updateProfileDraftPreview();
    $id('modal-profile-setup').classList.remove('hidden');
  }

  function renderUnlockedAvatarChoices() {
    const grid = $id('avatar-char-grid');
    grid.innerHTML = '';

    const unlocked = getUnlockedStagesSafe();
    unlocked.forEach((stageNum) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-char-btn';
      if (draftAvatarType === 'stage' && draftAvatarStage === stageNum) {
        btn.classList.add('selected');
      }
      btn.innerHTML = `
        <img src="${getStageImgSafe(stageNum)}" alt="Stage ${stageNum}" />
        <span>${lt().stageLabel(stageNum)}</span>
      `;
      btn.addEventListener('click', () => {
        draftAvatarType = 'stage';
        draftAvatarStage = stageNum;
        renderUnlockedAvatarChoices();
        updateProfileDraftPreview();
      });
      grid.appendChild(btn);
    });
  }

  function updateProfileDraftPreview() {
    const img = $id('profile-preview-img');
    if (!img) return;
    img.src = resolveAvatarSrc(draftAvatarType, draftAvatarStage, draftAvatarData);
    if (draftAvatarType === 'custom') {
      document.querySelectorAll('.avatar-char-btn').forEach((b) => b.classList.remove('selected'));
    }
  }

  async function handleSaveProfile() {
    const nameVal = $id('profile-name-input').value.trim();
    if (!nameVal) {
      alert(lt().nameRequired);
      $id('profile-name-input').focus();
      return;
    }

    const saveBtn = $id('btn-save-profile');
    saveBtn.disabled = true;
    saveBtn.textContent = lt().savingText;

    profile.name = nameVal.slice(0, 28);
    profile.avatarType = draftAvatarType;
    profile.avatarStage = draftAvatarStage;
    profile.avatarData = draftAvatarType === 'custom' ? draftAvatarData : '';
    profile.dismissedWelcome = true;
    saveProfileLocal();

    await syncProfileToFirebase(true);
    try {
      await fetchLeaderboardData();
    } catch (e) {}

    updateProfileBannerUI();
    if (typeof playSfx === 'function') playSfx('correct');

    $id('modal-profile-setup').classList.add('hidden');
    saveBtn.disabled = false;
    saveBtn.textContent = lt().saveProfileBtn;

    if ($id('modal-leaderboard') && !$id('modal-leaderboard').classList.contains('hidden')) {
      loadAndRenderLeaderboard();
    } else {
      openLeaderboardModal();
    }
  }

  // ===== KHỞI TẠO & TỰ ĐỘNG ĐỒNG BỘ =====
  function scheduleWelcomePromptIfNeeded() {
    if (profile.name || profile.dismissedWelcome) return;
    const checker = setInterval(() => {
      const startup = $id('modal-startup-quiz');
      const startupOpen = startup && !startup.classList.contains('hidden');
      if (!startupOpen) {
        clearInterval(checker);
        if (!profile.name && !profile.dismissedWelcome) {
          openProfileModal(true);
        }
      }
    }, 900);
  }

  function initLeaderboardAddon() {
    injectLeaderboardStyles();

    let tries = 0;
    const mountTimer = setInterval(() => {
      tries += 1;
      if (ensureProfileBannerUI() || tries > 45) {
        clearInterval(mountTimer);
        if (profile.name) {
          syncProfileToFirebase(true).then(() => fetchLeaderboardData().catch(() => {}));
        } else {
          fetchLeaderboardData().catch(() => {});
          scheduleWelcomePromptIfNeeded();
        }
      }
    }, 150);

    setInterval(() => {
      computePlayerStats();
      updateProfileBannerUI();
      if (profile.name) {
        syncProfileToFirebase(false);
      }
    }, 4000);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateProfileBannerUI();
          if ($id('modal-leaderboard') && !$id('modal-leaderboard').classList.contains('hidden')) {
            loadAndRenderLeaderboard();
          }
        }, 30);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLeaderboardAddon);
  } else {
    initLeaderboardAddon();
  }
})();
