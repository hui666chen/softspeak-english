import React from 'react';
import { Play, ChevronRight, Sparkles } from 'lucide-react';
import { CHAPTERS, ORDERED_LEVELS } from '../utils/levelBuilder';
import { getLocalDateStr } from '../utils/storage';
import CheckInCard from './CheckInCard';

export default function LevelMap({
  state,
  activeReviewCount,
  onStartLevel,
  onOpenNotebook,
}) {
  const nextLevel =
    ORDERED_LEVELS.find((l) => !state.levelStars[l.id]) || ORDERED_LEVELS[0];

  const totalStars = Object.values(state.levelStars || {}).reduce((acc, v) => acc + v, 0);
  const maxStars = ORDERED_LEVELS.length * 3;
  const clearedCount = Object.keys(state.levelStars || {}).length;
  const checkedToday = (state.checkInDates || []).includes(getLocalDateStr());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Daily Check-in Habit Stamp Card */}
      <CheckInCard
        checkInDates={state.checkInDates || []}
        todayLevelsCleared={state.todayLevelsCleared || 0}
      />

      {/* ONE-TAP 1-MINUTE LAUNCH CARD */}
      <section className="map-hero">
        <div className="map-stats-row">
          <span className="map-stat-chip">☕ {state.beans} 豆子</span>
          <span className="map-stat-chip">
            ⭐ {totalStars}/{maxStars} 星
          </span>
          <span className="map-stat-chip">
            🗺️ {clearedCount}/{ORDERED_LEVELS.length} 关
          </span>
        </div>

        <div className="map-hero-main">
          <div className="map-hero-emoji">{nextLevel.emoji}</div>
          <div style={{ flex: 1 }}>
            <div className="map-hero-kicker">
              第 {nextLevel.levelNumber} 关 · 只要 3 步（约 1 分钟）
            </div>
            <h1 className="map-hero-title">{nextLevel.title}</h1>
            <div className="map-hero-sub">{nextLevel.subtitle}</div>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary btn-big map-go-btn"
          onClick={() => onStartLevel(nextLevel.id)}
        >
          <Play size={18} fill="currentColor" />
          {checkedToday
            ? `再多练 1 分钟 · 第 ${nextLevel.levelNumber} 关`
            : `花 1 分钟完成今日打卡 · 第 ${nextLevel.levelNumber} 关`}
        </button>
      </section>

      {/* Slim 1-line Review Nudge Pill */}
      {activeReviewCount > 0 && (
        <button type="button" className="slim-review-pill" onClick={onOpenNotebook}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Sparkles size={15} color="var(--sage-deep)" />
            <span>
              小本本里有 <strong>{activeReviewCount} 句</strong>卡壳句，顺手收割一下
            </span>
          </span>
          <ChevronRight size={16} color="var(--sage-deep)" />
        </button>
      )}

      {/* 5 Chapters · 30 One-Minute Mini-Levels S-Curve Trail */}
      {CHAPTERS.map((chapter) => {
        const chapterLevels = ORDERED_LEVELS.filter((l) => l.category === chapter.id);
        return (
          <section key={chapter.id} className="chapter-section">
            <div
              className="chapter-banner"
              style={{
                background: chapter.color,
                borderColor: 'rgba(120, 88, 62, 0.14)',
              }}
            >
              <div style={{ fontSize: 24 }}>{chapter.emoji}</div>
              <div>
                <div className="chapter-title" style={{ color: chapter.accent }}>
                  {chapter.title}
                </div>
                <div className="chapter-sub">{chapter.subtitle}</div>
              </div>
            </div>

            <div className="winding-path">
              {chapterLevels.map((lvl, i) => {
                const stars = state.levelStars[lvl.id] || 0;
                const isCurrent = lvl.id === nextLevel.id;
                const pattern = ['pos-left', 'pos-center', 'pos-right', 'pos-center'];
                const offsetClass = pattern[i % pattern.length];
                return (
                  <div key={lvl.id} className={`node-slot ${offsetClass}`}>
                    {isCurrent && (
                      <div className="node-float-tag">
                        {checkedToday ? '下一关 · 1 分钟 👇' : '点我 1 分钟打卡 👇'}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`level-node ${stars > 0 ? 'cleared' : ''} ${isCurrent ? 'current' : ''}`}
                      onClick={() => onStartLevel(lvl.id)}
                    >
                      <span className="node-num">第 {lvl.levelNumber} 关</span>
                      <span className="node-emoji">{lvl.emoji}</span>
                    </button>
                    <div className="node-stars" aria-label={`已获得 ${stars} 颗星`}>
                      {[1, 2, 3].map((s) => (
                        <span key={s} className={s <= stars ? 'star-on' : 'star-off'}>
                          ★
                        </span>
                      ))}
                    </div>
                    <div className="node-label">{lvl.title}</div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
