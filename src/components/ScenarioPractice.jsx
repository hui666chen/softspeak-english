import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Volume2,
  Sparkles,
  CheckCircle2,
  Edit3,
  RotateCcw,
  Star,
} from 'lucide-react';
import SentenceCard from './SentenceCard';
import GentleLadder from './GentleLadder';
import { speakText, stopSpeaking } from '../utils/speech';
import { playScenarioComplete, playSoftTap } from '../utils/chime';

export default function ScenarioPractice({
  scenario,
  state,
  onExit,
  onFinishScenario,
  onSentencePracticed,
  onToggleFavorite,
  onAddToReview,
  onWordReplayed,
}) {
  const isPhrases = scenario.type === 'phrases';
  const totalSteps = isPhrases ? scenario.phrases.length : scenario.turns.length;

  const [stepIdx, setStepIdx] = useState(0);
  const [history, setHistory] = useState([]); // [{ role: 'partner' | 'me', item }]
  const [pickedOptionIdx, setPickedOptionIdx] = useState(null);
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState('');
  const [customReady, setCustomReady] = useState(null);
  const [finished, setFinished] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    stopSpeaking();
    setStepIdx(0);
    setHistory([]);
    setPickedOptionIdx(null);
    setCustomMode(false);
    setCustomText('');
    setCustomReady(null);
    setFinished(false);
  }, [scenario.id]);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [history.length, pickedOptionIdx, customReady, stepIdx]);

  const isFav = (en) => state.favorites.some((f) => f.en.toLowerCase() === en.toLowerCase());
  const isInReview = (en) =>
    state.reviewList.some((r) => !r.mastered && r.en.toLowerCase() === en.toLowerCase());

  const handleCompleteTurn = (spokenItem) => {
    onSentencePracticed();
    if (isPhrases) {
      const nextHistory = [...history, { role: 'me', item: spokenItem }];
      setHistory(nextHistory);
      if (stepIdx + 1 >= totalSteps) {
        setFinished(true);
        playScenarioComplete(state.soundEnabled);
        onFinishScenario(scenario.id);
      } else {
        setStepIdx(stepIdx + 1);
      }
      return;
    }

    const currentTurn = scenario.turns[stepIdx];
    const nextHistory = [
      ...history,
      { role: 'partner', item: currentTurn.partnerLine },
      { role: 'me', item: spokenItem },
    ];
    setHistory(nextHistory);
    setPickedOptionIdx(null);
    setCustomMode(false);
    setCustomText('');
    setCustomReady(null);

    if (stepIdx + 1 >= totalSteps) {
      setFinished(true);
      playScenarioComplete(state.soundEnabled);
      onFinishScenario(scenario.id);
    } else {
      setStepIdx(stepIdx + 1);
    }
  };

  const handleUseCustom = () => {
    const clean = customText.trim();
    if (!clean) return;
    playSoftTap(state.soundEnabled);
    setCustomReady({
      en: clean,
      zh: '你自由发挥说出的回复 ✨',
      rhythm: clean,
      orderTip: '太棒了！敢于自己组织句子就是最大的进步，可以点上面的 0.75x 听听读起来顺不顺口。',
      blocks: [{ en: clean, zh: '你的自由表达', role: 'action' }],
    });
  };

  const handleRestart = () => {
    setStepIdx(0);
    setHistory([]);
    setPickedOptionIdx(null);
    setCustomMode(false);
    setCustomText('');
    setCustomReady(null);
    setFinished(false);
  };

  // ==================== Completion Card ====================
  if (finished) {
    const practicedLines = history.filter((h) => h.role === 'me').map((h) => h.item);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          className="hero-card"
          style={{ textAlign: 'center', padding: '26px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
        >
          <div style={{ fontSize: 44 }}>☕✨</div>
          <h2 className="hero-title" style={{ fontSize: 21 }}>
            太棒啦！完成一组 {scenario.duration} 微练习
          </h2>
          <p className="hero-desc" style={{ maxWidth: 420 }}>
            你刚刚顺顺当当练完了「{scenario.title}」的 {practicedLines.length} 句地道口语。不用背诵，只要混个脸熟就已经超棒了！
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="btn-soft" onClick={handleRestart}>
              <RotateCcw size={15} /> 再轻松刷一遍
            </button>
            <button type="button" className="btn-primary" onClick={onExit}>
              回到首页休息一下
            </button>
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={16} color="var(--accent)" /> 今日带走的句子（点喇叭可再听一遍）
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {practicedLines.map((line, i) => (
              <div
                key={`${line.en}-${i}`}
                className="card-soft"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{line.en}</div>
                  {line.zh && <div style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}>{line.zh}</div>}
                </div>
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  <button
                    type="button"
                    className="btn-soft"
                    style={{ padding: '7px 10px' }}
                    onClick={() => speakText(line.en, { rate: state.speechRate, voiceName: state.voiceName })}
                    aria-label="播放"
                  >
                    <Volume2 size={15} />
                  </button>
                  <button
                    type="button"
                    className={`btn-soft ${isFav(line.en) ? 'active' : ''}`}
                    style={{ padding: '7px 10px' }}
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
      </div>
    );
  }

  const currentTurn = !isPhrases ? scenario.turns[stepIdx] : null;
  const currentPhrase = isPhrases ? scenario.phrases[stepIdx] : null;
  const activeReplyItem =
    pickedOptionIdx !== null && currentTurn
      ? currentTurn.options[pickedOptionIdx]
      : customReady;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Practice Top Bar */}
      <div
        className="card"
        style={{
          padding: '12px 15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <button type="button" className="btn-ghost" onClick={onExit} style={{ padding: '6px 8px' }}>
          <ArrowLeft size={17} /> 返回
        </button>
        <div style={{ textAlign: 'center', flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>
            {scenario.emoji} {scenario.title}
          </div>
          <div className="progress-dots" style={{ justifyContent: 'center', marginTop: 5 }}>
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={`progress-dot ${i < stepIdx ? 'done' : i === stepIdx ? 'current' : ''}`}
              />
            ))}
          </div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-deep)', minWidth: 38, textAlign: 'right' }}>
          {stepIdx + 1}/{totalSteps}
        </div>
      </div>

      {/* ==================== Mode A: Ultra-Short Golden Phrases ==================== */}
      {isPhrases && currentPhrase && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card-soft" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>💡</span>
            <div style={{ fontSize: 13.5, color: 'var(--ink-main)' }}>
              <strong>什么时候用这句？</strong> {currentPhrase.context}
            </div>
          </div>

          <GentleLadder
            item={currentPhrase}
            practiceMode={state.practiceMode}
            speechRate={state.speechRate}
            assistLevel={state.assistLevel}
            voiceName={state.voiceName}
            soundEnabled={state.soundEnabled}
            isFavorite={isFav(currentPhrase.en)}
            inReview={isInReview(currentPhrase.en)}
            actionLabel={stepIdx + 1 >= totalSteps ? '完成这组金句 ✨' : '学会啦，下一句'}
            onToggleFavorite={onToggleFavorite}
            onAddToReview={onAddToReview}
            onWordReplayed={onWordReplayed}
            onComplete={handleCompleteTurn}
          />
        </div>
      )}

      {/* ==================== Mode B: Interactive Dialogue ==================== */}
      {!isPhrases && currentTurn && (
        <div className="chat-thread">
          {/* Past turns (collapsed neat history) */}
          {history.map((entry, idx) => (
            <div key={idx} className={`bubble-row ${entry.role === 'me' ? 'me' : ''}`}>
              <div className="avatar-circle">
                {entry.role === 'me' ? '🌿' : scenario.partner.avatar}
              </div>
              <div className="bubble-box" style={{ padding: '11px 14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>{entry.item.en}</div>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: 4 }}
                    onClick={() =>
                      speakText(entry.item.en, { rate: state.speechRate, voiceName: state.voiceName })
                    }
                    aria-label="重听这句"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
                {entry.item.zh && (
                  <div style={{ fontSize: 12, color: 'var(--ink-sub)', marginTop: 2 }}>{entry.item.zh}</div>
                )}
              </div>
            </div>
          ))}

          {/* Current Partner Line with Full Super-Nanny Breakdown */}
          <div className="bubble-row">
            <div className="avatar-circle">{scenario.partner.avatar}</div>
            <div className="bubble-box">
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-deep)', marginBottom: 8 }}>
                {scenario.partner.name} · {scenario.partner.role} 对你说：
              </div>
              <SentenceCard
                item={currentTurn.partnerLine}
                speechRate={state.speechRate}
                assistLevel={state.assistLevel}
                voiceName={state.voiceName}
                isFavorite={isFav(currentTurn.partnerLine.en)}
                inReview={isInReview(currentTurn.partnerLine.en)}
                defaultShowBlocks={false}
                onToggleFavorite={onToggleFavorite}
                onAddToReview={onAddToReview}
                onWordReplayed={onWordReplayed}
              />
            </div>
          </div>

          {/* User's Reply Selection Deck */}
          <div className="card" style={{ padding: 15 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
                gap: 8,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-main)' }}>
                🌿 轮到你回啦！挑一句顺眼的（点选后展开保姆拆解）
              </div>
              <button
                type="button"
                className={`btn-soft ${customMode ? 'active' : ''}`}
                style={{ padding: '5px 10px', fontSize: 12 }}
                onClick={() => {
                  setCustomMode((v) => !v);
                  setPickedOptionIdx(null);
                  setCustomReady(null);
                }}
              >
                <Edit3 size={13} /> 自己说一句
              </button>
            </div>

            {!customMode ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {currentTurn.options.map((opt, idx) => {
                  const picked = pickedOptionIdx === idx;
                  return (
                    <div
                      key={opt.en}
                      className={`reply-option ${picked ? 'picked' : ''}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        playSoftTap(state.soundEnabled);
                        setPickedOptionIdx(idx);
                        speakText(opt.en, { rate: state.speechRate, voiceName: state.voiceName });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          setPickedOptionIdx(idx);
                        }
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
                        aria-label="试听该回复"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}>
                  想自己改几个词试试看？写完点「练这句」，同样可以听发音和录音对比！
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="soft-input"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="例如：I'm pretty good, thanks!"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleUseCustom();
                    }}
                  />
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ flexShrink: 0 }}
                    onClick={handleUseCustom}
                    disabled={!customText.trim()}
                  >
                    练这句
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3-Step Gentle Ladder unfolds as soon as a reply is chosen */}
          {activeReplyItem && (
            <GentleLadder
              item={activeReplyItem}
              practiceMode={state.practiceMode}
              speechRate={state.speechRate}
              assistLevel={state.assistLevel}
              voiceName={state.voiceName}
              soundEnabled={state.soundEnabled}
              isFavorite={isFav(activeReplyItem.en)}
              inReview={isInReview(activeReplyItem.en)}
              actionLabel={stepIdx + 1 >= totalSteps ? '发出最后一句，完成情景 ✨' : '发送这句，听对方回复'}
              onToggleFavorite={onToggleFavorite}
              onAddToReview={onAddToReview}
              onWordReplayed={onWordReplayed}
              onComplete={handleCompleteTurn}
            />
          )}

          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}
