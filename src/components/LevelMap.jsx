import React, { useState } from 'react';
import { Play, ChevronRight, Sparkles, Shuffle } from 'lucide-react';
import { CHAPTERS, ORDERED_LEVELS } from '../utils/levelBuilder';
import { getLocalDateStr } from '../utils/storage';
import CheckInCard from './CheckInCard';

export default function LevelMap({
  state,
  activeReviewCount,
  onStartLevel,
  onOpenNotebook,
}) {
  const [preferredTopic, setPreferredTopic] = useState('auto'); // 'auto' | chapter.id
  const [showTopicPicker, setShowTopicPicker] = useState(false);

  const validIds = new Set(ORDERED_LEVELS.map((l) => l.id));
  const totalStars = Object.entries(state.levelStars || {}).reduce(
    (acc, [k, v]) => (validIds.has(k) ? acc + v : acc),
    0
  );
  const checkedToday = (state.checkInDates || []).includes(getLocalDateStr());

  // Pick ONE calm "today's 1-minute card" without showing total curriculum wall
  const pool =
    preferredTopic === 'auto'
      ? ORDERED_LEVELS
      : ORDERED_LEVELS.filter((l) => l.category === preferredTopic);

  const todayCard =
    pool.find((l) => !state.levelStars[l.id]) || pool[0] || ORDERED_LEVELS[0];

  const todayChapter =
    CHAPTERS.find((c) => c.id === todayCard.category) || CHAPTERS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 1. Daily Check-in Habit Stamp Card */}
      <CheckInCard
        checkInDates={state.checkInDates || []}
        todayLevelsCleared={state.todayLevelsCleared || 0}
      />

      {/* 2. Single Calm "Today's 1-Minute Card" (zero curriculum overwhelm!) */}
      <section className="map-hero">
        <div className="map-stats-row">
          <span className="map-stat-chip">☕ {state.beans} 豆子</span>
          <span className="map-stat-chip">⭐ {totalStars} 颗星</span>
          <span
            className="map-stat-chip"
            style={{ background: todayChapter.color, color: todayChapter.accent, borderColor: 'transparent' }}
          >
            {todayChapter.emoji} {todayChapter.title.replace(/^第.章 · /, '')}
          </span>
        </div>

        <div className="map-hero-main">
          <div className="map-hero-emoji">{todayCard.emoji}</div>
          <div style={{ flex: 1 }}>
            <div className="map-hero-kicker">
              {checkedToday ? '再来一张 1 分钟小卡 · 只要 3 步' : '今日 1 分钟打卡卡 · 只要 3 步'}
            </div>
            <h1 className="map-hero-title">{todayCard.title}</h1>
            <div className="map-hero-sub">{todayCard.subtitle}</div>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary btn-big map-go-btn"
          onClick={() => onStartLevel(todayCard.id)}
        >
          <Play size={18} fill="currentColor" />
          {checkedToday ? '意犹未尽，再练 1 分钟' : '花 1 分钟完成今日打卡'}
        </button>

        {/* Subtle optional topic switcher — hidden until user taps */}
        <div style={{ textAlign: 'center', marginTop: 2 }}>
          <button
            type="button"
            className="btn-ghost"
            style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}
            onClick={() => setShowTopicPicker((v) => !v)}
          >
            <Shuffle size={13} /> {showTopicPicker ? '收起话题切换' : '想换个今天的话题？'}
          </button>
        </div>

        {showTopicPicker && (
          <div className="topic-picker-box">
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>
              挑一个今天最有心情聊的方向，卡片会自动换好：
            </div>
            <div className="topic-chip-grid">
              <button
                type="button"
                className={`topic-pick-chip ${preferredTopic === 'auto' ? 'active' : ''}`}
                onClick={() => {
                  setPreferredTopic('auto');
                  setShowTopicPicker(false);
                }}
              >
                🌿 按节奏推荐
              </button>
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`topic-pick-chip ${preferredTopic === ch.id ? 'active' : ''}`}
                  onClick={() => {
                    setPreferredTopic(ch.id);
                    setShowTopicPicker(false);
                  }}
                >
                  {ch.emoji} {ch.title.replace(/^第.章 · /, '')}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 3. Slim 1-line Review Nudge Pill */}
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
    </div>
  );
}
