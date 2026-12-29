// SoftSpeak v5.0 — Duolingo 4-Angle Single-Hero Drill + Liulishuo Blind Recall + Ebbinghaus Warm-up!
// Each 1-minute stage focuses deeply on ONE hilarious/practical hero sentence so you ACTUALLY remember it:
//   [Optional Step 0] 🧠 遗忘曲线闪回 (10s blind recall of a due Ebbinghaus card from 1/3/7 days ago!)
//   Step 1: 🎧 听音认脸熟 (Listen & pick meaning of the Hero Phrase)
//   Step 2: 🧱 积木拼这句 (Build the EXACT SAME Hero Phrase with color Lego blocks!)
//   Step 3: ⚡ 闪电填空 OR 🙈 遮字掏出来 (Active recall on the EXACT SAME Hero Phrase!)
//   Step 4: 🎭 小剧场实战演出来 (NPC speaks setup -> YOU fire back the EXACT SAME Hero Phrase!)

import { SCENARIOS } from '../data/curriculum';

export const CHAPTERS = [
  {
    id: 'vibe',
    num: 1,
    title: '美剧高频嘴替',
    subtitle: '2~4 个简单词演活美剧主角，开口超带感',
    emoji: '🎭',
    color: '#FDF2D7',
    accent: '#9A6314',
  },
  {
    id: 'mood',
    num: 2,
    title: '摸鱼、吃货与吃瓜',
    subtitle: '打工人自救、减肥破功、闺蜜吃瓜，句句有梗',
    emoji: '🦥',
    color: '#FBE9DC',
    accent: '#C7693F',
  },
  {
    id: 'street',
    num: 3,
    title: '逛街剁手 & 旅游救急',
    subtitle: '社恐逛街、手机没电、找厕所去冰，真能救命',
    emoji: '🛍️',
    color: '#E8F3EC',
    accent: '#3B7254',
  },
  {
    id: 'trade',
    num: 4,
    title: '外贸名场面小剧场',
    subtitle: '展会留客、老外砍价反杀、带老外吃中国火锅！',
    emoji: '🌍',
    color: '#E6F1FA',
    accent: '#2D6086',
  },
];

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
  if (copy.length >= 2 && copy.every((v, idx) => v === arr[idx])) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

const DISTRACTOR_ZH = [
  '我手机彻底没电关机了！',
  '减肥明天再开始！',
  '这可不怪我！',
  '咖啡真是救了我一命！',
  '快拿走我的钱，我要买！',
  '不是吧，真的假的？',
  '哈哈，您这砍价要我命啦！',
  '小心哦，超级烫！',
  '干杯！祝咱们生意红火！',
  '我就随便逛逛，谢谢！',
  '成交！握手一言为定！',
  '现在到周五了吗？',
  '送您一个免费小礼物！',
  '祝您平安飞回家！',
  '你可以的，冲呀！',
  '小事一桩别在意！',
];

function buildDistractors(correctZh, seedStr) {
  const pool = DISTRACTOR_ZH.filter((d) => d !== correctZh && !correctZh.includes(d.slice(0, 3)));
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

/**
 * Extract 1-Minute Single-Hero Stages directly from SCENARIOS (100% existing studio MP3s!)
 */
function buildOrderedHeroStages() {
  const stages = [];

  for (const ch of CHAPTERS) {
    const chScenarios = SCENARIOS.filter((s) => s.category === ch.id);
    for (const sc of chScenarios) {
      if (sc.type === 'phrases') {
        // Each standout phrase becomes its own 1-minute mastery stage!
        (sc.phrases || []).slice(0, 3).forEach((p, idx) => {
          stages.push({
            id: `${sc.id}__h${idx}`,
            category: sc.category,
            emoji: sc.emoji,
            title: `${p.zh.replace(/[！!。?？]+$/, '')}`,
            subtitle: p.context || sc.subtitle,
            duration: '1 分钟',
            hero: { ...p, id: `${sc.id}__h${idx}`, emoji: sc.emoji },
            partner: { name: 'Mia', role: '美剧陪演搭子', avatar: '🎭' },
            partnerLine: null,
            useFillBlank: idx % 2 === 0 && Boolean(p.blankWord),
          });
        });
      } else {
        // Pick the 3 punchiest turns from each dialogue skit -> each turn's hero reply is 1 focused 1-min stage!
        const turns = sc.turns || [];
        const pickIndices = [0, 1, 2, 3].filter((i) => turns[i]);
        pickIndices.slice(0, 3).forEach((tIdx) => {
          const turn = turns[tIdx];
          const heroOpt = turn.options[0];
          if (!heroOpt) return;
          stages.push({
            id: `${sc.id}__t${tIdx}`,
            category: sc.category,
            emoji: sc.emoji,
            title: `${sc.title.split('·')[0].trim()} · ${heroOpt.zh.replace(/[！!。?？]+$/, '')}`,
            subtitle: `学会这一句「${heroOpt.zh}」，4 步彻底刻进嘴里！`,
            duration: '1 分钟',
            hero: { ...heroOpt, id: `${sc.id}__t${tIdx}`, emoji: sc.emoji },
            partner: sc.partner,
            partnerLine: turn.partnerLine,
            useFillBlank: tIdx % 2 === 1 && Boolean(heroOpt.blankWord),
          });
        });
      }
    }
  }

  return stages.map((st, idx) => ({
    ...st,
    levelNumber: idx + 1,
  }));
}

export const ORDERED_LEVELS = buildOrderedHeroStages();

export function getLevelById(id) {
  return ORDERED_LEVELS.find((l) => l.id === id) || ORDERED_LEVELS[0];
}

export function getNextLevel(currentId) {
  const idx = ORDERED_LEVELS.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx + 1 >= ORDERED_LEVELS.length) return ORDERED_LEVELS[0];
  return ORDERED_LEVELS[idx + 1];
}

