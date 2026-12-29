// Turns each scenario in curriculum.js into a crisp 5-6 step playable game level:
// 1) Listen & Pick meaning (warm-up, zero pressure)
// 2) Lego Word-Order Puzzle (tap scrambled blocks to build the sentence!)
// 3) Interactive NPC Dialogue Choice (real conversational exchange)
// 4) Gentle Speak Finale (private whisper recording OR speech-to-text OR silent pass!)

import { SCENARIOS } from '../data/curriculum';

export const CHAPTERS = [
  {
    id: 'daily',
    num: 1,
    title: '第一章 · 咖啡馆日常闲聊',
    subtitle: '从最放松的话题开始，学会聊心情、吃什么、过周末',
    emoji: '☕',
    color: '#FBE9DC',
    accent: '#C7693F',
  },
  {
    id: 'short',
    num: 2,
    title: '第二章 · 超短万能金句',
    subtitle: '只有 2~5 个词！背会就能脱口而出的神仙接话句',
    emoji: '✨',
    color: '#FDF2D7',
    accent: '#9A6314',
  },
  {
    id: 'life',
    num: 3,
    title: '第三章 · 逛街点单 & 旅行实用',
    subtitle: '买咖啡、逛街说“我就看看”、出国住酒店一套通关',
    emoji: '🥐',
    color: '#E8F3EC',
    accent: '#3B7254',
  },
  {
    id: 'work',
    num: 4,
    title: '第四章 · 轻职场与科研寒暄',
    subtitle: '自然打招呼、礼貌请对方说慢点、3 句话汇报进度',
    emoji: '📚',
    color: '#F0ECF9',
    accent: '#5B498B',
  },
  {
    id: 'trade',
    num: 5,
    title: '第五章 · 外贸客户轻松聊',
    subtitle: '展会破冰、聊报价寄样品、接待看厂吃饭，地道又自然',
    emoji: '🌍',
    color: '#E6F1FA',
    accent: '#2D6086',
  },
];

// Deterministic shuffle so each level stays consistent and varied
function deterministicShuffle(arr, seedStr) {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
  }
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  // Ensure order actually changed when length >= 2
  if (copy.length >= 2 && copy.every((v, idx) => v === arr[idx])) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

// Pool of friendly Chinese distractors for Listen & Pick challenges
const DISTRACTOR_ZH = [
  '今天天气真不错，适合出门晒太阳。',
  '不好意思，请问洗手间在哪个方向？',
  '麻烦给我来一杯去冰的拿铁。',
  '我最近在看一部特别好笑的轻喜剧。',
  '这个周末我打算在家好好睡个懒觉。',
  '没关系，慢慢来一点都不着急。',
  '请问这里的 Wi-Fi 密码是多少呀？',
  '我今天太累了，只想早点躺下休息。',
  '这件衣服挺合身的，我就买它啦。',
  '我明天早上把整理好的结果发给你。',
  '听起来是个很棒的主意，我没意见！',
  '抱歉我没听清，能稍微说慢一点吗？',
  '谢谢你讲得这么清楚，这下完全懂了。',
  '今晚点外卖吧，我有点懒得出门。',
  '我们有现货样品，三天之内就能给您寄出。',
  '如果是试单，我们可以先从小批量开始合作。',
  '很高兴见到您，祝您回程一路平安！',
];

function buildDistractors(correctZh, seedStr) {
  const pool = DISTRACTOR_ZH.filter((d) => d !== correctZh && !correctZh.includes(d.slice(0, 4)));
  const shuffled = deterministicShuffle(pool, seedStr);
  return deterministicShuffle(
    [
      { text: correctZh, correct: true },
      { text: shuffled[0], correct: false },
      { text: shuffled[1], correct: false },
    ],
    `${seedStr}-opts`
  );
}

// Build ordered flat list of all 12 levels arranged by CHAPTERS
export const ORDERED_LEVELS = CHAPTERS.flatMap((ch) =>
  SCENARIOS.filter((s) => s.category === ch.id)
).map((sc, index) => ({
  ...sc,
  levelNumber: index + 1,
}));

export function getLevelById(id) {
  return ORDERED_LEVELS.find((l) => l.id === id) || ORDERED_LEVELS[0];
}

export function getNextLevel(currentId) {
  const idx = ORDERED_LEVELS.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx + 1 >= ORDERED_LEVELS.length) return null;
  return ORDERED_LEVELS[idx + 1];
}

/**
 * Generates a crisp 5-6 challenge sequence for a playable game level.
 * Challenge types:
 *  - 'listen_pick': Listen to 0.75x audio -> pick matching Chinese card
 *  - 'lego_build':  Tap scrambled color Lego blocks to assemble English sentence
 *  - 'chat_choice': Partner speaks -> pick 1 of 3 replies & hear it spoken
 *  - 'gentle_speak': Final low-pressure whisper/record/mic (or silent pass!)
 */
