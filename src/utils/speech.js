// Speech synthesis (0.75x / 1.0x), private local audio recorder, and gentle speech recognition

const PREFERRED_VOICES = [
  'Microsoft Aria Online (Natural)',
  'Microsoft Jenny Online (Natural)',
  'Microsoft Ava Online (Natural)',
  'Microsoft Guy Online (Natural)',
  'Google US English',
  'Samantha',
  'Karen',
  'Daniel',
  'Zira',
  'Aria',
  'Jenny',
];

export function isSpeechSynthesisSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function getEnglishVoices() {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
  return enVoices.sort((a, b) => {
    const score = (v) => {
      const idx = PREFERRED_VOICES.findIndex((p) => v.name.includes(p));
      if (idx !== -1) return idx;
      if (v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('neural')) return 20;
      if (v.lang === 'en-US') return 30;
      if (v.lang === 'en-GB') return 35;
      return 50;
    };
    return score(a) - score(b);
  });
}

export function stopSpeaking() {
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakText(text, { rate = 0.75, voiceName = '', onStart, onEnd } = {}) {
  if (!isSpeechSynthesisSupported() || !text) {
    if (onEnd) onEnd();
    return;
  }
  stopSpeaking();
  const cleanText = text.replace(/\*\*/g, '').trim();
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = 'en-US';
  utter.rate = rate;
  utter.pitch = 1.0;

  const voices = getEnglishVoices();
  if (voiceName) {
    const exact = voices.find((v) => v.name === voiceName);
    if (exact) utter.voice = exact;
  } else if (voices.length > 0) {
    utter.voice = voices[0];
  }

  utter.onstart = () => {
    if (onStart) onStart();
  };
  utter.onend = () => {
    if (onEnd) onEnd();
  };
  utter.onerror = () => {
    if (onEnd) onEnd();
  };

  try {
    window.speechSynthesis.speak(utter);
  } catch {
    if (onEnd) onEnd();
  }
}

export function speakWord(word, { voiceName = '' } = {}) {
  speakText(word, { rate: 0.78, voiceName });
}

// ---------------- Private Local Recorder (Never Uploaded) ----------------

export function isRecorderSupported() {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'
  );
}

export function isSecureOriginForMic() {
  if (typeof window === 'undefined') return false;
  if (window.isSecureContext) return true;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

function pickSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return '';
}

export async function startPrivateRecording({ onLevel, onStop, onError } = {}) {
  if (!isRecorderSupported()) {
    if (onError) {
      onError(
        isSecureOriginForMic()
          ? '当前浏览器暂不支持麦克风录音，可以先用“听读 + 小声跟读”模式哦。'
          : '手机浏览器要求 HTTPS 安全链接才能开启麦克风；在电脑 localhost 或 HTTPS 网页下即可正常使用。'
      );
    }
    return null;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = pickSupportedMimeType();
    const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    const chunks = [];

    // Gentle live audio level visualizer
    let rafId = null;
    let audioCtx = null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx && onLevel) {
        audioCtx = new Ctx();
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i += 1) sum += data[i];
          const avg = sum / data.length / 128;
          onLevel(Math.min(1, avg));
          rafId = requestAnimationFrame(tick);
        };
        tick();
      }
    } catch {
      // Visualizer optional
    }

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (audioCtx) audioCtx.close().catch(() => {});
      stream.getTracks().forEach((t) => t.stop());
      if (onLevel) onLevel(0);
      const blob = new Blob(chunks, { type: mimeType || 'audio/webm' });
      const url = URL.createObjectURL(blob);
      if (onStop) onStop(url, blob);
    };

    recorder.start();
    return {
      stop: () => {
        if (recorder.state !== 'inactive') recorder.stop();
      },
    };
  } catch (err) {
    const msg =
      err && err.name === 'NotAllowedError'
        ? '麦克风权限未开启～你可以在浏览器地址栏旁边允许麦克风，或者继续安心用「只听/默读」模式。'
        : '暂时没连上麦克风，先用标准音跟读也可以，完全不影响练习～';
    if (onError) onError(msg);
    return null;
  }
}

// ---------------- Gentle Speech Recognition (Voice-to-Text) ----------------

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

