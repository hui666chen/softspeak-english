// Splits the 15 curriculum topics into 30 bite-sized 1-minute micro-levels (3 steps each!)
// Perfect for a 30-day "1 minute a day" daily check-in habit!

import { SCENARIOS } from '../data/curriculum';

export const CHAPTERS = [
  {
    id: 'short',
    num: 1,
    title: '第一章 · 2~4 词开口破冰',
    subtitle: '第 1~6 关：超短初中词，每天 1 分钟轻松建立自信',
    emoji: '✨',
    color: '#FDF2D7',
    accent: '#9A6314',
  },
  {
    id: 'daily',
    num: 2,
    title: '第二章 · 轻松日常闲聊',
    subtitle: '第 7~12 关：4~6 词简单句，聊累了、吃啥、过周末',
    emoji: '☕',
    color: '#FBE9DC',
    accent: '#C7693F',
  },
  {
    id: 'life',
    num: 3,
    title: '第三章 · 点餐逛街 & 住酒店',
    subtitle: '第 13~18 关：简单短句搞定点咖啡、买东西、问 Wi-Fi',
    emoji: '🥐',
    color: '#E8F3EC',
    accent: '#3B7254',
  },
  {
    id: 'work',
    num: 4,
    title: '第四章 · 简单社交与沟通',
    subtitle: '第 19~24 关：打招呼、请说慢点、3 词同步进度',
    emoji: '📚',
    color: '#F0ECF9',
    accent: '#5B498B',
  },
  {
    id: 'trade',
    num: 5,
    title: '第五章 · 外贸生意轻松入门',
    subtitle: '第 25~30 关：全用初中简单词，递样品、聊价、接客户',
    emoji: '🌍',
    color: '#E6F1FA',
    accent: '#2D6086',
  },
];

// Friendly short titles for each half so every 1-minute mini-level feels clear and distinct
const MINI_TITLES = {
  'short-react': { a: '万能接话（上）· 3 句超短回应', b: '万能接话（下）· 收到 & 别客气' },
  'short-mood': { a: '说心情（上）· 累了 & 歇会儿', b: '说心情（下）· 够了 & 感觉超棒' },
  'short-rescue': { a: '救场句（上）· 等一下 & 查一下', b: '救场句（下）· 再说一遍 & 慢点说' },
  'daily-unwind': { a: '忙完喘口气（上）· 聊累了', b: '忙完喘口气（下）· 歇会儿晚安' },
  'daily-food': { a: '晚饭吃什么（上）· 吃面或外卖', b: '晚饭吃什么（下）· 不吃辣 & AA' },
  'daily-weekend': { a: '周末怎么过（上）· 睡懒觉宅家', b: '周末怎么过（下）· 分享好剧' },
  'life-cafe': { a: '咖啡馆点单（上）· 冰拿铁少冰', b: '咖啡馆点单（下）· 带走 & 刷卡' },
  'life-shopping': { a: '逛街买东西（上）· 随便看看', b: '逛街买东西（下）· 买单 & 要袋子' },
  'life-travel': { a: '住酒店问路（上）· 订房问 Wi-Fi', b: '住酒店问路（下）· 退房 & 找商店' },
  'work-greet': { a: '新朋友破冰（上）· 轻松打招呼', b: '新朋友破冰（下）· 开始 & 共享屏幕' },
  'work-ask': { a: '礼貌请教（上）· 请说慢一点', b: '礼貌请教（下）· 记笔记 & 道谢' },
  'work-update': { a: '同步进度（上）· 修好跑得顺', b: '同步进度（下）· 明天发你' },
  'trade-expo': { a: '展会破冰（上）· 迎客 & 递样品', b: '展会破冰（下）· 问数量加好友' },
  'trade-quote': { a: '聊价寄样（上）· 简单接砍价', b: '聊价寄样（下）· 三天发货跟单' },
  'trade-dinner': { a: '接待客户（上）· 接人 & 逛厂', b: '接待客户（下）· 问忌口 & 送机' },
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

// Expand 15 scenarios into 30 bite-sized 1-minute micro-levels!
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
        duration: '约 1 分钟 · 3 步',
      },
      {
        ...sc,
        id: `${sc.id}__b`,
        baseScenarioId: sc.id,
        part: 'b',
        title: names.b,
        duration: '约 1 分钟 · 3 步',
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
  if (idx === -1 || idx + 1 >= ORDERED_LEVELS.length) return null;
  return ORDERED_LEVELS[idx + 1];
}

/**
 * Generates EXACTLY 3 ultra-light, zero-stress steps (~60 seconds!) for each mini-level.
 */
