// SoftSpeak v6.0 — Science-Backed 5-Step Speaking Loop Builder
// Integrates:
//   [Optional Step 0] 🧠 遗忘曲线闪回 (Ebbinghaus 1d→3d→7d→15d→30d)
//   Step 1: 💡 10 秒地道点拨 + 意群分段跟读 (Babbel Native Logic + Liulishuo Chunk Shadowing)
//   Step 2: ⚡ 万能换词连击 ×3 (Speak Signature Pattern Substitution Drills)
//   Step 3: 🧱 语序肌肉拼图 (Duolingo Color-Role Chunk Ordering)
//   Step 4: 🙈 脱稿预期提取 (Pimsleur Anticipation Recall + 2-Word Rescue Peek)
//   Step 5: 🎭 3 轮真实情景追问实战 (Speak Multi-Turn Roleplay + SpeakGuru Rescue Hints)

import { STAGES, UNITS } from '../data/curriculum';

export const CHAPTERS = STAGES;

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

export const ORDERED_LEVELS = UNITS.map((unit, idx) => ({
  ...unit,
  category: unit.stageId,
  levelNumber: idx + 1,
  hero: {
    ...unit.hero,
    id: unit.id,
    emoji: unit.emoji,
    patternFormula: unit.patternFormula,
    patternZh: unit.patternZh,
    nativeTip: unit.nativeTip,
    drills: unit.drills || [],
  },
}));

export function getLevelById(id) {
  return ORDERED_LEVELS.find((l) => l.id === id) || ORDERED_LEVELS[0];
}

export function getNextLevel(currentId) {
  const idx = ORDERED_LEVELS.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx + 1 >= ORDERED_LEVELS.length) return ORDERED_LEVELS[0];
  return ORDERED_LEVELS[idx + 1];
}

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
      prompt: '布丁掐指一算，这句刚好到遗忘点啦！遮住英文还能自己掏出来吗？',
      item: dueSrsCard,
    });
  }

  // Step 1: 10s Native Logic Tip + Chunked Shadowing (Babbel + Liulishuo)
  challenges.push({
    id: `${level.id}-s1`,
    kind: 'pattern_shadow',
    badge: '💡 第 1 步 · 10 秒点拨 & 意群跟读',
    prompt: level.canDo || '先看懂这套万能骨架，再分段跟着外教顺一遍嘴',
    patternFormula: level.patternFormula,
    patternZh: level.patternZh,
    nativeTip: level.nativeTip,
    item: hero,
  });

  // Step 2: Speak-style Pattern Substitution Drill ×3
  const drills = (level.drills || []).map((d, dIdx) => ({
    ...d,
    choices: deterministicShuffle(d.choices || [], `${level.id}-drill-${dIdx}`),
  }));
  challenges.push({
    id: `${level.id}-s2`,
    kind: 'pattern_drill',
    badge: '⚡ 第 2 步 · 万能换词连击 ×3',
    prompt: '抓住刚才的骨架！连续换 3 个真实场景词，学 1 句顶 4 句',
    patternFormula: level.patternFormula,
    drills,
    item: hero,
  });

  // Step 3: Tactile Lego Word-Order Puzzle
  const blocks =
    hero.blocks && hero.blocks.length >= 2
      ? hero.blocks
      : hero.en.split(/\s+/).map((w) => ({ en: w, zh: '', role: 'action' }));
  challenges.push({
    id: `${level.id}-s3`,
    kind: 'lego_build',
    badge: '🧱 第 3 步 · 语序肌肉拼图',
    prompt: '按英语自然语序把今天的主角骨架拼出来，彻底告别中式倒装',
    item: { ...hero, blocks },
    tiles: deterministicShuffle(
      blocks.map((b, i) => ({ ...b, tileId: `t-${i}` })),
      `${level.id}-s3`
    ),
  });

  // Step 4: Pimsleur Anticipation Blind Recall
  challenges.push({
    id: `${level.id}-s4`,
    kind: 'blind_recall',
    badge: '🙈 第 4 步 · 脱稿预期提取',
    prompt: '模拟真实开口！不看英文，先自己停 2 秒在脑子里把这句话“掏”出来',
    item: hero,
  });

  // Step 5: Speak-style 3-Turn Connected Real-Life Roleplay + SpeakGuru Rescue Hints
  challenges.push({
    id: `${level.id}-s5`,
    kind: 'multi_roleplay',
    badge: '🎭 第 5 步 · 3 轮真实追问实战',
    prompt: level.roleplay?.setting || '进入真实多轮对话！老外会顺着你的话追问哦',
    partner: level.roleplay?.partner || { name: 'Mia', role: '对话搭子', avatar: '💬' },
    turns: level.roleplay?.turns || [],
    item: hero,
  });

  return challenges;
}
