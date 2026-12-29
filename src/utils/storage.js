// LocalStorage persistence for SoftSpeak v2.2 (30 one-minute levels + Daily Check-in Calendar)

const STORAGE_KEY = 'softspeak_state_v3';
const LEGACY_KEYS = ['softspeak_state_v2', 'softspeak_state_v1'];

export function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calcCurrentStreak(checkInDates = []) {
  if (!checkInDates || checkInDates.length === 0) return 0;
  const set = new Set(checkInDates);
  const cursor = new Date();
  const todayStr = getLocalDateStr(cursor);
  // If user hasn't checked in today yet, still count streak up through yesterday!
  if (!set.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(getLocalDateStr(cursor))) return 0;
  }
  let streak = 0;
  while (set.has(getLocalDateStr(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getThisWeekDays(checkInDates = []) {
  const set = new Set(checkInDates);
  const today = new Date();
  const todayStr = getLocalDateStr(today);
  // Monday = 0 ... Sunday = 6
  const dayOfWeek = (today.getDay() + 6) % 7;
  const labels = ['一', '二', '三', '四', '五', '六', '日'];
  return labels.map((label, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - dayOfWeek + i);
    const dateStr = getLocalDateStr(d);
    return {
      label,
      dayNum: d.getDate(),
      dateStr,
      isToday: dateStr === todayStr,
      checked: set.has(dateStr),
    };
  });
}

export function getCurrentMonthGrid(checkInDates = []) {
  const set = new Set(checkInDates);
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayStr = getLocalDateStr(now);
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // Mon-based
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startOffset; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({
      day,
      dateStr,
      isToday: dateStr === todayStr,
      checked: set.has(dateStr),
    });
  }
  return {
    year,
    monthLabel: `${year} 年 ${month + 1} 月`,
    cells,
  };
}

export const DEFAULT_SEED_REVIEW = [
  {
    id: 'seed-what-to-do',
    en: "I don't know what to do.",
    zh: '我不知道该做什么。',
    rhythm: "I don't **KNOW** what to **DO**.",
    orderTip: "记这 6 个简单词：「I don't know」+「what to do」，不用倒装超顺口！",
    blocks: [
      { en: "I don't know", zh: '我不知道', role: 'action' },
      { en: 'what to do.', zh: '做什么。', role: 'what' },
    ],
    reason: '来自你刚才的聊天 ✨',
    addedAt: Date.now() - 3600 * 1000,
    practiceCount: 0,
    mastered: false,
  },
  {
    id: 'seed-light-not-working',
    en: "The light isn't working.",
    zh: '灯坏了不亮了。',
    rhythm: "The **LIGHT** isn't **WORK**-ing.",
    orderTip: "东西坏了不用背复杂词，直接说「isn't working」最地道！",
    blocks: [
      { en: 'The light', zh: '这盏灯', role: 'who' },
      { en: "isn't working.", zh: '不亮了/坏了。', role: 'action' },
    ],
    reason: '来自你刚才的聊天 ✨',
    addedAt: Date.now() - 1800 * 1000,
    practiceCount: 0,
    mastered: false,
  },
];

export const DEFAULT_STATE = {
  speechRate: 0.75,
  assistLevel: 'nanny',
  voiceName: '',
  soundEnabled: true,
  beans: 15,
  levelStars: {}, // { [miniLevelId]: 1|2|3 }
  checkInDates: [], // ['2026-12-28', ...]
  todayDate: getLocalDateStr(),
  todayLevelsCleared: 0,
  todayChallenges: 0,
  reviewList: DEFAULT_SEED_REVIEW,
  favorites: [],
  aiConfig: {
    baseUrl: '',
    apiKey: '',
    model: 'gpt-4o-mini',
    persona: 'mia',
  },
};

export function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const k of LEGACY_KEYS) {
        const prev = localStorage.getItem(k);
        if (prev) {
          raw = prev;
          break;
        }
      }
    }
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    const today = getLocalDateStr();
    const merged = {
      ...DEFAULT_STATE,
      ...parsed,
      levelStars: { ...(parsed.levelStars || {}) },
      checkInDates: Array.isArray(parsed.checkInDates) ? parsed.checkInDates : [],
      aiConfig: {
        ...DEFAULT_STATE.aiConfig,
        ...(parsed.aiConfig || {}),
      },
    };
    if (merged.todayDate !== today) {
      merged.todayDate = today;
      merged.todayLevelsCleared = 0;
      merged.todayChallenges = 0;
    }
    return merged;
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function addOrUpdateReviewItem(list, item, reason = '有点卡壳，顺手记下来啦') {
  const cleanEn = (item.en || '').trim();
  if (!cleanEn) return list;
  const existingIdx = list.findIndex((x) => x.en.toLowerCase() === cleanEn.toLowerCase());
  if (existingIdx !== -1) {
    const updated = [...list];
    updated[existingIdx] = {
      ...updated[existingIdx],
      mastered: false,
      reason,
      addedAt: Date.now(),
    };
    return updated;
  }
  return [
    {
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      en: cleanEn,
      zh: item.zh || '',
      rhythm: item.rhythm || cleanEn,
      orderTip: item.orderTip || '慢速听两遍，把整句当成一个顺口的小词块记下来就好。',
      blocks: item.blocks || [{ en: cleanEn, zh: item.zh || '整句表达', role: 'action' }],
      wordNotes: item.wordNotes || {},
      reason,
      addedAt: Date.now(),
      practiceCount: 0,
      mastered: false,
    },
    ...list,
  ];
}

export function toggleFavoriteItem(list, item) {
  const cleanEn = (item.en || '').trim();
  const exists = list.some((x) => x.en.toLowerCase() === cleanEn.toLowerCase());
  if (exists) {
    return list.filter((x) => x.en.toLowerCase() !== cleanEn.toLowerCase());
  }
  return [
    {
      id: `fav-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      en: cleanEn,
      zh: item.zh || '',
      rhythm: item.rhythm || cleanEn,
      orderTip: item.orderTip || '',
      blocks: item.blocks || [{ en: cleanEn, zh: item.zh || '', role: 'action' }],
      wordNotes: item.wordNotes || {},
      savedAt: Date.now(),
    },
    ...list,
  ];
}
