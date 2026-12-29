import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Volume2,
  Turtle,
  Sparkles,
  ArrowRight,
  Lightbulb,
  Mic,
  Square,
  Play,
  Star,
  RotateCcw,
  BookmarkPlus,
} from 'lucide-react';
import { buildLevelChallenges, getNextLevel } from '../utils/levelBuilder';
import { calcCurrentStreak } from '../utils/storage';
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

export default function LevelPlay({
  level,
  state,
  onExit,
  onSelectLevel,
  onLevelCleared,
  onChallengePassed,
  onToggleFavorite,
  onAddToReview,
}) {
  const challenges = useMemo(() => buildLevelChallenges(level), [level.id]);
  const nextLevel = useMemo(() => getNextLevel(level.id), [level.id]);

  const [idx, setIdx] = useState(0);
  const [earnedBeans, setEarnedBeans] = useState(0);
  const [stumbles, setStumbles] = useState(0);
  const [collectedLines, setCollectedLines] = useState([]);
  const [cleared, setCleared] = useState(false);

  // Per-challenge interactive states
  const [passed, setPassed] = useState(false);
  const [bannerText, setBannerText] = useState('');
  const [bannerTip, setBannerTip] = useState('');
  const [nudgeMsg, setNudgeMsg] = useState('');
  const [shakingKey, setShakingKey] = useState('');

  // Challenge 1: Listen & Pick
  const [pickedChoiceIdx, setPickedChoiceIdx] = useState(null);

  // Challenge 2: Lego Word-Order Puzzle
  const [placedTiles, setPlacedTiles] = useState([]);
  const [hintTileId, setHintTileId] = useState('');

  // Challenge 3: Chat Choice
  const [pickedReply, setPickedReply] = useState(null);

  // Challenge 4: Gentle Speak Finale
  const [speakTab, setSpeakTab] = useState('record'); // 'record' | 'stt'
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

  const current = challenges[idx] || null;
  const isNanny = state.assistLevel === 'nanny';

  // Reset entire level when level.id changes
  useEffect(() => {
    stopSpeaking();
    setIdx(0);
    setEarnedBeans(0);
    setStumbles(0);
    setCollectedLines([]);
    setCleared(false);
  }, [level.id]);

  // Reset per-challenge state on step change
  useEffect(() => {
    stopSpeaking();
    if (recorderRef.current) recorderRef.current.stop();
    if (recogRef.current) recogRef.current.stop();
    setPassed(false);
    setBannerText('');
    setBannerTip('');
    setNudgeMsg('');
    setShakingKey('');
    setPickedChoiceIdx(null);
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

    // Auto-play audio softly on entry for Listen & Chat challenges
    if (current && !cleared) {
      const timer = setTimeout(() => {
        if (current.kind === 'listen_pick') {
          speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName });
        } else if (current.kind === 'chat_choice') {
          speakText(current.partnerLine.en, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            partnerName: current.partner?.name || '',
          });
        }
      }, 220);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [idx, level.id, cleared]);

  const markStepWin = (item, headline, tip, beansDelta = 10) => {
    setPassed(true);
    setNudgeMsg('');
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

  const handleGoNext = () => {
    stopSpeaking();
    if (idx + 1 >= challenges.length) {
      const stars = stumbles <= 1 ? 3 : stumbles <= 3 ? 2 : 3; // generous cozy stars!
      setCleared(true);
      playScenarioComplete(state.soundEnabled);
      onLevelCleared(level.id, stars, 20);
      setEarnedBeans((b) => b + 20);
    } else {
      setIdx(idx + 1);
    }
  };

  // ==================== Handler 1: Listen & Pick ====================
  const handlePickMeaning = (choice, cIdx) => {
    if (passed) return;
    if (choice.correct) {
      setPickedChoiceIdx(cIdx);
      markStepWin(
        current.item,
        '✨ 听懂啦！+10 ☕',
        current.item.orderTip || `完整意思：${current.item.zh}`
      );
    } else {
      playGentleNudge(state.soundEnabled);
      setStumbles((s) => s + 1);
      setShakingKey(`choice-${cIdx}`);
      setNudgeMsg('差一点点哦～点一下上面任意英文词可以听单读和偷看意思，再选一次！');
      setTimeout(() => setShakingKey(''), 420);
    }
  };

  // ==================== Handler 2: Lego Word-Order Puzzle ====================
  const handleTapAvailableTile = (tile) => {
    if (passed) return;
    if (placedTiles.some((t) => t.tileId === tile.tileId)) return;
    const nextPlaced = [...placedTiles, tile];
    setPlacedTiles(nextPlaced);
    setHintTileId('');
    setNudgeMsg('');
    playTilePop(state.soundEnabled, nextPlaced.length - 1);
    speakText(tile.en, { rate: 0.92, voiceName: state.voiceName });

    // Auto-check as soon as all Lego blocks are placed!
    if (nextPlaced.length === current.item.blocks.length) {
      const builtEn = nextPlaced.map((t) => t.en).join(' ');
      const targetEn = current.item.blocks.map((b) => b.en).join(' ');
      if (builtEn === targetEn) {
        setTimeout(() => {
          speakText(current.item.en, { rate: state.speechRate, voiceName: state.voiceName });
        }, 320);
        markStepWin(
          current.item,
          '🧱 积木拼得超顺！+15 ☕',
          current.item.orderTip,
          15
        );
      } else {
        setTimeout(() => {
          playGentleNudge(state.soundEnabled);
          setStumbles((s) => s + 1);
          setShakingKey('lego-tray');
          setNudgeMsg('顺序差了一丢丢～点上面拼装槽里的词块可以退回来重排，或点「提示下一块」哦！');
          setTimeout(() => setShakingKey(''), 420);
        }, 180);
      }
    }
  };

  const handleRemovePlacedTile = (tileId) => {
    if (passed) return;
    playSoftTap(state.soundEnabled);
    setPlacedTiles((prev) => prev.filter((t) => t.tileId !== tileId));
    setNudgeMsg('');
  };

  const handleLegoHint = () => {
    if (passed || !current) return;
    const expectedBlocks = current.item.blocks;
    // Find first mismatch index in placedTiles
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
      setNudgeMsg(`💡 下一块点亮起来的那块「${nextTile.en}」哦！`);
      playSoftTap(state.soundEnabled);
    }
  };

  // ==================== Handler 3: NPC Chat Choice ====================
  const handlePickReply = (opt) => {
    if (passed) return;
    setPickedReply(opt);
    speakText(opt.en, { rate: state.speechRate, voiceName: state.voiceName });
    markStepWin(opt, '💬 接话超自然！+10 ☕', opt.orderTip, 10);
  };

  // ==================== Handler 4: Gentle Speak Finale ====================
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
          '🎙️ 勇敢读出来啦！+15 ☕',
          '点一下「听我的」和「听原声」对比听听看，是不是比想象中顺耳多啦？',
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
          markStepWin(current.item, '🎤 屏幕听懂啦！+15 ☕', res.feedback, 15);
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
            markStepWin(current.item, '🎤 屏幕听懂啦！+15 ☕', res.feedback, 15);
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
    }
  };

  const handleSilentPass = () => {
    markStepWin(
      current.item,
      '🤫 默读打卡通关！+10 ☕',
      '先把句子在心里默念顺口，改天有心情再出声，一样超棒！',
      10
    );
  };

  const isFav = (en) => state.favorites.some((f) => f.en.toLowerCase() === en.toLowerCase());

  // ==================== CELEBRATION SCREEN ====================
  if (cleared) {
    const streak = Math.max(1, calcCurrentStreak(state.checkInDates || []));
    return (
      <div className="celebrate-wrap">
        <div className="celebrate-card">
          <div className="confetti-row" aria-hidden="true">
            <span>✨</span>
            <span>☕</span>
            <span>🎉</span>
            <span>🌿</span>
            <span>⭐</span>
          </div>

          <div className="checkin-stamp-seal">
            ☕ 今日打卡成功 · 连续第 {streak} 天 🔥
          </div>

          <div className="big-stars">
            <span className="star-pop s1">⭐</span>
            <span className="star-pop s2">⭐</span>
            <span className="star-pop s3">⭐</span>
          </div>

          <h2 className="celebrate-title">第 {level.levelNumber} 关 · 1 分钟轻松通关！</h2>
          <p className="celebrate-sub">
            {level.emoji} {level.title}
          </p>

          <div className="reward-pills">
            <span className="reward-pill">☕ +{earnedBeans} 咖啡豆</span>
            <span className="reward-pill sage">✨ 收获 {collectedLines.length} 句地道表达</span>
          </div>

          <div className="celebrate-actions">
            <button type="button" className="btn-sage btn-big" onClick={onExit}>
              ✅ 今天打卡完成，回首页看印章
            </button>
            {nextLevel && (
              <button
                type="button"
                className="btn-primary btn-big"
                onClick={() => onSelectLevel(nextLevel.id)}
              >
                ▶ 意犹未尽，再花 1 分钟闯第 {nextLevel.levelNumber} 关
                <ArrowRight size={17} />
              </button>
            )}
            <button
              type="button"
              className="btn-ghost"
              style={{ justifyContent: 'center' }}
              onClick={() => {
                setIdx(0);
                setEarnedBeans(0);
                setStumbles(0);
                setCollectedLines([]);
                setCleared(false);
              }}
            >
              <RotateCcw size={14} /> 再玩一遍这关
            </button>
          </div>
        </div>

        {/* Takeaway phrase deck */}
        {collectedLines.length > 0 && (
          <div className="card">
            <div style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 10 }}>
              🎁 本关带走的金句卡（点喇叭可听真人原声）
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {collectedLines.map((line, i) => (
                <div
                  key={`${line.en}-${i}`}
                  className="card-soft"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{line.en}</div>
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
      {/* Ultra-clean Duolingo-style Top Progress Header */}
      <div className="game-topbar">
        <button type="button" className="icon-close-btn" onClick={onExit} aria-label="退出关卡">
          <X size={20} />
        </button>

        <div className="game-progress-track" aria-label="关卡进度">
          <div className="game-progress-fill" style={{ width: `${Math.max(8, progressPct)}%` }} />
        </div>

        <div className="game-bean-counter">☕ +{earnedBeans}</div>
      </div>

      {/* Single Focused Challenge Card */}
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
                onClick={() =>
                  speakText(current.item.en, {
                    rate: state.speechRate,
                    voiceName: state.voiceName,
                  })
                }
              >
                <Volume2 size={24} /> 听真人原声
              </button>
              <button
                type="button"
                className="btn-soft"
                onClick={() =>
                  speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                }
              >
                <Turtle size={16} /> 0.75x 慢读
              </button>
            </div>

            <div className="sentence-stage">
              <WordChipLine
                en={current.item.en}
                wordNotes={current.item.wordNotes}
                showInlineZh={false}
                voiceName={state.voiceName}
                onWordReplayed={(w) =>
                  onAddToReview(current.item, `闯关时反复听了 “${w}”`)
                }
              />
              <div className="tap-hint-mini">👆 不认识的词直接点一下，立刻播真人发音 + 看意思</div>
            </div>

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
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 4 }}>
                把这句中文拼成地道英文：
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink-main)' }}>
                “{current.item.zh}”
              </div>
              <button
                type="button"
                className="btn-ghost"
                style={{ marginTop: 6, padding: '4px 8px', fontSize: 12.5, color: 'var(--accent-deep)' }}
                onClick={() =>
                  speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                }
              >
                <Volume2 size={14} /> 偷听一遍整句原声
              </button>
            </div>

            {/* Assembly Tray */}
            <div className={`lego-tray ${passed ? 'correct' : ''} ${shakingKey === 'lego-tray' ? 'shake' : ''}`}>
              {placedTiles.length === 0 ? (
                <span className="tray-placeholder">👇 点下面彩色积木，按顺序拼到这里</span>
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

            {/* Scrambled Tile Bank */}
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
                  <Lightbulb size={15} /> 提示下一块
                </button>
                {placedTiles.length > 0 && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      setPlacedTiles([]);
                      setNudgeMsg('');
                    }}
                  >
                    <RotateCcw size={14} /> 清空重拼
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* ==================== 3. NPC CHAT CHOICE ==================== */}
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
                  <div style={{ display: 'flex', gap: 5 }}>
                    <button
                      type="button"
                      className="btn-soft"
                      style={{ padding: '4px 8px', fontSize: 12 }}
                      onClick={() =>
                        speakText(current.partnerLine.en, {
                          rate: 0.75,
                          partnerName: current.partner.name,
                        })
                      }
                    >
                      <Turtle size={13} /> 慢听
                    </button>
                    <button
                      type="button"
                      className="btn-soft"
                      style={{ padding: '4px 8px', fontSize: 12 }}
                      onClick={() =>
                        speakText(current.partnerLine.en, {
                          rate: 1.0,
                          partnerName: current.partner.name,
                        })
                      }
                    >
                      <Volume2 size={13} /> 原声
                    </button>
                  </div>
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
                <div className="avatar-circle">🌿</div>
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
                    <Volume2 size={13} /> 再听一遍我的回复
                  </button>
                </div>
              </div>
            ) : (
              <div className="choice-stack">
                {current.options.map((opt, oIdx) => (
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
                      <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-main)' }}>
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

        {/* ==================== 4. GENTLE SPEAK FINALE ==================== */}
        {current.kind === 'gentle_speak' && (
          <div className="game-body">
            <div className="sentence-stage">
              <WordChipLine
                en={current.item.en}
                wordNotes={current.item.wordNotes}
                showInlineZh={isNanny}
                voiceName={state.voiceName}
                matchedWords={matchResult ? matchResult.wordStates : null}
                onWordReplayed={(w) =>
                  onAddToReview(current.item, `收官开口时反复听了 “${w}”`)
                }
              />
              <div style={{ fontSize: 13.5, color: 'var(--ink-sub)', marginTop: 6 }}>
                {current.item.zh}
              </div>
              {current.item.rhythm && (
                <div className="rhythm-mini">🎵 重音节奏：{renderRhythm(current.item.rhythm)}</div>
              )}
              <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-soft"
                  onClick={() =>
                    speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                  }
                >
                  <Turtle size={15} /> 0.75x 慢听原声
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

            {/* Clean toggle between Private Record vs Voice-to-Text */}
            <div className="speak-mode-switch">
              <button
                type="button"
                className={`speak-switch-btn ${speakTab === 'record' ? 'active' : ''}`}
                onClick={() => {
                  setSpeakTab('record');
                  setMicNotice('');
                }}
              >
                🔒 私密录音对比（不打分）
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
                    aria-label={isRecording ? '停止录音' : '开始私密录音'}
                  >
                    {isRecording ? <Square size={24} fill="currentColor" /> : <Mic size={26} />}
                  </button>
                  {isRecording ? (
                    <>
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
                      <div style={{ fontSize: 13, color: 'var(--sage-deep)', fontWeight: 600 }}>
                        正在录下你的声音… 读完再点一下方块停止
                      </div>
                    </>
                  ) : (
                    <div style={{ fontSize: 13, color: 'var(--ink-sub)' }}>
                      {recordedUrl
                        ? '录好啦！点下面听自己和原声对比 ✨'
                        : '点麦克风小声读一遍（只存本机、不上传、不打分）'}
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
                        <Play size={14} fill="currentColor" /> 听我的声音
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
                    aria-label={isRecognizing ? '停止识别' : '开始语音转文字'}
                  >
                    {isRecognizing ? <Square size={24} fill="currentColor" /> : <Mic size={26} />}
                  </button>
                  <div style={{ fontSize: 13, color: 'var(--ink-sub)' }}>
                    {isRecognizing
                      ? '正在听你说… 说完停 1 秒自动识别'
                      : isSpeechRecognitionSupported()
                        ? '轻点麦克风开口说，认出的词会变温柔抹茶绿'
                        : '当前浏览器不支持转文字，点左边「私密录音对比」更好用哦'}
                  </div>
                  {liveTranscript && (
                    <div className="stt-bubble">听到：“{liveTranscript}”</div>
                  )}
                </>
              )}

              {micNotice && <div className="gentle-notice">{micNotice}</div>}
            </div>

            {!passed && (
              <div style={{ textAlign: 'center' }}>
                <button type="button" className="btn-ghost" onClick={handleSilentPass}>
                  🤫 今天不想出声，心里默读通关 →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Gentle Nudge Hint (never harsh red) */}
        {nudgeMsg && !passed && <div className="gentle-notice">{nudgeMsg}</div>}
      </div>

      {/* Bottom Sticky Reward Banner when step is passed */}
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
                onClick={() =>
                  onAddToReview(current.item || pickedReply, '闯关时顺手收进小本本')
                }
              >
                <BookmarkPlus size={14} /> 记进小本本
              </button>
            )}
          </div>
          {bannerTip && <div className="win-drawer-tip">💡 {bannerTip}</div>}
          <button type="button" className="btn-sage btn-big" onClick={handleGoNext}>
            {idx + 1 >= challenges.length ? '领取通关星星 ✨' : '继续下一题'} <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
