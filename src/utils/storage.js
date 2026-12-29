// LocalStorage persistence for SoftSpeak v2.0 (gamified levels, stars, coffee beans, notebook)

const STORAGE_KEY = 'softspeak_state_v2';
const LEGACY_KEY = 'softspeak_state_v1';

export const DEFAULT_SEED_REVIEW = [
  {
    id: 'seed-what-to-do',
    en: "I usually don't know what to do.",
    zh: '我通常不知道该干点什么。',
    rhythm: "I **U**-su-al-ly don't **KNOW** what to **DO**.",
    orderTip: "中文习惯说“不知道我应该做什么”，英文放在 don't know 后面不用倒装，直接接「what to do」最地道！",
    blocks: [
      { en: 'I usually', zh: '我通常', role: 'who' },
      { en: "don't know", zh: '不知道', role: 'action' },
      { en: 'what to do', zh: '该做什么', role: 'what' },
    ],
    reason: '来自你刚才的聊天 ✨',
    addedAt: Date.now() - 3600 * 1000,
    practiceCount: 0,
    mastered: false,
  },
  {
    id: 'seed-light-not-working',
    en: "The light isn't working, and it's hard on my eyes.",
    zh: '灯坏了不亮，看书太伤眼睛了。',
    rhythm: "The **LIGHT** isn't **WORK**-ing, and it's **HARD** on my **EYES**.",
    orderTip: "“灯坏了”用「isn't working」；“伤眼睛”直接套「hard on my eyes」超自然！",
    blocks: [
      { en: 'The light', zh: '这盏灯', role: 'who' },
      { en: "isn't working", zh: '不亮了/坏了', role: 'action' },
      { en: "and it's hard on my eyes", zh: '而且很伤眼睛', role: 'extra' },
    ],
    reason: '来自你刚才的聊天 ✨',
    addedAt: Date.now() - 1800 * 1000,
    practiceCount: 0,
    mastered: false,
  },
];

export const DEFAULT_STATE = {
  speechRate: 0.75, // 0.75 | 1.0
  assistLevel: 'nanny', // 'nanny' | 'minimal'
  voiceName: '',
  soundEnabled: true,
  // Gamification
  beans: 15, // ☕ starter warm gift!
  levelStars: {}, // { [levelId]: 1 | 2 | 3 }
  todayDate: new Date().toISOString().slice(0, 10),
  todayChallenges: 0,
  streakDays: 1,
  lastPracticeDate: '',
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
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    const today = new Date().toISOString().slice(0, 10);
    const merged = {
      ...DEFAULT_STATE,
      ...parsed,
      levelStars: { ...(parsed.levelStars || {}) },
      aiConfig: {
        ...DEFAULT_STATE.aiConfig,
        ...(parsed.aiConfig || {}),
      },
    };
    if (merged.todayDate !== today) {
      merged.todayDate = today;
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