export function buildLevelChallenges(level) {
  if (!level) return [];

  // Type A: Ultra-short golden phrases pack (5 crisp game steps)
  if (level.type === 'phrases') {
    const p = level.phrases || [];
    const challenges = [];
    if (p[0]) {
      challenges.push({
        id: `${level.id}-c1`,
        kind: 'listen_pick',
        badge: '🎧 听音热身',
        prompt: '先听一遍，选出这句金句的意思',
        item: p[0],
        choices: buildDistractors(p[0].zh, `${level.id}-0`),
      });
    }
    if (p[1]) {
      challenges.push({
        id: `${level.id}-c2`,
        kind: 'lego_build',
        badge: '🧱 积木拼句',
        prompt: p[1].context || '把英文积木按顺序点起来！',
        item: p[1],
        tiles: deterministicShuffle(
          p[1].blocks.map((b, i) => ({ ...b, tileId: `t-${i}` })),
          `${level.id}-1`
        ),
      });
    }
    if (p[2]) {
      challenges.push({
        id: `${level.id}-c3`,
        kind: 'listen_pick',
        badge: '🎧 听音闯关',
        prompt: p[2].context || '听一听，这句是什么意思？',
        item: p[2],
        choices: buildDistractors(p[2].zh, `${level.id}-2`),
      });
    }
    if (p[3]) {
      challenges.push({
        id: `${level.id}-c4`,
        kind: 'lego_build',
        badge: '🧱 积木拼句',
        prompt: p[3].context || '点选词块拼出地道短句！',
        item: p[3],
        tiles: deterministicShuffle(
          p[3].blocks.map((b, i) => ({ ...b, tileId: `t-${i}` })),
          `${level.id}-3`
        ),
      });
    }
    if (p[4]) {
      challenges.push({
        id: `${level.id}-c5`,
        kind: 'gentle_speak',
        badge: '🎙️ 轻声通关挑战',
        prompt: p[4].context || '最后一关！轻轻跟读一遍，或者默读也能通关',
        item: p[4],
      });
    }
    return challenges;
  }

  // Type B: Multi-turn dialogue scenario -> 6 varied, super-fun game steps!
  const t = level.turns || [];
  const challenges = [];

  // Step 1: Listen & Pick from Turn 0's first reply (super intuitive warm-up)
  if (t[0] && t[0].options[0]) {
    challenges.push({
      id: `${level.id}-c1`,
      kind: 'listen_pick',
      badge: '🎧 第 1 关热身 · 听音秒懂',
      prompt: '听一听这句超常用的回复，选出它的意思',
      item: t[0].options[0],
      choices: buildDistractors(t[0].options[0].zh, `${level.id}-t0`),
    });
  }

  // Step 2: Lego Word-Order Puzzle on Turn 0's key reply (or option 2 if it has 3+ blocks)
  if (t[0]) {
    const legoItem =
      t[0].options.find((o) => o.blocks && o.blocks.length >= 3) || t[0].options[0];
    challenges.push({
      id: `${level.id}-c2`,
      kind: 'lego_build',
      badge: '🧱 语序搭积木',
      prompt: '像搭积木一样，按英文顺序点选词块！',
      item: legoItem,
      tiles: deterministicShuffle(
        legoItem.blocks.map((b, i) => ({ ...b, tileId: `t0-${i}` })),
        `${level.id}-lego1`
      ),
    });
  }

  // Step 3: Live NPC Chat Choice (Turn 1)
  if (t[1]) {
    challenges.push({
      id: `${level.id}-c3`,
      kind: 'chat_choice',
      badge: '💬 情景实战接话',
      prompt: `${level.partner.name} 对你说话啦，选一句最顺眼的回 TA！`,
      partner: level.partner,
      partnerLine: t[1].partnerLine,
      options: t[1].options,
    });
  }

  // Step 4: Second Lego Puzzle (Turn 2)
  if (t[2]) {
    const legoItem2 =
      t[2].options.find((o) => o.blocks && o.blocks.length >= 3) || t[2].options[0];
    challenges.push({
      id: `${level.id}-c4`,
      kind: 'lego_build',
      badge: '🧱 语序搭积木',
      prompt: '再来拼一句地道表达，手感越来越顺啦！',
      item: legoItem2,
      tiles: deterministicShuffle(
        legoItem2.blocks.map((b, i) => ({ ...b, tileId: `t2-${i}` })),
        `${level.id}-lego2`
      ),
    });
  }

  // Step 5: Live NPC Chat Choice (Turn 3)
  if (t[3]) {
    challenges.push({
      id: `${level.id}-c5`,
      kind: 'chat_choice',
      badge: '💬 情景收尾对话',
      prompt: `再接住 ${level.partner.name} 最后一句，马上通关！`,
      partner: level.partner,
      partnerLine: t[3].partnerLine,
      options: t[3].options,
    });
  }

  // Step 6: Gentle Speak Finale (picks the cleanest, shortest signature line of the level!)
  const speakCandidate =
    (t[1] && t[1].options[0]) || (t[0] && t[0].options[0]);
  if (speakCandidate) {
    challenges.push({
      id: `${level.id}-c6`,
      kind: 'gentle_speak',
      badge: '🎙️ 轻声通关收官',
      prompt: '前面已经听熟拼熟啦！试试小声跟读这句（不想出声点下方直接默读通关）',
      item: speakCandidate,
    });
  }

  return challenges;
}
