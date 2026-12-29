import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Volume2,
  Turtle,
  ArrowRight,
  Lightbulb,
  Mic,
  Square,
  Play,
  Star,
  RotateCcw,
  BookmarkPlus,
  Share2,
  Flame,
  Eye,
  Brain,
} from 'lucide-react';
import { buildLevelChallenges, getNextLevel } from '../utils/levelBuilder';
import { calcCurrentStreak } from '../utils/storage';
import { buildMySnapshot, buildWeChatShareLink, formatStudyDuration } from '../utils/buddySync';
import { getStageInfo } from '../utils/srsEngine';
import {
  RIGHT_PRAISES,
  COMEBACK_PRAISES,
  GENTLE_COMFORTS,
  DAILY_QUOTES,
  pickRandom,
} from '../data/encouragements';
import {
  speakText,
  stopSpeaking,
  startPrivateRecording,
  startGentleRecognition,
  compareSpokenGently,
  isSpeechRecognitionSupported,
} from '../utils/speech';
import {
  playTilePop,
  playGentleNudge,
  playGentleSuccess,
  playScenarioComplete,
  playSoftTap,
} from '../utils/chime';
import WordChipLine from './WordChipLine';
import MascotDog from './MascotDog';

function renderRhythm(rhythmText) {
  if (!rhythmText) return null;
  const parts = rhythmText.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

const CONFETTI_COLORS = ['#E88A5E', '#6BA282', '#F2C14E', '#E88DA1', '#78A6D4', '#B79CED'];

export default function LevelPlay({
  level,
  dueSrsCard = null,
  state,
  onExit,
  onSelectLevel,
  onLevelCleared,
  onSrsReviewed,
  onChallengePassed,
  onToggleFavorite,
  onAddToReview,
  onToast,
}) {
  const initialQueue = useMemo(
    () => buildLevelChallenges(level, dueSrsCard),
    // Freeze initial queue for this level launch so mid-level SRS updates don't reset progress
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level.id]
  );
  const nextLevel = useMemo(() => getNextLevel(level.id), [level.id]);

  const [queue, setQueue] = useState(initialQueue);
  const [idx, setIdx] = useState(0);
  const [earnedBeans, setEarnedBeans] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hadAnyMistake, setHadAnyMistake] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [cleared, setCleared] = useState(false);

  // Mascot state
  const [mascotMood, setMascotMood] = useState('idle');
  const [mascotSpeech, setMascotSpeech] = useState('');

  // Per-step state
  const [passed, setPassed] = useState(false);
  const [bannerText, setBannerText] = useState('');
  const [bannerTip, setBannerTip] = useState('');
  const [shakingKey, setShakingKey] = useState('');

  // Mode states
  const [revealEn, setRevealEn] = useState(false);
  const [blindFlipped, setBlindFlipped] = useState(false);
  const [filledWord, setFilledWord] = useState('');
  const [placedTiles, setPlacedTiles] = useState([]);
  const [hintTileId, setHintTileId] = useState('');
  const [speakTab, setSpeakTab] = useState('record');
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [recordedUrl, setRecordedUrl] = useState('');
  const [micNotice, setMicNotice] = useState('');
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [matchResult, setMatchResult] = useState(null);

  const recorderRef = useRef(null);
  const recogRef = useRef(null);
  const audioPlayRef = useRef(null);
  const startTimeRef = useRef(Date.now());
  const queuedComebackIdsRef = useRef(new Set());

  const current = queue[idx] || null;
  const isNanny = state.assistLevel === 'nanny';

  useEffect(() => {
    stopSpeaking();
    setQueue(initialQueue);
    setIdx(0);
    setEarnedBeans(0);
    setCombo(0);
    setHadAnyMistake(false);
    setSessionSeconds(0);
    setCleared(false);
    queuedComebackIdsRef.current = new Set();
    startTimeRef.current = Date.now();
  }, [initialQueue]);

  useEffect(() => {
    if (cleared) return undefined;
    const t = setInterval(() => {
      setSessionSeconds(Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000)));
    }, 1000);
    return () => clearInterval(t);
  }, [cleared, level.id]);

  // Reset per-challenge state on step change
  useEffect(() => {
    stopSpeaking();
    if (recorderRef.current) recorderRef.current.stop();
    if (recogRef.current) recogRef.current.stop();
    setPassed(false);
    setBannerText('');
    setBannerTip('');
    setShakingKey('');
    setRevealEn(false);
    setBlindFlipped(false);
    setFilledWord('');
    setPlacedTiles([]);
    setHintTileId('');
    setIsRecording(false);
    setAudioLevel(0);
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return '';
    });
    setMicNotice('');
    setIsRecognizing(false);
    setLiveTranscript('');
    setMatchResult(null);

    if (current && !cleared) {
      const openingLines = {
        listen_pick: current.isComeback
          ? '🔁 刚才那道题杀回马枪啦！这次肯定稳稳拿下 🐾'
          : '先听一遍今天的主角神句，咱 4 步把它彻底刻进嘴里 🎧',
        lego_build: current.isComeback
          ? '🔁 再拼一遍巩固手部记忆，这次超顺的 🧱'
          : '还是刚才这句！咔哒咔哒拼起来，语序一下就记住啦 🧱',
        fill_blank: current.isComeback
          ? '🔁 挖空回马枪来啦！这次一眼看穿 ⚡'
          : '还是这句！把最灵魂的词挖掉啦，凭印象秒填回去 ⚡',
        blind_recall: current.isSrsReview
          ? '🧠 艾宾浩斯遗忘曲线提醒：这句老朋友刚好到复习点啦！'
          : '🙈 流利说去拐杖绝招！先把英文遮住，在脑子里自己掏出来试试～',
        gentle_speak: current.partnerLine
          ? '🎭 小剧场开演！你已经练了 3 遍超熟啦，把这句甩给对方吧！'
          : '🎙️ 练了 3 遍已经超顺口啦！轻声读一遍（或默读）直接盖章 ☕',
      };
      setMascotMood(current.kind === 'listen_pick' || current.kind === 'gentle_speak' ? 'listening' : 'idle');
      setMascotSpeech(openingLines[current.kind] || '一起轻松拿下这题！');

      const timer = setTimeout(() => {
        if (current.kind === 'listen_pick' || current.kind === 'fill_blank') {
          speakText(current.item.en, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            onEnd: () => setMascotMood((m) => (m === 'listening' ? 'idle' : m)),
          });
        } else if (current.kind === 'gentle_speak' && current.partnerLine) {
          speakText(current.partnerLine.en, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            partnerName: current.partner?.name || '',
            onEnd: () => setMascotMood((m) => (m === 'listening' ? 'idle' : m)),
          });
        } else {
          setMascotMood('idle');
        }
      }, 220);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [idx, initialQueue, cleared]);

  // Queue a gentle comeback round at the end of this level (max once per step!)
  const scheduleComeback = (stepObj) => {
    setHadAnyMistake(true);
    const baseId = stepObj.baseStepId || stepObj.id;
    if (queuedComebackIdsRef.current.has(baseId)) return;
    queuedComebackIdsRef.current.add(baseId);
    setQueue((prev) => [
      ...prev,
      {
        ...stepObj,
        id: `${baseId}-comeback`,
        baseStepId: baseId,
        isComeback: true,
        badge: '🔁 错题回马枪 · 稳稳拿下',
      },
    ]);
  };

  const markStepWin = (item, headline, tip, beansDelta = 10) => {
    setPassed(true);
    setCombo((c) => c + 1);
    setMascotMood('happy');
    const praisePool = current?.isComeback ? COMEBACK_PRAISES : RIGHT_PRAISES;
    setMascotSpeech(pickRandom(praisePool, idx + earnedBeans + combo));
    setBannerText(headline);
    setBannerTip(tip || item?.orderTip || '');
    setEarnedBeans((b) => b + beansDelta);
    playGentleSuccess(state.soundEnabled);
    onChallengePassed(beansDelta);
  };

  const nudgeMascot = (customHint, key, addComeback = true) => {
    playGentleNudge(state.soundEnabled);
    setCombo(0);
    setMascotMood('nudge');
    setMascotSpeech(customHint || pickRandom(GENTLE_COMFORTS, idx + earnedBeans));
    if (addComeback && current && !current.isComeback) {
      scheduleComeback(current);
    }
    if (key) {
      setShakingKey(key);
      setTimeout(() => setShakingKey(''), 420);
    }
  };

  const handleGoNext = () => {
    stopSpeaking();
    if (idx + 1 >= queue.length) {
      const finalSecs = Math.max(15, Math.round((Date.now() - startTimeRef.current) / 1000));
      setSessionSeconds(finalSecs);
      setCleared(true);
      setMascotMood('party');
      playScenarioComplete(state.soundEnabled);
      onLevelCleared(level.id, 3, 20, finalSecs, level.hero, !hadAnyMistake);
      setEarnedBeans((b) => b + 20);
    } else {
      setIdx(idx + 1);
    }
  };

  // ==================== 1. Listen & Pick ====================
  const handlePickMeaning = (choice, cIdx) => {
    if (passed) return;
    if (choice.correct) {
      setRevealEn(true);
      markStepWin(
        current.item,
        current.isComeback ? '🔁 回马枪稳稳拿下！+10 ☕' : '✨ 听懂啦！+10 ☕',
        current.item.orderTip || `原句：${current.item.en}`
      );
    } else {
      nudgeMascot(
        '完全没关系！点「偷看英文」再听一遍，关尾咱们顺手回马枪巩固一次 💛',
        `choice-${cIdx}`,
        true
      );
    }
  };

  // ==================== 2. Lego Puzzle ====================
  const handleTapAvailableTile = (tile) => {
    if (passed) return;
    if (placedTiles.some((t) => t.tileId === tile.tileId)) return;
    const nextPlaced = [...placedTiles, tile];
    setPlacedTiles(nextPlaced);
    setHintTileId('');
    playTilePop(state.soundEnabled, nextPlaced.length - 1);
    speakText(tile.en, { rate: 0.92, voiceName: state.voiceName });

    if (nextPlaced.length === current.item.blocks.length) {
      const builtEn = nextPlaced.map((t) => t.en).join(' ');
      const targetEn = current.item.blocks.map((b) => b.en).join(' ');
      if (builtEn === targetEn) {
        setTimeout(() => {
          speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName });
        }, 280);
        markStepWin(
          current.item,
          current.isComeback ? '🔁 回马枪拼得飞快！+15 ☕' : '🧱 积木拼得超顺！+15 ☕',
          current.item.orderTip,
          15
        );
      } else {
        setTimeout(() => {
          nudgeMascot('顺序差一丢丢～点上面的词块退回来重排，或找布丁拿小抄 🐾', 'lego-tray', true);
        }, 160);
      }
    }
  };

  const handleRemovePlacedTile = (tileId) => {
    if (passed) return;
    playSoftTap(state.soundEnabled);
    setPlacedTiles((prev) => prev.filter((t) => t.tileId !== tileId));
  };

  const handleLegoHint = () => {
    if (passed || !current) return;
    const expectedBlocks = current.item.blocks;
    let goodPrefixLen = 0;
    while (
      goodPrefixLen < placedTiles.length &&
      placedTiles[goodPrefixLen].en === expectedBlocks[goodPrefixLen]?.en
    ) {
      goodPrefixLen += 1;
    }
    const cleanPrefix = placedTiles.slice(0, goodPrefixLen);
    const nextExpectedEn = expectedBlocks[goodPrefixLen]?.en;
    const nextTile = current.tiles.find(
      (t) => t.en === nextExpectedEn && !cleanPrefix.some((p) => p.tileId === t.tileId)
    );
    setPlacedTiles(cleanPrefix);
    if (nextTile) {
      setHintTileId(nextTile.tileId);
      setMascotMood('nudge');
      setMascotSpeech(`布丁递小抄 🐾：下一块点亮着的「${nextTile.en}」！`);
      playSoftTap(state.soundEnabled);
    }
  };

  // ==================== 3A. Fill Blank ====================
  const handlePickBlank = (word, wIdx) => {
    if (passed) return;
    if (word.toLowerCase() === current.answer.toLowerCase()) {
      setFilledWord(word);
      playTilePop(state.soundEnabled, 3);
      setTimeout(() => {
        speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName });
      }, 180);
      markStepWin(
        current.item,
        current.isComeback ? '🔁 回马枪秒填成功！+15 ☕' : '⚡ 咔哒！秒填完美！+15 ☕',
        current.item.orderTip,
        15
      );
    } else {
      nudgeMascot(`差一点点哦，不是 “${word}”～再听一下原声 💛`, `blank-${wIdx}`, true);
    }
  };

  // ==================== 3B. Liulishuo Blind Recall & Ebbinghaus Flashback ====================
  const handleFlipBlind = () => {
    playSoftTap(state.soundEnabled);
    setBlindFlipped(true);
    speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName });
  };

  const handleBlindSelfCheck = (remembered) => {
    if (passed) return;
    if (current.isSrsReview && onSrsReviewed) {
      onSrsReviewed(current.item, remembered);
    }
    if (remembered) {
      const nextStageInfo = getStageInfo((current.srsStage || 0) + 1);
      markStepWin(
        current.item,
        current.isSrsReview
          ? `🧠 遗忘曲线升级 → ${nextStageInfo.label}！+15 ☕`
          : '🧠 自己掏出来啦！记忆力暴涨 +15 ☕',
        current.isSrsReview
          ? `太强啦！大脑成功顶住了遗忘曲线，系统已排在「${nextStageInfo.nextText}」～`
          : current.item.orderTip || '能遮住英文自己想出来，说明这句已经真正住进你脑子里啦！',
        15
      );
    } else {
      if (!current.isComeback) {
        scheduleComeback(current);
      }
      setMascotMood('nudge');
      setMascotSpeech('没关系！刚才使劲回想那 2 秒就已经在强化记忆啦，关尾再闪回一次稳稳拿捏 💛');
      setPassed(true);
      setBannerText('💛 已帮你划好重点，关尾回马枪再练 1 次！');
      setBannerTip(current.item.orderTip || `多听一遍：${current.item.en}`);
      playSoftTap(state.soundEnabled);
    }
  };

  // ==================== 4. Live Skit Dubbing ====================
  const handleToggleRecord = async () => {
    setMicNotice('');
    if (isRecording) {
      if (recorderRef.current) recorderRef.current.stop();
      setIsRecording(false);
      return;
    }
    playSoftTap(state.soundEnabled);
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl('');
    }
    const handle = await startPrivateRecording({
      onLevel: (lvl) => setAudioLevel(lvl),
      onStop: (url) => {
        setRecordedUrl(url);
        setIsRecording(false);
        markStepWin(
          current.item,
          '🎙️ 勇敢配音拿下！+15 ☕',
          '练了 4 步一气呵成！点「听我的」和「听原声」对比听听看～',
          15
        );
      },
      onError: (msg) => {
        setMicNotice(msg);
        setIsRecording(false);
      },
    });
    if (handle) {
      recorderRef.current = handle;
      setIsRecording(true);
      setMascotMood('listening');
      setMascotSpeech('布丁竖起耳朵认真听你配音呢 🐾');
    }
  };

  const handlePlayMine = () => {
    if (!recordedUrl) return;
    if (audioPlayRef.current) {
      audioPlayRef.current.pause();
      audioPlayRef.current.currentTime = 0;
    }
    const a = new Audio(recordedUrl);
    audioPlayRef.current = a;
    a.play().catch(() => {});
  };

  const handleToggleStt = () => {
    setMicNotice('');
    if (isRecognizing) {
      if (recogRef.current) recogRef.current.stop();
      setIsRecognizing(false);
      return;
    }
    playSoftTap(state.soundEnabled);
    setLiveTranscript('');
    setMatchResult(null);
    const handle = startGentleRecognition({
      onInterim: (txt) => setLiveTranscript(txt),
      onResult: (finalTxt) => {
        setLiveTranscript(finalTxt);
        const res = compareSpokenGently(current.item.en, finalTxt);
        setMatchResult(res);
        if (res.ratio >= 0.45) {
          markStepWin(current.item, '🎤 屏幕一秒听懂！+15 ☕', res.feedback, 15);
        } else {
          setMicNotice(res.feedback);
        }
      },
      onEnd: (finalTxt) => {
        setIsRecognizing(false);
        if (finalTxt && !matchResult) {
          const res = compareSpokenGently(current.item.en, finalTxt);
          setMatchResult(res);
          if (res.ratio >= 0.45) {
            markStepWin(current.item, '🎤 屏幕一秒听懂！+15 ☕', res.feedback, 15);
          }
        }
      },
      onError: (msg) => {
        setMicNotice(msg);
        setIsRecognizing(false);
      },
    });
    if (handle) {
      recogRef.current = handle;
      setIsRecognizing(true);
      setMascotMood('listening');
      setMascotSpeech('轻轻说出来，布丁在听哦 🎤');
    }
  };

  const handleSilentPass = () => {
    speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName });
    markStepWin(
      current.item,
      '🤫 默念发射成功！+10 ☕',
      '刚才 4 步已经把这句牢牢刻进脑子里啦，随时想开口都能说出来！',
      10
    );
  };

  const handleShareWinToBuddy = async () => {
    const me = buildMySnapshot(state);
    const link = buildWeChatShareLink(me);
    const text = `${me.avatar} ${me.name}刚把「${level.hero.en}」刻进嘴里完成打卡 ✅（今日已学 ${formatStudyDuration(me.todaySeconds)}，连续 ${me.streak} 天🔥）！轮到你啦：${link}`;
    try {
      await navigator.clipboard.writeText(text);
      if (onToast) onToast('📋 已复制打卡战报！去微信发给搭子吧');
    } catch {
      window.prompt('复制发微信给搭子：', text);
    }
  };

  const isFav = (en) => state.favorites.some((f) => f.en.toLowerCase() === en.toLowerCase());

  // ==================== CELEBRATION SCREEN ====================
  if (cleared) {
    const streak = Math.max(1, calcCurrentStreak(state.checkInDates || []));
    const dailyQuote = pickRandom(DAILY_QUOTES, streak + (state.beans || 0));
    return (
      <div className="celebrate-wrap">
        <div className="confetti-layer" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: `${(i * 19 + 7) % 94}%`,
                background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                animationDelay: `${(i % 6) * 0.12}s`,
                animationDuration: `${1.8 + (i % 4) * 0.35}s`,
              }}
            />
          ))}
        </div>

        <div className="celebrate-card">
          <MascotDog mood="party" compact={false} />

          <div className="checkin-stamp-seal">
            ☕ 今日打卡成功 · 连续第 {streak} 天 🔥
          </div>

          <div className="big-stars">
            <span className="star-pop s1">⭐</span>
            <span className="star-pop s2">⭐</span>
            <span className="star-pop s3">⭐</span>
          </div>

          <h2 className="celebrate-title">又把 1 句神句焊进嘴里啦！</h2>

          <div className="hero-trophy-box">
            <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--ink-main)' }}>
              “{level.hero.en}”
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-sub)', marginTop: 3 }}>
              {level.hero.zh}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 9 }}>
              <button
                type="button"
                className="btn-soft"
                style={{ padding: '6px 12px', fontSize: 12.5 }}
                onClick={() =>
                  speakText(level.hero.en, { rate: state.speechRate, voiceName: state.voiceName })
                }
              >
                <Volume2 size={14} /> 再听原声
              </button>
              <button
                type="button"
                className={`btn-soft ${isFav(level.hero.en) ? 'active' : ''}`}
                style={{ padding: '6px 12px', fontSize: 12.5 }}
                onClick={() => onToggleFavorite(level.hero)}
              >
                <Star size={14} fill={isFav(level.hero.en) ? 'currentColor' : 'none'} />
                {isFav(level.hero.en) ? '已收藏' : '收藏金句'}
              </button>
            </div>
          </div>

          {/* Ebbinghaus Schedule Notice */}
          <div className="srs-pill-notice">
            <Brain size={15} /> 艾宾浩斯曲线已存档：明天布丁会花 10 秒帮你闪回这句，彻底防遗忘！
          </div>

          {/* Warm Daily Encouragement Note */}
          <div className="daily-quote-box">💛 {dailyQuote}</div>

          <div className="reward-pills">
            <span className="reward-pill">☕ +{earnedBeans} 咖啡豆</span>
            <span className="reward-pill sage">⏱️ 本次专注 {formatStudyDuration(sessionSeconds)}</span>
          </div>

          <div className="celebrate-actions">
            <button type="button" className="btn-sage btn-big" onClick={onExit}>
              ✅ 今天打卡完成，回首页看印章
            </button>
            <button type="button" className="btn-soft btn-big" onClick={handleShareWinToBuddy}>
              <Share2 size={16} /> 发微信给搭子炫耀一下（同步打卡）
            </button>
            {nextLevel && (
              <button
                type="button"
                className="btn-primary btn-big"
                onClick={() => onSelectLevel(nextLevel.id)}
              >
                ▶ 意犹未尽，再拿捏 1 句新神句
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!current) return null;
  const progressPct = Math.round(((idx + (passed ? 1 : 0)) / queue.length) * 100);

  return (
    <div className="game-screen">
      {/* Top Progress Bar + Combo Flame */}
      <div className="game-topbar">
        <button type="button" className="icon-close-btn" onClick={onExit} aria-label="退出">
          <X size={20} />
        </button>

        <div className="game-progress-track">
          <div className="game-progress-fill" style={{ width: `${Math.max(10, progressPct)}%` }} />
        </div>

        {combo >= 2 ? (
          <div className="combo-pill">
            <Flame size={14} fill="currentColor" /> {combo} 连击!
          </div>
        ) : (
          <div className="game-bean-counter">☕ +{earnedBeans}</div>
        )}
      </div>

      {/* Expressive Animated Puppy Mascot */}
      <MascotDog mood={mascotMood} speech={mascotSpeech} compact={true} />

      {/* Main Focused Challenge Card */}
      <div className="game-card" key={`${current.id}-${idx}`}>
        <div className="game-badge-row">
          <span
            className="game-badge"
            style={
              current.isComeback
                ? { background: '#FDF2D7', color: '#8A5A17' }
                : current.isSrsReview
                  ? { background: '#E8F3EC', color: '#2F6B4C' }
                  : undefined
            }
          >
            {current.badge}
          </span>
          <span className="game-step-num">
            {idx + 1} / {queue.length}
          </span>
        </div>

        <h2 className="game-prompt">{current.prompt}</h2>

        {/* ==================== 1. LISTEN & PICK ==================== */}
        {current.kind === 'listen_pick' && (
          <div className="game-body">
            <div className="audio-hero-row">
              <button
                type="button"
                className="big-play-btn"
                onClick={() => {
                  setMascotMood('listening');
                  speakText(current.item.en, {
                    rate: state.speechRate,
                    voiceName: state.voiceName,
                    onEnd: () => setMascotMood('idle'),
                  });
                }}
              >
                <Volume2 size={22} /> 听真人原声
              </button>
              <button
                type="button"
                className="btn-soft"
                onClick={() =>
                  speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                }
              >
                <Turtle size={15} /> 慢速
              </button>
              {!revealEn && !passed && (
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ fontSize: 12.5 }}
                  onClick={() => setRevealEn(true)}
                >
                  👀 偷看英文
                </button>
              )}
            </div>

            {(revealEn || passed || isNanny) && (
              <div className="sentence-stage">
                <WordChipLine
                  en={current.item.en}
                  wordNotes={current.item.wordNotes}
                  showInlineZh={false}
                  voiceName={state.voiceName}
                  onWordReplayed={(w) => onAddToReview(current.item, `反复听了 “${w}”`)}
                />
                <div className="tap-hint-mini">👆 不认识的词点一下，立刻听单读 + 音标中文</div>
              </div>
            )}

            <div className="choice-stack">
              {current.choices.map((ch, cIdx) => {
                const isWinner = passed && ch.correct;
                const isShaking = shakingKey === `choice-${cIdx}`;
                return (
                  <button
                    key={cIdx}
                    type="button"
                    className={`tactile-choice ${isWinner ? 'correct' : ''} ${isShaking ? 'shake' : ''}`}
                    onClick={() => handlePickMeaning(ch, cIdx)}
                    disabled={passed && !ch.correct}
                  >
                    <span className="choice-letter">{['A', 'B', 'C'][cIdx]}</span>
                    <span className="choice-text">{ch.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== 2. LEGO WORD-ORDER PUZZLE ==================== */}
        {current.kind === 'lego_build' && (
          <div className="game-body">
            <div className="lego-target-box">
              <div style={{ fontSize: 17.5, fontWeight: 800, color: 'var(--ink-main)' }}>
                “{current.item.zh}”
              </div>
              <button
                type="button"
                className="btn-ghost"
                style={{ marginTop: 5, padding: '4px 8px', fontSize: 12.5, color: 'var(--accent-deep)' }}
                onClick={() =>
                  speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                }
              >
                <Volume2 size={14} /> 偷听一遍原声
              </button>
            </div>

            <div className={`lego-tray ${passed ? 'correct' : ''} ${shakingKey === 'lego-tray' ? 'shake' : ''}`}>
              {placedTiles.length === 0 ? (
                <span className="tray-placeholder">👇 点下面彩色积木拼到这里</span>
              ) : (
                placedTiles.map((tile) => (
                  <button
                    key={tile.tileId}
                    type="button"
                    className={`lego-tile placed role-${tile.role || 'extra'}`}
                    onClick={() => handleRemovePlacedTile(tile.tileId)}
                  >
                    <span className="lego-tile-en">{tile.en}</span>
                    {isNanny && tile.zh && <span className="lego-tile-zh">{tile.zh}</span>}
                  </button>
                ))
              )}
            </div>

            <div className="lego-bank">
              {current.tiles.map((tile) => {
                const used = placedTiles.some((p) => p.tileId === tile.tileId);
                const hinted = hintTileId === tile.tileId;
                return (
                  <button
                    key={tile.tileId}
                    type="button"
                    className={`lego-tile role-${tile.role || 'extra'} ${used ? 'used' : ''} ${hinted ? 'hinted' : ''}`}
                    disabled={used || passed}
                    onClick={() => handleTapAvailableTile(tile)}
                  >
                    <span className="lego-tile-en">{tile.en}</span>
                    {isNanny && tile.zh && <span className="lego-tile-zh">{tile.zh}</span>}
                  </button>
                );
              })}
            </div>

            {!passed && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" className="btn-ghost" onClick={handleLegoHint}>
                  <Lightbulb size={15} /> 找布丁要提示
                </button>
                {placedTiles.length > 0 && (
                  <button type="button" className="btn-ghost" onClick={() => setPlacedTiles([])}>
                    <RotateCcw size={14} /> 重拼
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* ==================== 3A. LIGHTNING FILL-BLANK ==================== */}
        {current.kind === 'fill_blank' && (
          <div className="game-body">
            <div className="blank-stage">
              <div className="blank-sentence">
                {current.maskedEn.split('_____').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    <span>{part}</span>
                    {i < arr.length - 1 && (
                      <span className={`blank-slot ${filledWord ? 'filled' : ''}`}>
                        {filledWord || ' ? '}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div style={{ fontSize: 14, color: 'var(--ink-sub)', marginTop: 8 }}>
                {current.item.zh}
              </div>
              <button
                type="button"
                className="btn-soft"
                style={{ marginTop: 10, padding: '6px 12px', fontSize: 12.5 }}
                onClick={() =>
                  speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                }
              >
                <Volume2 size={14} /> 听一遍原声找线索
              </button>
            </div>

            <div className="blank-options-grid">
              {current.options.map((w, wIdx) => {
                const isRight = passed && w.toLowerCase() === current.answer.toLowerCase();
                const isShaking = shakingKey === `blank-${wIdx}`;
                return (
                  <button
                    key={w}
                    type="button"
                    className={`blank-word-btn ${isRight ? 'correct' : ''} ${isShaking ? 'shake' : ''}`}
                    onClick={() => handlePickBlank(w, wIdx)}
                    disabled={passed}
                  >
                    {w}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== 3B. BLIND RECALL (LIULISHUO ACTIVE EXTRACTION & SRS FLASHBACK) ==================== */}
        {current.kind === 'blind_recall' && (
          <div className="game-body">
            <div className="blind-card">
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginBottom: 6 }}>
                看着中文，在脑子里先想 2 秒这句英文怎么说：
              </div>
              <div style={{ fontSize: 21, fontWeight: 800, color: 'var(--ink-main)' }}>
                “{current.item.zh}”
              </div>

              {!blindFlipped ? (
                <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
                  <button
                    type="button"
                    className="btn-primary btn-big"
                    onClick={handleFlipBlind}
                  >
                    <Eye size={17} /> 想好啦！掀开卡片核对原声
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ fontSize: 12.5 }}
                    onClick={() =>
                      speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                    }
                  >
                    <Volume2 size={14} /> 先悄悄听一下声音提示
                  </button>
                </div>
              ) : (
                <div className="blind-revealed">
                  <WordChipLine
                    en={current.item.en}
                    wordNotes={current.item.wordNotes}
                    showInlineZh={false}
                    voiceName={state.voiceName}
                  />
                  <div style={{ marginTop: 8 }}>
                    <button
                      type="button"
                      className="btn-soft"
                      style={{ padding: '5px 11px', fontSize: 12 }}
                      onClick={() =>
                        speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName })
                      }
                    >
                      <Volume2 size={13} /> 再听一遍原声
                    </button>
                  </div>

                  {!passed && (
                    <div className="recall-judge-row">
                      <button
                        type="button"
                        className="btn-soft"
                        style={{ flex: 1, padding: '12px 10px' }}
                        onClick={() => handleBlindSelfCheck(false)}
                      >
                        💡 差一点，待会再练 1 次
                      </button>
                      <button
                        type="button"
                        className="btn-sage"
                        style={{ flex: 1, padding: '12px 10px' }}
                        onClick={() => handleBlindSelfCheck(true)}
                      >
                        🎉 我想起来啦！
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 4. LIVE SKIT DUBBING FINALE ==================== */}
        {current.kind === 'gentle_speak' && (
          <div className="game-body">
            {/* Partner setup bubble so user uses the mastered hero phrase in a REAL skit! */}
            {current.partnerLine && current.partner && (
              <div className="bubble-row">
                <div className="avatar-circle">{current.partner.avatar}</div>
                <div className="bubble-box" style={{ padding: '11px 14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-deep)' }}>
                      {current.partner.name} · {current.partner.role} 对你说：
                    </span>
                    <button
                      type="button"
                      className="btn-soft"
                      style={{ padding: '3px 8px', fontSize: 11.5 }}
                      onClick={() =>
                        speakText(current.partnerLine.en, {
                          rate: state.speechRate,
                          partnerName: current.partner.name,
                        })
                      }
                    >
                      <Volume2 size={12} /> 重听
                    </button>
                  </div>
                  <div style={{ fontSize: 15.5, fontWeight: 700 }}>{current.partnerLine.en}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', marginTop: 2 }}>
                    {current.partnerLine.zh}
                  </div>
                </div>
              </div>
            )}

            {/* Your Hero Reply Card */}
            <div className="sentence-stage">
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--sage-deep)', marginBottom: 6 }}>
                ✨ 用你刚练熟的这句神句回敬 TA：
              </div>
              <WordChipLine
                en={current.item.en}
                wordNotes={current.item.wordNotes}
                showInlineZh={isNanny}
                voiceName={state.voiceName}
                matchedWords={matchResult ? matchResult.wordStates : null}
                onWordReplayed={(w) => onAddToReview(current.item, `配音时反复听了 “${w}”`)}
              />
              <div style={{ fontSize: 13.5, color: 'var(--ink-sub)', marginTop: 6 }}>
                {current.item.zh}
              </div>
              {current.item.rhythm && (
                <div className="rhythm-mini">🎵 重音节拍：{renderRhythm(current.item.rhythm)}</div>
              )}
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  type="button"
                  className="btn-soft"
                  onClick={() =>
                    speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                  }
                >
                  <Turtle size={15} /> 慢听原声
                </button>
                <button
                  type="button"
                  className="btn-soft"
                  onClick={() =>
                    speakText(current.item.en, { rate: 1.0, voiceName: state.voiceName })
                  }
                >
                  <Volume2 size={15} /> 正常语速
                </button>
              </div>
            </div>

            <div className="speak-mode-switch">
              <button
                type="button"
                className={`speak-switch-btn ${speakTab === 'record' ? 'active' : ''}`}
                onClick={() => {
                  setSpeakTab('record');
                  setMicNotice('');
                }}
              >
                🔒 私密录音对比
              </button>
              <button
                type="button"
                className={`speak-switch-btn ${speakTab === 'stt' ? 'active' : ''}`}
                onClick={() => {
                  setSpeakTab('stt');
                  setMicNotice('');
                }}
              >
                🎤 语音转文字
              </button>
            </div>

            <div className="mic-stage">
              {speakTab === 'record' ? (
                <>
                  <button
                    type="button"
                    className={`mic-orb ${isRecording ? 'recording' : ''}`}
                    onClick={handleToggleRecord}
                    aria-label={isRecording ? '停止录音' : '开始配音'}
                  >
                    {isRecording ? <Square size={24} fill="currentColor" /> : <Mic size={26} />}
                  </button>
                  {isRecording ? (
                    <div className="wave-bars">
                      {[0.5, 0.9, 1.0, 0.75, 0.95, 0.6].map((mult, i) => (
                        <div
                          key={i}
                          className="wave-bar"
                          style={{
                            height: `${Math.max(6, Math.min(24, 6 + audioLevel * 24 * mult))}px`,
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div style={{ fontSize: 13, color: 'var(--ink-sub)' }}>
                      {recordedUrl
                        ? '配音录好啦！点下面听对比 ✨'
                        : '点麦克风小声演一遍（纯本机不上传、不打分）'}
                    </div>
                  )}
                  {recordedUrl && (
                    <div className="compare-row">
                      <button
                        type="button"
                        className="btn-soft"
                        onClick={() =>
                          speakText(current.item.en, { rate: 0.9, voiceName: state.voiceName })
                        }
                      >
                        <Volume2 size={14} /> 听原声
                      </button>
                      <button type="button" className="btn-sage" onClick={handlePlayMine}>
                        <Play size={14} fill="currentColor" /> 听我的配音
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={`mic-orb ${isRecognizing ? 'recording' : ''}`}
                    onClick={handleToggleStt}
                    aria-label={isRecognizing ? '停止识别' : '开始语音识别'}
                  >
                    {isRecognizing ? <Square size={24} fill="currentColor" /> : <Mic size={26} />}
                  </button>
                  <div style={{ fontSize: 13, color: 'var(--ink-sub)' }}>
                    {isRecognizing
                      ? '正在听你演… 说完停 1 秒'
                      : isSpeechRecognitionSupported()
                        ? '点麦克风说出这句，认出的词会变抹茶绿'
                        : '当前浏览器暂不支持转文字，用旁边「私密录音」超好用'}
                  </div>
                  {liveTranscript && <div className="stt-bubble">听到：“{liveTranscript}”</div>}
                </>
              )}
              {micNotice && <div className="gentle-notice">{micNotice}</div>}
            </div>

            {!passed && (
              <div style={{ textAlign: 'center' }}>
                <button type="button" className="btn-ghost" onClick={handleSilentPass}>
                  🤫 今天不想出声，心里默念发射打卡 →
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Sticky Win Drawer */}
      {passed && (
        <div className="win-drawer">
          <div className="win-drawer-top">
            <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--sage-deep)' }}>
              {bannerText}
            </div>
            {current.item && (
              <button
                type="button"
                className="btn-ghost"
                style={{ fontSize: 12, padding: '4px 8px' }}
                onClick={() => onAddToReview(current.item, '顺手收藏进小本本')}
              >
                <BookmarkPlus size={14} /> 记进小本本
              </button>
            )}
          </div>
          {bannerTip && <div className="win-drawer-tip">💡 {bannerTip}</div>}
          <button type="button" className="btn-sage btn-big" onClick={handleGoNext}>
            {idx + 1 >= queue.length ? '盖上今日咖啡印章 ☕✨' : '继续下一步'} <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