export function buildLevelChallenges(level) {
  if (!level) return [];

  // Type A: Golden Phrases split into 2 mini-levels (3 steps each!)
  if (level.type === 'phrases') {
    const p = level.phrases || [];
    if (level.part === 'a') {
      return [
        p[0] && {
          id: `${level.id}-1`,
          kind: 'listen_pick',
          badge: '🎧 第 1 步 · 听音秒懂',
          prompt: p[0].context || '听一遍真人原声，选出它的意思',
          item: p[0],
          choices: buildDistractors(p[0].zh, `${level.id}-0`),
        },
        p[1] && {
          id: `${level.id}-2`,
          kind: 'lego_build',
          badge: '🧱 第 2 步 · 积木拼句',
          prompt: p[1].context || '点彩色积木，把这句拼出来！',
          item: p[1],
          tiles: deterministicShuffle(
            p[1].blocks.map((b, i) => ({ ...b, tileId: `ta-${i}` })),
            `${level.id}-1`
          ),
        },
        p[2] && {
          id: `${level.id}-3`,
          kind: 'gentle_speak',
          badge: '🎙️ 第 3 步 · 轻声打卡',
          prompt: p[2].context || '最后一句！轻轻跟读或默读就能打卡通关',
          item: p[2],
        },
      ].filter(Boolean);
    }

    // part === 'b'
    return [
      p[3] && {
        id: `${level.id}-1`,
        kind: 'listen_pick',
        badge: '🎧 第 1 步 · 听音秒懂',
        prompt: p[3].context || '听一遍真人原声，选出它的意思',
        item: p[3],
        choices: buildDistractors(p[3].zh, `${level.id}-3`),
      },
      p[4] && {
        id: `${level.id}-2`,
        kind: 'lego_build',
        badge: '🧱 第 2 步 · 积木拼句',
        prompt: p[4].context || '点彩色积木，把这句拼出来！',
        item: p[4],
        tiles: deterministicShuffle(
          p[4].blocks.map((b, i) => ({ ...b, tileId: `tb-${i}` })),
          `${level.id}-4`
        ),
      },
      p[4] && {
        id: `${level.id}-3`,
        kind: 'gentle_speak',
        badge: '🎙️ 第 3 步 · 轻声打卡',
        prompt: '趁热打铁，把刚才拼好的金句轻声读一遍（或默读通关）！',
        item: p[4],
      },
    ].filter(Boolean);
  }

  // Type B: Multi-turn dialogue split into Part A (Turns 0-1, zero-mic fun!) & Part B (Turns 2-3, gentle finale!)
  const t = level.turns || [];

  if (level.part === 'a') {
    const turn0 = t[0];
    const turn1 = t[1];
    const legoItem =
      turn0 && (turn0.options.find((o) => o.blocks && o.blocks.length >= 3) || turn0.options[0]);
    return [
      turn0 && turn0.options[0] && {
        id: `${level.id}-1`,
        kind: 'listen_pick',
        badge: '🎧 第 1 步 · 听音秒懂',
        prompt: '轻松热身：听一遍真人原声，选出意思',
        item: turn0.options[0],
        choices: buildDistractors(turn0.options[0].zh, `${level.id}-t0`),
      },
      legoItem && {
        id: `${level.id}-2`,
        kind: 'lego_build',
        badge: '🧱 第 2 步 · 积木拼句',
        prompt: '像搭积木一样，按顺序点词块拼出英文！',
        item: legoItem,
        tiles: deterministicShuffle(
          legoItem.blocks.map((b, i) => ({ ...b, tileId: `t0-${i}` })),
          `${level.id}-lego`
        ),
      },
      turn1 && {
        id: `${level.id}-3`,
        kind: 'chat_choice',
        badge: '💬 第 3 步 · 实战接话通关',
        prompt: `${level.partner.name} 对你说话啦，挑一句回 TA 就通关打卡！`,
        partner: level.partner,
        partnerLine: turn1.partnerLine,
        options: turn1.options,
      },
    ].filter(Boolean);
  }

  // Part B: Turns 2 & 3 -> Lego + NPC Chat + 1-sentence Gentle Speak Finale
  const turn2 = t[2];
  const turn3 = t[3];
  const legoItem2 =
    turn2 && (turn2.options.find((o) => o.blocks && o.blocks.length >= 3) || turn2.options[0]);
  const speakItem = (turn3 && turn3.options[0]) || (turn2 && turn2.options[0]);

  return [
    legoItem2 && {
      id: `${level.id}-1`,
      kind: 'lego_build',
      badge: '🧱 第 1 步 · 积木拼句',
      prompt: '先拼一句超实用的核心表达！',
      item: legoItem2,
      tiles: deterministicShuffle(
        legoItem2.blocks.map((b, i) => ({ ...b, tileId: `t2-${i}` })),
        `${level.id}-lego2`
      ),
    },
    turn3 && {
      id: `${level.id}-2`,
      kind: 'chat_choice',
      badge: '💬 第 2 步 · 情景接话',
      prompt: `接住 ${level.partner.name} 这句话，马上就到最后一步啦！`,
      partner: level.partner,
      partnerLine: turn3.partnerLine,
      options: turn3.options,
    },
    speakItem && {
      id: `${level.id}-3`,
      kind: 'gentle_speak',
      badge: '🎙️ 第 3 步 · 轻声打卡',
      prompt: '最后一步！轻轻读一遍（不想出声点下方直接默读打卡）',
      item: speakItem,
    },
  ].filter(Boolean);
}
