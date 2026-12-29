import React, { useState, useMemo } from 'react';
import { Check, Trash2, Sparkles, BookOpen, Volume2, Eye, Brain } from 'lucide-react';
import GentleLadder from './GentleLadder';
import SentenceCard from './SentenceCard';
import {
  getAllSrsPhrases,
  getStageInfo,
  formatNextReviewLabel,
} from '../utils/srsEngine';
import { speakText } from '../utils/speech';

export default function NotebookView({
  state,
  onSrsReviewed,
  onMarkMastered,
  onDeleteReview,
  onToggleFavorite,
  onAddToReview,
  onWordReplayed,
  onSentencePracticed,
}) {
  const srsItems = useMemo(() => getAllSrsPhrases(state.srsBank || {}), [state.srsBank]);
  const [tab, setTab] = useState(srsItems.length > 0 ? 'srs' : 'review'); // 'srs' | 'review' | 'favorites'
  const [practicingId, setPracticingId] = useState(null);
  const [testingSrsId, setTestingSrsId] = useState(null);
  const [srsFlipped, setSrsFlipped] = useState(false);

  const activeReviews = state.reviewList.filter((r) => !r.mastered);
  const masteredReviews = state.reviewList.filter((r) => r.mastered);

  const isFav = (en) => state.favorites.some((f) => f.en.toLowerCase() === en.toLowerCase());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="hero-card" style={{ padding: '18px 20px' }}>
        <h2 className="hero-title" style={{ fontSize: 19 }}>
          📓 记忆小金库 & 手账本
        </h2>
        <p className="hero-desc">
          你学过的每句神句都会自动进入后台「艾宾浩斯遗忘曲线（1天 → 3天 → 7天 → 15天）」，在快忘的时候轻轻拉你一把。
        </p>

        <div className="cat-scroll" style={{ marginTop: 14 }}>
          <button
            type="button"
            className={`cat-pill ${tab === 'srs' ? 'active' : ''}`}
            onClick={() => setTab('srs')}
          >
            🧠 记忆曲线 ({srsItems.length})
          </button>
          <button
            type="button"
            className={`cat-pill ${tab === 'review' ? 'active' : ''}`}
            onClick={() => setTab('review')}
          >
            📌 易错小本本 ({activeReviews.length})
          </button>
          <button
            type="button"
            className={`cat-pill ${tab === 'favorites' ? 'active' : ''}`}
            onClick={() => setTab('favorites')}
          >
            ⭐ 收藏金句 ({state.favorites.length})
          </button>
        </div>
      </div>

      {/* ==================== Tab 0: Ebbinghaus Memory Vault ==================== */}
      {tab === 'srs' && (
        <>
          {srsItems.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '28px 18px' }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🧠✨</div>
              <div style={{ fontWeight: 800, fontSize: 15.5 }}>记忆小金库正在等你存入第 1 句！</div>
              <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 5 }}>
                回首页花 1 分钟完成今日小剧场，那句神句就会自动挂上「1天 → 3天 → 7天」遗忘曲线守护哦～
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {srsItems.map((item) => {
                const info = getStageInfo(item.stage);
                const dueLabel = formatNextReviewLabel(item.nextReviewAt, item.stage);
                const isDue = item.stage < 5 && item.nextReviewAt <= Date.now();
                const isTesting = testingSrsId === item.id;

                return (
                  <div key={item.id} className="card" style={{ padding: 15 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <span
                        className="review-badge"
                        style={
                          isDue
                            ? { background: 'var(--bg-butter)', color: '#8A5A17' }
                            : undefined
                        }
                      >
                        <Brain size={12} /> {info.short} · {info.label}
                      </span>
                      <span style={{ fontSize: 11.5, color: 'var(--ink-muted)', fontWeight: 600 }}>
                        {dueLabel}
                      </span>
                    </div>

                    {/* Memory Consolidation Bar */}
                    <div className="srs-bar-track">
                      <div
                        className="srs-bar-fill"
                        style={{ width: `${info.pct}%`, background: info.color }}
                      />
                    </div>

                    {isTesting ? (
                      <div className="card-soft" style={{ marginTop: 10, textAlign: 'center' }}>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                          遮住英文考考自己：
                        </div>
                        <div style={{ fontSize: 17, fontWeight: 800, marginTop: 4 }}>
                          “{item.zh}”
                        </div>
                        {!srsFlipped ? (
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ marginTop: 10 }}
                            onClick={() => {
                              setSrsFlipped(true);
                              speakText(item.en, { rate: state.speechRate });
                            }}
                          >
                            <Eye size={14} /> 掀开核对原声
                          </button>
                        ) : (
                          <div style={{ marginTop: 10 }}>
                            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent-deep)' }}>
                              {item.en}
                            </div>
                            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                              <button
                                type="button"
                                className="btn-soft"
                                style={{ flex: 1 }}
                                onClick={() => {
                                  if (onSrsReviewed) onSrsReviewed(item, false);
                                  setTestingSrsId(null);
                                  setSrsFlipped(false);
                                }}
                              >
                                💛 有点模糊，明天再练
                              </button>
                              <button
                                type="button"
                                className="btn-sage"
                                style={{ flex: 1 }}
                                onClick={() => {
                                  if (onSrsReviewed) onSrsReviewed(item, true);
                                  onSentencePracticed();
                                  setTestingSrsId(null);
                                  setSrsFlipped(false);
                                }}
                              >
                                🎉 记得超牢！记忆升级
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div
                        style={{
                          marginTop: 10,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          {item.patternFormula && (
                            <div
                              style={{
                                display: 'inline-block',
                                fontSize: 11,
                                fontWeight: 700,
                                color: '#8A5A17',
                                background: 'var(--bg-butter)',
                                padding: '2px 8px',
                                borderRadius: 999,
                                marginBottom: 4,
                              }}
                            >
                              ⚡ {item.patternFormula}
                            </div>
                          )}
                          <div style={{ fontSize: 16, fontWeight: 800 }}>{item.en}</div>
                          <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', marginTop: 2 }}>
                            {item.zh}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                          <button
                            type="button"
                            className="btn-soft"
                            style={{ padding: '7px 9px' }}
                            onClick={() => speakText(item.en, { rate: state.speechRate })}
                            aria-label="听原声"
                          >
                            <Volume2 size={15} />
                          </button>
                          <button
                            type="button"
                            className="btn-soft"
                            style={{ padding: '7px 10px', fontSize: 12 }}
                            onClick={() => {
                              setTestingSrsId(item.id);
                              setSrsFlipped(false);
                            }}
                          >
                            🙈 盲测
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* ==================== Tab 1: Review Notebook ==================== */}
      {tab === 'review' && (
        <>
          {activeReviews.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '28px 18px' }}>
              <div style={{ fontSize: 34, marginBottom: 8 }}>🌿</div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>易错小本本现在空空如也～</div>
              <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 4 }}>
                练习时多点几遍重听的单词或主动标记的句子都会自动收进这里！
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {activeReviews.map((item) => {
                const isPracticing = practicingId === item.id;
                return (
                  <div key={item.id} className="card" style={{ padding: 16 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 10,
                      }}
                    >
                      <span className="review-badge">📌 {item.reason || '待顺口小句'}</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn-soft"
                          style={{ padding: '5px 10px', fontSize: 12 }}
                          onClick={() => setPracticingId(isPracticing ? null : item.id)}
                        >
                          <BookOpen size={13} /> {isPracticing ? '收起' : '顺手练'}
                        </button>
                        <button
                          type="button"
                          className="btn-sage"
                          style={{ padding: '5px 10px', fontSize: 12 }}
                          onClick={() => onMarkMastered(item.id)}
                        >
                          <Check size={13} /> 顺口啦
                        </button>
                      </div>
                    </div>

                    {isPracticing ? (
                      <GentleLadder
                        item={item}
                        speechRate={state.speechRate}
                        assistLevel={state.assistLevel}
                        voiceName={state.voiceName}
                        soundEnabled={state.soundEnabled}
                        isFavorite={isFav(item.en)}
                        inReview={true}
                        actionLabel="练完啦，标记已顺口 ✓"
                        onToggleFavorite={onToggleFavorite}
                        onWordReplayed={onWordReplayed}
                        onComplete={() => {
                          onSentencePracticed();
                          onMarkMastered(item.id);
                          setPracticingId(null);
                        }}
                      />
                    ) : (
                      <SentenceCard
                        item={item}
                        speechRate={state.speechRate}
                        assistLevel={state.assistLevel}
                        voiceName={state.voiceName}
                        isFavorite={isFav(item.en)}
                        inReview={true}
                        defaultShowBlocks={false}
                        onToggleFavorite={onToggleFavorite}
                        onWordReplayed={onWordReplayed}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {masteredReviews.length > 0 && (
            <div className="card" style={{ padding: 16, opacity: 0.92 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--sage-deep)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={15} /> 已变顺口的成就墙 ({masteredReviews.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {masteredReviews.map((item) => (
                  <div
                    key={item.id}
                    className="card-soft"
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '10px 12px' }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{item.en}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>{item.zh}</div>
                    </div>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => onDeleteReview(item.id)}
                      title="移除"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* ==================== Tab 2: Favorites ==================== */}
      {tab === 'favorites' && (
        <>
          {state.favorites.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '28px 18px' }}>
              <div style={{ fontSize: 34, marginBottom: 8 }}>⭐</div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>还没有收藏的句子</div>
              <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 4 }}>
                通关时遇到特别喜欢的地道神句，点一下 ⭐ 收藏，就会存进你的专属金句本。
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {state.favorites.map((item) => (
                <div key={item.id} className="card" style={{ padding: 16 }}>
                  <SentenceCard
                    item={item}
                    speechRate={state.speechRate}
                    assistLevel={state.assistLevel}
                    voiceName={state.voiceName}
                    isFavorite={true}
                    defaultShowBlocks={false}
                    onToggleFavorite={onToggleFavorite}
                    onAddToReview={onAddToReview}
                    onWordReplayed={onWordReplayed}
                  />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
