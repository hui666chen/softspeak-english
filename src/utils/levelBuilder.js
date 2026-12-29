// Splits the 10 hilarious, practical mini-skits into 20 bite-sized 1-minute check-in cards (3 fun steps each!)
// Variety of 5 Duolingo-style game modes:
//   - listen_pick  (🎧 盲听猜梗)
//   - fill_blank   (⚡ 闪电填空)
//   - lego_build   (🧱 彩色积木拼句)
//   - chat_choice  (🎭 小剧场过招)
//   - gentle_speak (🎙️ 轻声配音秀)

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

const MINI_TITLES = {
  'vibe-drama': { a: '美剧嘴替（上）· 甩锅与打气', b: '美剧嘴替（下）· 包在我身上' },
  'vibe-chat': { a: '绝绝子接话（上）· 小事一桩', b: '绝绝子接话（下）· 英明决定' },
  'mood-lazy': { a: '摸鱼自救（上）· 咖啡救我一命', b: '摸鱼自救（下）· 到周五了吗？' },
  'mood-foodie': { a: '吃货破功（上）· 减肥明天再说', b: '吃货破功（下）· 再吃最后一口' },
  'mood-gossip': { a: '闺蜜吃瓜（上）· 快全告诉我！', b: '闺蜜吃瓜（下）· 不是吧真的吗' },
  'street-shop': { a: '社恐逛街（上）· 我就随便看看', b: '社恐逛街（下）· 快拿走我的钱' },
  'street-sos': { a: '旅游救急（上）· 我手机没电了！', b: '旅游救急（下）· 千万别加冰！' },
  'trade-booth': { a: '展会社牛（上）· 等等快看这个！', b: '展会社牛（下）· 现货 & 加好友' },
  'trade-bargain': { a: '砍价拉锯（上）· 哥你要我命啦', b: '砍价拉锯（下）· 握手成交！' },
  'trade-hotpot': { a: '带老外吃火锅（上）· 小心超级烫', b: '带老外吃火锅（下）· 干杯 & 送机' },
};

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

function makeFillBlankChallenge(id, item, prompt, seedStr) {
  if (!item || !item.blankWord || !item.blankChoices) return null;
  const escaped = item.blankWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const masked = item.en.replace(new RegExp(`\\b${escaped}\\b`, 'i'), '_____');
  return {
    id,
    kind: 'fill_blank',
    badge: '⚡ 闪电填空',
    prompt: prompt || '点下面最对味的单词，把这句神句补完整！',
    item,
    maskedEn: masked,
    answer: item.blankWord,
    options: deterministicShuffle(item.blankChoices, seedStr),
  };
}

export const ORDERED_LEVELS = CHAPTERS.flatMap((ch) =>
  SCENARIOS.filter((s) => s.category === ch.id).flatMap((sc) => {
    const names = MINI_TITLES[sc.id] || {
      a: `${sc.title}（上）`,
      b: `${sc.title}（下）`,
    };
    return [
      {
        ...sc,
        id: `${sc.id}__a`,
        baseScenarioId: sc.id,
        part: 'a',
        title: names.a,
        duration: '1 分钟',
      },
      {
        ...sc,
        id: `${sc.id}__b`,
        baseScenarioId: sc.id,
        part: 'b',
        title: names.b,
        duration: '1 分钟',
      },
    ];
  })
).map((lvl, index) => ({
  ...lvl,
  levelNumber: index + 1,
}));

export function getLevelById(id) {
  return ORDERED_LEVELS.find((l) => l.id === id) || ORDERED_LEVELS[0];
}

export function getNextLevel(currentId) {
  const idx = ORDERED_LEVELS.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx + 1 >= ORDERED_LEVELS.length) return ORDERED_LEVELS[0];
  return ORDERED_LEVELS[idx + 1];
}

