import React, { useState, useMemo } from 'react';
import { CalendarDays, ChevronDown, ChevronUp, Check } from 'lucide-react';
import {
  getLocalDateStr,
  calcCurrentStreak,
  getThisWeekDays,
  getCurrentMonthGrid,
} from '../utils/storage';

export default function CheckInCard({ checkInDates = [], todayLevelsCleared = 0 }) {
  const [showMonth, setShowMonth] = useState(false);

  const todayStr = getLocalDateStr();
  const checkedToday = checkInDates.includes(todayStr);
  const streak = useMemo(() => calcCurrentStreak(checkInDates), [checkInDates]);
  const weekDays = useMemo(() => getThisWeekDays(checkInDates), [checkInDates]);
  const monthGrid = useMemo(() => getCurrentMonthGrid(checkInDates), [checkInDates]);

  return (
    <section className={`checkin-card ${checkedToday ? 'checked' : ''}`}>
      <div className="checkin-top">
        <div>
          <div className="checkin-status-row">
            {checkedToday ? (
              <span className="checkin-pill done">
                <Check size={13} strokeWidth={3} /> 今日已打卡（已刷 {Math.max(1, todayLevelsCleared)} 关）
              </span>
            ) : (
              <span className="checkin-pill todo">🎯 今日小目标：1 分钟通关 1 小关即打卡</span>
            )}
          </div>
          <div className="checkin-headline">
            {checkedToday ? (
              <>
                已连续打卡 <strong>{streak} 天</strong> 🔥 明天继续保持！
              </>
            ) : streak > 0 ? (
              <>
                已连续打卡 <strong>{streak} 天</strong> 🔥 今天再来 1 分钟！
              </>
            ) : (
              <>
                每天只需 <strong>1 分钟</strong>，点下面盖上第 1 枚印章 ☕
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          className="btn-soft"
          style={{ padding: '6px 10px', fontSize: 12, flexShrink: 0 }}
          onClick={() => setShowMonth((v) => !v)}
        >
          <CalendarDays size={14} /> 日历 {showMonth ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      </div>

      {/* Mon - Sun Cozy Café Stamp Strip */}
      <div className="week-stamps" aria-label="本周每日打卡印章">
        {weekDays.map((d) => (
          <div
            key={d.dateStr}
            className={`stamp-day ${d.isToday ? 'today' : ''} ${d.checked ? 'stamped' : ''}`}
          >
            <span className="stamp-weekday">周{d.label}</span>
            <div className="stamp-circle">
              {d.checked ? '☕' : d.dayNum}
            </div>
          </div>
        ))}
      </div>

      {/* Expandable Monthly Stamp Calendar */}
      {showMonth && (
        <div className="month-cal">
          <div className="month-cal-head">
            <span>📅 {monthGrid.monthLabel} 打卡手账</span>
            <span>累计打卡 <strong>{checkInDates.length}</strong> 天</span>
          </div>
          <div className="month-weekdays">
            {['一', '二', '三', '四', '五', '六', '日'].map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="month-grid">
            {monthGrid.cells.map((cell, i) =>
              cell ? (
                <div
                  key={cell.dateStr}
                  className={`month-cell ${cell.isToday ? 'today' : ''} ${cell.checked ? 'checked' : ''}`}
                >
                  {cell.checked ? '☕' : cell.day}
                </div>
              ) : (
                <div key={`empty-${i}`} className="month-cell empty" />
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}
