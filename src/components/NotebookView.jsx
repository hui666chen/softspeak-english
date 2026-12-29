import React, { useState } from 'react';
import { Check, Star, Trash2, Sparkles, BookOpen } from 'lucide-react';
import GentleLadder from './GentleLadder';
import SentenceCard from './SentenceCard';

export default function NotebookView({
  state,
  onMarkMastered,
  onDeleteReview,
  onToggleFavorite,
  onAddToReview,
  onWordReplayed,
  onSentencePracticed,
}) {
  const [tab, setTab] = useState('review'); // 'review' | 'favorites'
  const [practicingId, setPracticingId] = useState(null);

  const activeReviews = state.reviewList.filter((r) => !r.mastered);
  const masteredReviews = state.reviewList.filter((r) => r.mastered);

  const isFav = (en) => state.favorites.some((f) => f.en.toLowerCase() === en.toLowerCase());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="hero-card" style={{ padding: '18px 20px' }}>
        <h2 className="hero-title" style={{ fontSize: 19 }}>
          📓 我的手账小本本
        </h2>
        <p className="hero-desc">
          练习时觉得卡壳、或者多点了几次重听的句子都会自动收在这里，下次打开顺手带练 1~2 句，完全不催你。
        </p>

        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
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
            ⭐ 我的口语收藏 ({state.favorites.length})
          </button>
        </div>
      </div>

      {/* ==================== Tab 1: Review Notebook ==================== */}
      {tab === 'review' && (
        <>
          {activeReviews.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '28px 18px' }}>
              <div style={{ fontSize: 34, marginBottom: 8 }}>🌿</div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>易错小本本现在空空如也～</div>
              <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 4 }}>
                去练个 3 分钟情景吧，遇到卡壳的句子点一下「有点卡壳」，或者把某个词连点两遍重听，就会自动收进这里！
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
                          <BookOpen size={13} /> {isPracticing ? '收起跟读' : '顺手练一下'}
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
                        practiceMode={state.practiceMode}
                        speechRate={state.speechRate}
                        assistLevel={state.assistLevel}
                        voiceName={state.voiceName}
                        soundEnabled={state.soundEnabled}
                        isFavorite={isFav(item.en)}
                        inReview={true}
                        actionLabel="练完啦，标记为已顺口 ✓"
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
                <Sparkles size={15} /> 已经变顺口的成就墙 ({masteredReviews.length})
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
                      title="移除记录"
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
                练习时遇到特别喜欢的地道表达，点一下 ⭐ 收藏，就会存进你的专属口语本。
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
