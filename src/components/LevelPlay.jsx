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
} from 'lucide-react';
import { buildLevelChallenges, getNextLevel } from '../utils/levelBuilder';
import { calcCurrentStreak } from '../utils/storage';
import { buildMySnapshot, buildWeChatShareLink, formatStudyDuration } from '../utils/buddySync';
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

const HAPPY_CHEERS = [
  '汪！太顺滑啦，奖励你一颗小星星 ✨',
  '漂亮！这句老外天天挂嘴边呢 🐾',
  '神准！布丁给你鼓鼓掌 🎉',
  '哇塞，开口感越来越像美剧主角啦！',
];

const CONFETTI_COLORS = ['#E88A5E', '#6BA282', '#F2C14E', '#E88DA1', '#78A6D4', '#B79CED'];

export default function LevelPlay({
  level,
  state,
  onExit,
  onSelectLevel,
  onLevelCleared,
  onChallengePassed,
  onToggleFavorite,
  onAddToReview,
  onToast,
}) {
  const challenges = useMemo(() => buildLevelChallenges(level), [level.id]);
  const nextLevel = useMemo(() => getNextLevel(level.id), [level.id]);

  const [idx, setIdx] = useState(0);
  const [earnedBeans, setEarnedBeans] = useState(0);
  const [combo, setCombo] = useState(0);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [collectedLines, setCollectedLines] = useState([]);
  const [cleared, setCleared] = useState(false);

  // Mascot state
  const [mascotMood, setMascotMood] = useState('idle');
  const [mascotSpeech, setMascotSpeech] = useState('');

  // Per-challenge interactive states
  const [passed, setPassed] = useState(false);
  const [bannerText, setBannerText] = useState('');
  const [bannerTip, setBannerTip] = useState('');
  const [shakingKey, setShakingKey] = useState('');

  // Mode 1: Listen & Pick (with optional peek toggle)
  const [revealEn, setRevealEn] = useState(false);

  // Mode 2: Fill-in-the-blank
  const [filledWord, setFilledWord] = useState('');

  // Mode 3: Lego Word-Order Puzzle
  const [placedTiles, setPlacedTiles] = useState([]);
  const [hintTileId, setHintTileId] = useState('');

  // Mode 4: Skit Chat Choice
  const [pickedReply, setPickedReply] = useState(null);

  // Mode 5: Gentle Dubbing Finale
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

  const current = challenges[idx] || null;
  const isNanny = state.assistLevel === 'nanny';

  // Reset level
  useEffect(() => {
    stopSpeaking();
    setIdx(0);
    setEarnedBeans(0);
    setCombo(0);
    setSessionSeconds(0);
    setCollectedLines([]);
    setCleared(false);
    startTimeRef.current = Date.now();
  }, [level.id]);

  // Live gentle study timer while playing
  useEffect(() => {
    if (cleared) return undefined;
    const t = setInterval(() => {
      setSessionSeconds(Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000)));
    }, 1000);
    return () => clearInterval(t);
  }, [cleared, level.id]);

  // Reset per-challenge state
  useEffect(() => {
    stopSpeaking();
    if (recorderRef.current) recorderRef.current.stop();
    if (recogRef.current) recogRef.current.stop();
    setPassed(false);
    setBannerText('');
    setBannerTip('');
    setShakingKey('');
    setRevealEn(false);
    setFilledWord('');
    setPlacedTiles([]);
    setHintTileId('');
    setPickedReply(null);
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
        listen_pick: '竖起耳朵听听看，猜猜这句有多好玩 🎧',
        fill_blank: '快把最灵魂的那个词塞进空格里 ⚡',
        lego_build: '咔哒咔哒！帮我把彩色积木按顺序拼起来 🧱',
        chat_choice: '小剧场开演啦！选一句最绝的接住 TA 🎭',
        gentle_speak: '到你配音秀啦！小声读或心里默读都能盖章 🐾',
      };
      setMascotMood('listening');
      setMascotSpeech(openingLines[current.kind] || '一起轻松拿下这题！');

      const timer = setTimeout(() => {
        if (current.kind === 'listen_pick') {
          speakText(current.item.en, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            onEnd: () => setMascotMood((m) => (m === 'listening' ? 'idle' : m)),
          });
        } else if (current.kind === 'chat_choice') {
          speakText(current.partnerLine.en, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            partnerName: current.partner?.name || '',
            onEnd: () => setMascotMood((m) => (m === 'listening' ? 'idle' : m)),
          });
        } else if (current.kind === 'fill_blank') {
          speakText(current.item.en, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            onEnd: () => setMascotMood((m) => (m === 'listening' ? 'idle' : m)),
          });
        } else {
          setMascotMood('idle');
        }
      }, 220);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [idx, level.id, cleared]);

  const markStepWin = (item, headline, tip, beansDelta = 10) => {
    setPassed(true);
    setCombo((c) => c + 1);
    setMascotMood('happy');
    setMascotSpeech(HAPPY_CHEERS[(idx + earnedBeans) % HAPPY_CHEERS.length]);
    setBannerText(headline);
    setBannerTip(tip || item?.orderTip || '');
    setEarnedBeans((b) => b + beansDelta);
    if (item && item.en) {
      setCollectedLines((prev) =>
        prev.some((x) => x.en === item.en) ? prev : [...prev, item]
      );
    }
    playGentleSuccess(state.soundEnabled);
    onChallengePassed(beansDelta);
  };

  const nudgeMascot = (msg, key) => {
    playGentleNudge(state.soundEnabled);
    setCombo(0);
    setMascotMood('nudge');
    setMascotSpeech(msg);
    if (key) {
      setShakingKey(key);
      setTimeout(() => setShakingKey(''), 420);
    }
  };

  const handleGoNext = () => {
    stopSpeaking();
    if (idx + 1 >= challenges.length) {
      const finalSecs = Math.max(15, Math.round((Date.now() - startTimeRef.current) / 1000));
      setSessionSeconds(finalSecs);
      setCleared(true);
      setMascotMood('party');
      playScenarioComplete(state.soundEnabled);
      onLevelCleared(level.id, 3, 20, finalSecs);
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
        '✨ 猜得太准啦！+10 ☕',
        current.item.orderTip || `原句：${current.item.en}`
      );
    } else {
      nudgeMascot('哎呀差一丢丢！点「偷看英文」或再听一遍试试 🐾', `choice-${cIdx}`);
    }
  };

  // ==================== 2. Lightning Fill-in-the-Blank ====================
  const handlePickBlank = (word, wIdx) => {
    if (passed) return;
    if (word.toLowerCase() === current.answer.toLowerCase()) {
      setFilledWord(word);
      playTilePop(state.soundEnabled, 3);
      setTimeout(() => {
        speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName });
      }, 180);
      markStepWin(current.item, '⚡ 咔哒！秒填完美！+15 ☕', current.item.orderTip, 15);
    } else {
      nudgeMascot(`不是 “${word}” 哦～再听一下原声里缺的那个词 🐾`, `blank-${wIdx}`);
    }
  };

  // ==================== 3. Lego Puzzle ====================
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
        }, 300);
        markStepWin(current.item, '🧱 积木拼得超顺滑！+15 ☕', current.item.orderTip, 15);
      } else {
        setTimeout(() => {
          nudgeMascot('顺序差了一丢丢！点槽里的词块退回来，或找布丁要提示 🐾', 'lego-tray');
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
      setMascotSpeech(`小抄递给你 🐾：下一块点亮着的「${nextTile.en}」！`);
      playSoftTap(state.soundEnabled);
    }
  };

  // ==================== 4. Skit Chat Choice ====================
  const handlePickReply = (opt) => {
    if (passed) return;
    setPickedReply(opt);
    speakText(opt.en, { rate: state.speechRate, voiceName: state.voiceName });
    markStepWin(opt, '🎭 这句接得太绝啦！+10 ☕', opt.orderTip, 10);
  };

  // ==================== 5. Gentle Dubbing Finale ====================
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
          '🎙️ 勇敢配音成功！+15 ☕',
          '点「听我的」和「听原声」对比一下，声音超好听！',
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
          markStepWin(current.item, '🎤 屏幕秒懂你的配音！+15 ☕', res.feedback, 15);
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
            markStepWin(current.item, '🎤 屏幕秒懂你的配音！+15 ☕', res.feedback, 15);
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
    markStepWin(
      current.item,
      '🤫 默读打卡通关！+10 ☕',
      '心里默念三遍同样算数，零压力坚持最重要！',
      10
    );
  };

  const handleShareWinToBuddy = async () => {
    const me = buildMySnapshot(state);
    const link = buildWeChatShareLink(me);
    const text = `${me.avatar} ${me.name}刚完成了今天 1 分钟口语打卡 ✅（今日已学 ${formatStudyDuration(me.todaySeconds)}，连续 ${me.streak} 天🔥）！快来看看轮到你啦：${link}`;
    try {
      await navigator.clipboard.writeText(text);
      if (onToast) onToast('📋 已复制打卡战报！去微信发给你的专属搭子吧');
    } catch {
      window.prompt('复制发微信给搭子：', text);
    }
  };

  const isFav = (en) => state.favorites.some((f) => f.en.toLowerCase() === en.toLowerCase());

  // ==================== CELEBRATION SCREEN WITH CONFETTI ====================
  if (cleared) {
    const streak = Math.max(1, calcCurrentStreak(state.checkInDates || []));
    return (
      <div className="celebrate-wrap">
        {/* Full-card animated confetti shower */}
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

          <h2 className="celebrate-title">1 分钟轻松通关！</h2>
          <p className="celebrate-sub">
            {level.emoji} {level.title}
          </p>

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
                ▶ 意犹未尽，再玩 1 分钟小剧场
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>

        {collectedLines.length > 0 && (
          <div className="card">
            <div style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 10 }}>
              🎁 刚才学会的神句（点喇叭听真人原声）
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {collectedLines.map((line, i) => (
                <div
                  key={`${line.en}-${i}`}
                  className="card-soft"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{line.en}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}>{line.zh}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
                    <button
                      type="button"
                      className="btn-soft"
                      style={{ padding: '7px 9px' }}
                      onClick={() =>
                        speakText(line.en, { rate: state.speechRate, voiceName: state.voiceName })
                      }
                      aria-label="播放原声"
                    >
                      <Volume2 size={15} />
                    </button>
                    <button
                      type="button"
                      className={`btn-soft ${isFav(line.en) ? 'active' : ''}`}
                      style={{ padding: '7px 9px' }}
                      onClick={() => onToggleFavorite(line)}
                      aria-label="收藏"
                    >
                      <Star size={15} fill={isFav(line.en) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!current) return null;
  const progressPct = Math.round(((idx + (passed ? 1 : 0)) / challenges.length) * 100);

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

      {/* Expressive Animated Puppy Mascot Companion */}
      <MascotDog mood={mascotMood} speech={mascotSpeech} compact={true} />

      {/* Main Focused Challenge Card */}
      <div className="game-card" key={current.id}>
        <div className="game-badge-row">
          <span className="game-badge">{current.badge}</span>
          <span className="game-step-num">
            {idx + 1} / {challenges.length}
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
                <div className="tap-hint-mini">👆 不认识的词点一下，立刻播单读 + 音标和意思</div>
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

        {/* ==================== 2. LIGHTNING FILL-IN-THE-BLANK ==================== */}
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
                <Volume2 size={14} /> 再听一遍原声找线索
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

        {/* ==================== 3. LEGO WORD-ORDER PUZZLE ==================== */}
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
                    {isNanny && <span className="lego-tile-zh">{tile.zh}</span>}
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
                    {isNanny && <span className="lego-tile-zh">{tile.zh}</span>}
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

        {/* ==================== 4. SKIT CHAT CHOICE ==================== */}
        {current.kind === 'chat_choice' && (
          <div className="game-body">
            <div className="bubble-row">
              <div className="avatar-circle">{current.partner.avatar}</div>
              <div className="bubble-box">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-deep)' }}>
                    {current.partner.name} · {current.partner.role}
                  </span>
                  <button
                    type="button"
                    className="btn-soft"
                    style={{ padding: '4px 9px', fontSize: 12 }}
                    onClick={() =>
                      speakText(current.partnerLine.en, {
                        rate: state.speechRate,
                        partnerName: current.partner.name,
                      })
                    }
                  >
                    <Volume2 size={13} /> 重听
                  </button>
                </div>
                <WordChipLine
                  en={current.partnerLine.en}
                  wordNotes={current.partnerLine.wordNotes}
                  showInlineZh={isNanny}
                  voiceName={state.voiceName}
                  size="md"
                />
                {isNanny && (
                  <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 6 }}>
                    {current.partnerLine.zh}
                  </div>
                )}
              </div>
            </div>

            {pickedReply ? (
              <div className="bubble-row me" style={{ animation: 'fadeSlideIn 0.2s ease' }}>
                <div className="avatar-circle">{state.profile?.avatar || '🐶'}</div>
                <div className="bubble-box">
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{pickedReply.en}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 3 }}>
                    {pickedReply.zh}
                  </div>
                  <button
                    type="button"
                    className="btn-soft"
                    style={{ marginTop: 8, padding: '5px 10px', fontSize: 12 }}
                    onClick={() =>
                      speakText(pickedReply.en, { rate: state.speechRate, voiceName: state.voiceName })
                    }
                  >
                    <Volume2 size={13} /> 再听一遍
                  </button>
                </div>
              </div>
            ) : (
              <div className="choice-stack">
                {current.options.map((opt) => (
                  <div
                    key={opt.en}
                    className="tactile-choice reply-mode"
                    role="button"
                    tabIndex={0}
                    onClick={() => handlePickReply(opt)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handlePickReply(opt);
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--ink-main)' }}>
                        {opt.en}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', marginTop: 2 }}>
                        {opt.zh}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-soft"
                      style={{ padding: '7px 9px', flexShrink: 0 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(opt.en, { rate: state.speechRate, voiceName: state.voiceName });
                      }}
                      aria-label="先试听"
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== 5. GENTLE DUBBING FINALE ==================== */}
        {current.kind === 'gentle_speak' && (
          <div className="game-body">
            <div className="sentence-stage">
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
                <div className="rhythm-mini">🎵 演戏重音：{renderRhythm(current.item.rhythm)}</div>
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
                      {recordedUrl ? '配音录好啦！点下面听对比 ✨' : '点麦克风小声演一遍（纯本机不上传、不打分）'}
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
                  🤫 今天不想出声，心里默读直接打卡 →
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
            {(current.item || pickedReply) && (
              <button
                type="button"
                className="btn-ghost"
                style={{ fontSize: 12, padding: '4px 8px' }}
                onClick={() => onAddToReview(current.item || pickedReply, '小剧场里顺手记下的神句')}
              >
                <BookmarkPlus size={14} /> 记进小本本
              </button>
            )}
          </div>
          {bannerTip && <div className="win-drawer-tip">💡 {bannerTip}</div>}
          <button type="button" className="btn-sage btn-big" onClick={handleGoNext}>
            {idx + 1 >= challenges.length ? '盖上今日咖啡印章 ☕✨' : '继续下一题'} <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