/**
 * Build the 4-Step Single-Hero Mastery Loop (+ optional Step 0 Ebbinghaus SRS flashback!)
 */
export function buildLevelChallenges(level, dueSrsCard = null) {
  if (!level || !level.hero) return [];
  const hero = level.hero;
  const challenges = [];

  // Optional Step 0: Automatic Ebbinghaus Forgetting-Curve Flashback (10 seconds!)
  if (dueSrsCard && dueSrsCard.en && dueSrsCard.en.toLowerCase() !== hero.en.toLowerCase()) {
    challenges.push({
      id: `srs-${dueSrsCard.id}`,
      kind: 'blind_recall',
      isSrsReview: true,
      srsStage: dueSrsCard.stage || 1,
      badge: '🧠 遗忘曲线闪回 · 10 秒热身',
      prompt: '布丁掐指一算，这句刚好到遗忘点啦！看中文还能在脑子里想出来吗？',
      item: dueSrsCard,
    });
  }

  // Step 1: Listen & Pick meaning (Input — recognize the hero phrase)
  challenges.push({
    id: `${level.id}-s1`,
    kind: 'listen_pick',
    badge: '🎧 第 1 步 · 先认脸熟',
    prompt: hero.context || '先听一遍今天的主角神句，猜猜它有多好玩！',
    item: hero,
    choices: buildDistractors(hero.zh, `${level.id}-s1`),
  });

  // Step 2: Lego Word-Order Puzzle (Semi-output — build THAT SAME hero phrase!)
  const blocks =
    hero.blocks && hero.blocks.length >= 2
      ? hero.blocks
      : hero.en.split(/\s+/).map((w) => ({ en: w, zh: '', role: 'action' }));
  challenges.push({
    id: `${level.id}-s2`,
    kind: 'lego_build',
    badge: '🧱 第 2 步 · 亲手拼这句',
    prompt: '还是刚才这句！咔哒咔哒按顺序拼出来，语序立刻刻进脑子',
    item: { ...hero, blocks },
    tiles: deterministicShuffle(
      blocks.map((b, i) => ({ ...b, tileId: `t-${i}` })),
      `${level.id}-s2`
    ),
  });

  // Step 3: Active Recall (Liulishuo Blind Recall OR Duolingo Lightning Fill-Blank on THAT SAME phrase!)
  if (level.useFillBlank && hero.blankWord && hero.blankChoices) {
    const escaped = hero.blankWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const masked = hero.en.replace(new RegExp(`\\b${escaped}\\b`, 'i'), '_____');
    challenges.push({
      id: `${level.id}-s3`,
      kind: 'fill_blank',
      badge: '⚡ 第 3 步 · 挖空考考你',
      prompt: '把最灵魂的那个词挖掉啦，凭刚才的记忆秒填回去！',
      item: hero,
      maskedEn: masked,
      answer: hero.blankWord,
      options: deterministicShuffle(hero.blankChoices, `${level.id}-s3`),
    });
  } else {
    challenges.push({
      id: `${level.id}-s3`,
      kind: 'blind_recall',
      badge: '🙈 第 3 步 · 遮字掏出来',
      prompt: '把英文遮起来啦！看中文在脑子里回想 2 秒，看能不能自己掏出来',
      item: hero,
    });
  }

  // Step 4: Live Skit Dubbing / Output (Use THAT SAME hero phrase in real action!)
  challenges.push({
    id: `${level.id}-s4`,
    kind: 'gentle_speak',
    badge: '🎭 第 4 步 · 小剧场用掉它！',
    prompt: level.partnerLine
      ? `${level.partner.name} 刚说完话！把你刚练熟的这句甩回去（录音/开麦/默读都行）`
      : '已经练了 3 遍超熟啦！轻轻演一遍这句台词，立刻盖上今日印章 ☕',
    item: hero,
    partner: level.partnerLine ? level.partner : null,
    partnerLine: level.partnerLine || null,
  });

  return challenges;
}
