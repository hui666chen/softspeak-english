import React, { useState } from 'react';
import { Play, ChevronRight, Sparkles, Shuffle } from 'lucide-react';
import { CHAPTERS, ORDERED_LEVELS } from '../utils/levelBuilder';
import { getLocalDateStr } from '../utils/storage';
import CheckInCard from './CheckInCard';
import BuddySpace from './BuddySpace';
import MascotDog from './MascotDog';

export default function LevelMap({
  state,
  activeReviewCount,
  onStartLevel,
  onOpenNotebook,
  onUpdateProfile,
  onUpdateBuddy,
  onUpdateCloudSync,
  onToast,
}) {
  const [preferredTopic, setPreferredTopic] = useState('auto');
  const [showTopicPicker, setShowTopicPicker] = useState(false);

  const validIds = new Set(ORDERED_LEVELS.map((l) => l.id));
  const totalStars = Object.entries(state.levelStars || {}).reduce(
    (acc, [k, v]) => (validIds.has(k) ? acc + v : acc),
    0
  );
  const checkedToday = (state.checkInDates || []).includes(getLocalDateStr());

  const pool =
    preferredTopic === 'auto'
      ? ORDERED_LEVELS
      : ORDERED_LEVELS.filter((l) => l.category === preferredTopic);

  const todayCard =
    pool.find((l) => !state.levelStars[l.id]) || pool[0] || ORDERED_LEVELS[0];

  const todayChapter =
    CHAPTERS.find((c) => c.id === todayCard.category) || CHAPTERS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
      {/* 1. Exclusive 2-Person Study Buddy Card (Me + 1 Exclusive Friend!) */}
      <BuddySpace
        state={state}
        onUpdateProfile={onUpdateProfile}
        onUpdateBuddy={onUpdateBuddy}
        onUpdateCloudSync={onUpdateCloudSync}
        onToast={onToast}
      />

      {/* 2. Daily Check-in Stamp Bar + Expandable Month Calendar */}
      <CheckInCard
        checkInDates={state.checkInDates || []}
        todayLevelsCleared={state.todayLevelsCleared || 0}
      />

      {/* 3. Single Calm Today's 1-Minute Fun Skit Card with Puppy Mascot */}
      <section className="map-hero">
        <div className="map-stats-row">
          <span className="map-stat-chip">☕ {state.beans} 豆子</span>
          <span className="map-stat-chip">⭐ {totalStars} 颗星</span>
          <span
            className="map-stat-chip"
            style={{
              background: todayChapter.color,
              color: todayChapter.accent,
              borderColor: 'transparent',
            }}
          >
            {todayChapter.emoji} {todayChapter.title}
          </span>
        </div>

        <MascotDog
          mood={checkedToday ? 'happy' : 'idle'}
          compact={true}
          speech={
            checkedToday
              ? '今天印章已经稳稳盖好啦！想多玩 1 分钟布丁也陪你 🐾'
              : `今天给你挑了个超有梗的 1 分钟小剧场：${todayCard.emoji} ${todayCard.title}`
          }
        />

        <div className="map-hero-sub" style={{ paddingLeft: 4 }}>
          {todayCard.subtitle}
        </div>

        <button
          type="button"
          className="btn-primary btn-big map-go-btn"
          onClick={() => onStartLevel(todayCard.id)}
        >
          <Play size={18} fill="currentColor" />
          {checkedToday ? '再来 1 分钟好玩小剧场' : '花 1 分钟演完今日小剧场'}
        </button>

        {/* Subtle optional topic switcher — zero curriculum overwhelm */}
        <div style={{ textAlign: 'center', marginTop: 2 }}>
          <button
            type="button"
            className="btn-ghost"
            style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}
            onClick={() => setShowTopicPicker((v) => !v)}
          >
            <Shuffle size={13} /> {showTopicPicker ? '收起主题切换' : '想换个今天想演的剧本？'}
          </button>
        </div>

        {showTopicPicker && (
          <div className="topic-picker-box">
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>
              挑一个今天最有心情演的风格：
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
                🐾 布丁随缘挑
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
                  {ch.emoji} {ch.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 4. Slim Review Pill */}
      {activeReviewCount > 0 && (
        <button type="button" className="slim-review-pill" onClick={onOpenNotebook}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Sparkles size={15} color="var(--sage-deep)" />
            <span>
              小本本里有 <strong>{activeReviewCount} 句</strong>小抄，顺手温习一下
            </span>
          </span>
          <ChevronRight size={16} color="var(--sage-deep)" />
        </button>
      )}
    </div>
  );
}
