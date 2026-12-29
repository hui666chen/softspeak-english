import React, { useState, useRef } from 'react';
import {
  Send,
  Mic,
  Square,
  Volume2,
  Turtle,
  Settings2,
  Sparkles,
  BookmarkPlus,
  Check,
} from 'lucide-react';
import {
  speakText,
  startGentleRecognition,
  isSpeechRecognitionSupported,
} from '../utils/speech';
import { playGentleSuccess, playSoftTap } from '../utils/chime';

const PERSONAS = [
  {
    id: 'mia',
    name: '咖啡馆朋友 Mia',
    avatar: '🧸',
    desc: '超温柔日常闲聊，永远先肯定你再给地道小润色',
    starterEn: "Hey! Grab a warm cup and sit with me. What's on your mind today?",
    starterZh: '嗨！拿杯热饮坐我旁边吧，今天在想点啥呀？',
  },
  {
    id: 'coach',
    name: '零基础保姆陪练',
    avatar: '🌿',
    desc: '只用最简单日常词聊天，每轮帮你拆一句超短表达',
    starterEn: "Hi! Don't worry about grammar at all. How was your day in one or two words?",
    starterZh: '嗨！完全不用管语法，用一两个词说说你今天过得怎么样？',
  },
  {
    id: 'alex',
    name: '海外同行 Alex',
    avatar: '🧑‍💻',
    desc: '轻松科研/工程日常寒暄，帮你适应跟老外聊天',
    starterEn: 'Hey there! Working on anything interesting this week, or taking a well-earned break?',
    starterZh: '嗨！这周在忙什么有趣的事，还是正在好好休息？',
  },
  {
    id: 'david',
    name: '外贸客户 David',
    avatar: '🌍',
    desc: '海外买家日常聊天：聊样品、报价、出差、吃饭寒暄',
    starterEn: 'Hi! Great to connect with you. How is business going this week?',
    starterZh: '嗨！很高兴联系上你，这周生意和工作都顺利吗？',
  },
];

// Friendly zero-config offline coach fallback when no external AI API key is configured yet
function buildOfflineReply(userText) {
  const low = userText.toLowerCase();
  if (/tired|sleep|busy|exhaust|累|困|忙/.test(low)) {
    return {
      replyEn: "Sounds like you worked really hard! You definitely deserve some quiet time to recharge. What helps you unwind the most?",
      replyZh: '听起来你真的很辛苦啦！绝对值得好好安静充个电。平时做什么最能让你放松下来？',
      polishedEn: "I'm a bit wiped out today, so I just want to take it easy.",
      polishedZh: '我今天有点累瘫了，就想轻松歇会儿。',
      tip: '想表达“累瘫了”用 I\'m wiped out，“放松歇会儿”用 take it easy，比 I am very tired 地道多啦！',
    };
  }
  if (/eat|food|dinner|lunch|coffee|tea|hungry|吃|饭|喝|咖啡|饿/.test(low)) {
    return {
      replyEn: "Ooh, good food always fixes my mood! Are you thinking of something warm and comforting, or a quick snack?",
      replyZh: '哇，美食永远最治愈心情！你现在想吃点热乎暖胃的，还是随便垫点小零食？',
      polishedEn: "I'm craving something warm right now.",
      polishedZh: '我现在特别想吃点热乎的。',
      tip: '记住这个万能积木：I\'m craving + 想吃的东西（craving = 馋/特别想吃）！',
    };
  }
  if (/book|read|light|watch|show|music|书|灯|剧|音乐/.test(low)) {
    return {
      replyEn: "That sounds super cozy! A quiet evening with music or a light show is honestly the best. What vibe do you usually like?",
      replyZh: '听起来太惬意了！安静的晚上听听歌或看部轻松的剧简直最棒。你平时喜欢哪种氛围？',
      polishedEn: 'I feel like listening to some soft music tonight.',
      polishedZh: '我今晚想听点轻柔的音乐。',
      tip: '用 I feel like + 动词ing（比如 listening / watching）表达此刻的小念头，特别自然！',
    };
  }
  if (/price|quote|sample|moq|ship|order|factory|client|外贸|报价|样品|客户|订单/.test(low)) {
    return {
      replyEn: "That sounds super clear! Could you send over a sample price list when you have a moment?",
      replyZh: '听起来非常清楚！你方便的时候能发我一份样品报价单吗？',
      polishedEn: "Sure! I'll send you a clear price list right away.",
      polishedZh: '没问题！我马上发一份清晰的报价表给您。',
      tip: '外贸回复客户资料请求，用「right away」（马上/立刻）既热情又显专业！',
    };
  }
  if (/english|speak|nervous|afraid|scared|英语|不敢|焦虑|怕/.test(low)) {
    return {
      replyEn: "Hey, you are already doing great just by trying! Nobody expects perfection—just short, simple sentences are more than enough.",
      replyZh: '嘿，你愿意试着开口就已经超棒啦！没人在乎完美语法，短短的简单句就完全够用了。',
      polishedEn: "I'm still practicing my English, so I'm taking it slow.",
      polishedZh: '我英语还在练习中，所以我慢慢来。',
      tip: '「taking it slow」（慢慢来不着急）是非常从容大方的一句表达！',
    };
  }
  return {
    replyEn: "I love that! Tell me a little bit more—even just two or three words is totally fine.",
    replyZh: '太好了！再多跟我说说呗——哪怕只回两三个词也完全没问题。',
    polishedEn: 'That sounds pretty nice to me.',
    polishedZh: '对我来说听起来挺不错的。',
    tip: '你可以直接用中英混杂回复我，或者点右上角「接入 AI 接口」开启完全自由的真实大模型对话！',
  };
}

