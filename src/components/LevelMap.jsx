import React, { useState } from 'react';
import { Play, ChevronRight, Sparkles, Shuffle, Brain, Check } from 'lucide-react';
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
  const [preferredStage, setPreferredStage] = useState('auto');
  const [manualLevelId, setManualLevelId] = useState('');
  const [showTopicPicker, setShowTopicPicker] = useState(false);

  const validIds = new Set(ORDERED_LEVELS.map((l) => l.id));
  const totalStars = Object.entries(state.levelStars || {}).reduce(
    (acc, [k, v]) => (validIds.has(k) ? acc + v : acc),
    0
  );
  const learnedCount = Object.keys(state.srsBank || {}).length;
  const checkedToday = (state.checkInDates || []).includes(getLocalDateStr());

  const pool =
    preferredStage === 'auto'
      ? ORDERED_LEVELS
      : ORDERED_LEVELS.filter((l) => l.stageId === preferredStage);

  const todayCard =
    (manualLevelId && ORDERED_LEVELS.find((l) => l.id === manualLevelId)) ||
    pool.find((l) => !state.levelStars[l.id]) ||
    pool[0] ||
    ORDERED_LEVELS[0];

  const todayChapter =
    CHAPTERS.find((c) => c.id === todayCard.stageId) || CHAPTERS[0];

  const stageUnits =
    preferredStage === 'auto'
      ? []
      : ORDERED_LEVELS.filter((l) => l.stageId === preferredStage);

  const puppyText = checkedToday
    ? `今天印章已经稳稳盖好啦！想再花 2 分钟吃透「${todayCard.title}」，布丁随时陪你 🐾`
    : dueSrsCount > 0
      ? `🧠 遗忘曲线提醒：先花 10 秒闪回 1 套老骨架，再一起练「${todayCard.title}」～`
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

      {/* 3. Calm Single Today's Practical Pattern Card */}
      <section className="map-hero">
        <div className="map-stats-row">
          <span className="map-stat-chip">☕ {state.beans} 豆子</span>
          <span className="map-stat-chip">⭐ {totalStars} 颗星</span>
          {learnedCount > 0 && (
            <span
              className="map-stat-chip"
              style={{
                background: 'var(--bg-sage)',
                color: 'var(--sage-deep)',
                borderColor: 'transparent',
              }}
            >
              🧠 已掌握 {learnedCount} 套骨架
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
            {todayChapter.emoji} {todayChapter.cefr}
          </span>
        </div>

        <MascotDog
          mood={checkedToday ? 'happy' : 'idle'}
          compact={true}
          speech={puppyText}
        />

        <div className="today-hero-preview" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
            <span style={{ fontSize: 24 }}>{todayCard.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15.5, fontWeight: 800, color: 'var(--ink-main)' }}>
                {todayCard.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-sub)', marginTop: 2 }}>
                {todayCard.canDo}
              </div>
            </div>
          </div>

          <div className="pattern-formula-pill" style={{ width: '100%', textAlign: 'left' }}>
            ⚡ {todayCard.patternFormula}
          </div>

          <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
            🎯 2-3 分钟科学闭环：10秒点拨 → 3连换词 → 拼语序 → 脱稿提取 → 3轮真实追问实战
          </div>
        </div>

        <button
          type="button"
          className="btn-primary btn-big map-go-btn"
          onClick={() => onStartLevel(todayCard.id)}
        >
          <Play size={18} fill="currentColor" />
          {checkedToday ? '再花 2 分钟吃透 1 套新骨架' : '花 2 分钟练透今日实战骨架 · 打卡'}
        </button>

        {/* Subtle optional stage & lesson switcher */}
        <div style={{ textAlign: 'center', marginTop: 2 }}>
          <button
            type="button"
            className="btn-ghost"
            style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}
            onClick={() => setShowTopicPicker((v) => !v)}
          >
            <Shuffle size={13} /> {showTopicPicker ? '收起场景切换' : '想换个今天想练的生活 / 外贸场景？'}
          </button>
        </div>

        {showTopicPicker && (
          <div className="topic-picker-box">
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>
              按真实办事阶段挑（日常实用 60% + 外贸实战 40%）：
            </div>
            <div className="topic-chip-grid">
              <button
                type="button"
                className={`topic-pick-chip ${preferredStage === 'auto' ? 'active' : ''}`}
                onClick={() => {
                  setPreferredStage('auto');
                  setManualLevelId('');
                }}
              >
                🐾 按成长路线顺着学
              </button>
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`topic-pick-chip ${preferredStage === ch.id ? 'active' : ''}`}
                  onClick={() => {
                    setPreferredStage(ch.id);
                    setManualLevelId('');
                  }}
                >
                  {ch.emoji} {ch.title}
                </button>
              ))}
            </div>

            {stageUnits.length > 0 && (
              <div className="unit-mini-list">
                {stageUnits.map((u) => {
                  const done = Boolean(state.levelStars[u.id]);
                  const isCurr = todayCard.id === u.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      className={`unit-mini-btn ${isCurr ? 'active' : ''}`}
                      onClick={() => {
                        setManualLevelId(u.id);
                        setShowTopicPicker(false);
                      }}
                    >
                      <span style={{ fontSize: 16 }}>{u.emoji}</span>
                      <span style={{ flex: 1, textAlign: 'left' }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-main)' }}>
                          {u.title}
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                          {u.patternFormula}
                        </div>
                      </span>
                      {done && <Check size={14} color="var(--sage-deep)" />}
                    </button>
                  );
                })}
              </div>
            )}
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
                  艾宾浩斯曲线：有 <strong>{dueSrsCount} 套</strong>骨架到复习点了，顺手巩固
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
