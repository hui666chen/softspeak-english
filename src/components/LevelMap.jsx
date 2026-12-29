import React, { useState } from 'react';
import { Play, ChevronRight, Sparkles, Shuffle, Brain } from 'lucide-react';
import { CHAPTERS, ORDERED_LEVELS } from '../utils/levelBuilder';
import { getLocalDateStr } from '../utils/storage';
import { HOME_GREETINGS, pickRandom } from '../data/encouragements';
import CheckInCard from './CheckInCard';
import BuddySpace from './BuddySpace';
import MascotDog from './MascotDog';

export default function LevelMap({
  state,
  dueSrsCount = 0,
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
  const learnedCount = Object.keys(state.srsBank || {}).length;
  const checkedToday = (state.checkInDates || []).includes(getLocalDateStr());

  const pool =
    preferredTopic === 'auto'
      ? ORDERED_LEVELS
      : ORDERED_LEVELS.filter((l) => l.category === preferredTopic);

  const todayCard =
    pool.find((l) => !state.levelStars[l.id]) || pool[0] || ORDERED_LEVELS[0];

  const todayChapter =
    CHAPTERS.find((c) => c.id === todayCard.category) || CHAPTERS[0];

  const puppyText = checkedToday
    ? `今天印章已经稳稳盖好啦！想再花 1 分钟拿捏「${todayCard.title}」，布丁随时陪你 🐾`
    : dueSrsCount > 0
      ? `🧠 艾宾浩斯小提醒：先花 10 秒闪回 1 句老朋友，再一起吃透「${todayCard.title}」～`
      : pickRandom(HOME_GREETINGS, new Date().getDate());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
      {/* 1. Exclusive 2-Person Study Buddy Card */}
      <BuddySpace
        state={state}
        onUpdateProfile={onUpdateProfile}
        onUpdateBuddy={onUpdateBuddy}
        onUpdateCloudSync={onUpdateCloudSync}
        onToast={onToast}
      />

      {/* 2. Daily Check-in Stamp Bar + Month Calendar */}
      <CheckInCard
        checkInDates={state.checkInDates || []}
        todayLevelsCleared={state.todayLevelsCleared || 0}
      />

      {/* 3. Single Calm Today's 1-Minute Hero Card */}
      <section className="map-hero">
        <div className="map-stats-row">
          <span className="map-stat-chip">☕ {state.beans} 豆子</span>
          <span className="map-stat-chip">⭐ {totalStars} 颗星</span>
          {learnedCount > 0 && (
            <span className="map-stat-chip" style={{ background: 'var(--bg-sage)', color: 'var(--sage-deep)', borderColor: 'transparent' }}>
              🧠 已入库 {learnedCount} 句
            </span>
          )}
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
          speech={puppyText}
        />

        <div className="today-hero-preview">
          <span style={{ fontSize: 22 }}>{todayCard.emoji}</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink-main)' }}>
              {todayCard.title}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}>
              4 步把这一句焊进嘴里：听懂 → 拼出来 → 遮字回想 → 小剧场用掉
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary btn-big map-go-btn"
          onClick={() => onStartLevel(todayCard.id)}
        >
          <Play size={18} fill="currentColor" />
          {checkedToday ? '再花 1 分钟拿捏 1 句新神句' : '花 1 分钟拿捏今日神句 · 打卡'}
        </button>

        {/* Subtle optional topic switcher */}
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

      {/* 4. Slim Review / Memory Vault Pill */}
      {(dueSrsCount > 0 || activeReviewCount > 0) && (
        <button type="button" className="slim-review-pill" onClick={onOpenNotebook}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            {dueSrsCount > 0 ? (
              <Brain size={15} color="var(--sage-deep)" />
            ) : (
              <Sparkles size={15} color="var(--sage-deep)" />
            )}
            <span>
              {dueSrsCount > 0 ? (
                <>
                  艾宾浩斯曲线：有 <strong>{dueSrsCount} 句</strong>到复习点了，顺手巩固
                </>
              ) : (
                <>
                  小本本里有 <strong>{activeReviewCount} 句</strong>小抄，顺手温习一下
                </>
              )}
            </span>
          </span>
          <ChevronRight size={16} color="var(--sage-deep)" />
        </button>
      )}
    </div>
  );
}
