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
  Check,
  Sparkles,
  Send,
  LifeBuoy,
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

function getPeekWords(en = '') {
  const words = en.trim().split(/\s+/);
  if (words.length <= 2) return `${words[0] || ''} ...`;
  return `${words.slice(0, 2).join(' ')} ...`;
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

  // Per-step win/feedback state
  const [passed, setPassed] = useState(false);
  const [bannerText, setBannerText] = useState('');
  const [bannerTip, setBannerTip] = useState('');
  const [shakingKey, setShakingKey] = useState('');

  // Step 1: Pattern & Chunk Shadowing
  const [heardChunks, setHeardChunks] = useState({});

  // Step 2: Speak-style 3-Round Pattern Substitution Drill
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillSolved, setDrillSolved] = useState(false);

  // Step 3: Lego Puzzle
  const [placedTiles, setPlacedTiles] = useState([]);
  const [hintTileId, setHintTileId] = useState('');

  // Step 4: Pimsleur Blind Recall
  const [blindPeek, setBlindPeek] = useState(false);
  const [blindFlipped, setBlindFlipped] = useState(false);

  // Step 5: 3-Turn Connected Roleplay
  const [rpTurnIdx, setRpTurnIdx] = useState(0);
  const [rpHistory, setRpHistory] = useState([]);
  const [rpSelectedReplyIdx, setRpSelectedReplyIdx] = useState(0);
  const [rpRescueOpen, setRpRescueOpen] = useState(false);
  const [rpReplayingAll, setRpReplayingAll] = useState(false);

  // Shared Mic / Private Recorder / STT states
  const [speakTab, setSpeakTab] = useState('stt'); // 'stt' | 'record'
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
  const replayCancelRef = useRef(false);
  const startTimeRef = useRef(Date.now());
  const queuedComebackIdsRef = useRef(new Set());

  const current = queue[idx] || null;
  const isNanny = state.assistLevel === 'nanny';

  useEffect(() => {
    stopSpeaking();
    replayCancelRef.current = true;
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
    replayCancelRef.current = true;
    setRpReplayingAll(false);
    if (recorderRef.current) recorderRef.current.stop();
    if (recogRef.current) recogRef.current.stop();

    setPassed(false);
    setBannerText('');
    setBannerTip('');
    setShakingKey('');
    setHeardChunks({});
    setDrillIdx(0);
    setDrillSolved(false);
    setPlacedTiles([]);
    setHintTileId('');
    setBlindPeek(false);
    setBlindFlipped(false);
    setRpTurnIdx(0);
    setRpHistory([]);
    setRpSelectedReplyIdx(0);
    setRpRescueOpen(isNanny);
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
        pattern_shadow:
          '先花 10 秒看透这套万能骨架，再一段一段跟着外教把嘴巴活动开 🎧',
        pattern_drill: current.isComeback
          ? '🔁 换词连击回马枪！这次一眼就能秒选出来 ⚡'
          : 'Speak 王牌练法来啦：骨架不变，连换 3 个真实场景词，学 1 句顶 4 句 ⚡',
        lego_build: current.isComeback
          ? '🔁 语序拼图回马枪！咔哒咔哒再顺一遍 🧱'
          : '亲手把今天的主角整句按英语语序拼出来，再也不用边说边翻译 🧱',
        blind_recall: current.isSrsReview
          ? '🧠 艾宾浩斯遗忘曲线提醒：这句老朋友刚好到复习点啦！'
          : '🙈 Pimsleur 脱稿提取：不看英文，自己停 2 秒把这句话从脑子里掏出来！',
        multi_roleplay: `🎭 3 轮真实情景开演！${current.partner?.name || '对方'}会顺着你的话追问，卡壳随时点急救包 💡`,
      };
      setMascotMood(
        current.kind === 'pattern_shadow' || current.kind === 'multi_roleplay'
          ? 'listening'
          : 'idle'
      );
      setMascotSpeech(openingLines[current.kind] || '一起轻松拿下这一步！');

      const timer = setTimeout(() => {
        if (current.kind === 'pattern_shadow') {
          speakText(current.item.en, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            onEnd: () => setMascotMood((m) => (m === 'listening' ? 'idle' : m)),
          });
        } else if (current.kind === 'multi_roleplay' && current.turns?.[0]) {
          speakText(current.turns[0].npcEn, {
            rate: state.speechRate,
            voiceName: state.voiceName,
            partnerName: current.partner?.name || '',
            onEnd: () => setMascotMood((m) => (m === 'listening' ? 'idle' : m)),
          });
        } else {
          setMascotMood('idle');
        }
      }, 240);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [idx, initialQueue, cleared]);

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
    replayCancelRef.current = true;
    if (idx + 1 >= queue.length) {
      const finalSecs = Math.max(20, Math.round((Date.now() - startTimeRef.current) / 1000));
      setSessionSeconds(finalSecs);
      setCleared(true);
      setMascotMood('party');
      playScenarioComplete(state.soundEnabled);
      onLevelCleared(level.id, 3, 25, finalSecs, level.hero, !hadAnyMistake);
      setEarnedBeans((b) => b + 25);
    } else {
      setIdx(idx + 1);
    }
  };

  // ==================== STEP 1: PATTERN & CHUNK SHADOWING ====================
  const handlePlayChunk = (chunk, cIdx) => {
    playSoftTap(state.soundEnabled);
    setHeardChunks((prev) => ({ ...prev, [cIdx]: true }));
    setMascotMood('listening');
    speakText(chunk.en, {
      rate: 0.78,
      voiceName: state.voiceName,
      onEnd: () => setMascotMood('idle'),
    });
  };

  const handleShadowStt = () => {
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
          markStepWin(
            current.item,
            '🎤 逐词绿灯跟读过关！+15 ☕',
            res.feedback,
            15
          );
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
            markStepWin(current.item, '🎤 逐词绿灯跟读过关！+15 ☕', res.feedback, 15);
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
      setMascotSpeech('跟着外教的节奏读出来，说清的词会变抹茶绿哦 🌿');
    }
  };

  // ==================== STEP 2: SPEAK PATTERN SUBSTITUTION DRILL ×3 ====================
  const activeDrill = current?.kind === 'pattern_drill' ? current.drills?.[drillIdx] : null;

  const handlePickDrillSlot = (choice, cIdx) => {
    if (!activeDrill || drillSolved || passed) return;
    if (choice.toLowerCase() === activeDrill.slot.toLowerCase()) {
      setDrillSolved(true);
      setCombo((c) => c + 1);
      playTilePop(state.soundEnabled, drillIdx + 1);
      setMascotMood('happy');
      setMascotSpeech(`漂亮！听一遍完整变身句，心里顺嘴跟读 1 遍～ (${drillIdx + 1}/${current.drills.length})`);
      setTimeout(() => {
        speakText(activeDrill.fullEn, { rate: state.speechRate, voiceName: state.voiceName });
      }, 180);

      // If this was the final 3rd drill, unlock step win!
      if (drillIdx + 1 >= current.drills.length) {
        markStepWin(
          current.item,
          '⚡ 3 连换词全部拿下！学 1 句顶 4 句 +15 ☕',
          `你刚刚亲手用同一套骨架说出了 3 个真实场景变体，已经开始长出英语肌肉记忆啦！`,
          15
        );
      }
    } else {
      nudgeMascot(
        `差一点点哦，看上面中文场景挑最合拍的那一块 💛`,
        `drill-${cIdx}`,
        false
      );
    }
  };

  const handleNextDrillRound = () => {
    stopSpeaking();
    playSoftTap(state.soundEnabled);
    setDrillIdx((d) => d + 1);
    setDrillSolved(false);
    setMascotMood('idle');
    setMascotSpeech(`第 ${drillIdx + 2} 组换词来啦！骨架不变，换上新场景词 ⚡`);
  };

  // ==================== STEP 3: LEGO WORD-ORDER PUZZLE ====================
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
          current.isComeback ? '🔁 回马枪拼得飞快！+15 ☕' : '🧱 完整语序拼得超顺！+15 ☕',
          current.item.orderTip,
          15
        );
      } else {
        setTimeout(() => {
          nudgeMascot('顺序差一丢丢～点上面词块退回重排，或找布丁要提示 🐾', 'lego-tray', true);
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

  // ==================== STEP 4: PIMSLEUR BLIND RECALL & SRS FLASHBACK ====================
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
          : '🧠 脱稿自己掏出来啦！主动提取成功 +15 ☕',
        current.isSrsReview
          ? `太棒啦！系统已排在「${nextStageInfo.nextText}」帮你守护记忆～`
          : current.item.orderTip || '不用看提示就能自己提取出来，才是真开口的关键！',
        15
      );
    } else {
      if (!current.isComeback) {
        scheduleComeback(current);
      }
      setMascotMood('nudge');
      setMascotSpeech('完全没关系！刚才费劲回想的 2 秒就已经加深印记啦，关尾再闪回一次稳稳拿捏 💛');
      setPassed(true);
      setBannerText('💛 已加入关尾回马枪，再复习 1 次就稳了！');
      setBannerTip(current.item.orderTip || `多听一遍：${current.item.en}`);
      playSoftTap(state.soundEnabled);
    }
  };

  // ==================== STEP 5: 3-TURN CONNECTED ROLEPLAY ====================
  const activeRpTurn =
    current?.kind === 'multi_roleplay' && !passed ? current.turns?.[rpTurnIdx] || null : null;
  const activeRpReply =
    activeRpTurn?.replies?.[rpSelectedReplyIdx] || activeRpTurn?.replies?.[0] || null;

  const commitRoleplayReply = (replyObj, modeNote = '') => {
    if (!activeRpTurn || !replyObj) return;
    stopSpeaking();
    playTilePop(state.soundEnabled, rpTurnIdx + 2);

    const newHistory = [
      ...rpHistory,
      {
        turnIdx: rpTurnIdx,
        npcEn: activeRpTurn.npcEn,
        npcZh: activeRpTurn.npcZh,
        userEn: replyObj.en,
        userZh: replyObj.zh,
        modeNote,
      },
    ];
    setRpHistory(newHistory);
    setLiveTranscript('');
    setMatchResult(null);
    setMicNotice('');
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return '';
    });

    const nextTurn = rpTurnIdx + 1;
    if (nextTurn >= current.turns.length) {
      // Completed all 3 connected turns!
      speakText(replyObj.en, { rate: state.speechRate, voiceName: state.voiceName });
      markStepWin(
        current.item,
        '🎭 3 轮真实追问实战全通关！+20 ☕',
        `你刚刚跟 ${current.partner.name} 完整打完一场 3 回合真实英文对话，可以点上方回放整段对话听听看！`,
        20
      );
    } else {
      // Advance to next follow-up turn & auto-play NPC's next line!
      setRpTurnIdx(nextTurn);
      setRpSelectedReplyIdx(0);
      setRpRescueOpen(isNanny);
      setCombo((c) => c + 1);
      setMascotMood('happy');
      setMascotSpeech(
        `第 ${nextTurn} 轮稳稳接住啦！听听 ${current.partner.name} 紧接着追问了什么 👇`
      );
      speakText(replyObj.en, {
        rate: 0.95,
        voiceName: state.voiceName,
        onEnd: () => {
          setTimeout(() => {
            const upcoming = current.turns[nextTurn];
            if (upcoming) {
              setMascotMood('listening');
              speakText(upcoming.npcEn, {
                rate: state.speechRate,
                voiceName: state.voiceName,
                partnerName: current.partner?.name || '',
                onEnd: () => setMascotMood('idle'),
              });
            }
          }, 380);
        },
      });
    }
  };

  const handleRoleplayStt = () => {
    if (!activeRpTurn || !activeRpReply) return;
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
        // Check against all valid replies for this turn and pick best match!
        let bestReply = activeRpReply;
        let bestRes = compareSpokenGently(activeRpReply.en, finalTxt);
        for (const r of activeRpTurn.replies || []) {
          const cand = compareSpokenGently(r.en, finalTxt);
          if (cand.ratio > bestRes.ratio) {
            bestRes = cand;
            bestReply = r;
          }
        }
        setMatchResult(bestRes);
        if (bestRes.ratio >= 0.42) {
          setTimeout(() => commitRoleplayReply(bestReply, '🎤 开口语音实战'), 650);
        } else {
          setMicNotice(bestRes.feedback);
        }
      },
      onEnd: (finalTxt) => {
        setIsRecognizing(false);
        if (finalTxt && !matchResult) {
          const res = compareSpokenGently(activeRpReply.en, finalTxt);
          setMatchResult(res);
          if (res.ratio >= 0.42) {
            setTimeout(() => commitRoleplayReply(activeRpReply, '🎤 开口语音实战'), 650);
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
      setMascotSpeech('大胆开口回话！哪怕磕巴一点点，屏幕能听懂关键词就过关 🎤');
    }
  };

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
        setMascotMood('happy');
        setMascotSpeech('录音存好啦！听完对比点「发送这句进入下一轮」就行 🐾');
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

  const handleReplayFullRoleplay = async () => {
    if (rpReplayingAll) {
      replayCancelRef.current = true;
      stopSpeaking();
      setRpReplayingAll(false);
      return;
    }
    replayCancelRef.current = false;
    setRpReplayingAll(true);
    const speakAsync = (text, partnerName = '') =>
      new Promise((resolve) => {
        if (replayCancelRef.current) {
          resolve();
          return;
        }
        speakText(text, {
          rate: state.speechRate,
          voiceName: state.voiceName,
          partnerName,
          onEnd: () => setTimeout(resolve, 260),
        });
      });

    for (const h of rpHistory) {
      if (replayCancelRef.current) break;
      await speakAsync(h.npcEn, current?.partner?.name || '');
      if (replayCancelRef.current) break;
      await speakAsync(h.userEn, '');
    }
    setRpReplayingAll(false);
  };

  const handleShareWinToBuddy = async () => {
    const me = buildMySnapshot(state);
    const link = buildWeChatShareLink(me);
    const text = `${me.avatar} ${me.name}刚练透了万能骨架「${level.patternFormula}」+ 打完 3 轮真实英文对话完成打卡 ✅（今日已学 ${formatStudyDuration(me.todaySeconds)}，连续 ${me.streak} 天🔥）！轮到你啦：${link}`;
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

          <h2 className="celebrate-title">又拿下一套真实办事骨架！</h2>

          <div className="hero-trophy-box">
            <div className="pattern-formula-pill" style={{ marginBottom: 8 }}>
              ⚡ {level.patternFormula}
            </div>
            <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--ink-main)' }}>
              “{level.hero.en}”
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 3 }}>
              {level.hero.zh}
            </div>

            {level.drills && level.drills.length > 0 && (
              <div className="trophy-drill-list">
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--sage-deep)', marginBottom: 4 }}>
                  ✨ 同时解锁 3 句换词实战：
                </div>
                {level.drills.map((d, dI) => (
                  <button
                    key={dI}
                    type="button"
                    className="trophy-drill-item"
                    onClick={() => speakText(d.fullEn, { rate: state.speechRate })}
                  >
                    <Volume2 size={12} color="var(--accent-deep)" style={{ flexShrink: 0 }} />
                    <span>{d.fullEn}</span>
                  </button>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 10 }}>
              <button
                type="button"
                className="btn-soft"
                style={{ padding: '6px 12px', fontSize: 12.5 }}
                onClick={() =>
                  speakText(level.hero.en, { rate: state.speechRate, voiceName: state.voiceName })
                }
              >
                <Volume2 size={14} /> 再听主角句
              </button>
              <button
                type="button"
                className={`btn-soft ${isFav(level.hero.en) ? 'active' : ''}`}
                style={{ padding: '6px 12px', fontSize: 12.5 }}
                onClick={() => onToggleFavorite(level.hero)}
              >
                <Star size={14} fill={isFav(level.hero.en) ? 'currentColor' : 'none'} />
                {isFav(level.hero.en) ? '已收藏' : '收藏骨架'}
              </button>
            </div>
          </div>

          <div className="srs-pill-notice">
            <Brain size={15} /> 艾宾浩斯曲线已存档：明天布丁会花 10 秒闪回这套骨架，彻底防遗忘！
          </div>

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
                ▶ 意犹未尽，解锁下一套实战骨架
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

      {/* Animated Puppy Mascot */}
      <MascotDog mood={mascotMood} speech={mascotSpeech} compact={true} />

      {/* Main Step Card */}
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

        {/* ==================== STEP 1: 10s NATIVE TIP + CHUNK SHADOWING ==================== */}
        {current.kind === 'pattern_shadow' && (
          <div className="game-body">
            {/* Core Pattern Formula Card */}
            <div className="pattern-hero-card">
              <div className="pattern-formula-pill">⚡ 万能骨架：{current.patternFormula}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', marginTop: 4 }}>
                {current.patternZh}
              </div>
              <div className="native-tip-box">
                <Sparkles size={14} color="#9A6314" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{current.nativeTip}</span>
              </div>
            </div>

            {/* Chunk-by-chunk Shadowing Buttons (Liulishuo / Pimsleur) */}
            {current.item.chunks && current.item.chunks.length > 0 && (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 7 }}>
                  👇 意群分段跟读（点每一段慢速听，舌头瞬间不打结）：
                </div>
                <div className="chunk-strip">
                  {current.item.chunks.map((ch, cIdx) => (
                    <button
                      key={cIdx}
                      type="button"
                      className={`chunk-pill-btn ${heardChunks[cIdx] ? 'heard' : ''}`}
                      onClick={() => handlePlayChunk(ch, cIdx)}
                    >
                      <span className="chunk-en">
                        <Volume2 size={12} /> {ch.en}
                      </span>
                      <span className="chunk-zh">{ch.zh}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Full Interactive Sentence + Word-level Green Highlight */}
            <div className="sentence-stage">
              <WordChipLine
                en={current.item.en}
                wordNotes={current.item.wordNotes}
                showInlineZh={isNanny}
                voiceName={state.voiceName}
                matchedWords={matchResult ? matchResult.wordStates : null}
                onWordReplayed={(w) => onAddToReview(current.item, `跟读时反复听了 “${w}”`)}
              />
              <div style={{ fontSize: 13.5, color: 'var(--ink-sub)', marginTop: 6 }}>
                {current.item.zh}
              </div>
              {current.item.rhythm && (
                <div className="rhythm-mini">🎵 重音节拍：{renderRhythm(current.item.rhythm)}</div>
              )}

              <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-soft"
                  onClick={() =>
                    speakText(current.item.en, { rate: 0.75, voiceName: state.voiceName })
                  }
                >
                  <Turtle size={15} /> 慢速整句
                </button>
                <button
                  type="button"
                  className="btn-soft"
                  onClick={() =>
                    speakText(current.item.en, { rate: 1.0, voiceName: state.voiceName })
                  }
                >
                  <Volume2 size={15} /> 常速整句
                </button>
                {isSpeechRecognitionSupported() && !passed && (
                  <button
                    type="button"
                    className={`btn-soft ${isRecognizing ? 'active' : ''}`}
                    onClick={handleShadowStt}
                  >
                    {isRecognizing ? <Square size={14} fill="currentColor" /> : <Mic size={14} />}
                    {isRecognizing ? '停止收音' : '开口跟读试一遍'}
                  </button>
                )}
              </div>

              {liveTranscript && (
                <div className="stt-bubble" style={{ marginTop: 8 }}>
                  听到：“{liveTranscript}”
                </div>
              )}
              {micNotice && <div className="gentle-notice" style={{ marginTop: 6 }}>{micNotice}</div>}
            </div>

            {!passed && (
              <button
                type="button"
                className="btn-primary btn-big"
                onClick={() =>
                  markStepWin(
                    current.item,
                    '💡 骨架吃透啦！马上进入 3 连换词实战 +10 ☕',
                    '下一步保持骨架不变，一口气练出 3 个真实场景句子！',
                    10
                  )
                }
              >
                顺嘴啦！开始万能换词连击 ×3 <ArrowRight size={17} />
              </button>
            )}
          </div>
        )}

        {/* ==================== STEP 2: SPEAK PATTERN SUBSTITUTION DRILL ×3 ==================== */}
        {current.kind === 'pattern_drill' && activeDrill && (
          <div className="game-body">
            {/* 3-Round Progress Dots */}
            <div className="drill-dots-row">
              {current.drills.map((_, dI) => {
                const isDone = dI < drillIdx || (dI === drillIdx && drillSolved);
                const isCurr = dI === drillIdx && !drillSolved;
                return (
                  <div
                    key={dI}
                    className={`drill-dot-chip ${isDone ? 'done' : ''} ${isCurr ? 'active' : ''}`}
                  >
                    {isDone ? <Check size={12} /> : dI + 1} 第 {dI + 1} 变
                  </div>
                );
              })}
            </div>

            {/* Scenario Prompt + Skeleton Slot */}
            <div className="blank-stage">
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-deep)', marginBottom: 6 }}>
                🎬 真实场景 {drillIdx + 1}/3：{activeDrill.sceneZh}
              </div>
              <div className="blank-sentence" style={{ fontSize: 18.5 }}>
                <span>{activeDrill.before}</span>
                <span className={`blank-slot ${drillSolved ? 'filled' : ''}`}>
                  {drillSolved ? activeDrill.slot : '   ?   '}
                </span>
                <span>{activeDrill.after}</span>
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-sub)', marginTop: 8 }}>
                “{activeDrill.fullZh}”
              </div>

              {drillSolved && (
                <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center', gap: 8 }}>
                  <button
                    type="button"
                    className="btn-soft"
                    style={{ padding: '6px 12px', fontSize: 12.5 }}
                    onClick={() =>
                      speakText(activeDrill.fullEn, { rate: 0.78, voiceName: state.voiceName })
                    }
                  >
                    <Turtle size={14} /> 慢听跟读
                  </button>
                  <button
                    type="button"
                    className="btn-soft"
                    style={{ padding: '6px 12px', fontSize: 12.5 }}
                    onClick={() =>
                      speakText(activeDrill.fullEn, { rate: 1.0, voiceName: state.voiceName })
                    }
                  >
                    <Volume2 size={14} /> 常速听一遍
                  </button>
                </div>
              )}
            </div>

            {/* Tactile Substitution Choices */}
            <div className="choice-stack">
              {activeDrill.choices.map((ch, cIdx) => {
                const isWinner = drillSolved && ch.toLowerCase() === activeDrill.slot.toLowerCase();
                const isShaking = shakingKey === `drill-${cIdx}`;
                return (
                  <button
                    key={ch}
                    type="button"
                    className={`tactile-choice ${isWinner ? 'correct' : ''} ${isShaking ? 'shake' : ''}`}
                    onClick={() => handlePickDrillSlot(ch, cIdx)}
                    disabled={drillSolved}
                  >
                    <span className="choice-letter">{['A', 'B', 'C'][cIdx]}</span>
                    <span className="choice-text">{ch}</span>
                  </button>
                );
              })}
            </div>

            {/* Advance to next drill round (1->2, 2->3) */}
            {drillSolved && !passed && (
              <button type="button" className="btn-sage btn-big" onClick={handleNextDrillRound}>
                🔊 我顺嘴念过啦，下一组换词 ({drillIdx + 2}/{current.drills.length})
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        )}

        {/* ==================== STEP 3: LEGO WORD-ORDER PUZZLE ==================== */}
        {current.kind === 'lego_build' && (
          <div className="game-body">
            <div className="lego-target-box">
              <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--ink-main)' }}>
                “{current.item.zh}”
              </div>
              <button
                type="button"
                className="btn-ghost"
                style={{ marginTop: 5, padding: '4px 8px', fontSize: 12.5, color: 'var(--accent-deep)' }}
                onClick={() =>
                  speakText(current.item.en, { rate: 0.78, voiceName: state.voiceName })
                }
              >
                <Volume2 size={14} /> 偷听一遍原声
              </button>
            </div>

            <div className={`lego-tray ${passed ? 'correct' : ''} ${shakingKey === 'lego-tray' ? 'shake' : ''}`}>
              {placedTiles.length === 0 ? (
                <span className="tray-placeholder">👇 点下面彩色积木按英语语序拼到这里</span>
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

        {/* ==================== STEP 4: PIMSLEUR BLIND RECALL ==================== */}
        {current.kind === 'blind_recall' && (
          <div className="game-body">
            <div className="blind-card">
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginBottom: 6 }}>
                看着中文，在脑子里先停 2 秒，试着自己说出这句英文：
              </div>
              <div style={{ fontSize: 19.5, fontWeight: 800, color: 'var(--ink-main)', lineHeight: 1.45 }}>
                “{current.item.zh}”
              </div>

              {!blindFlipped ? (
                <div style={{ marginTop: 15, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
                  {blindPeek && (
                    <div className="peek-pill">
                      👀 开头提示：<strong>{getPeekWords(current.item.en)}</strong>
                    </div>
                  )}

                  <button
                    type="button"
                    className="btn-primary btn-big"
                    onClick={handleFlipBlind}
                  >
                    <Eye size={17} /> 想好啦！掀开核对原声
                  </button>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                    {!blindPeek && (
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ fontSize: 12.5 }}
                        onClick={() => {
                          playSoftTap(state.soundEnabled);
                          setBlindPeek(true);
                        }}
                      >
                        👀 偷看前 2 个词
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{ fontSize: 12.5 }}
                      onClick={() =>
                        speakText(current.item.en, { rate: 0.78, voiceName: state.voiceName })
                      }
                    >
                      <Volume2 size={14} /> 悄悄听声音提示
                    </button>
                  </div>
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
                        💡 差一点，关尾再练 1 次
                      </button>
                      <button
                        type="button"
                        className="btn-sage"
                        style={{ flex: 1, padding: '12px 10px' }}
                        onClick={() => handleBlindSelfCheck(true)}
                      >
                        🎉 我自己想出来啦！
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== STEP 5: 3-TURN CONNECTED REAL-LIFE ROLEPLAY ==================== */}
        {current.kind === 'multi_roleplay' && (
          <div className="game-body">
            {/* Round indicator */}
            <div className="drill-dots-row">
              {current.turns.map((_, tI) => {
                const isDone = tI < rpHistory.length;
                const isCurr = !passed && tI === rpTurnIdx;
                return (
                  <div
                    key={tI}
                    className={`drill-dot-chip ${isDone ? 'done' : ''} ${isCurr ? 'active' : ''}`}
                  >
                    {isDone ? <Check size={12} /> : tI + 1} 第 {tI + 1} 轮
                  </div>
                );
              })}
            </div>

            {/* Completed Conversation Transcript */}
            {rpHistory.length > 0 && (
              <div className="rp-transcript">
                {rpHistory.map((h) => (
                  <React.Fragment key={h.turnIdx}>
                    <div className="rp-msg npc">
                      <div className="rp-mini-avatar">{current.partner.avatar}</div>
                      <div
                        className="rp-bubble npc"
                        role="button"
                        tabIndex={0}
                        onClick={() =>
                          speakText(h.npcEn, {
                            rate: state.speechRate,
                            partnerName: current.partner.name,
                          })
                        }
                      >
                        <div className="rp-en">{h.npcEn}</div>
                        <div className="rp-zh">{h.npcZh}</div>
                      </div>
                    </div>
                    <div className="rp-msg user">
                      <div
                        className="rp-bubble user"
                        role="button"
                        tabIndex={0}
                        onClick={() => speakText(h.userEn, { rate: state.speechRate })}
                      >
                        <div className="rp-en">{h.userEn}</div>
                        <div className="rp-zh">{h.userZh}</div>
                      </div>
                      <div className="rp-mini-avatar">{state.profile?.avatar || '🐶'}</div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Replay full 3-turn conversation button when completed! */}
            {passed && rpHistory.length > 0 && (
              <button
                type="button"
                className="btn-soft btn-big"
                onClick={handleReplayFullRoleplay}
              >
                {rpReplayingAll ? <Square size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                {rpReplayingAll ? '停止回放整段对话' : '▶ 完整回放刚刚的 3 轮实战对话'}
              </button>
            )}

            {/* Active NPC Turn + Your Reply Cockpit */}
            {activeRpTurn && activeRpReply && (
              <>
                <div className="bubble-row">
                  <div className="avatar-circle">{current.partner.avatar}</div>
                  <div className="bubble-box" style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-deep)' }}>
                        {current.partner.name} · {current.partner.role}：
                      </span>
                      <div style={{ display: 'flex', gap: 5 }}>
                        <button
                          type="button"
                          className="btn-soft"
                          style={{ padding: '3px 7px', fontSize: 11 }}
                          onClick={() =>
                            speakText(activeRpTurn.npcEn, {
                              rate: 0.75,
                              partnerName: current.partner.name,
                            })
                          }
                        >
                          <Turtle size={11} /> 慢听
                        </button>
                        <button
                          type="button"
                          className="btn-soft"
                          style={{ padding: '3px 7px', fontSize: 11 }}
                          onClick={() =>
                            speakText(activeRpTurn.npcEn, {
                              rate: 1.0,
                              partnerName: current.partner.name,
                            })
                          }
                        >
                          <Volume2 size={11} /> 重听
                        </button>
                      </div>
                    </div>
                    <div style={{ fontSize: 15.5, fontWeight: 800, lineHeight: 1.4 }}>
                      {activeRpTurn.npcEn}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', marginTop: 3 }}>
                      {activeRpTurn.npcZh}
                    </div>
                  </div>
                </div>

                {/* Your Turn Goal + SpeakGuru Rescue Toggle */}
                <div className="rp-goal-bar">
                  <span>🎯 这一轮目标：{activeRpTurn.goalZh}</span>
                  <button
                    type="button"
                    className="rp-rescue-toggle"
                    onClick={() => {
                      playSoftTap(state.soundEnabled);
                      setRpRescueOpen((v) => !v);
                    }}
                  >
                    <LifeBuoy size={13} /> {rpRescueOpen ? '收起提示' : '💡 卡壳急救包'}
                  </button>
                </div>

                {/* Reply Option Cards (shown in Nanny mode or when Rescue Pack opened) */}
                {rpRescueOpen ? (
                  <div className="rp-reply-list">
                    {activeRpTurn.replies.map((rep, rIdx) => {
                      const selected = rIdx === rpSelectedReplyIdx;
                      return (
                        <div
                          key={rIdx}
                          className={`rp-reply-card ${selected ? 'selected' : ''}`}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            playSoftTap(state.soundEnabled);
                            setRpSelectedReplyIdx(rIdx);
                            setMatchResult(null);
                            speakText(rep.en, { rate: state.speechRate, voiceName: state.voiceName });
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                            <span className="rp-reply-tag">{rep.tag || `参考回复 ${rIdx + 1}`}</span>
                            <span style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                              {selected ? '✅ 已选这句来练' : '点一下试听并切换'}
                            </span>
                          </div>
                          {selected && matchResult ? (
                            <WordChipLine
                              en={rep.en}
                              showInlineZh={false}
                              voiceName={state.voiceName}
                              matchedWords={matchResult.wordStates}
                            />
                          ) : (
                            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink-main)' }}>
                              {rep.en}
                            </div>
                          )}
                          <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', marginTop: 2 }}>
                            {rep.zh}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="card-soft" style={{ textAlign: 'center', padding: '12px 14px' }}>
                    <div style={{ fontSize: 13, color: 'var(--ink-sub)' }}>
                      挑战模式：先自己试着直接开口回复！卡壳随时点右上角 <strong>「💡 卡壳急救包」</strong>
                    </div>
                  </div>
                )}

                {/* Speak / Record / Direct Send Controls */}
                <div className="speak-mode-switch">
                  <button
                    type="button"
                    className={`speak-switch-btn ${speakTab === 'stt' ? 'active' : ''}`}
                    onClick={() => {
                      setSpeakTab('stt');
                      setMicNotice('');
                    }}
                  >
                    🎤 开口说（逐词绿灯）
                  </button>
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
                </div>

                <div className="mic-stage">
                  {speakTab === 'stt' ? (
                    <>
                      <button
                        type="button"
                        className={`mic-orb ${isRecognizing ? 'recording' : ''}`}
                        onClick={handleRoleplayStt}
                        aria-label={isRecognizing ? '停止收音' : '开口回复'}
                      >
                        {isRecognizing ? <Square size={22} fill="currentColor" /> : <Mic size={24} />}
                      </button>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}>
                        {isRecognizing
                          ? '正在听你说… 说完停 1 秒自动接下一轮'
                          : isSpeechRecognitionSupported()
                            ? '点麦克风说出上面任意一句，听懂就自动进入下一轮！'
                            : '当前浏览器暂不支持实时转文字，切「私密录音」或直接点下方发送'}
                      </div>
                      {liveTranscript && <div className="stt-bubble">听到：“{liveTranscript}”</div>}
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className={`mic-orb ${isRecording ? 'recording' : ''}`}
                        onClick={handleToggleRecord}
                        aria-label={isRecording ? '停止录音' : '开始录音'}
                      >
                        {isRecording ? <Square size={22} fill="currentColor" /> : <Mic size={24} />}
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
                        <div style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}>
                          {recordedUrl ? '录好啦！听完对比就点下面发送 ✨' : '纯本机录音不上传，自己听完对比超安心'}
                        </div>
                      )}
                      {recordedUrl && (
                        <div className="compare-row">
                          <button
                            type="button"
                            className="btn-soft"
                            onClick={() =>
                              speakText(activeRpReply.en, { rate: 0.9, voiceName: state.voiceName })
                            }
                          >
                            <Volume2 size={14} /> 听原声
                          </button>
                          <button type="button" className="btn-sage" onClick={handlePlayMine}>
                            <Play size={14} fill="currentColor" /> 听我的
                          </button>
                        </div>
                      )}
                    </>
                  )}
                  {micNotice && <div className="gentle-notice">{micNotice}</div>}
                </div>

                {/* Always-available zero-pressure button to send chosen reply & advance turn */}
                <button
                  type="button"
                  className="btn-primary btn-big"
                  onClick={() => commitRoleplayReply(activeRpReply, '🔊 跟读发送')}
                >
                  <Send size={16} />
                  {rpTurnIdx + 1 >= current.turns.length
                    ? '跟读完毕，发出最后一句通关！'
                    : `我读过啦！发出这句，听第 ${rpTurnIdx + 2} 轮追问`}
                </button>
              </>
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
