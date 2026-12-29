import React, { useState } from 'react';
import {
  Share2,
  RefreshCw,
  Check,
  Clock,
  Sparkles,
  UserPlus,
  X,
  Cloud,
  Copy,
} from 'lucide-react';
import {
  buildMySnapshot,
  buildWeChatShareLink,
  buildCloudInviteLink,
  decodeBuddyPayload,
  formatStudyDuration,
  syncWithPrivateGist,
} from '../utils/buddySync';

const AVATARS = ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🐥', '🧋'];
const CHEERS = [
  '今天也要一起打卡呀 ☕',
  '快去学 1 分钟，别掉队！',
  '太棒啦给你点个赞 ✨',
  '等你打完卡一起炫饭！',
];

export default function BuddySpace({
  state,
  onUpdateProfile,
  onUpdateBuddy,
  onUpdateCloudSync,
  onToast,
}) {
  const [showModal, setShowModal] = useState(false);
  const [modalTab, setModalTab] = useState('wechat'); // 'wechat' | 'cloud' | 'profile'
  const [pasteText, setPasteText] = useState('');
  const [syncing, setSyncing] = useState(false);

  const [draftName, setDraftName] = useState(state.profile?.name || '我');
  const [draftAvatar, setDraftAvatar] = useState(state.profile?.avatar || '🐶');
  const [draftCheer, setDraftCheer] = useState(state.profile?.cheerNote || CHEERS[0]);

  const [draftCloud, setDraftCloud] = useState(
    state.cloudSync || { gistId: '', token: '', seat: 'A' }
  );

  const me = buildMySnapshot(state);
  const buddy = state.buddy || null;
  const hasCloud = Boolean(state.cloudSync?.gistId && state.cloudSync?.token);

  const handleCopyShareLink = async () => {
    const link = buildWeChatShareLink(me);
    const text = `${me.avatar} ${me.name}今日口语打卡：${
      me.checkedToday ? '✅ 已打卡' : '⏳ 准备打卡'
    }（今日已学 ${formatStudyDuration(me.todaySeconds)}，连续 ${me.streak} 天🔥）\n点链接同步进咱俩的小窝：${link}`;

    try {
      await navigator.clipboard.writeText(text);
      onToast('📋 已复制！直接发微信给你的专属搭子，TA 点开就自动同步啦');
    } catch {
      window.prompt('复制下面这段发微信给搭子：', text);
    }
  };

  const handleImportBuddy = () => {
    const parsed = decodeBuddyPayload(pasteText);
    if (!parsed) {
      onToast('没认出这段打卡口令，请完整复制搭子发来的消息或链接哦～');
      return;
    }
    onUpdateBuddy(parsed);
    setPasteText('');
    setShowModal(false);
    onToast(`✨ 已更新「${parsed.name}」的今日打卡和学习时长！`);
  };

  const handleCloudSyncNow = async (cfgOverride) => {
    const cfg = cfgOverride || state.cloudSync;
    if (!cfg?.gistId || !cfg?.token) {
      setModalTab('cloud');
      setShowModal(true);
      return;
    }
    setSyncing(true);
    const res = await syncWithPrivateGist({
      gistId: cfg.gistId,
      token: cfg.token,
      seat: cfg.seat,
      mySnapshot: me,
    });
    setSyncing(false);
    if (res.ok) {
      if (res.buddy) onUpdateBuddy(res.buddy);
      onToast(res.message);
    } else {
      onToast(res.error);
    }
  };

  const handleSaveProfile = () => {
    onUpdateProfile({
      name: draftName.trim() || '我',
      avatar: draftAvatar,
      cheerNote: draftCheer.trim(),
    });
    onToast('✨ 我的资料已保存');
    setShowModal(false);
  };

  const handleSaveCloud = async () => {
    onUpdateCloudSync(draftCloud);
    await handleCloudSyncNow(draftCloud);
  };

  const handleCopyCloudInviteForBuddy = async () => {
    const cfg = draftCloud.gistId && draftCloud.token ? draftCloud : state.cloudSync;
    if (!cfg?.gistId || !cfg?.token) {
      onToast('请先填好 Gist ID 和 Token 再生成邀请链接哦～');
      return;
    }
    const friendSeat = cfg.seat === 'A' ? 'B' : 'A';
    const link = buildCloudInviteLink({
      gistId: cfg.gistId,
      token: cfg.token,
      friendSeat,
    });
    const text = `🐶 我在「暖语手账」给你留好了唯一专属好友座位（座位 ${friendSeat}）！不用注册账号，点开链接就自动绑定，咱俩每天能互相看到打卡和学习时长啦：\n${link}`;
    try {
      await navigator.clipboard.writeText(text);
      onToast('🔗 已复制免配置绑定链接！直接私发微信给搭子，TA 点开就自动连上啦');
    } catch {
      window.prompt('复制下面这条专属邀请发微信给搭子：', text);
    }
  };

  return (
    <section className="buddy-section">
      <div className="buddy-header">
        <span className="buddy-title">👯 两人专属小窝 · 仅限 1 位好友席位</span>
        <div style={{ display: 'flex', gap: 6 }}>
          {hasCloud && (
            <button
              type="button"
              className="btn-soft"
              style={{ padding: '4px 9px', fontSize: 11.5 }}
              onClick={() => handleCloudSyncNow()}
              disabled={syncing}
            >
              <RefreshCw size={12} className={syncing ? 'spin' : ''} /> 刷新
            </button>
          )}
          <button
            type="button"
            className="btn-soft"
            style={{ padding: '4px 10px', fontSize: 11.5 }}
            onClick={handleCopyShareLink}
          >
            <Share2 size={12} /> 发给搭子
          </button>
        </div>
      </div>

      {/* Strictly TWO seats side by side: ME + MY ONLY BUDDY */}
      <div className="buddy-seats">
        {/* Seat 1: Me */}
        <button
          type="button"
          className={`seat-card ${me.checkedToday ? 'checked' : ''}`}
          onClick={() => {
            setModalTab('profile');
            setShowModal(true);
          }}
        >
          <div className="seat-top">
            <span className="seat-avatar">{me.avatar}</span>
            <span className={`seat-status ${me.checkedToday ? 'done' : 'wait'}`}>
              {me.checkedToday ? '✅ 今日已打卡' : '⏳ 今日待打卡'}
            </span>
          </div>
          <div className="seat-name">{me.name}（我）</div>
          <div className="seat-metrics">
            <span>
              <Clock size={12} /> 今日 {formatStudyDuration(me.todaySeconds)}
            </span>
            <span>🔥 {me.streak} 天</span>
          </div>
          <div className="seat-sub">累计学习 {formatStudyDuration(me.totalSeconds)}</div>
        </button>

        {/* Seat 2: My ONLY Exclusive Friend Seat */}
        {buddy ? (
          <button
            type="button"
            className={`seat-card ${buddy.checkedToday ? 'checked' : ''}`}
            onClick={() => {
              setModalTab(hasCloud ? 'cloud' : 'wechat');
              setShowModal(true);
            }}
          >
            <div className="seat-top">
              <span className="seat-avatar">{buddy.avatar || '🐱'}</span>
              <span className={`seat-status ${buddy.checkedToday ? 'done' : 'wait'}`}>
                {buddy.checkedToday ? '✅ 今日已打卡' : '⏳ 今日还没学'}
              </span>
            </div>
            <div className="seat-name">{buddy.name}</div>
            <div className="seat-metrics">
              <span>
                <Clock size={12} /> 今日 {formatStudyDuration(buddy.todaySeconds)}
              </span>
              <span>🔥 {buddy.streak || 0} 天</span>
            </div>
            <div className="seat-sub">
              {buddy.cheerNote
                ? `💬 “${buddy.cheerNote}”`
                : `累计学习 ${formatStudyDuration(buddy.totalSeconds)}`}
            </div>
          </button>
        ) : (
          <button
            type="button"
            className="seat-card empty-seat"
            onClick={() => {
              setModalTab('wechat');
              setShowModal(true);
            }}
          >
            <div className="empty-seat-icon">
              <UserPlus size={22} color="var(--accent-deep)" />
            </div>
            <div className="seat-name" style={{ color: 'var(--accent-deep)' }}>
              邀请你的唯一搭子
            </div>
            <div className="seat-sub">
              点这里发微信邀请，互相看今天学了多久 & 打没打卡
            </div>
          </button>
        )}
      </div>

      {/* Buddy Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div style={{ fontWeight: 800, fontSize: 16 }}>👯 两人专属打卡小窝</div>
              <button
                type="button"
                className="btn-ghost"
                style={{ padding: 4 }}
                onClick={() => setShowModal(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="step-tabs" style={{ marginBottom: 14 }}>
              <button
                type="button"
                className={`step-tab ${modalTab === 'wechat' ? 'active' : ''}`}
                onClick={() => setModalTab('wechat')}
              >
                💬 微信互传
              </button>
              <button
                type="button"
                className={`step-tab ${modalTab === 'cloud' ? 'active' : ''}`}
                onClick={() => setModalTab('cloud')}
              >
                ☁️ 自动同步
              </button>
              <button
                type="button"
                className={`step-tab ${modalTab === 'profile' ? 'active' : ''}`}
                onClick={() => setModalTab('profile')}
              >
                🐶 我的名片
              </button>
            </div>

            {modalTab === 'wechat' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="card-soft">
                  <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 4 }}>
                    第 1 步：把我的打卡状态发给搭子（零配置）
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-sub)', marginBottom: 10 }}>
                    点下面复制专属链接发到微信，搭子点开链接就能立刻在 TA 手机上看到你今天学了多久、打没打卡！
                  </div>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ width: '100%' }}
                    onClick={handleCopyShareLink}
                  >
                    <Copy size={15} /> 复制我的今日打卡链接发微信
                  </button>
                </div>

                <div className="card-soft">
                  <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>
                    第 2 步：或直接粘贴搭子发给你的消息 / 链接
                  </div>
                  <textarea
                    className="soft-textarea"
                    rows={2}
                    placeholder="把搭子发来的微信消息直接整段粘贴到这里…"
                    value={pasteText}
                    onChange={(e) => setPasteText(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn-sage"
                    style={{ width: '100%', marginTop: 8 }}
                    onClick={handleImportBuddy}
                    disabled={!pasteText.trim()}
                  >
                    <Check size={15} /> 更新搭子的今日打卡状态
                  </button>
                </div>
              </div>
            )}

            {modalTab === 'cloud' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', lineHeight: 1.55 }}>
                  <Cloud size={14} style={{ verticalAlign: 'middle' }} /> 填好两人共用的私密 GitHub Gist 后，<strong>两台手机每次打卡都会自动实时同步</strong>，不用发链接就能直接看到对方今天打没打卡、学了几分钟！（两人分别选「座位 A」和「座位 B」即可）
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    type="button"
                    className={`btn-soft ${draftCloud.seat === 'A' ? 'active' : ''}`}
                    onClick={() => setDraftCloud({ ...draftCloud, seat: 'A' })}
                  >
                    💺 我坐座位 A
                  </button>
                  <button
                    type="button"
                    className={`btn-soft ${draftCloud.seat === 'B' ? 'active' : ''}`}
                    onClick={() => setDraftCloud({ ...draftCloud, seat: 'B' })}
                  >
                    💺 我坐座位 B
                  </button>
                </div>
                <input
                  className="soft-input"
                  placeholder="私密 Gist ID（两人填同一个）"
                  value={draftCloud.gistId}
                  onChange={(e) => setDraftCloud({ ...draftCloud, gistId: e.target.value })}
                />
                <input
                  className="soft-input"
                  type="password"
                  placeholder="GitHub Gist Token（仅存本机浏览器）"
                  value={draftCloud.token}
                  onChange={(e) => setDraftCloud({ ...draftCloud, token: e.target.value })}
                />
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleSaveCloud}
                  disabled={!draftCloud.gistId.trim() || !draftCloud.token.trim()}
                >
                  <Sparkles size={15} /> 保存并立刻双向同步
                </button>
                <button
                  type="button"
                  className="btn-sage"
                  onClick={handleCopyCloudInviteForBuddy}
                  disabled={!draftCloud.gistId.trim() || !draftCloud.token.trim()}
                >
                  <Share2 size={15} /> 一键复制搭子免填绑定链接（对方无需账号）
                </button>
              </div>
            )}

            {modalTab === 'profile' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>选个可爱头像</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {AVATARS.map((av) => (
                      <button
                        key={av}
                        type="button"
                        className={`btn-soft ${draftAvatar === av ? 'active' : ''}`}
                        style={{ fontSize: 20, padding: '6px 10px' }}
                        onClick={() => setDraftAvatar(av)}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>我的昵称</div>
                  <input
                    className="soft-input"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    maxLength={12}
                    placeholder="比如：慧慧"
                  />
                </div>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                    留给搭子的一句小纸条
                  </div>
                  <input
                    className="soft-input"
                    value={draftCheer}
                    onChange={(e) => setDraftCheer(e.target.value)}
                    maxLength={24}
                  />
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                    {CHEERS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className="topic-pick-chip"
                        style={{ fontSize: 11.5, padding: '4px 9px' }}
                        onClick={() => setDraftCheer(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <button type="button" className="btn-primary" onClick={handleSaveProfile}>
                  <Check size={15} /> 保存我的名片
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
