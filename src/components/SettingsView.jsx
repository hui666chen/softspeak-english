import React, { useEffect, useState } from 'react';
import { Smartphone, Volume2, Download, Sparkles, RotateCcw } from 'lucide-react';
import { getEnglishVoices, speakText } from '../utils/speech';

export default function SettingsView({
  state,
  installPrompt,
  onInstallApp,
  onUpdateSetting,
  onResetProgress,
}) {
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    const refresh = () => setVoices(getEnglishVoices());
    refresh();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refresh;
    }
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Mobile Install Card (iOS & Android without App Store) */}
      <div className="hero-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Smartphone size={20} color="var(--accent-deep)" />
          <h2 className="hero-title" style={{ fontSize: 18 }}>
            安装到苹果 & 安卓手机桌面（免上架 App Store）
          </h2>
        </div>
        <p className="hero-desc">
          这是一个 <strong>PWA 跨平台应用</strong>：不用走应用商店审核、永不过期、添加到主屏幕后就是独立的「暖语手账」图标，全屏打开且支持离线练习！
        </p>

        {installPrompt && (
          <div style={{ marginTop: 12 }}>
            <button type="button" className="btn-primary" onClick={onInstallApp}>
              <Download size={16} /> 一键安装到当前设备桌面
            </button>
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 10,
            marginTop: 14,
          }}
        >
          <div className="card-soft" style={{ background: '#fffdf9' }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>🍎 苹果 iPhone / iPad</div>
            <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--ink-sub)', lineHeight: 1.7 }}>
              <li>用系统自带的 <strong>Safari 浏览器</strong> 打开本网站链接</li>
              <li>点击底部正中间的 <strong>「分享」图标（方框带向上箭头）</strong></li>
              <li>往下滑找到并点击 <strong>「添加到主屏幕」</strong></li>
              <li>回到桌面，点「暖语手账」咖啡杯图标即可全屏当 App 用！</li>
            </ol>
          </div>

          <div className="card-soft" style={{ background: '#fffdf9' }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>🤖 安卓手机（华为/小米/OPPO 等）</div>
            <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--ink-sub)', lineHeight: 1.7 }}>
              <li>用 <strong>Chrome / Edge / 系统浏览器</strong> 打开本网站链接</li>
              <li>点击右上角 <strong>「⋮」菜单</strong></li>
              <li>点击 <strong>「安装应用」</strong> 或 <strong>「添加到主屏幕」</strong></li>
              <li>桌面立刻生成独立 App 图标，随时点开练 3 分钟！</li>
            </ol>
          </div>
        </div>

        <div className="order-tip-box" style={{ marginTop: 12 }}>
          🔒 <strong>手机麦克风小提示</strong>：手机浏览器出于隐私保护，要求 <code>https://</code> 网址才会放行麦克风录音和语音转文字（电脑 <code>localhost</code> 下直接可用）。把构建好的 <code>dist</code> 免费放到 GitHub Pages / Cloudflare Pages 或通过 Tailscale Serve 的 HTTPS 打开，就能在苹果和安卓上拥有 100% 完整的录音 + 语音识别体验！
        </div>
      </div>

      {/* Voice & Audio Preferences */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontSize: 15.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Volume2 size={17} color="var(--accent-deep)" /> 发音与辅助偏好
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
            英语朗读音色（自动优先选择自然人声）
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <select
              className="soft-select"
              value={state.voiceName}
              onChange={(e) => onUpdateSetting('voiceName', e.target.value)}
            >
              <option value="">✨ 自动挑选最自然的美式英文音色</option>
              {voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn-soft"
              style={{ flexShrink: 0 }}
              onClick={() =>
                speakText("Hi there! Take your time, you're doing great.", {
                  rate: state.speechRate,
                  voiceName: state.voiceName,
                })
              }
            >
              试听
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>默认播放语速</div>
            <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>新手推荐 0.75x 慢速，每个词都能听得清清楚楚</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`btn-soft ${state.speechRate === 0.75 ? 'active' : ''}`}
              onClick={() => onUpdateSetting('speechRate', 0.75)}
            >
              🐢 0.75x
            </button>
            <button
              type="button"
              className={`btn-soft ${state.speechRate === 1.0 ? 'active' : ''}`}
              onClick={() => onUpdateSetting('speechRate', 1.0)}
            >
              🔊 1.0x
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>中文辅助程度</div>
            <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>超级保姆级会逐词标中文 + 搭积木拆语序</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`btn-soft ${state.assistLevel === 'nanny' ? 'active' : ''}`}
              onClick={() => onUpdateSetting('assistLevel', 'nanny')}
            >
              🧸 保姆全显
            </button>
            <button
              type="button"
              className={`btn-soft ${state.assistLevel === 'minimal' ? 'active' : ''}`}
              onClick={() => onUpdateSetting('assistLevel', 'minimal')}
            >
              🙈 隐藏中文
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>柔和完成提示音</div>
            <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>轻柔风铃声，绝无刺耳报错音效</div>
          </div>
          <button
            type="button"
            className={`btn-soft ${state.soundEnabled ? 'active' : ''}`}
            onClick={() => onUpdateSetting('soundEnabled', !state.soundEnabled)}
          >
            {state.soundEnabled ? '🔔 已开启' : '🔕 已静音'}
          </button>
        </div>
      </div>

      {/* Gentle Reset */}
      <div className="card-soft" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ fontSize: 12.5, color: 'var(--ink-sub)' }}>
          <Sparkles size={13} style={{ verticalAlign: 'middle' }} /> 所有学习记录和易错小本本均只存在你的本机，完全私密。
        </div>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            if (window.confirm('确定要清空所有练习记录并恢复初始状态吗？')) {
              onResetProgress();
            }
          }}
        >
          <RotateCcw size={13} /> 重置数据
        </button>
      </div>
    </div>
  );
}
