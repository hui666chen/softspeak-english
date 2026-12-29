import React from 'react';
import { Smartphone, Volume2, Download, Sparkles, RotateCcw } from 'lucide-react';
import { speakText } from '../utils/speech';

export default function SettingsView({
  state,
  installPrompt,
  onInstallApp,
  onUpdateSetting,
  onResetProgress,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Studio Voice Info Card */}
      <div className="hero-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Volume2 size={18} color="var(--accent-deep)" /> 课本级真人原声带已启用 ✨
            </div>
            <p className="hero-desc" style={{ marginTop: 4 }}>
              全套 30 个 1 分钟迷你小关（含美音男女、英国酒店前台与英国外贸客户纯正英音）均已预录为高拟真神经网络人声 MP3，告别机械音！
            </p>
          </div>
          <button
            type="button"
            className="btn-primary"
            style={{ flexShrink: 0 }}
            onClick={() =>
              speakText("Hi there! Take your time, you're doing great.", {
                rate: state.speechRate,
              })
            }
          >
            试听原声
          </button>
        </div>
      </div>

      {/* Simple Preferences */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>默认播放语速</div>
            <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>
              0.75x 慢速保持真人原调不变声，新手听得超清
            </div>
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
            <div style={{ fontSize: 14, fontWeight: 700 }}>积木与对话中文提示</div>
            <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>
              「保姆模式」每块积木都带中文；熟练后可切「挑战模式」隐藏中文
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`btn-soft ${state.assistLevel === 'nanny' ? 'active' : ''}`}
              onClick={() => onUpdateSetting('assistLevel', 'nanny')}
            >
              🧸 保姆
            </button>
            <button
              type="button"
              className={`btn-soft ${state.assistLevel === 'minimal' ? 'active' : ''}`}
              onClick={() => onUpdateSetting('assistLevel', 'minimal')}
            >
              🙈 挑战
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>闯关木琴/风铃音效</div>
            <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>拼积木和通关时的轻柔鼓励音效</div>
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

      {/* Mobile Install Card */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Smartphone size={19} color="var(--accent-deep)" />
          <div style={{ fontSize: 15.5, fontWeight: 800 }}>
            装到苹果 & 安卓手机桌面（免上架 App Store）
          </div>
        </div>
        {installPrompt && (
          <div style={{ margin: '10px 0' }}>
            <button type="button" className="btn-primary" onClick={onInstallApp}>
              <Download size={16} /> 一键安装到当前设备桌面
            </button>
          </div>
        )}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 10,
            marginTop: 10,
          }}
        >
          <div className="card-soft">
            <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 4 }}>🍎 苹果 iPhone</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', lineHeight: 1.65 }}>
              用 <strong>Safari</strong> 打开本链接 → 点底部中间 <strong>「分享」</strong> → <strong>「添加到主屏幕」</strong>即可生成独立咖啡杯图标！
            </div>
          </div>
          <div className="card-soft">
            <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 4 }}>🤖 安卓手机</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-sub)', lineHeight: 1.65 }}>
              用 <strong>Chrome / Edge</strong> 打开本链接 → 点右上角 <strong>「⋮」</strong> → <strong>「安装应用 / 添加到主屏幕」</strong>即可！
            </div>
          </div>
        </div>
      </div>

      <div className="card-soft" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>
          <Sparkles size={13} style={{ verticalAlign: 'middle' }} /> 所有星星、豆子和小本本均保存在你的本机。
        </div>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            if (window.confirm('确定要重置所有闯关进度吗？')) onResetProgress();
          }}
        >
          <RotateCcw size={13} /> 重置进度
        </button>
      </div>
    </div>
  );
}
