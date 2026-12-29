import React, { useState, useEffect, useMemo } from 'react';
import {
  Map,
  BookMarked,
  MessageCircleHeart,
  Settings,
  Turtle,
  Volume2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { getLevelById } from './utils/levelBuilder';
import {
  DEFAULT_STATE,
  loadState,
  saveState,
  addOrUpdateReviewItem,
  toggleFavoriteItem,
} from './utils/storage';
import { stopSpeaking } from './utils/speech';
import { playGentleSuccess, playSoftTap } from './utils/chime';
import LevelMap from './components/LevelMap';
import LevelPlay from './components/LevelPlay';
import NotebookView from './components/NotebookView';
import FreeChatView from './components/FreeChatView';
import SettingsView from './components/SettingsView';

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'notebook' | 'chat' | 'settings'
  const [playingLevelId, setPlayingLevelId] = useState(null);
  const [toast, setToast] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, playingLevelId]);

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
    window.__softspeakToastTimer = window.setTimeout(() => setToast(''), 2500);
  };

  const updateSetting = (key, value) => {
    playSoftTap(state.soundEnabled);
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleChallengePassed = (beansDelta = 10) => {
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
        beans: (prev.beans || 0) + beansDelta,
        todayDate: today,
        todayChallenges: (prev.todayChallenges || 0) + 1,
        streakDays: nextStreak,
        lastPracticeDate: today,
      };
    });
  };

  const handleLevelCleared = (levelId, stars, bonusBeans = 20) => {
    setState((prev) => ({
      ...prev,
      beans: (prev.beans || 0) + bonusBeans,
      levelStars: {
        ...prev.levelStars,
        [levelId]: Math.max(prev.levelStars?.[levelId] || 0, stars),
      },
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
    showToast('📌 已收进易错小本本');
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
    showToast(`📌 已帮记下 “${word}” 进小本本`);
  };

  const handleMarkMastered = (id) => {
    playGentleSuccess(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      beans: (prev.beans || 0) + 10,
      reviewList: prev.reviewList.map((r) =>
        r.id === id ? { ...r, mastered: true, practiceCount: (r.practiceCount || 0) + 1 } : r
      ),
    }));
    showToast('✨ 顺口啦！+10 ☕ 咖啡豆');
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
      showToast('🎉 已安装到桌面，随时点开闯一关！');
      setInstallPrompt(null);
    }
  };

  const activeReviews = useMemo(
    () => state.reviewList.filter((r) => !r.mastered),
    [state.reviewList]
  );

  const playingLevel = useMemo(
    () => (playingLevelId ? getLevelById(playingLevelId) : null),
    [playingLevelId]
  );

  return (
    <div className={`app-shell ${playingLevel ? 'in-game' : ''}`}>
      {/* Hide global top header while inside a focused game level! */}
      {!playingLevel && (
        <header className="top-header">
          <div
            className="brand-wrap"
            role="button"
            tabIndex={0}
            onClick={() => {
              stopSpeaking();
              setActiveTab('map');
            }}
          >
            <div className="brand-icon">☕</div>
            <div>
              <div className="brand-title">暖语手账</div>
              <div className="brand-sub">真人原声 · 轻松闯关学口语</div>
            </div>
          </div>

          <div className="header-pills">
            <button
              type="button"
              className={`pill-toggle ${state.speechRate === 0.75 ? 'active' : ''}`}
              onClick={() => updateSetting('speechRate', state.speechRate === 0.75 ? 1.0 : 0.75)}
              title="切换语速"
            >
              {state.speechRate === 0.75 ? (
                <>
                  <Turtle size={13} /> 慢速
                </>
              ) : (
                <>
                  <Volume2 size={13} /> 常速
                </>
              )}
            </button>

            <button
              type="button"
              className={`pill-toggle ${state.assistLevel === 'nanny' ? 'active' : ''}`}
              onClick={() =>
                updateSetting('assistLevel', state.assistLevel === 'nanny' ? 'minimal' : 'nanny')
              }
              title="切换中文保姆提示"
            >
              {state.assistLevel === 'nanny' ? (
                <>
                  <Eye size={13} /> 保姆
                </>
              ) : (
                <>
                  <EyeOff size={13} /> 挑战
                </>
              )}
            </button>
          </div>
        </header>
      )}

      {toast && <div className="toast-bar">{toast}</div>}

      <main className="main-content">
        {playingLevel ? (
          <LevelPlay
            level={playingLevel}
            state={state}
            onExit={() => {
              stopSpeaking();
              setPlayingLevelId(null);
            }}
            onSelectLevel={(nextId) => {
              playSoftTap(state.soundEnabled);
              setPlayingLevelId(nextId);
            }}
            onLevelCleared={handleLevelCleared}
            onChallengePassed={handleChallengePassed}
            onToggleFavorite={handleToggleFavorite}
            onAddToReview={handleAddToReview}
          />
        ) : (
          <>
            {activeTab === 'map' && (
              <LevelMap
                state={state}
                activeReviewCount={activeReviews.length}
                onStartLevel={(id) => {
                  playSoftTap(state.soundEnabled);
                  setPlayingLevelId(id);
                }}
                onOpenNotebook={() => setActiveTab('notebook')}
              />
            )}

            {activeTab === 'notebook' && (
              <NotebookView
                state={state}
                onMarkMastered={handleMarkMastered}
                onDeleteReview={handleDeleteReview}
                onToggleFavorite={handleToggleFavorite}
                onAddToReview={handleAddToReview}
                onWordReplayed={handleWordReplayed}
                onSentencePracticed={() => handleChallengePassed(5)}
              />
            )}

            {activeTab === 'chat' && (
              <FreeChatView
                state={state}
                onUpdateAiConfig={(cfg) => updateSetting('aiConfig', cfg)}
                onAddToReview={handleAddToReview}
                onSentencePracticed={() => handleChallengePassed(5)}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                state={state}
                installPrompt={installPrompt}
                onInstallApp={handleInstallApp}
                onUpdateSetting={updateSetting}
                onResetProgress={() => {
                  setState({ ...DEFAULT_STATE });
                  showToast('已恢复初始闯关进度～');
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Tab Bar (hidden during focused level gameplay so screen stays 100% clean!) */}
      {!playingLevel && (
        <nav className="bottom-nav" aria-label="主导航">
          <button
            type="button"
            className={`nav-item ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => {
              stopSpeaking();
              setActiveTab('map');
            }}
          >
            <Map size={19} />
            <span>闯关地图</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'notebook' ? 'active' : ''}`}
            onClick={() => {
              stopSpeaking();
              setActiveTab('notebook');
            }}
          >
            <BookMarked size={19} />
            <span>小本本</span>
            {activeReviews.length > 0 && <span className="nav-badge">{activeReviews.length}</span>}
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => {
              stopSpeaking();
              setActiveTab('chat');
            }}
          >
            <MessageCircleHeart size={19} />
            <span>自由聊</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => {
              stopSpeaking();
              setActiveTab('settings');
            }}
          >
            <Settings size={19} />
            <span>手机/设置</span>
          </button>
        </nav>
      )}
    </div>
  );
}
