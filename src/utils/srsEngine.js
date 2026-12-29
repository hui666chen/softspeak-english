// Silent Ebbinghaus Forgetting-Curve Spaced Repetition Engine (SRS)
// Intervals: Stage 0 -> 1d -> 3d -> 7d -> 15d -> Stage 5 (Mastered / 永久刻进嘴里)

export const SRS_INTERVAL_DAYS = [1, 3, 7, 15, 30];

export const SRS_STAGE_META = [
  { stage: 0, label: '初见面', short: '新学', color: '#E8926B', pct: 20, nextText: '明天顺手闪回' },
  { stage: 1, label: '1 天巩固', short: 'Lv.1', color: '#E8A849', pct: 40, nextText: '3 天后复盘' },
  { stage: 2, label: '3 天留存', short: 'Lv.2', color: '#7BB07E', pct: 60, nextText: '7 天后复盘' },
  { stage: 3, label: '7 天长记', short: 'Lv.3', color: '#5C9172', pct: 80, nextText: '15 天后复盘' },
  { stage: 4, label: '15 天熟练', short: 'Lv.4', color: '#478062', pct: 92, nextText: '30 天终极巩固' },
  { stage: 5, label: '刻进嘴里', short: '已焊牢', color: '#2F6B4C', pct: 100, nextText: '已入长期记忆 🏆' },
];

const DAY_MS = 24 * 60 * 60 * 1000;

export function getStageInfo(stage = 0) {
  const clamped = Math.max(0, Math.min(SRS_STAGE_META.length - 1, stage));
  return SRS_STAGE_META[clamped];
}

export function formatNextReviewLabel(nextReviewAt, stage = 0) {
  if (stage >= 5) return '已焊进长期记忆 🏆';
  const diffMs = nextReviewAt - Date.now();
  if (diffMs <= 0) return '🔔 今天刚好到遗忘点，等你闪回';
  const days = Math.max(1, Math.ceil(diffMs / DAY_MS));
  if (days === 1) return '明天自动提醒复习';
  return `${days} 天后自动提醒复习`;
}

/**
 * Record a freshly learned hero phrase or review outcome on the Ebbinghaus curve.
 */
export function recordSrsResult(srsBank = {}, phrase, rememberedCleanly = true) {
  if (!phrase || !phrase.en) return srsBank;
  const key = phrase.id || phrase.en.toLowerCase().trim();
  const prev = srsBank[key];
  const now = Date.now();

  let nextStage;
  if (!prev) {
    // First time learning today -> schedule 1-day Ebbinghaus check tomorrow!
    nextStage = rememberedCleanly ? 1 : 0;
  } else if (rememberedCleanly) {
    nextStage = Math.min(5, (prev.stage || 0) + 1);
  } else {
    // Gentle drop back to catch forgetting before it fades (never harsh!)
    nextStage = Math.max(0, (prev.stage || 1) - 1);
  }

  const intervalDays =
    nextStage >= 5 ? 60 : SRS_INTERVAL_DAYS[Math.max(0, nextStage - 1)] || 1;
  const nextReviewAt = now + intervalDays * DAY_MS;

  return {
    ...srsBank,
    [key]: {
      id: key,
      en: phrase.en,
      zh: phrase.zh || '',
      rhythm: phrase.rhythm || phrase.en,
      orderTip: phrase.orderTip || '',
      blocks: phrase.blocks || [],
      wordNotes: phrase.wordNotes || {},
      emoji: phrase.emoji || '✨',
      stage: nextStage,
      reviewCount: (prev?.reviewCount || 0) + 1,
      lastReviewedAt: now,
      nextReviewAt,
    },
  };
}

/**
 * Return up to `limit` due phrases whose Ebbinghaus forgetting point has arrived.
 */
export function getDueSrsPhrases(srsBank = {}, limit = 1) {
  const now = Date.now();
  return Object.values(srsBank)
    .filter((entry) => entry && entry.stage < 5 && entry.nextReviewAt <= now)
    .sort((a, b) => a.nextReviewAt - b.nextReviewAt)
    .slice(0, limit);
}

/**
 * Return all learned phrases sorted by soonest review first (for Memory Vault display).
 */
export function getAllSrsPhrases(srsBank = {}) {
  return Object.values(srsBank)
    .filter(Boolean)
    .sort((a, b) => {
      if (a.stage >= 5 && b.stage < 5) return 1;
      if (b.stage >= 5 && a.stage < 5) return -1;
      return (a.nextReviewAt || 0) - (b.nextReviewAt || 0);
    });
}