const CONTRACTIONS = {
  "don't": 'do not',
  "doesn't": 'does not',
  "didn't": 'did not',
  "isn't": 'is not',
  "aren't": 'are not',
  "wasn't": 'was not',
  "can't": 'cannot',
  "couldn't": 'could not',
  "won't": 'will not',
  "wouldn't": 'would not',
  "i'm": 'i am',
  "i'd": 'i would',
  "i'll": 'i will',
  "i've": 'i have',
  "it's": 'it is',
  "that's": 'that is',
  "what's": 'what is',
  "there's": 'there is',
  "you're": 'you are',
  "we're": 'we are',
  "they're": 'they are',
  "let's": 'let us',
  "here's": 'here is',
  "haven't": 'have not',
};

function normalizeForMatch(str) {
  let clean = (str || '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ');
  for (const [k, v] of Object.entries(CONTRACTIONS)) {
    clean = clean.replace(new RegExp(`\\b${k}\\b`, 'g'), v);
  }
  return clean.split(/\s+/).filter(Boolean);
}

export function compareSpokenGently(targetSentence, spokenTranscript) {
  const targetTokens = (targetSentence || '')
    .split(/\s+/)
    .map((raw) => raw.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, ''))
    .filter(Boolean);

  const spokenWords = new Set(normalizeForMatch(spokenTranscript));
  const wordStates = targetTokens.map((raw) => {
    const expanded = normalizeForMatch(raw);
    const matched = expanded.length > 0 && expanded.every((w) => spokenWords.has(w));
    return { word: raw, matched };
  });

  const matchedCount = wordStates.filter((w) => w.matched).length;
  const total = wordStates.length || 1;
  const ratio = matchedCount / total;
  const trickyWords = wordStates.filter((w) => !w.matched).map((w) => w.word);

  let feedback = '';
  if (ratio >= 0.85) {
    feedback = '太棒啦！清晰又自然，屏幕一眼就听懂你说的话了 ✨';
  } else if (ratio >= 0.55) {
    feedback = '很不错哦！核心意思已经完全说出来了，浅色的词可以点一下再听听看～';
  } else if (spokenTranscript.trim().length > 0) {
    feedback = '勇敢开口就已经赢了一大半！可以点浅色的词慢速听一遍，再轻轻试一次 ☕';
  } else {
    feedback = '刚刚声音有点轻，没关系～靠近一点再试一次，或者直接跳过继续聊！';
  }

  return {
    wordStates,
    matchedCount,
    total,
    ratio,
    trickyWords,
    feedback,
  };
}

export function startGentleRecognition({ onInterim, onResult, onEnd, onError } = {}) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (onError) {
      onError('当前浏览器暂不支持实时语音转文字（推荐使用 Chrome / Edge / iOS Safari），你可以先用上面的“本地录音回放”对比发音～');
    }
    return null;
  }

  const recognition = new SR();
  recognition.lang = 'en-US';
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  let finalTranscript = '';

  recognition.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const piece = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += `${piece} `;
      } else {
        interim += piece;
      }
    }
    if (onInterim) onInterim((finalTranscript + interim).trim());
    if (finalTranscript.trim() && onResult) {
      onResult(finalTranscript.trim());
    }
  };

  recognition.onerror = (e) => {
    let msg = '语音识别暂时没有收到声音，再轻点试一次就好～';
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
      msg = '请允许麦克风权限后再试，或者先用「小声跟读」模式完全不打扰～';
    } else if (e.error === 'network') {
      msg = '实时语音识别需要顺畅的网络连接，现在可以先用「本地录音回放」，完全离线也能对比发音！';
    } else if (e.error === 'no-speech') {
      msg = '刚刚没听到声音呢，靠近麦克风轻轻说一句试试 ☕';
    }
    if (onError) onError(msg);
  };

  recognition.onend = () => {
    if (onEnd) onEnd(finalTranscript.trim());
  };

  try {
    recognition.start();
    return {
      stop: () => {
        try {
          recognition.stop();
        } catch {
          // ignore
        }
      },
    };
  } catch {
    if (onError) onError('语音识别启动失败，可以刷新页面或改用本地录音回放。');
    return null;
  }
}
