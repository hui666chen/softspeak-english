import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  BookMarked,
  MessageCircleHeart,
  Settings,
  Turtle,
  Volume2,
  Eye,
  EyeOff,
  Check,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { CATEGORIES, SCENARIOS } from './data/curriculum';
import {
  DEFAULT_STATE,
  loadState,
  saveState,
  addOrUpdateReviewItem,
  toggleFavoriteItem,
} from './utils/storage';
import { stopSpeaking } from './utils/speech';
import { playGentleSuccess, playSoftTap } from './utils/chime';
import ScenarioPractice from './components/ScenarioPractice';
import GentleLadder from './components/GentleLadder';
import NotebookView from './components/NotebookView';
import FreeChatView from './components/FreeChatView';
import SettingsView from './components/SettingsView';

const MODES = [
  {
    id: 'listen',
    step: '阶段 1',
    name: '🤫 只听点选',
    hint: '完全不强迫开口，先听熟拆积木',
  },
  {
    id: 'shadow',
    step: '阶段 2',
    name: '🎧 小声跟读',
    hint: '本地私密录音对比，绝不打分',
  },
  {
    id: 'speak',
    step: '阶段 3',
    name: '🎤 自信开麦',
    hint: '实时语音转文字，温柔绿灯鼓励',
  },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 11) return '早安，趁脑袋清爽轻练 3 分钟吧 ☀️';
  if (h < 14) return '午后喘口气，随手刷几句地道口语 ☕';
  if (h < 19) return '忙里偷闲啦，挑个轻松小场景聊两句 🌤️';
  return '晚上好，放慢节奏在咖啡馆手账里歇会儿 🌙';
}

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'notebook' | 'chat' | 'settings'
  const [selectedCat, setSelectedCat] = useState('all');
  const [activeScenarioId, setActiveScenarioId] = useState(null);
  const [dismissedQuickReview, setDismissedQuickReview] = useState(false);
  const [quickReviewExpanded, setQuickReviewExpanded] = useState(false);
  const [quickReviewIdx, setQuickReviewIdx] = useState(0);
  const [toast, setToast] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, activeScenarioId]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__softspeakToastTimer);
    window.__softspeakToastTimer = window.setTimeout(() => setToast(''), 2600);
  };

  const updateSetting = (key, value) => {
    playSoftTap(state.soundEnabled);
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleSentencePracticed = () => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      let nextStreak = prev.streakDays || 1;
      if (prev.lastPracticeDate && prev.lastPracticeDate !== today) {
        const diffDays = Math.round(
          (new Date(today) - new Date(prev.lastPracticeDate)) / (1000 * 3600 * 24)
        );
        nextStreak = diffDays === 1 ? nextStreak + 1 : 1;
      }
      return {
        ...prev,
        todayDate: today,
        todaySentences: prev.todaySentences + 1,
        totalSentences: prev.totalSentences + 1,
        streakDays: nextStreak,
        lastPracticeDate: today,
      };
    });
  };

  const handleFinishScenario = (scenarioId) => {
    setState((prev) => ({
      ...prev,
      completedScenarios: prev.completedScenarios.includes(scenarioId)
        ? prev.completedScenarios
        : [...prev.completedScenarios, scenarioId],
    }));
  };

  const handleToggleFavorite = (item) => {
    playSoftTap(state.soundEnabled);
    const exists = state.favorites.some((f) => f.en.toLowerCase() === item.en.toLowerCase());
    setState((prev) => ({
      ...prev,
      favorites: toggleFavoriteItem(prev.favorites, item),
    }));
    showToast(exists ? '已移出收藏夹' : '⭐ 已收进「我的口语收藏」');
  };

  const handleAddToReview = (item, reason) => {
    playSoftTap(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      reviewList: addOrUpdateReviewItem(prev.reviewList, item, reason),
    }));
    showToast('📌 已收进「易错小本本」，下次顺手带练 1 句');
  };

  const handleWordReplayed = (word, item) => {
    setState((prev) => ({
      ...prev,
      reviewList: addOrUpdateReviewItem(
        prev.reviewList,
        item,
        `对单词 “${word}” 多听了几遍，顺手帮你记下啦`
      ),
    }));
    showToast(`📌 发现你在反复听 “${word}”，已自动收进易错小本本`);
  };

  const handleMarkMastered = (id) => {
    playGentleSuccess(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      reviewList: prev.reviewList.map((r) =>
        r.id === id ? { ...r, mastered: true, practiceCount: (r.practiceCount || 0) + 1 } : r
      ),
    }));
    showToast('✨ 太棒啦！这句已经顺口，移入成就墙');
  };

  const handleDeleteReview = (id) => {
    setState((prev) => ({
      ...prev,
      reviewList: prev.reviewList.filter((r) => r.id !== id),
    }));
  };

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res && res.outcome === 'accepted') {
      showToast('🎉 已安装到桌面，随时点开练 3 分钟！');
      setInstallPrompt(null);
    }
  };

  const activeReviews = useMemo(
    () => state.reviewList.filter((r) => !r.mastered),
    [state.reviewList]
  );

  const quickReviewBatch = useMemo(() => activeReviews.slice(0, 2), [activeReviews]);

  const filteredScenarios = useMemo(
    () =>
      selectedCat === 'all'
        ? SCENARIOS
        : SCENARIOS.filter((s) => s.category === selectedCat),
    [selectedCat]
  );

  const activeScenario = useMemo(
    () => SCENARIOS.find((s) => s.id === activeScenarioId) || null,
    [activeScenarioId]
  );

  const currentQuickItem = quickReviewBatch[quickReviewIdx] || quickReviewBatch[0];

  return (
    <div className="app-shell">
      {/* Top Frosted Cafe Header */}
      <header className="top-header">
        <div
          className="brand-wrap"
          role="button"
          tabIndex={0}
          onClick={() => {
            stopSpeaking();
            setActiveScenarioId(null);
            setActiveTab('home');
          }}
        >
          <div className="brand-icon">☕</div>
          <div>
            <div className="brand-title">暖语手账</div>
            <div className="brand-sub">SoftSpeak · 零压力轻声口语</div>
          </div>
        </div>

        <div className="header-pills">
          <button
            type="button"
            className={`pill-toggle ${state.speechRate === 0.75 ? 'active' : ''}`}
            onClick={() => updateSetting('speechRate', state.speechRate === 0.75 ? 1.0 : 0.75)}
            title="切换默认朗读语速"
          >
            {state.speechRate === 0.75 ? (
              <>
                <Turtle size={13} /> 0.75x 慢速
              </>
            ) : (
              <>
                <Volume2 size={13} /> 1.0x 常速
              </>
            )}
          </button>

          <button
            type="button"
            className={`pill-toggle ${state.assistLevel === 'nanny' ? 'active' : ''}`}
            onClick={() =>
              updateSetting('assistLevel', state.assistLevel === 'nanny' ? 'minimal' : 'nanny')
            }
            title="切换超级保姆级中文拆解"
          >
            {state.assistLevel === 'nanny' ? (
              <>
                <Eye size={13} /> 保姆提示
              </>
            ) : (
              <>
                <EyeOff size={13} /> 藏中文
              </>
            )}
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && <div className="toast-bar">{toast}</div>}

      {/* Main Content Area */}
      <main className="main-content">
        {/* ==================== Practice Screen ==================== */}
        {activeScenario ? (
          <ScenarioPractice
            scenario={activeScenario}
            state={state}
            onExit={() => {
              stopSpeaking();
              setActiveScenarioId(null);
            }}
            onFinishScenario={handleFinishScenario}
            onSentencePracticed={handleSentencePracticed}
            onToggleFavorite={handleToggleFavorite}
            onAddToReview={handleAddToReview}
            onWordReplayed={handleWordReplayed}
          />
        ) : (
          <>
            {/* ==================== TAB 1: HOME ==================== */}
            {activeTab === 'home' && (
              <>
                {/* Warm Hero & 3-Stage Desensitization Switcher */}
                <section className="hero-card">
                  <div className="hero-top">
                    <div>
                      <h1 className="hero-title">{getGreeting()}</h1>
                      <p className="hero-desc">
                        每组只要 3 分钟、点任意英文词都能听音标和中文。今天不想开口？选「阶段 1」纯听点选也超棒！
                      </p>
                    </div>
                    <div className="stat-pill">
                      <div className="stat-num">{state.todaySentences}</div>
                      <div className="stat-label">今日已练句</div>
                    </div>
                  </div>

                  <div className="mode-grid" role="radiogroup" aria-label="阶梯脱敏模式">
                    {MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`mode-btn ${state.practiceMode === m.id ? 'active' : ''}`}
                        onClick={() => {
                          updateSetting('practiceMode', m.id);
                          showToast(`已切换至「${m.name}」模式`);
                        }}
                      >
                        <span className="mode-tag">{m.step}</span>
                        <span className="mode-name">{m.name}</span>
                        <span className="mode-hint">{m.hint}</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Gentle Auto-Review Card (1~2 sentences from 易错小本本) */}
                {!dismissedQuickReview && quickReviewBatch.length > 0 && currentQuickItem && (
                  <section className="review-banner">
                    <div className="review-banner-head">
                      <span className="review-badge">
                        <Sparkles size={13} /> 顺手温习（{quickReviewBatch.length} 句小本本）
                      </span>
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ fontSize: 12, padding: '3px 8px' }}
                        onClick={() => setDismissedQuickReview(true)}
                      >
                        今天先跳过
                      </button>
                    </div>

                    {!quickReviewExpanded ? (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 12,
                          flexWrap: 'wrap',
                        }}
                      >
                        <div style={{ flex: 1, minWidth: 200 }}>
                          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-main)' }}>
                            “{currentQuickItem.en}”
                          </div>
                          <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', marginTop: 2 }}>
                            {currentQuickItem.zh} · {currentQuickItem.reason}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn-sage"
                          onClick={() => {
                            playSoftTap(state.soundEnabled);
                            setQuickReviewExpanded(true);
                          }}
                        >
                          花 30 秒顺手温习 <ChevronRight size={15} />
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <GentleLadder
                          item={currentQuickItem}
                          practiceMode={state.practiceMode}
                          speechRate={state.speechRate}
                          assistLevel={state.assistLevel}
                          voiceName={state.voiceName}
                          soundEnabled={state.soundEnabled}
                          isFavorite={state.favorites.some(
                            (f) => f.en.toLowerCase() === currentQuickItem.en.toLowerCase()
                          )}
                          inReview={true}
                          actionLabel="顺口啦！移出待温习 ✓"
                          onToggleFavorite={handleToggleFavorite}
                          onWordReplayed={handleWordReplayed}
                          onComplete={() => {
                            handleSentencePracticed();
                            handleMarkMastered(currentQuickItem.id);
                            if (quickReviewIdx + 1 < quickReviewBatch.length) {
                              setQuickReviewIdx(0);
                            } else {
                              setQuickReviewExpanded(false);
                            }
                          }}
                        />
                        <div style={{ textAlign: 'right' }}>
                          <button
                            type="button"
                            className="btn-ghost"
                            onClick={() => setQuickReviewExpanded(false)}
                          >
                            收起温习卡
                          </button>
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* 4 Category Filter Pills */}
                <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="cat-scroll" role="tablist" aria-label="练习场景分类">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        className={`cat-pill ${selectedCat === cat.id ? 'active' : ''}`}
                        onClick={() => {
                          playSoftTap(state.soundEnabled);
                          setSelectedCat(cat.id);
                        }}
                      >
                        {cat.emoji} {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* Scenario Cards Grid */}
                  <div className="scenario-grid">
                    {filteredScenarios.map((sc) => {
                      const done = state.completedScenarios.includes(sc.id);
                      const isPhraseDeck = sc.type === 'phrases';
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          className="scenario-card"
                          onClick={() => {
                            playSoftTap(state.soundEnabled);
                            setActiveScenarioId(sc.id);
                          }}
                        >
                          <div className="scenario-top">
                            <div className="scenario-emoji">{sc.emoji}</div>
                            <div className="scenario-meta">
                              <span className={`tag-chip ${isPhraseDeck ? 'short' : ''}`}>
                                {isPhraseDeck ? '5 句金句' : `${sc.turns.length} 轮对话`}
                              </span>
                              <span className="tag-chip">{sc.duration}</span>
                              {done && (
                                <span className="tag-chip done">
                                  <Check size={11} style={{ verticalAlign: 'middle' }} /> 练过啦
                                </span>
                              )}
                            </div>
                          </div>
                          <div>
                            <h3 className="scenario-title">{sc.title}</h3>
                            <p className="scenario-sub">{sc.subtitle}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {/* ==================== TAB 2: NOTEBOOK ==================== */}
            {activeTab === 'notebook' && (
              <NotebookView
                state={state}
                onMarkMastered={handleMarkMastered}
                onDeleteReview={handleDeleteReview}
                onToggleFavorite={handleToggleFavorite}
                onAddToReview={handleAddToReview}
                onWordReplayed={handleWordReplayed}
                onSentencePracticed={handleSentencePracticed}
              />
            )}

            {/* ==================== TAB 3: AI FREE CHAT ==================== */}
            {activeTab === 'chat' && (
              <FreeChatView
                state={state}
                onUpdateAiConfig={(cfg) => updateSetting('aiConfig', cfg)}
                onAddToReview={handleAddToReview}
                onSentencePracticed={handleSentencePracticed}
              />
            )}

            {/* ==================== TAB 4: SETTINGS & INSTALL ==================== */}
            {activeTab === 'settings' && (
              <SettingsView
                state={state}
                installPrompt={installPrompt}
                onInstallApp={handleInstallApp}
                onUpdateSetting={updateSetting}
                onResetProgress={() => {
                  setState({ ...DEFAULT_STATE });
                  showToast('已恢复初始状态～');
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="bottom-nav" aria-label="主导航">
        <button
          type="button"
          className={`nav-item ${!activeScenario && activeTab === 'home' ? 'active' : ''}`}
          onClick={() => {
            stopSpeaking();
            setActiveScenarioId(null);
            setActiveTab('home');
          }}
        >
          <Home size={19} />
          <span>今日微练</span>
        </button>

        <button
          type="button"
          className={`nav-item ${!activeScenario && activeTab === 'notebook' ? 'active' : ''}`}
          onClick={() => {
            stopSpeaking();
            setActiveScenarioId(null);
            setActiveTab('notebook');
          }}
        >
          <BookMarked size={19} />
          <span>小本本</span>
          {activeReviews.length > 0 && <span className="nav-badge">{activeReviews.length}</span>}
        </button>

        <button
          type="button"
          className={`nav-item ${!activeScenario && activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => {
            stopSpeaking();
            setActiveScenarioId(null);
            setActiveTab('chat');
          }}
        >
          <MessageCircleHeart size={19} />
          <span>自由聊</span>
        </button>

        <button
          type="button"
          className={`nav-item ${!activeScenario && activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => {
            stopSpeaking();
            setActiveScenarioId(null);
            setActiveTab('settings');
          }}
        >
          <Settings size={19} />
          <span>装到手机</span>
        </button>
      </nav>
    </div>
  );
}