export function buildLevelChallenges(level) {
  if (!level) return [];

  // Type A: Expressive Phrases -> Listen -> Fill Blank / Lego -> Gentle Dubbing
  if (level.type === 'phrases') {
    const p = level.phrases || [];
    if (level.part === 'a') {
      const step2 =
        makeFillBlankChallenge(`${level.id}-2`, p[1], p[1]?.context, `${level.id}-fb`) || {
          id: `${level.id}-2`,
          kind: 'lego_build',
          badge: '🧱 积木拼句',
          prompt: p[1]?.context || '点积木拼出来！',
          item: p[1],
          tiles: deterministicShuffle(
            (p[1]?.blocks || []).map((b, i) => ({ ...b, tileId: `ta-${i}` })),
            `${level.id}-1`
          ),
        };
      return [
        p[0] && {
          id: `${level.id}-1`,
          kind: 'listen_pick',
          badge: '🎧 盲听猜梗',
          prompt: p[0].context || '先听真人原声，猜猜老外在说什么！',
          item: p[0],
          choices: buildDistractors(p[0].zh, `${level.id}-0`),
        },
        step2,
        p[2] && {
          id: `${level.id}-3`,
          kind: 'gentle_speak',
          badge: '🎙️ 轻声配音秀',
          prompt: p[2].context || '轮到你配音啦！轻轻跟读（或点下面默读打卡）',
          item: p[2],
        },
      ].filter(Boolean);
    }

    // part === 'b'
    return [
      p[3] && {
        id: `${level.id}-1`,
        kind: 'listen_pick',
        badge: '🎧 盲听猜梗',
        prompt: p[3].context || '听原声，选出最贴切的意思！',
        item: p[3],
        choices: buildDistractors(p[3].zh, `${level.id}-3`),
      },
      p[4] && {
        id: `${level.id}-2`,
        kind: 'lego_build',
        badge: '🧱 积木拼句',
        prompt: p[4].context || '把彩色积木按顺序拼好！',
        item: p[4],
        tiles: deterministicShuffle(
          p[4].blocks.map((b, i) => ({ ...b, tileId: `tb-${i}` })),
          `${level.id}-4`
        ),
      },
      p[3] && {
        id: `${level.id}-3`,
        kind: 'gentle_speak',
        badge: '🎙️ 轻声配音秀',
        prompt: '最后一句配音打卡，拿下今日咖啡印章！',
        item: p[3],
      },
    ].filter(Boolean);
  }

  // Type B: Funny Mini-Skits split into Part A (3 fun steps!) & Part B (3 fun steps!)
  const t = level.turns || [];

  if (level.part === 'a') {
    const turn0 = t[0];
    const turn1 = t[1];
    const blankCand = turn0?.options.find((o) => o.blankWord) || turn0?.options[0];
    const step2 =
      makeFillBlankChallenge(
        `${level.id}-2`,
        blankCand,
        `填进那个最灵魂的单词，完成「${blankCand?.zh}」`,
        `${level.id}-fb0`
      ) || {
        id: `${level.id}-2`,
        kind: 'lego_build',
        badge: '🧱 积木拼句',
        prompt: '按顺序点积木拼出来！',
        item: blankCand,
        tiles: deterministicShuffle(
          (blankCand?.blocks || []).map((b, i) => ({ ...b, tileId: `t0-${i}` })),
          `${level.id}-lego`
        ),
      };

    return [
      turn0 && turn0.options[0] && {
        id: `${level.id}-1`,
        kind: 'listen_pick',
        badge: '🎧 盲听猜梗',
        prompt: '先听一句超有梗的真人原声，猜猜什么意思！',
        item: turn0.options[0],
        choices: buildDistractors(turn0.options[0].zh, `${level.id}-t0`),
      },
      step2,
      turn1 && {
        id: `${level.id}-3`,
        kind: 'chat_choice',
        badge: '🎭 小剧场过招',
        prompt: `${level.partner.name} 说话啦，选一句最绝的接住 TA 就打卡！`,
        partner: level.partner,
        partnerLine: turn1.partnerLine,
        options: turn1.options,
      },
    ].filter(Boolean);
  }

  // Part B: Lego Puzzle + Skit Reply + Dubbing Finale!
  const turn2 = t[2];
  const turn3 = t[3];
  const legoItem =
    turn2 && (turn2.options.find((o) => o.blocks && o.blocks.length >= 2) || turn2.options[0]);
  const speakItem = (turn3 && turn3.options[0]) || (turn2 && turn2.options[0]);

  return [
    legoItem && {
      id: `${level.id}-1`,
      kind: 'lego_build',
      badge: '🧱 积木拼句',
      prompt: '咔哒咔哒！按顺序点积木拼出这句神句',
      item: legoItem,
      tiles: deterministicShuffle(
        legoItem.blocks.map((b, i) => ({ ...b, tileId: `t2-${i}` })),
        `${level.id}-lego2`
      ),
    },
    turn3 && {
      id: `${level.id}-2`,
      kind: 'chat_choice',
      badge: '🎭 小剧场收尾',
      prompt: `再接住 ${level.partner.name} 这句，马上配音打卡！`,
      partner: level.partner,
      partnerLine: turn3.partnerLine,
      options: turn3.options,
    },
    speakItem && {
      id: `${level.id}-3`,
      kind: 'gentle_speak',
      badge: '🎙️ 轻声配音秀',
      prompt: '演一下这句名台词！（不想出声点下面默读直接盖章）',
      item: speakItem,
    },
  ].filter(Boolean);
}