const QUICK_STARTERS = [
  "I'm a bit tired today.",
  "I don't know what to eat.",
  'I want to practice easy English.',
  'Today was pretty chill!',
];

export default function FreeChatView({
  state,
  onUpdateAiConfig,
  onAddToReview,
  onSentencePracticed,
}) {
  const currentPersona =
    PERSONAS.find((p) => p.id === state.aiConfig.persona) || PERSONAS[0];

  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      role: 'assistant',
      replyEn: currentPersona.starterEn,
      replyZh: currentPersona.starterZh,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [errorNote, setErrorNote] = useState('');

  const [draftConfig, setDraftConfig] = useState(state.aiConfig);
  const recogRef = useRef(null);

  const hasLiveApi = Boolean(state.aiConfig.baseUrl && state.aiConfig.apiKey);

  const handleSwitchPersona = (personaId) => {
    const p = PERSONAS.find((x) => x.id === personaId) || PERSONAS[0];
    onUpdateAiConfig({ ...state.aiConfig, persona: personaId });
    setDraftConfig((prev) => ({ ...prev, persona: personaId }));
    setMessages([
      {
        id: `init-${Date.now()}`,
        role: 'assistant',
        replyEn: p.starterEn,
        replyZh: p.starterZh,
      },
    ]);
  };

  const handleSaveConfig = () => {
    onUpdateAiConfig(draftConfig);
    setShowConfig(false);
  };

  const handleMicInput = () => {
    setErrorNote('');
    if (isListening) {
      if (recogRef.current) recogRef.current.stop();
      setIsListening(false);
      return;
    }
    const handle = startGentleRecognition({
      onInterim: (txt) => setInput(txt),
      onResult: (finalTxt) => setInput(finalTxt),
      onEnd: () => setIsListening(false),
      onError: (msg) => {
        setErrorNote(msg);
        setIsListening(false);
      },
    });
    if (handle) {
      recogRef.current = handle;
      setIsListening(true);
    }
  };

  const handleSend = async (overrideText) => {
    const text = (overrideText !== undefined ? overrideText : input).trim();
    if (!text || loading) return;

    playSoftTap(state.soundEnabled);
    setErrorNote('');
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    onSentencePracticed();

    if (!hasLiveApi) {
      setTimeout(() => {
        const res = buildOfflineReply(text);
        setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', ...res }]);
        setLoading(false);
        playGentleSuccess(state.soundEnabled);
      }, 420);
      return;
    }

    // Live OpenAI-compatible API call (user-configured)
    try {
      const endpoint = `${state.aiConfig.baseUrl.replace(/\/+$/, '')}/chat/completions`;
      const sysPrompt = `You are "${currentPersona.name}", a super warm, encouraging English speaking companion for a Chinese beginner who is shy about speaking.
Always respond in valid JSON ONLY with keys:
- "replyEn": your natural, warm, short English reply (1-2 simple sentences, A2/B1 friendly)
- "replyZh": natural Chinese translation of replyEn
- "polishedEn": a gentle, more idiomatic spoken English way to express what the user just said (short, easy to pronounce)
- "polishedZh": Chinese meaning of polishedEn
- "tip": one warm, concise Chinese tip explaining why polishedEn sounds natural (zero harsh criticism).`;

      const apiMessages = [
        { role: 'system', content: sysPrompt },
        ...nextMessages.slice(-8).map((m) => ({
          role: m.role,
          content: m.role === 'user' ? m.text : m.replyEn,
        })),
      ];

      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.aiConfig.apiKey}`,
        },
        body: JSON.stringify({
          model: state.aiConfig.model || 'gpt-4o-mini',
          messages: apiMessages,
          temperature: 0.7,
        }),
      });

      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const raw = data?.choices?.[0]?.message?.content || '';
      let parsed = null;
      try {
        const jsonMatch = raw.match(/\{[\s\S]*\}/);
        parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
      } catch {
        parsed = {
          replyEn: raw.trim() || "That's awesome! Tell me more.",
          replyZh: '',
          polishedEn: '',
          polishedZh: '',
          tip: '',
        };
      }
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', ...parsed }]);
      playGentleSuccess(state.soundEnabled);
    } catch (err) {
      setErrorNote(`连接自定义 AI 接口失败（${err.message}），已自动切换为本地温柔陪练回复～`);
      const res = buildOfflineReply(text);
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', ...res }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Header + AI API Entry */}
      <div className="hero-card" style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <h2 className="hero-title" style={{ fontSize: 18 }}>
              🤖 轻声自由聊（AI 预留入口）
            </h2>
            <p className="hero-desc" style={{ marginTop: 3 }}>
              {hasLiveApi
                ? `已接入实时 AI（${state.aiConfig.model}）· 自由聊什么都可以`
                : '当前为免配置温柔引导模式 · 随时可点右上角接入你自己的 AI 接口'}
            </p>
          </div>
          <button
            type="button"
            className={`btn-soft ${showConfig ? 'active' : ''}`}
            onClick={() => setShowConfig((v) => !v)}
          >
            <Settings2 size={15} /> {hasLiveApi ? '接口已连' : '接入 AI'}
          </button>
        </div>

        {/* Persona Switcher */}
        <div className="cat-scroll" style={{ marginTop: 12 }}>
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`cat-pill ${currentPersona.id === p.id ? 'active' : ''}`}
              onClick={() => handleSwitchPersona(p.id)}
            >
              {p.avatar} {p.name}
            </button>
          ))}
        </div>

        {/* Optional OpenAI-Compatible API Config Drawer */}
        {showConfig && (
          <div
            className="card"
            style={{ marginTop: 12, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <div style={{ fontSize: 13, fontWeight: 700 }}>
              🔌 接入任意 OpenAI 兼容接口（仅保存在你本机浏览器，不上传第三方）
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>
              支持 DeepSeek、OpenAI、Gemini OpenAI 网关或本机 Ollama/代理，留空即使用免配置离线陪练。
            </div>
            <input
              className="soft-input"
              placeholder="API Base URL（例如 https://api.deepseek.com/v1）"
              value={draftConfig.baseUrl}
              onChange={(e) => setDraftConfig({ ...draftConfig, baseUrl: e.target.value })}
            />
            <input
              className="soft-input"
              type="password"
              placeholder="API Key（sk-...）"
              value={draftConfig.apiKey}
              onChange={(e) => setDraftConfig({ ...draftConfig, apiKey: e.target.value })}
            />
            <input
              className="soft-input"
              placeholder="模型名（例如 deepseek-chat / gpt-4o-mini）"
              value={draftConfig.model}
              onChange={(e) => setDraftConfig({ ...draftConfig, model: e.target.value })}
            />
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  const cleared = { ...draftConfig, baseUrl: '', apiKey: '' };
                  setDraftConfig(cleared);
                  onUpdateAiConfig(cleared);
                  setShowConfig(false);
                }}
              >
                切回离线模式
              </button>
              <button type="button" className="btn-primary" onClick={handleSaveConfig}>
                <Check size={15} /> 保存接口配置
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Chat Messages */}
      <div className="chat-thread">
        {messages.map((m) =>
          m.role === 'user' ? (
            <div key={m.id} className="bubble-row me">
              <div className="avatar-circle">🌿</div>
              <div className="bubble-box" style={{ padding: '11px 14px' }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{m.text}</div>
              </div>
            </div>
          ) : (
            <div key={m.id} className="bubble-row">
              <div className="avatar-circle">{currentPersona.avatar}</div>
              <div className="bubble-box">
                <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--ink-main)' }}>
                  {m.replyEn}
                </div>
                {m.replyZh && (
                  <div style={{ fontSize: 13, color: 'var(--ink-sub)', marginTop: 4 }}>{m.replyZh}</div>
                )}
                <div className="action-bar" style={{ marginTop: 9 }}>
                  <button
                    type="button"
                    className="btn-soft"
                    style={{ padding: '5px 10px', fontSize: 12 }}
                    onClick={() => speakText(m.replyEn, { rate: 0.75, voiceName: state.voiceName })}
                  >
                    <Turtle size={13} /> 0.75x 听
                  </button>
                  <button
                    type="button"
                    className="btn-soft"
                    style={{ padding: '5px 10px', fontSize: 12 }}
                    onClick={() => speakText(m.replyEn, { rate: 1.0, voiceName: state.voiceName })}
                  >
                    <Volume2 size={13} /> 常速听
                  </button>
                </div>

                {/* Gentle Rephrasing Card */}
                {m.polishedEn && (
                  <div
                    style={{
                      marginTop: 11,
                      background: '#fcf6ee',
                      border: '1px dashed #e2c8b0',
                      borderRadius: 14,
                      padding: '10px 12px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: 'var(--accent-deep)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Sparkles size={13} /> 更地道的一句说法（顺手跟读一遍）
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 700, marginTop: 4 }}>{m.polishedEn}</div>
                    {m.polishedZh && (
                      <div style={{ fontSize: 12, color: 'var(--ink-sub)' }}>{m.polishedZh}</div>
                    )}
                    {m.tip && (
                      <div style={{ fontSize: 12, color: 'var(--ink-sub)', marginTop: 5 }}>💡 {m.tip}</div>
                    )}
                    <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn-soft"
                        style={{ padding: '4px 9px', fontSize: 12 }}
                        onClick={() =>
                          speakText(m.polishedEn, { rate: 0.75, voiceName: state.voiceName })
                        }
                      >
                        <Volume2 size={12} /> 听地道版
                      </button>
                      <button
                        type="button"
                        className="btn-soft"
                        style={{ padding: '4px 9px', fontSize: 12 }}
                        onClick={() =>
                          onAddToReview(
                            {
                              en: m.polishedEn,
                              zh: m.polishedZh || '',
                              orderTip: m.tip || '',
                            },
                            '自由聊里的地道表达 ✨'
                          )
                        }
                      >
                        <BookmarkPlus size={12} /> 收进小本本
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        )}
        {loading && (
          <div style={{ fontSize: 13, color: 'var(--ink-muted)', paddingLeft: 48 }}>
            {currentPersona.name} 正在认真回复你…
          </div>
        )}
      </div>

      {/* Quick Starter Chips */}
      <div className="cat-scroll">
        {QUICK_STARTERS.map((q) => (
          <button
            key={q}
            type="button"
            className="btn-soft"
            style={{ flexShrink: 0, fontSize: 12, padding: '6px 11px' }}
            onClick={() => handleSend(q)}
          >
            💬 {q}
          </button>
        ))}
      </div>

      {errorNote && <div className="gentle-notice">{errorNote}</div>}

      {/* Input Composer */}
      <div className="card" style={{ padding: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        {isSpeechRecognitionSupported() && (
          <button
            type="button"
            className={`btn-soft ${isListening ? 'active' : ''}`}
            style={{ padding: '10px 11px', flexShrink: 0 }}
            onClick={handleMicInput}
            title="语音输入"
          >
            {isListening ? <Square size={16} /> : <Mic size={16} />}
          </button>
        )}
        <input
          className="soft-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="随便发一句英文，或者中英混着聊都行…"
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
        />
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '10px 14px', flexShrink: 0 }}
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          aria-label="发送"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
