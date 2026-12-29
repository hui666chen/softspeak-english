// SoftSpeak v3.0 — Junior-High Simple Words (A1/A2), Ultra-Short 2-7 Word Fluent Spoken English!
// Gradual path: Super-short openers -> Everyday Chat -> Daily Life -> Light Work -> Foreign Trade Basics

export const CATEGORIES = [
  { id: 'all', label: '全部场景', emoji: '🌿' },
  { id: 'short', label: '开口破冰', emoji: '✨' },
  { id: 'daily', label: '日常闲聊', emoji: '☕' },
  { id: 'life', label: '生活实用', emoji: '🥐' },
  { id: 'work', label: '轻松社交', emoji: '📚' },
  { id: 'trade', label: '外贸入门', emoji: '🌍' },
];

export const SCENARIOS = [
  // ==================== 第 1 章：超短破冰金句（2~4 个简单词！） ====================
  {
    id: 'short-react',
    category: 'short',
    type: 'phrases',
    emoji: '✨',
    title: '万能接话 5 句',
    subtitle: '2~3 个初中词，聊什么都能顺口接住',
    duration: '1 分钟',
    level: '超短秒会',
    phrases: [
      {
        context: '朋友提议“今晚吃面吧”，你觉得不错：',
        en: 'Sounds good!',
        zh: '听起来不错！',
        rhythm: '**SOUNDS** **GOOD**!',
        orderTip: '只有 2 个简单词！比光说 OK 自然十倍。',
        blocks: [
          { en: 'Sounds', zh: '听起来', role: 'action' },
          { en: 'good!', zh: '不错！', role: 'what' },
        ],
      },
      {
        context: '别人请你帮个小忙，你爽快答应：',
        en: 'No problem!',
        zh: '没问题！',
        rhythm: '**NO** **PROB**-lem!',
        orderTip: '日常和外贸每天都能说十遍的万能短句。',
        blocks: [
          { en: 'No', zh: '没有', role: 'extra' },
          { en: 'problem!', zh: '问题！', role: 'what' },
        ],
      },
      {
        context: '朋友说“我好累啊”，你很有同感：',
        en: 'Me too!',
        zh: '我也是！',
        rhythm: '**ME** **TOO**!',
        orderTip: '最省力、最不会错的 2 词共鸣表达！',
        blocks: [
          { en: 'Me', zh: '我', role: 'who' },
          { en: 'too!', zh: '也是！', role: 'extra' },
        ],
      },
      {
        context: '听懂别人刚说的话了：',
        en: 'Got it!',
        zh: '明白了！/ 收到！',
        rhythm: '**GOT** it!',
        orderTip: '比 I understand 更短更顺口，听完指令立刻用。',
        blocks: [
          { en: 'Got', zh: '收到/懂了', role: 'action' },
          { en: 'it!', zh: '这个！', role: 'what' },
        ],
      },
      {
        context: '别人说谢谢，你礼貌温和回应：',
        en: 'Anytime!',
        zh: '不客气！/ 随时找我！',
        rhythm: '**AN**-y-time!',
        orderTip: '一个词代替 You are welcome，显得热情又轻松。',
        blocks: [
          { en: 'Any', zh: '任何', role: 'extra' },
          { en: 'time!', zh: '时候（别客气）！', role: 'time' },
        ],
      },
    ],
  },

  {
    id: 'short-mood',
    category: 'short',
    type: 'phrases',
    emoji: '🫧',
    title: '简单说心情 5 句',
    subtitle: '累了、饿了、不着急，3~4 个词立刻说出口',
    duration: '1 分钟',
    level: '超短秒会',
    phrases: [
      {
        context: '忙了一天，想说“我有点累了”：',
        en: "I'm a bit tired.",
        zh: '我有点累了。',
        rhythm: "I'm a **BIT** **TIRED**.",
        orderTip: '「a bit」= 一点点，放在累（tired）前面，语气很柔和。',
        blocks: [
          { en: "I'm", zh: '我', role: 'who' },
          { en: 'a bit', zh: '有一点', role: 'extra' },
          { en: 'tired.', zh: '累了。', role: 'what' },
        ],
      },
      {
        context: '想歇一会儿：',
        en: 'I need a break.',
        zh: '我需要歇会儿。',
        rhythm: 'I **NEED** a **BREAK**.',
        orderTip: 'I need + 需要的东西，4 个简单词搞定！',
        blocks: [
          { en: 'I need', zh: '我需要', role: 'action' },
          { en: 'a break.', zh: '休息一下。', role: 'what' },
        ],
      },
      {
        context: '别人怕让你等，你安慰对方“慢慢来别急”：',
        en: 'Take your time.',
        zh: '慢慢来，不着急。',
        rhythm: '**TAKE** your **TIME**.',
        orderTip: '3 个初中词连在一起就是“不急，慢慢来”，客户最爱听！',
        blocks: [
          { en: 'Take', zh: '慢慢用', role: 'action' },
          { en: 'your time.', zh: '你的时间。', role: 'what' },
        ],
      },
      {
        context: '别人问“还要再加点吗”，你已经够了：',
        en: "I'm good, thanks.",
        zh: '我够了，谢谢。',
        rhythm: "I'm **GOOD**, **THANKS**.",
        orderTip: '在拒绝加菜/加水时，说 I\'m good 就等于“不用啦我够了”。',
        blocks: [
          { en: "I'm good,", zh: '我够了，', role: 'who' },
          { en: 'thanks.', zh: '谢谢。', role: 'extra' },
        ],
      },
      {
        context: '今天心情特别好：',
        en: 'I feel great!',
        zh: '我感觉超棒！',
        rhythm: 'I **FEEL** **GREAT**!',
        orderTip: 'I feel + 感觉形容词，简单又有活力！',
        blocks: [
          { en: 'I feel', zh: '我感觉', role: 'action' },
          { en: 'great!', zh: '很棒！', role: 'what' },
        ],
      },
    ],
  },

  {
    id: 'short-rescue',
    category: 'short',
    type: 'phrases',
    emoji: '🛟',
    title: '开口救场 5 句',
    subtitle: '没听清、想一下、请慢点说，社恐护身符',
    duration: '1 分钟',
    level: '超短秒会',
    phrases: [
      {
        context: '需要对方稍等两秒：',
        en: 'Wait a second.',
        zh: '稍微等一下。',
        rhythm: '**WAIT** a **SEC**-ond.',
        orderTip: '只有 3 个初中词！随时帮你争取反应时间。',
        blocks: [
          { en: 'Wait', zh: '等一下', role: 'action' },
          { en: 'a second.', zh: '一秒钟。', role: 'time' },
        ],
      },
      {
        context: '一时想不起词，缓冲两秒：',
        en: 'Let me think.',
        zh: '让我想一下。',
        rhythm: '**LET** me **THINK**.',
        orderTip: '卡壳别慌，说这 3 个词自然又大方！',
        blocks: [
          { en: 'Let me', zh: '让我', role: 'action' },
          { en: 'think.', zh: '想一想。', role: 'what' },
        ],
      },
      {
        context: '请对方核对或自己先查一下：',
        en: 'Let me check.',
        zh: '让我查一下。',
        rhythm: '**LET** me **CHECK**.',
        orderTip: '把 think 换成 check，工作和外贸天天用得上！',
        blocks: [
          { en: 'Let me', zh: '让我', role: 'action' },
          { en: 'check.', zh: '查一下。', role: 'what' },
        ],
      },
      {
        context: '没听清，请对方再说一遍：',
        en: 'Say that again?',
        zh: '能再说一遍吗？',
        rhythm: '**SAY** that a-**GAIN**?',
        orderTip: '3 个简单词，句尾语调轻轻上扬就很有礼貌。',
        blocks: [
          { en: 'Say that', zh: '说那句', role: 'action' },
          { en: 'again?', zh: '再一次？', role: 'extra' },
        ],
      },
      {
        context: '对方说太快了，请他慢一点：',
        en: 'Please speak slowly.',
        zh: '请说慢一点。',
        rhythm: '**PLEASE** **SPEAK** **SLOW**-ly.',
        orderTip: '3 个初中词，直接大方说出来，老外一定会放慢语速！',
        blocks: [
          { en: 'Please', zh: '请', role: 'extra' },
          { en: 'speak', zh: '说', role: 'action' },
          { en: 'slowly.', zh: '慢一点。', role: 'extra' },
        ],
      },
    ],
  },

  // ==================== 第 2 章：轻松日常闲聊（4~6 词简单句） ====================
  {
    id: 'daily-unwind',
    category: 'daily',
    type: 'dialogue',
    emoji: '🛋️',
    title: '忙完喘口气',
    subtitle: '下班/放学和朋友简单聊聊累不累、怎么放松',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Mia', role: '好朋友', avatar: '🧸' },
    turns: [
      {
        partnerLine: {
          en: 'Hey! How are you today?',
          zh: '嗨！你今天怎么样？',
          rhythm: '**HEY**! **HOW** are you to-**DAY**?',
          orderTip: '最经典的日常打招呼，轻松开口第一步！',
          blocks: [
            { en: 'Hey!', zh: '嗨！', role: 'extra' },
            { en: 'How are you', zh: '你怎么样', role: 'action' },
            { en: 'today?', zh: '今天？', role: 'time' },
          ],
        },
        options: [
          {
            en: "I'm a bit tired today.",
            zh: '我今天有点累。',
            rhythm: "I'm a **BIT** **TIRED** to-**DAY**.",
            orderTip: '英文习惯把时间「today」放在最后。',
            blocks: [
              { en: "I'm a bit tired", zh: '我有点累', role: 'who' },
              { en: 'today.', zh: '今天。', role: 'time' },
            ],
          },
          {
            en: "I'm good! How about you?",
            zh: '我挺好的！你呢？',
            rhythm: "I'm **GOOD**! How a-**BOUT** **YOU**?",
            orderTip: '答完马上反问「How about you?」，聊天立刻顺下去。',
            blocks: [
              { en: "I'm good!", zh: '我挺好的！', role: 'who' },
              { en: 'How about you?', zh: '你怎么样？', role: 'action' },
            ],
          },
          {
            en: "I don't know what to do.",
            zh: '我不知道该做什么。',
            rhythm: "I don't **KNOW** what to **DO**.",
            orderTip: '记住「don\'t know + what to do」，不用倒装超省力！',
            blocks: [
              { en: "I don't know", zh: '我不知道', role: 'action' },
              { en: 'what to do.', zh: '做什么。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Do you want to read a book?',
          zh: '你想看会儿书吗？',
          rhythm: 'Do you **WANT** to **READ** a **BOOK**?',
          orderTip: '「Do you want to + 动词」= 你想做……吗？超实用！',
          blocks: [
            { en: 'Do you want', zh: '你想要', role: 'action' },
            { en: 'to read a book?', zh: '看书吗？', role: 'what' },
          ],
        },
        options: [
          {
            en: "The light isn't working.",
            zh: '灯坏了不亮了。',
            rhythm: "The **LIGHT** isn't **WORK**-ing.",
            orderTip: '东西坏了直接说「isn\'t working」，4 个词搞定！',
            blocks: [
              { en: 'The light', zh: '这盏灯', role: 'who' },
              { en: "isn't working.", zh: '不亮了/坏了。', role: 'action' },
            ],
          },
          {
            en: 'I just want to rest.',
            zh: '我就想休息一下。',
            rhythm: 'I just **WANT** to **REST**.',
            orderTip: '「I just want to + 动词」= 我只想……，百搭句型！',
            blocks: [
              { en: 'I just want', zh: '我只想', role: 'action' },
              { en: 'to rest.', zh: '休息一下。', role: 'what' },
            ],
          },
          {
            en: 'I will listen to music.',
            zh: '我听会儿音乐吧。',
            rhythm: 'I will **LIS**-ten to **MU**-sic.',
            orderTip: '注意 listen 的 t 不发音，读作 lis-en。',
            blocks: [
              { en: 'I will', zh: '我会', role: 'who' },
              { en: 'listen to music.', zh: '听音乐。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Good idea! Take a nice break.',
          zh: '好主意！好好歇一歇吧。',
          rhythm: '**GOOD** i-**DE**-a! **TAKE** a **NICE** **BREAK**.',
          orderTip: '夸别人想法好，直接说「Good idea!」。',
          blocks: [
            { en: 'Good idea!', zh: '好主意！', role: 'extra' },
            { en: 'Take a nice break.', zh: '好好休息一下。', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Yes, I need a break.',
            zh: '是呀，我需要歇会儿。',
            rhythm: '**YES**, I **NEED** a **BREAK**.',
            orderTip: '把刚学过的「I need a break」顺手用出来！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'I need', zh: '我需要', role: 'action' },
              { en: 'a break.', zh: '休息一下。', role: 'what' },
            ],
          },
          {
            en: 'Thanks! I feel better now.',
            zh: '谢谢！我现在好多了。',
            rhythm: '**THANKS**! I **FEEL** **BET**-ter **NOW**.',
            orderTip: '「feel better」= 感觉好多了，时间词 now 放句尾。',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'I feel better', zh: '我感觉好多了', role: 'action' },
              { en: 'now.', zh: '现在。', role: 'time' },
            ],
          },
          {
            en: 'Maybe I will take a walk.',
            zh: '也许我去散散步。',
            rhythm: '**MAY**-be I will **TAKE** a **WALK**.',
            orderTip: '散步叫「take a walk」，注意 walk 的 l 不发音。',
            blocks: [
              { en: 'Maybe', zh: '也许', role: 'extra' },
              { en: 'I will', zh: '我会', role: 'who' },
              { en: 'take a walk.', zh: '去散步。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Have a good night! Talk soon.',
          zh: '晚安！回头聊呀。',
          rhythm: 'Have a **GOOD** **NIGHT**! **TALK** **SOON**.',
          orderTip: '「Talk soon」= 很快再聊，温暖又简短。',
          blocks: [
            { en: 'Have a good night!', zh: '晚安！', role: 'action' },
            { en: 'Talk soon.', zh: '回头聊。', role: 'time' },
          ],
        },
        options: [
          {
            en: 'You too! Good night.',
            zh: '你也是！晚安。',
            rhythm: '**YOU** **TOO**! **GOOD** **NIGHT**.',
            orderTip: '别人祝你好，直接回「You too!」最省力。',
            blocks: [
              { en: 'You too!', zh: '你也是！', role: 'extra' },
              { en: 'Good night.', zh: '晚安。', role: 'action' },
            ],
          },
          {
            en: 'Thanks! See you tomorrow.',
            zh: '谢谢！明天见。',
            rhythm: '**THANKS**! **SEE** you to-**MOR**-row.',
            orderTip: '「See you + 时间」告别永远万能！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'See you tomorrow.', zh: '明天见。', role: 'time' },
            ],
          },
          {
            en: 'Okay, talk to you later!',
            zh: '好的，回头再聊！',
            rhythm: 'O-**KAY**, **TALK** to you **LA**-ter!',
            orderTip: '「talk to you later」= 待会儿/回头聊。',
            blocks: [
              { en: 'Okay,', zh: '好的，', role: 'extra' },
              { en: 'talk to you later!', zh: '回头跟你聊！', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'daily-food',
    category: 'daily',
    type: 'dialogue',
    emoji: '🍜',
    title: '晚饭吃什么',
    subtitle: '说饿了、选面条还是火锅、要不要吃辣',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Sam', role: '饭搭子', avatar: '🥟' },
    turns: [
      {
        partnerLine: {
          en: "I'm hungry! What should we eat?",
          zh: '我饿了！咱们吃点啥？',
          rhythm: "I'm **HUN**-gry! **WHAT** should we **EAT**?",
          orderTip: '问吃什么最简单的一句：「What should we eat?」。',
          blocks: [
            { en: "I'm hungry!", zh: '我饿了！', role: 'who' },
            { en: 'What should we eat?', zh: '咱们该吃什么？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Let us eat noodles!',
            zh: '咱们吃面条吧！',
            rhythm: 'Let us **EAT** **NOO**-dles!',
            orderTip: '提议一起干嘛：用「Let us / Let\'s + 动词」超顺口！',
            blocks: [
              { en: 'Let us', zh: '咱们', role: 'who' },
              { en: 'eat', zh: '吃', role: 'action' },
              { en: 'noodles!', zh: '面条吧！', role: 'what' },
            ],
          },
          {
            en: 'I want something warm.',
            zh: '我想吃点热乎的。',
            rhythm: 'I **WANT** **SOME**-thing **WARM**.',
            orderTip: '形容词放 something 后面：something warm（热的东西）。',
            blocks: [
              { en: 'I want', zh: '我想要', role: 'action' },
              { en: 'something warm.', zh: '热乎的东西。', role: 'what' },
            ],
          },
          {
            en: 'Anything is fine with me.',
            zh: '我吃什么都行。',
            rhythm: '**AN**-y-thing is **FINE** with **ME**.',
            orderTip: '「Anything is fine」= 啥都行，不挑食必会！',
            blocks: [
              { en: 'Anything', zh: '任何吃的', role: 'who' },
              { en: 'is fine', zh: '都可以', role: 'action' },
              { en: 'with me.', zh: '对我来说。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Eat out or order food?',
          zh: '出去吃，还是点外卖？',
          rhythm: '**EAT** **OUT** or **OR**-der **FOOD**?',
          orderTip: '「eat out」= 出去吃；「order food」= 点外卖/点餐。',
          blocks: [
            { en: 'Eat out', zh: '出去吃', role: 'action' },
            { en: 'or order food?', zh: '还是点外卖？', role: 'action' },
          ],
        },
        options: [
          {
            en: "Let's order food tonight.",
            zh: '今晚咱们点外卖吧。',
            rhythm: "Let's **OR**-der **FOOD** to-**NIGHT**.",
            orderTip: '直接借用对方刚说的 order food，零负担！',
            blocks: [
              { en: "Let's", zh: '咱们', role: 'who' },
              { en: 'order food', zh: '点外卖', role: 'action' },
              { en: 'tonight.', zh: '今晚。', role: 'time' },
            ],
          },
          {
            en: "Let's go out to eat.",
            zh: '咱们出去吃吧。',
            rhythm: "Let's **GO** **OUT** to **EAT**.",
            orderTip: '全部都是超简单的初中单音节词！',
            blocks: [
              { en: "Let's go out", zh: '咱们出去', role: 'action' },
              { en: 'to eat.', zh: '吃饭吧。', role: 'what' },
            ],
          },
          {
            en: 'You pick! Both are fine.',
            zh: '你来选！两个都行。',
            rhythm: '**YOU** **PICK**! **BOTH** are **FINE**.',
            orderTip: '「You pick」= 你来挑，两个词超利落！',
            blocks: [
              { en: 'You pick!', zh: '你来选！', role: 'action' },
              { en: 'Both are fine.', zh: '两个都行。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Do you like spicy food?',
          zh: '你喜欢吃辣吗？',
          rhythm: 'Do you **LIKE** **SPI**-cy **FOOD**?',
          orderTip: '「spicy」= 辣的，吃饭和请客户吃饭都必用！',
          blocks: [
            { en: 'Do you like', zh: '你喜欢', role: 'action' },
            { en: 'spicy food?', zh: '辣的食物吗？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Not too spicy, please.',
            zh: '别太辣就好。',
            rhythm: 'Not too **SPI**-cy, **PLEASE**.',
            orderTip: '点菜保命 4 词：Not too spicy, please.',
            blocks: [
              { en: 'Not too', zh: '不要太', role: 'extra' },
              { en: 'spicy,', zh: '辣，', role: 'what' },
              { en: 'please.', zh: '麻烦了。', role: 'extra' },
            ],
          },
          {
            en: 'Yes, I love spicy food!',
            zh: '喜欢，我超爱吃辣！',
            rhythm: '**YES**, I **LOVE** **SPI**-cy **FOOD**!',
            orderTip: '把 like 换成 love，语气立马更热情。',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'I love', zh: '我超爱', role: 'action' },
              { en: 'spicy food!', zh: '辣的食物！', role: 'what' },
            ],
          },
          {
            en: 'No spicy food for me.',
            zh: '我不吃辣。',
            rhythm: '**NO** **SPI**-cy **FOOD** for **ME**.',
            orderTip: '「No + 某物 + for me」= 我不要……，礼貌又清楚！',
            blocks: [
              { en: 'No spicy food', zh: '不要辣的食物', role: 'what' },
              { en: 'for me.', zh: '给我（我不吃）。', role: 'who' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Okay! Food comes in twenty minutes.',
          zh: '好嘞！外卖二十分钟送到。',
          rhythm: 'O-**KAY**! **FOOD** **COMES** in **TWEN**-ty **MIN**-utes.',
          orderTip: '「in + 时间」表示“过多久之后”。',
          blocks: [
            { en: 'Okay! Food comes', zh: '好！饭会来', role: 'action' },
            { en: 'in twenty minutes.', zh: '在二十分钟后。', role: 'time' },
          ],
        },
        options: [
          {
            en: "Great! I can't wait.",
            zh: '太好了！等不及啦。',
            rhythm: "**GREAT**! I **CAN'T** **WAIT**.",
            orderTip: '「I can\'t wait」= 我等不及了，超有期待感！',
            blocks: [
              { en: 'Great!', zh: '太好了！', role: 'extra' },
              { en: "I can't wait.", zh: '我等不及了。', role: 'action' },
            ],
          },
          {
            en: 'Thanks! Let me pay half.',
            zh: '谢谢！我付一半吧。',
            rhythm: '**THANKS**! Let me **PAY** **HALF**.',
            orderTip: 'AA 制用最简单的初中词说就是「Let me pay half」！（注意 half 的 l 不发音）',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'Let me pay', zh: '让我来付', role: 'action' },
              { en: 'half.', zh: '一半。', role: 'what' },
            ],
          },
          {
            en: "I'll get some drinks.",
            zh: '我去拿点喝的。',
            rhythm: "I'll **GET** some **DRINKS**.",
            orderTip: '「get」在口语里万能，可以表示买、拿、取！',
            blocks: [
              { en: "I'll get", zh: '我去拿', role: 'action' },
              { en: 'some drinks.', zh: '一些饮料。', role: 'what' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'daily-weekend',
    category: 'daily',
    type: 'dialogue',
    emoji: '🌤️',
    title: '周末怎么过',
    subtitle: '聊睡懒觉、宅家看剧、祝周末愉快',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Lily', role: '好朋友', avatar: '🌻' },
    turns: [
      {
        partnerLine: {
          en: 'Any plans for the weekend?',
          zh: '周末有什么打算吗？',
          rhythm: '**AN**-y **PLANS** for the **WEEK**-end?',
          orderTip: '5 个简单词就能自然问周末安排！',
          blocks: [
            { en: 'Any plans', zh: '有什么计划', role: 'what' },
            { en: 'for the weekend?', zh: '这个周末？', role: 'time' },
          ],
        },
        options: [
          {
            en: 'I want to sleep in.',
            zh: '我想睡个懒觉。',
            rhythm: 'I **WANT** to **SLEEP** **IN**.',
            orderTip: '「sleep in」= 睡懒觉，2 个初中词组合超地道！',
            blocks: [
              { en: 'I want', zh: '我想要', role: 'action' },
              { en: 'to sleep in.', zh: '睡懒觉。', role: 'what' },
            ],
          },
          {
            en: 'I will stay home.',
            zh: '我会待在家里。',
            rhythm: 'I will **STAY** **HOME**.',
            orderTip: '「stay home」= 宅在家，4 个词直接出口！',
            blocks: [
              { en: 'I will', zh: '我会', role: 'who' },
              { en: 'stay home.', zh: '待在家里。', role: 'action' },
            ],
          },
          {
            en: 'No plans yet.',
            zh: '还没什么计划。',
            rhythm: '**NO** **PLANS** **YET**.',
            orderTip: '只有 3 个词！yet 放最后表示“暂时还没有”。',
            blocks: [
              { en: 'No plans', zh: '没有计划', role: 'what' },
              { en: 'yet.', zh: '还（暂时）。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Do you watch any good shows?',
          zh: '你最近有看什么好剧吗？',
          rhythm: 'Do you **WATCH** an-y **GOOD** **SHOWS**?',
          orderTip: '「shows」就是剧集/节目，简单好念！',
          blocks: [
            { en: 'Do you watch', zh: '你看……吗', role: 'action' },
            { en: 'any good shows?', zh: '什么好看的剧？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Not yet. Any good ones?',
            zh: '还没呢，有什么好看的吗？',
            rhythm: 'Not **YET**. **AN**-y **GOOD** ones?',
            orderTip: '用「ones」代替刚说过的 shows，不用重复！',
            blocks: [
              { en: 'Not yet.', zh: '还没有。', role: 'extra' },
              { en: 'Any good ones?', zh: '有好看的吗？', role: 'what' },
            ],
          },
          {
            en: 'I like funny shows.',
            zh: '我喜欢好笑的剧。',
            rhythm: 'I **LIKE** **FUN**-ny **SHOWS**.',
            orderTip: '4 个初中词就能清晰表达喜好！',
            blocks: [
              { en: 'I like', zh: '我喜欢', role: 'action' },
              { en: 'funny shows.', zh: '搞笑的剧。', role: 'what' },
            ],
          },
          {
            en: 'I just watch short videos.',
            zh: '我就刷刷短视频。',
            rhythm: 'I just **WATCH** **SHORT** **VID**-e-os.',
            orderTip: '「short videos」= 短视频，真实生活每天都在说！',
            blocks: [
              { en: 'I just watch', zh: '我就看看', role: 'action' },
              { en: 'short videos.', zh: '短视频。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "I'll send you a funny show!",
          zh: '我发你一部超好笑的剧！',
          rhythm: "I'll **SEND** you a **FUN**-ny **SHOW**!",
          orderTip: '「send you + 东西」= 发给你……，以后发外贸资料也用这个句型！',
          blocks: [
            { en: "I'll send you", zh: '我发给你', role: 'action' },
            { en: 'a funny show!', zh: '一部搞笑剧！', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Yes, please! Thank you.',
            zh: '好呀麻烦啦！谢谢你。',
            rhythm: '**YES**, **PLEASE**! **THANK** you.',
            orderTip: '「Yes, please!」是既热情又礼貌的“好呀太需要了”。',
            blocks: [
              { en: 'Yes, please!', zh: '好呀麻烦啦！', role: 'extra' },
              { en: 'Thank you.', zh: '谢谢你。', role: 'action' },
            ],
          },
          {
            en: "I'll watch it tonight!",
            zh: '我今晚就看！',
            rhythm: "I'll **WATCH** it to-**NIGHT**!",
            orderTip: '4 个简单词，把时间 tonight 放最后。',
            blocks: [
              { en: "I'll watch it", zh: '我会看它', role: 'action' },
              { en: 'tonight!', zh: '今晚！', role: 'time' },
            ],
          },
          {
            en: 'Sounds fun! Thanks.',
            zh: '听起来好玩！谢谢。',
            rhythm: '**SOUNDS** **FUN**! **THANKS**.',
            orderTip: '「Sounds + 形容词」：Sounds good / Sounds fun / Sounds great，一通百通！',
            blocks: [
              { en: 'Sounds fun!', zh: '听起来有趣！', role: 'action' },
              { en: 'Thanks.', zh: '谢谢。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Have a nice weekend!',
          zh: '祝你周末愉快！',
          rhythm: 'Have a **NICE** **WEEK**-end!',
          orderTip: '最常用的周末祝福！',
          blocks: [
            { en: 'Have a', zh: '祝你有个', role: 'action' },
            { en: 'nice weekend!', zh: '愉快的周末！', role: 'time' },
          ],
        },
        options: [
          {
            en: 'You too! Rest well.',
            zh: '你也是！好好休息。',
            rhythm: '**YOU** **TOO**! **REST** **WELL**.',
            orderTip: '「Rest well」= 好好休息，暖心又好记！',
            blocks: [
              { en: 'You too!', zh: '你也是！', role: 'extra' },
              { en: 'Rest well.', zh: '好好休息。', role: 'action' },
            ],
          },
          {
            en: 'Thanks! See you next week.',
            zh: '谢谢！下周见。',
            rhythm: '**THANKS**! **SEE** you **NEXT** **WEEK**.',
            orderTip: '「See you next week」= 下周见，工作日常全通用！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'See you', zh: '再见', role: 'action' },
              { en: 'next week.', zh: '下周。', role: 'time' },
            ],
          },
          {
            en: 'Have a great weekend too!',
            zh: '也祝你周末超开心！',
            rhythm: 'Have a **GREAT** **WEEK**-end **TOO**!',
            orderTip: '句尾加一个 too，礼貌回祝对方！',
            blocks: [
              { en: 'Have a great weekend', zh: '祝你周末愉快', role: 'action' },
              { en: 'too!', zh: '也！', role: 'extra' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 第 3 章：生活实用对话（4~6 词） ====================
  {
    id: 'life-cafe',
    category: 'life',
    type: 'dialogue',
    emoji: '☕',
    title: '咖啡馆点单',
    subtitle: '点拿铁、要少冰少糖、带走和刷卡，全用简单词',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Leo', role: '咖啡店员', avatar: '🧑‍🍳' },
    turns: [
      {
        partnerLine: {
          en: 'Hi! What would you like?',
          zh: '你好！你想点点什么？',
          rhythm: '**HI**! **WHAT** would you **LIKE**?',
          orderTip: '店员最爱问的一句，听到直接报饮料名就行！',
          blocks: [
            { en: 'Hi!', zh: '你好！', role: 'extra' },
            { en: 'What would you like?', zh: '你想要什么？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'An iced latte, please.',
            zh: '一杯冰拿铁，谢谢。',
            rhythm: 'An **ICED** **LAT**-te, **PLEASE**.',
            orderTip: '点单完全不用说长句！「饮品名 + please」最地道！',
            blocks: [
              { en: 'An iced latte,', zh: '一杯冰拿铁，', role: 'what' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'A hot coffee, please.',
            zh: '一杯热咖啡，谢谢。',
            rhythm: 'A **HOT** **COF**-fee, **PLEASE**.',
            orderTip: '4 个词直接点完，自信又清楚！',
            blocks: [
              { en: 'A hot coffee,', zh: '一杯热咖啡，', role: 'what' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'Warm milk tea, please.',
            zh: '一杯温奶茶，谢谢。',
            rhythm: '**WARM** **MILK** **TEA**, **PLEASE**.',
            orderTip: '冰的 iced / 热的 hot / 温的 warm，3 个词走遍饮品店！',
            blocks: [
              { en: 'Warm milk tea,', zh: '温奶茶，', role: 'what' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Small, medium, or large?',
          zh: '小杯、中杯，还是大杯？',
          rhythm: '**SMALL**, **ME**-di-um, or **LARGE**?',
          orderTip: '记住杯型和衣服尺码通用这 3 个词：Small / Medium / Large！',
          blocks: [
            { en: 'Small, medium,', zh: '小杯、中杯，', role: 'what' },
            { en: 'or large?', zh: '还是大杯？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Medium, with less ice.',
            zh: '中杯，少冰。',
            rhythm: '**ME**-di-um, with **LESS** **ICE**.',
            orderTip: '「less ice」= 少冰，「less sugar」= 少糖！',
            blocks: [
              { en: 'Medium,', zh: '中杯，', role: 'what' },
              { en: 'with less ice.', zh: '加少冰。', role: 'extra' },
            ],
          },
          {
            en: 'Small, no sugar, please.',
            zh: '小杯，不要糖，谢谢。',
            rhythm: '**SMALL**, **NO** **SU**-gar, **PLEASE**.',
            orderTip: '不要什么就说「no + 东西」，4 个词零压力！',
            blocks: [
              { en: 'Small,', zh: '小杯，', role: 'what' },
              { en: 'no sugar,', zh: '不要糖，', role: 'extra' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'Large, less sugar, please.',
            zh: '大杯，少糖，谢谢。',
            rhythm: '**LARGE**, **LESS** **SU**-gar, **PLEASE**.',
            orderTip: '注意 sugar 开头 s 发“嘘”，读 shoo-ger！',
            blocks: [
              { en: 'Large,', zh: '大杯，', role: 'what' },
              { en: 'less sugar,', zh: '少糖，', role: 'extra' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'For here or to go?',
          zh: '在这里喝，还是带走？',
          rhythm: 'For **HERE** or to **GO**?',
          orderTip: '点餐 100% 会听到的 5 个词：For here（堂食）/ To go（带走）。',
          blocks: [
            { en: 'For here', zh: '堂食', role: 'what' },
            { en: 'or to go?', zh: '还是带走？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'To go, please.',
            zh: '打包带走，谢谢。',
            rhythm: 'To **GO**, **PLEASE**.',
            orderTip: '3 个词干净利落！',
            blocks: [
              { en: 'To go,', zh: '带走，', role: 'what' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'For here, please.',
            zh: '在这里喝，谢谢。',
            rhythm: 'For **HERE**, **PLEASE**.',
            orderTip: '3 个词直接拿下堂食！',
            blocks: [
              { en: 'For here,', zh: '在这里喝，', role: 'what' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'To go. That is all.',
            zh: '带走，就这些啦。',
            rhythm: 'To **GO**. **THAT** is **ALL**.',
            orderTip: '「That is all」= 就这些，告诉店员可以买单了。',
            blocks: [
              { en: 'To go.', zh: '带走。', role: 'what' },
              { en: 'That is all.', zh: '就这些了。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Five dollars, please. Card or cash?',
          zh: '一共 5 美元，刷卡还是现金？',
          rhythm: '**FIVE** **DOL**-lars, **PLEASE**. **CARD** or **CASH**?',
          orderTip: '「card」（卡）、「cash」（现金），超简单！',
          blocks: [
            { en: 'Five dollars, please.', zh: '5 美元，谢谢。', role: 'what' },
            { en: 'Card or cash?', zh: '刷卡还是现金？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'By card, please.',
            zh: '刷卡，谢谢。',
            rhythm: 'By **CARD**, **PLEASE**.',
            orderTip: '「By + 支付方式」：By card / By phone，3 个词搞定！',
            blocks: [
              { en: 'By card,', zh: '用卡付，', role: 'action' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'Here you go. Thanks!',
            zh: '给你，谢谢！',
            rhythm: '**HERE** you **GO**. **THANKS**!',
            orderTip: '递钱、递名片、递样品全都能说「Here you go!」。',
            blocks: [
              { en: 'Here you go.', zh: '给你。', role: 'action' },
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
            ],
          },
          {
            en: 'Can I pay by phone?',
            zh: '能用手机付吗？',
            rhythm: 'Can I **PAY** by **PHONE**?',
            orderTip: '5 个初中词，出国旅游超实用！',
            blocks: [
              { en: 'Can I pay', zh: '我可以付吗', role: 'action' },
              { en: 'by phone?', zh: '用手机？', role: 'what' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'life-shopping',
    category: 'life',
    type: 'dialogue',
    emoji: '🛍️',
    title: '逛街买东西',
    subtitle: '随便看看、问价格、试穿、决定买不买',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Amy', role: '店员', avatar: '👗' },
    turns: [
      {
        partnerLine: {
          en: 'Hi! Can I help you?',
          zh: '你好！需要帮忙吗？',
          rhythm: '**HI**! Can I **HELP** you?',
          orderTip: '进店 100% 会听到的 5 个词！',
          blocks: [
            { en: 'Hi!', zh: '你好！', role: 'extra' },
            { en: 'Can I help you?', zh: '我能帮你吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: "I'm just looking, thanks.",
            zh: '我就随便看看，谢谢。',
            rhythm: "I'm just **LOOK**-ing, **THANKS**.",
            orderTip: '社恐逛街第一护身符，4 个词微笑说完！',
            blocks: [
              { en: "I'm just looking,", zh: '我就随便看看，', role: 'action' },
              { en: 'thanks.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'Do you have a medium?',
            zh: '你们有中码吗？',
            rhythm: 'Do you **HAVE** a **ME**-di-um?',
            orderTip: '问店里有没有某东西：「Do you have + 东西?」。',
            blocks: [
              { en: 'Do you have', zh: '你们有……吗', role: 'action' },
              { en: 'a medium?', zh: '中码？', role: 'what' },
            ],
          },
          {
            en: 'How much is this?',
            zh: '这个多少钱？',
            rhythm: 'How **MUCH** is **THIS**?',
            orderTip: '指着东西直接问这 4 个词，逛街和外贸询价都能用！',
            blocks: [
              { en: 'How much', zh: '多少钱', role: 'what' },
              { en: 'is this?', zh: '这个？', role: 'who' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Yes! Do you want to try it?',
          zh: '有的！你想试一下吗？',
          rhythm: '**YES**! Do you **WANT** to **TRY** it?',
          orderTip: '「try it」= 试一试它，简单好听。',
          blocks: [
            { en: 'Yes!', zh: '是的！', role: 'extra' },
            { en: 'Do you want', zh: '你想……吗', role: 'action' },
            { en: 'to try it?', zh: '试一下它？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Yes, can I try this?',
            zh: '好呀，我能试这件吗？',
            rhythm: '**YES**, can I **TRY** **THIS**?',
            orderTip: '「Can I try this?」= 我能试这个吗？',
            blocks: [
              { en: 'Yes,', zh: '好的，', role: 'extra' },
              { en: 'can I try', zh: '我能试试吗', role: 'action' },
              { en: 'this?', zh: '这件？', role: 'what' },
            ],
          },
          {
            en: 'Do you have black?',
            zh: '你们有黑色的吗？',
            rhythm: 'Do you **HAVE** **BLACK**?',
            orderTip: '问颜色直接「Do you have + 颜色?」，超省力！',
            blocks: [
              { en: 'Do you have', zh: '你们有……吗', role: 'action' },
              { en: 'black?', zh: '黑色的？', role: 'what' },
            ],
          },
          {
            en: 'Where can I try it?',
            zh: '我在哪可以试穿呀？',
            rhythm: '**WHERE** can I **TRY** it?',
            orderTip: '忘了“试衣间”怎么说？用初中词「Where can I try it?」老外秒懂！',
            blocks: [
              { en: 'Where', zh: '在哪里', role: 'extra' },
              { en: 'can I try it?', zh: '我能试穿？', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'It is forty dollars. How is it?',
          zh: '这件 40 美元，穿着怎么样？',
          rhythm: 'It is **FOR**-ty **DOL**-lars. **HOW** is it?',
          orderTip: '「How is it?」= 怎么样？问菜好不好吃、衣服合不合身都用这 3 个词！',
          blocks: [
            { en: 'It is forty dollars.', zh: '它 40 美元。', role: 'what' },
            { en: 'How is it?', zh: '怎么样？', role: 'action' },
          ],
        },
        options: [
          {
            en: "I like it! I'll take it.",
            zh: '我喜欢！我买了。',
            rhythm: "I **LIKE** it! I'll **TAKE** it.",
            orderTip: '买单必背 3 词：「I\'ll take it!」（我要这个了）。',
            blocks: [
              { en: 'I like it!', zh: '我喜欢它！', role: 'action' },
              { en: "I'll take it.", zh: '我买了。', role: 'what' },
            ],
          },
          {
            en: 'It is a bit small.',
            zh: '它有点小。',
            rhythm: 'It is a **BIT** **SMALL**.',
            orderTip: '再次复用「a bit + 形容词」：a bit small（有点小）/ a bit big（有点大）。',
            blocks: [
              { en: 'It is', zh: '它', role: 'who' },
              { en: 'a bit small.', zh: '有点小。', role: 'what' },
            ],
          },
          {
            en: "I'll think about it.",
            zh: '我先考虑一下。',
            rhythm: "I'll **THINK** a-**BOUT** it.",
            orderTip: '不想买时最礼貌的 4 个词！',
            blocks: [
              { en: "I'll think", zh: '我想一想', role: 'action' },
              { en: 'about it.', zh: '关于它。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Sure! Anything else today?',
          zh: '好的！今天还需要别的吗？',
          rhythm: '**SURE**! **AN**-y-thing **ELSE** to-**DAY**?',
          orderTip: '「Anything else?」= 还要别的吗？',
          blocks: [
            { en: 'Sure!', zh: '好的！', role: 'extra' },
            { en: 'Anything else today?', zh: '今天还要别的吗？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'No, thank you!',
            zh: '不用啦，谢谢！',
            rhythm: '**NO**, **THANK** you!',
            orderTip: '礼貌拒绝最简 3 词，加上微笑就是满分。',
            blocks: [
              { en: 'No,', zh: '不用了，', role: 'extra' },
              { en: 'thank you!', zh: '谢谢你！', role: 'action' },
            ],
          },
          {
            en: 'Can I get a bag?',
            zh: '能给我个袋子吗？',
            rhythm: 'Can I **GET** a **BAG**?',
            orderTip: '「Can I get + 物品?」= 我能要一个……吗？',
            blocks: [
              { en: 'Can I get', zh: '我能要', role: 'action' },
              { en: 'a bag?', zh: '一个袋子吗？', role: 'what' },
            ],
          },
          {
            en: 'Thanks! Have a nice day.',
            zh: '谢谢！祝你今天愉快。',
            rhythm: '**THANKS**! Have a **NICE** **DAY**.',
            orderTip: '结完账送上一句 Have a nice day，超有好感！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'Have a nice day.', zh: '祝你今天愉快。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'life-travel',
    category: 'life',
    type: 'dialogue',
    emoji: '🧳',
    title: '住酒店与问路',
    subtitle: '办入住、问 Wi-Fi、问早餐时间、问退房',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Emma', role: '英国酒店前台', avatar: '🛎️' },
    turns: [
      {
        partnerLine: {
          en: 'Welcome! Are you checking in?',
          zh: '欢迎！您是来办入住的吗？',
          rhythm: '**WEL**-come! Are you **CHECK**-ing **IN**?',
          orderTip: '入住叫「check in」，退房叫「check out」。',
          blocks: [
            { en: 'Welcome!', zh: '欢迎！', role: 'extra' },
            { en: 'Are you checking in?', zh: '您在办入住吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Yes, I booked a room.',
            zh: '是的，我订了房间。',
            rhythm: '**YES**, I **BOOKED** a **ROOM**.',
            orderTip: '用初中词 book（预订）代替长难词 reservation！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'I booked', zh: '我预订了', role: 'action' },
              { en: 'a room.', zh: '一间房。', role: 'what' },
            ],
          },
          {
            en: 'Yes, my name is Chen.',
            zh: '是的，我姓陈。',
            rhythm: '**YES**, my **NAME** is **CHEN**.',
            orderTip: '报名字就能查到订单，5 个最基础词！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'my name is Chen.', zh: '我叫陈。', role: 'who' },
            ],
          },
          {
            en: 'Hi! Here is my passport.',
            zh: '你好！这是我的护照。',
            rhythm: '**HI**! **HERE** is my **PASS**-port.',
            orderTip: '边递护照边说这句，绝对不冷场！',
            blocks: [
              { en: 'Hi!', zh: '你好！', role: 'extra' },
              { en: 'Here is', zh: '这是', role: 'action' },
              { en: 'my passport.', zh: '我的护照。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Here is your key. Room four zero five.',
          zh: '这是您的房卡，405 房间。',
          rhythm: '**HERE** is your **KEY**. **ROOM** **FOUR** **ZE**-ro **FIVE**.',
          orderTip: '房号一位一位拆着读：405 = four zero five。',
          blocks: [
            { en: 'Here is your key.', zh: '这是你的房卡。', role: 'what' },
            { en: 'Room four zero five.', zh: '405 房。', role: 'extra' },
          ],
        },
        options: [
          {
            en: "What's the Wi-Fi code?",
            zh: '请问 Wi-Fi 密码是什么？',
            rhythm: "**WHAT'S** the **WI**-Fi **CODE**?",
            orderTip: '用 4 个字母的 code（密码）代替长词 password，又短又地道！',
            blocks: [
              { en: "What's", zh: '什么是', role: 'action' },
              { en: 'the Wi-Fi code?', zh: 'Wi-Fi 密码？', role: 'what' },
            ],
          },
          {
            en: 'What time is breakfast?',
            zh: '早餐是几点呀？',
            rhythm: '**WHAT** **TIME** is **BREAK**-fast?',
            orderTip: '「What time is + 事情?」问时间万能公式！',
            blocks: [
              { en: 'What time is', zh: '几点是', role: 'time' },
              { en: 'breakfast?', zh: '早餐？', role: 'what' },
            ],
          },
          {
            en: 'Where is the lift?',
            zh: '电梯在哪边呀？',
            rhythm: '**WHERE** is the **LIFT**?',
            orderTip: '在英国和国际通用语里，电梯就叫「lift」（4 个字母超好读）！',
            blocks: [
              { en: 'Where is', zh: '在哪里', role: 'action' },
              { en: 'the lift?', zh: '电梯？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Breakfast is seven to ten.',
          zh: '早餐是 7 点到 10 点。',
          rhythm: '**BREAK**-fast is **SEV**-en to **TEN**.',
          orderTip: '「数字 A to 数字 B」= 几点到几点。',
          blocks: [
            { en: 'Breakfast is', zh: '早餐是', role: 'who' },
            { en: 'seven to ten.', zh: '7 点到 10 点。', role: 'time' },
          ],
        },
        options: [
          {
            en: 'What time is check-out?',
            zh: '几点退房呀？',
            rhythm: '**WHAT** **TIME** is **CHECK**-out?',
            orderTip: '再练一遍「What time is...」，举一反三！',
            blocks: [
              { en: 'What time is', zh: '几点是', role: 'time' },
              { en: 'check-out?', zh: '退房？', role: 'what' },
            ],
          },
          {
            en: 'Is there a shop nearby?',
            zh: '附近有商店吗？',
            rhythm: 'Is there a **SHOP** near-**BY**?',
            orderTip: '用 shop 代替超长词 convenience store，轻松问路！',
            blocks: [
              { en: 'Is there', zh: '有……吗', role: 'action' },
              { en: 'a shop nearby?', zh: '一家店在附近？', role: 'what' },
            ],
          },
          {
            en: 'Got it, thank you!',
            zh: '知道了，谢谢你！',
            rhythm: '**GOT** it, **THANK** you!',
            orderTip: '把第 1 章学的 Got it 直接用起来！',
            blocks: [
              { en: 'Got it,', zh: '明白了，', role: 'action' },
              { en: 'thank you!', zh: '谢谢你！', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Check-out is at twelve. Enjoy your stay!',
          zh: '12 点退房，祝您住得愉快！',
          rhythm: '**CHECK**-out is at **TWELVE**. En-**JOY** your **STAY**!',
          orderTip: '「at + 几点」表示在几点钟。',
          blocks: [
            { en: 'Check-out is at twelve.', zh: '退房在 12 点。', role: 'time' },
            { en: 'Enjoy your stay!', zh: '祝住得愉快！', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Thanks a lot!',
            zh: '多谢啦！',
            rhythm: '**THANKS** a **LOT**!',
            orderTip: '3 个词真诚道谢！',
            blocks: [
              { en: 'Thanks', zh: '感谢', role: 'action' },
              { en: 'a lot!', zh: '非常多！', role: 'extra' },
            ],
          },
          {
            en: 'Thank you! Have a nice day.',
            zh: '谢谢！祝你今天愉快。',
            rhythm: '**THANK** you! Have a **NICE** **DAY**.',
            orderTip: '经典温暖礼貌告别！',
            blocks: [
              { en: 'Thank you!', zh: '谢谢！', role: 'extra' },
              { en: 'Have a nice day.', zh: '祝今天愉快。', role: 'action' },
            ],
          },
          {
            en: 'Great, see you later!',
            zh: '太好了，回头见！',
            rhythm: '**GREAT**, **SEE** you **LA**-ter!',
            orderTip: '简单 4 词，微笑收尾。',
            blocks: [
              { en: 'Great,', zh: '太好了，', role: 'extra' },
              { en: 'see you later!', zh: '回头见！', role: 'time' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 第 4 章：轻松社交 & 工作沟通（4~6 词） ====================
  {
    id: 'work-greet',
    category: 'work',
    type: 'dialogue',
    emoji: '👋',
    title: '新朋友破冰',
    subtitle: '见新同事或老外朋友，轻松打招呼不冷场',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Alex', role: '海外同行', avatar: '🧑‍💻' },
    turns: [
      {
        partnerLine: {
          en: "Hi! I'm Alex. Nice to meet you!",
          zh: '你好！我是 Alex，很高兴认识你！',
          rhythm: "**HI**! I'm **AL**-ex. **NICE** to **MEET** you!",
          orderTip: '第一次见人最温暖的一句。',
          blocks: [
            { en: "Hi! I'm Alex.", zh: '你好！我是 Alex。', role: 'who' },
            { en: 'Nice to meet you!', zh: '很高兴认识你！', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Hi Alex! Nice to meet you too.',
            zh: '你好 Alex！我也很高兴认识你。',
            rhythm: '**HI** **AL**-ex! **NICE** to **MEET** you **TOO**.',
            orderTip: '顺手叫一下对方名字，瞬间拉近距离！',
            blocks: [
              { en: 'Hi Alex!', zh: '你好 Alex！', role: 'extra' },
              { en: 'Nice to meet you too.', zh: '我也很高兴认识你。', role: 'action' },
            ],
          },
          {
            en: 'Hi! Good to see you.',
            zh: '你好！见到你真好。',
            rhythm: '**HI**! **GOOD** to **SEE** you.',
            orderTip: '5 个简单词，熟人新人都能用！',
            blocks: [
              { en: 'Hi!', zh: '你好！', role: 'extra' },
              { en: 'Good to see you.', zh: '见到你真好。', role: 'action' },
            ],
          },
          {
            en: 'Thanks for coming today!',
            zh: '谢谢你今天来！',
            rhythm: '**THANKS** for **COM**-ing to-**DAY**!',
            orderTip: '「Thanks for + 动词ing」= 谢谢你做了某事。',
            blocks: [
              { en: 'Thanks for', zh: '谢谢你', role: 'action' },
              { en: 'coming today!', zh: '今天来！', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'How is your week going?',
          zh: '你这周过得怎么样？',
          rhythm: '**HOW** is your **WEEK** **GO**-ing?',
          orderTip: '老外工作开场最常问的暖场句！',
          blocks: [
            { en: 'How is', zh: '怎么样', role: 'action' },
            { en: 'your week going?', zh: '你这周过得？', role: 'who' },
          ],
        },
        options: [
          {
            en: 'Busy, but going well.',
            zh: '挺忙的，不过很顺利。',
            rhythm: '**BUS**-y, but **GO**-ing **WELL**.',
            orderTip: '4 个简单词，积极又真实！',
            blocks: [
              { en: 'Busy,', zh: '挺忙的，', role: 'who' },
              { en: 'but going well.', zh: '但进展很顺。', role: 'action' },
            ],
          },
          {
            en: 'Not bad! And you?',
            zh: '不错哦！你呢？',
            rhythm: 'Not **BAD**! And **YOU**?',
            orderTip: '4 个词轻松把话题抛回给对方！',
            blocks: [
              { en: 'Not bad!', zh: '不错！', role: 'extra' },
              { en: 'And you?', zh: '你呢？', role: 'who' },
            ],
          },
          {
            en: 'Pretty good so far!',
            zh: '目前为止挺好的！',
            rhythm: '**PRET**-ty **GOOD** so **FAR**!',
            orderTip: '「so far」= 目前为止，短小又地道！',
            blocks: [
              { en: 'Pretty good', zh: '挺好的', role: 'what' },
              { en: 'so far!', zh: '目前为止！', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Ready to start now?',
          zh: '准备好现在开始了吗？',
          rhythm: '**READ**-y to **START** **NOW**?',
          orderTip: '4 个简单词切入正题！',
          blocks: [
            { en: 'Ready to start', zh: '准备好开始了', role: 'action' },
            { en: 'now?', zh: '现在吗？', role: 'time' },
          ],
        },
        options: [
          {
            en: "Yes, let's start!",
            zh: '好的，开始吧！',
            rhythm: "**YES**, let's **START**!",
            orderTip: '3 个词干脆利落！',
            blocks: [
              { en: 'Yes,', zh: '好的，', role: 'extra' },
              { en: "let's start!", zh: '咱们开始！', role: 'action' },
            ],
          },
          {
            en: 'Sure! You go first.',
            zh: '没问题！你先请。',
            rhythm: '**SURE**! **YOU** **GO** **FIRST**.',
            orderTip: '「You go first」= 你先说/你先来，特别礼貌。',
            blocks: [
              { en: 'Sure!', zh: '好的！', role: 'extra' },
              { en: 'You go first.', zh: '你先请。', role: 'action' },
            ],
          },
          {
            en: 'Let me share my screen.',
            zh: '我共享一下屏幕。',
            rhythm: 'Let me **SHARE** my **SCREEN**.',
            orderTip: '开视频会议必会 5 词！',
            blocks: [
              { en: 'Let me share', zh: '让我共享', role: 'action' },
              { en: 'my screen.', zh: '我的屏幕。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Ask me if anything is unclear.',
          zh: '有什么不清楚的随时问我。',
          rhythm: '**ASK** me if **AN**-y-thing is un-**CLEAR**.',
          orderTip: '「Ask me if...」= 如果……就问我。',
          blocks: [
            { en: 'Ask me', zh: '问我', role: 'action' },
            { en: 'if anything is unclear.', zh: '如果有不清楚的。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Sure, thank you!',
            zh: '好的，谢谢你！',
            rhythm: '**SURE**, **THANK** you!',
            orderTip: '最稳的礼貌回应！',
            blocks: [
              { en: 'Sure,', zh: '好的，', role: 'extra' },
              { en: 'thank you!', zh: '谢谢你！', role: 'action' },
            ],
          },
          {
            en: 'Okay, I will!',
            zh: '好，我会的！',
            rhythm: 'O-**KAY**, I **WILL**!',
            orderTip: '3 个词自然接住对方好意。',
            blocks: [
              { en: 'Okay,', zh: '好的，', role: 'extra' },
              { en: 'I will!', zh: '我会的！', role: 'who' },
            ],
          },
          {
            en: 'Thanks! That helps.',
            zh: '谢谢！很有帮助。',
            rhythm: '**THANKS**! **THAT** **HELPS**.',
            orderTip: '「That helps」= 这很有帮助，3 词暖心句！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'That helps.', zh: '这很有帮助。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'work-ask',
    category: 'work',
    type: 'dialogue',
    emoji: '🙋',
    title: '礼貌请教 & 请说慢点',
    subtitle: '听不懂完全不丢人，用简单句大方请对方慢点说',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Ben', role: '热心工程师', avatar: '🔧' },
    turns: [
      {
        partnerLine: {
          en: 'Do you have any questions?',
          zh: '你有什么问题吗？',
          rhythm: 'Do you **HAVE** an-y **QUES**-tions?',
          orderTip: '「Do you have any questions?」超常见！',
          blocks: [
            { en: 'Do you have', zh: '你有……吗', role: 'action' },
            { en: 'any questions?', zh: '任何问题？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Yes, one quick question.',
            zh: '有，一个小问题。',
            rhythm: '**YES**, **ONE** **QUICK** **QUES**-tion.',
            orderTip: '加个 quick（很快的），问问题零压力！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'one quick question.', zh: '一个小问题。', role: 'what' },
            ],
          },
          {
            en: 'Could you speak slowly?',
            zh: '请问能说慢一点吗？',
            rhythm: 'Could you **SPEAK** **SLOW**-ly?',
            orderTip: '4 个词礼貌请对方放慢语速，大胆用！',
            blocks: [
              { en: 'Could you', zh: '请问你能', role: 'who' },
              { en: 'speak slowly?', zh: '慢点说吗？', role: 'action' },
            ],
          },
          {
            en: 'What does this word mean?',
            zh: '这个词是什么意思？',
            rhythm: '**WHAT** does this **WORD** **MEAN**?',
            orderTip: '遇到不认识的名词直接问这 5 个词！',
            blocks: [
              { en: 'What does', zh: '什么', role: 'what' },
              { en: 'this word', zh: '这个词', role: 'who' },
              { en: 'mean?', zh: '意思是？', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Of course! It just means ready.',
          zh: '当然！它就是准备好了的意思。',
          rhythm: 'Of **COURSE**! It just **MEANS** **READ**-y.',
          orderTip: '「It means...」= 它的意思是……。',
          blocks: [
            { en: 'Of course!', zh: '当然！', role: 'extra' },
            { en: 'It just means ready.', zh: '它就是准备好了。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Oh, now I get it!',
            zh: '哦，现在我懂啦！',
            rhythm: '**OH**, **NOW** I **GET** it!',
            orderTip: '「I get it」= 我懂了，比 I understand 更轻松。',
            blocks: [
              { en: 'Oh, now', zh: '哦，现在', role: 'time' },
              { en: 'I get it!', zh: '我懂了！', role: 'action' },
            ],
          },
          {
            en: 'So I click here, right?',
            zh: '所以我点这里，对吧？',
            rhythm: 'So I **CLICK** **HERE**, **RIGHT**?',
            orderTip: '句尾加一个「right?」（对吧？），确认操作超好用！',
            blocks: [
              { en: 'So I click here,', zh: '所以我点这里，', role: 'action' },
              { en: 'right?', zh: '对吧？', role: 'extra' },
            ],
          },
          {
            en: 'Sorry, say that again?',
            zh: '不好意思，能再说一遍吗？',
            rhythm: '**SOR**-ry, **SAY** that a-**GAIN**?',
            orderTip: '前面加个 Sorry，语气超级温柔礼貌。',
            blocks: [
              { en: 'Sorry,', zh: '抱歉，', role: 'extra' },
              { en: 'say that again?', zh: '再说一遍？', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Yes! Want me to write it down?',
          zh: '对的！要我帮你写下来吗？',
          rhythm: '**YES**! Want me to **WRITE** it **DOWN**?',
          orderTip: '「write it down」= 把它写下来。',
          blocks: [
            { en: 'Yes!', zh: '是的！', role: 'extra' },
            { en: 'Want me to write it down?', zh: '要我写下来吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Yes, please! That helps.',
            zh: '好呀麻烦了！帮大忙了。',
            rhythm: '**YES**, **PLEASE**! **THAT** **HELPS**.',
            orderTip: '两块熟悉的小短句拼一起，脱口而出！',
            blocks: [
              { en: 'Yes, please!', zh: '好呀谢谢！', role: 'extra' },
              { en: 'That helps.', zh: '这很有帮助。', role: 'action' },
            ],
          },
          {
            en: 'No need, I wrote it down.',
            zh: '不用啦，我记下来了。',
            rhythm: '**NO** **NEED**, I **WROTE** it **DOWN**.',
            orderTip: '「No need」= 不用麻烦啦！',
            blocks: [
              { en: 'No need,', zh: '不用啦，', role: 'extra' },
              { en: 'I wrote it down.', zh: '我写下来了。', role: 'action' },
            ],
          },
          {
            en: 'Can you send me a text?',
            zh: '能发条消息给我吗？',
            rhythm: 'Can you **SEND** me a **TEXT**?',
            orderTip: '「send me a text」= 给我发条文字消息。',
            blocks: [
              { en: 'Can you send me', zh: '你能发给我', role: 'action' },
              { en: 'a text?', zh: '一条消息吗？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Done! Ask me anytime.',
          zh: '发好啦！随时问我。',
          rhythm: '**DONE**! **ASK** me **AN**-y-time.',
          orderTip: '「Done!」一个词表示“搞定啦”。',
          blocks: [
            { en: 'Done!', zh: '搞定啦！', role: 'action' },
            { en: 'Ask me anytime.', zh: '随时问我。', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Thank you so much!',
            zh: '太感谢你啦！',
            rhythm: '**THANK** you so **MUCH**!',
            orderTip: '比单纯 Thank you 更有温度！',
            blocks: [
              { en: 'Thank you', zh: '谢谢你', role: 'action' },
              { en: 'so much!', zh: '非常多！', role: 'extra' },
            ],
          },
          {
            en: 'You are so kind!',
            zh: '你人真好！',
            rhythm: 'You are so **KIND**!',
            orderTip: '夸别人热心，4 个初中词让对方超开心！',
            blocks: [
              { en: 'You are', zh: '你真是', role: 'who' },
              { en: 'so kind!', zh: '太友善了！', role: 'what' },
            ],
          },
          {
            en: 'Got it! Have a good day.',
            zh: '收到！祝你今天愉快。',
            rhythm: '**GOT** it! Have a **GOOD** **DAY**.',
            orderTip: '自然利落的收尾！',
            blocks: [
              { en: 'Got it!', zh: '收到！', role: 'extra' },
              { en: 'Have a good day.', zh: '祝今天愉快。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'work-update',
    category: 'work',
    type: 'dialogue',
    emoji: '📋',
    title: '简单同步进度',
    subtitle: '4~5 个简单词汇报“修好了 / 跑得很顺 / 明天发你”',
    duration: '1 分钟',
    level: '初中简单词',
    partner: { name: 'Chris', role: '伙伴', avatar: '🧑‍🔬' },
    turns: [
      {
        partnerLine: {
          en: 'Morning! How is the test going?',
          zh: '早呀！测试进展怎么样？',
          rhythm: '**MORN**-ing! **HOW** is the **TEST** **GO**-ing?',
          orderTip: '「How is + 事情 + going?」问进展万能句！',
          blocks: [
            { en: 'Morning!', zh: '早！', role: 'extra' },
            { en: 'How is the test going?', zh: '测试怎么样了？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'It works well now!',
            zh: '现在运行得很好！',
            rhythm: 'It **WORKS** **WELL** **NOW**!',
            orderTip: '4 个词搞定汇报！works well = 运行顺畅/很管用。',
            blocks: [
              { en: 'It works well', zh: '它跑得很好', role: 'action' },
              { en: 'now!', zh: '现在！', role: 'time' },
            ],
          },
          {
            en: 'I fixed it this morning.',
            zh: '我今早把它修好了。',
            rhythm: 'I **FIXED** it this **MORN**-ing.',
            orderTip: '「fix」= 修好，时间「this morning」放最后。',
            blocks: [
              { en: 'I fixed it', zh: '我修好了它', role: 'action' },
              { en: 'this morning.', zh: '今天早上。', role: 'time' },
            ],
          },
          {
            en: 'It is almost done.',
            zh: '马上就快弄完了。',
            rhythm: 'It is **AL**-most **DONE**.',
            orderTip: '「almost done」= 快完成了，4 词超实用！',
            blocks: [
              { en: 'It is', zh: '它', role: 'who' },
              { en: 'almost done.', zh: '快完成了。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Great! Any problems so far?',
          zh: '太好了！目前有什么问题吗？',
          rhythm: '**GREAT**! **AN**-y **PROB**-lems so **FAR**?',
          orderTip: '「Any problems?」= 有问题吗？',
          blocks: [
            { en: 'Great!', zh: '太好了！', role: 'extra' },
            { en: 'Any problems', zh: '有问题吗', role: 'what' },
            { en: 'so far?', zh: '目前为止？', role: 'time' },
          ],
        },
        options: [
          {
            en: 'No problems so far!',
            zh: '目前为止没有问题！',
            rhythm: '**NO** **PROB**-lems so **FAR**!',
            orderTip: '顺着对方问句换个词回答，最省脑子！',
            blocks: [
              { en: 'No problems', zh: '没有问题', role: 'what' },
              { en: 'so far!', zh: '目前为止！', role: 'time' },
            ],
          },
          {
            en: 'All good right now.',
            zh: '现在一切都好。',
            rhythm: '**ALL** **GOOD** right **NOW**.',
            orderTip: '「All good」= 一切正常，老外工作群最爱发！',
            blocks: [
              { en: 'All good', zh: '一切都好', role: 'what' },
              { en: 'right now.', zh: '此刻。', role: 'time' },
            ],
          },
          {
            en: 'One small bug, fixed now.',
            zh: '一个小问题，已经修好了。',
            rhythm: 'One **SMALL** **BUG**, **FIXED** **NOW**.',
            orderTip: '5 个简单词汇报问题+结果，干练极了！',
            blocks: [
              { en: 'One small bug,', zh: '一个小问题，', role: 'what' },
              { en: 'fixed now.', zh: '现在修好了。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Nice! When can you send it?',
          zh: '漂亮！你什么时候能发我？',
          rhythm: '**NICE**! **WHEN** can you **SEND** it?',
          orderTip: '问发文件/发报价/发样品的时间都用这句！',
          blocks: [
            { en: 'Nice!', zh: '漂亮！', role: 'extra' },
            { en: 'When can you send it?', zh: '你啥时候能发它？', role: 'action' },
          ],
        },
        options: [
          {
            en: "I'll send it tomorrow.",
            zh: '我明天发给你。',
            rhythm: "I'll **SEND** it to-**MOR**-row.",
            orderTip: '4 个词直接承诺时间，以后外贸发报价单也这么说！',
            blocks: [
              { en: "I'll send it", zh: '我会发它', role: 'action' },
              { en: 'tomorrow.', zh: '明天。', role: 'time' },
            ],
          },
          {
            en: "I'll send it today.",
            zh: '我今天发给你。',
            rhythm: "I'll **SEND** it to-**DAY**.",
            orderTip: '把 tomorrow 换成 today，举一反三！',
            blocks: [
              { en: "I'll send it", zh: '我会发它', role: 'action' },
              { en: 'today.', zh: '今天。', role: 'time' },
            ],
          },
          {
            en: 'Let me check it once more.',
            zh: '让我再检查一遍。',
            rhythm: 'Let me **CHECK** it **ONCE** **MORE**.',
            orderTip: '「once more」= 再一次，简单好记！',
            blocks: [
              { en: 'Let me check it', zh: '让我检查它', role: 'action' },
              { en: 'once more.', zh: '再一遍。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'No rush! Thanks for the update.',
          zh: '不着急！谢谢告诉我进展。',
          rhythm: 'No **RUSH**! **THANKS** for the **UP**-date.',
          orderTip: '「No rush」= 不着急；「update」= 最新进展。',
          blocks: [
            { en: 'No rush!', zh: '不着急！', role: 'extra' },
            { en: 'Thanks for the update.', zh: '谢谢同步进展。', role: 'action' },
          ],
        },
        options: [
          {
            en: 'No problem! Talk soon.',
            zh: '没问题！回头聊。',
            rhythm: '**NO** **PROB**-lem! **TALK** **SOON**.',
            orderTip: '4 个熟悉老朋友词，自然收尾！',
            blocks: [
              { en: 'No problem!', zh: '没问题！', role: 'extra' },
              { en: 'Talk soon.', zh: '回头聊。', role: 'time' },
            ],
          },
          {
            en: 'Sure! Have a good afternoon.',
            zh: '好的！祝下午愉快。',
            rhythm: '**SURE**! Have a **GOOD** af-ter-**NOON**.',
            orderTip: '简单大方的职场收尾。',
            blocks: [
              { en: 'Sure!', zh: '好的！', role: 'extra' },
              { en: 'Have a good afternoon.', zh: '祝下午愉快。', role: 'time' },
            ],
          },
          {
            en: 'Happy to help!',
            zh: '很乐意帮忙！',
            rhythm: '**HAP**-py to **HELP**!',
            orderTip: '只有 3 个词，特别阳光友好！',
            blocks: [
              { en: 'Happy', zh: '开心/乐意', role: 'who' },
              { en: 'to help!', zh: '来帮忙！', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 第 5 章：外贸生意轻松入门（全用初中简单词，4~6 词！） ====================
  {
    id: 'trade-expo',
    category: 'trade',
    type: 'dialogue',
    emoji: '🤝',
    title: '展会打招呼 & 递样品',
    subtitle: '用最简单的日常词迎接海外客户、递样品、加 WhatsApp',
    duration: '1 分钟',
    level: '外贸入门',
    partner: { name: 'David', role: '海外买家', avatar: '🧑‍💼' },
    turns: [
      {
        partnerLine: {
          en: 'Hi! Nice booth you have here.',
          zh: '你好！你们展位真不错。',
          rhythm: '**HI**! **NICE** **BOOTH** you **HAVE** **HERE**.',
          orderTip: '外贸展会第一词：「booth」（展位）。',
          blocks: [
            { en: 'Hi! Nice booth', zh: '你好！好棒的展位', role: 'what' },
            { en: 'you have here.', zh: '你们这里的。', role: 'who' },
          ],
          wordNotes: {
            booth: { zh: '展位', tip: '外贸展会每天都要说的词！th 轻吐舌尖' },
          },
        },
        options: [
          {
            en: 'Welcome! Want some water?',
            zh: '欢迎！想喝点水吗？',
            rhythm: '**WEL**-come! **WANT** some **WA**-ter?',
            orderTip: '4 个初中词就能热情接待海外客户，完全不用背长句子！',
            blocks: [
              { en: 'Welcome!', zh: '欢迎！', role: 'extra' },
              { en: 'Want some water?', zh: '想喝点水吗？', role: 'action' },
            ],
          },
          {
            en: 'Hi! Please look around.',
            zh: '你好！请随便看看。',
            rhythm: '**HI**! **PLEASE** **LOOK** a-**ROUND**.',
            orderTip: '4 个简单词，礼貌又不会让客户有压迫感。',
            blocks: [
              { en: 'Hi!', zh: '你好！', role: 'extra' },
              { en: 'Please look around.', zh: '请随便看看。', role: 'action' },
            ],
          },
          {
            en: 'Welcome! First time in China?',
            zh: '欢迎！第一次来中国吗？',
            rhythm: '**WEL**-come! **FIRST** **TIME** in **CHI**-na?',
            orderTip: '超自然的外贸破冰寒暄，5 个简单词打开话匣子！',
            blocks: [
              { en: 'Welcome!', zh: '欢迎！', role: 'extra' },
              { en: 'First time', zh: '第一次', role: 'time' },
              { en: 'in China?', zh: '来中国吗？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Thanks! Can I see a sample?',
          zh: '谢谢！我能看下样品吗？',
          rhythm: '**THANKS**! Can I **SEE** a **SAM**-ple?',
          orderTip: '外贸核心词：「sample」= 样品！',
          blocks: [
            { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
            { en: 'Can I see', zh: '我能看下吗', role: 'action' },
            { en: 'a sample?', zh: '一个样品？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Sure! Here is our sample.',
            zh: '当然！这是我们的样品。',
            rhythm: '**SURE**! **HERE** is our **SAM**-ple.',
            orderTip: '递样品时自然说出这 5 个词，专业又流畅！',
            blocks: [
              { en: 'Sure!', zh: '当然！', role: 'extra' },
              { en: 'Here is', zh: '这是', role: 'action' },
              { en: 'our sample.', zh: '我们的样品。', role: 'what' },
            ],
          },
          {
            en: 'This one sells very well!',
            zh: '这款卖得特别好！',
            rhythm: '**THIS** one **SELLS** **VER**-y **WELL**!',
            orderTip: '推爆款不用难词！用初中词「sells very well」（卖得超好）老外最爱听！',
            blocks: [
              { en: 'This one', zh: '这一款', role: 'who' },
              { en: 'sells very well!', zh: '卖得特别好！', role: 'action' },
            ],
          },
          {
            en: 'Here is our new model.',
            zh: '这是我们的新款。',
            rhythm: '**HERE** is our **NEW** **MOD**-el.',
            orderTip: '「new model」= 新款/新型号，5 个词超利落！',
            blocks: [
              { en: 'Here is', zh: '这是', role: 'action' },
              { en: 'our new model.', zh: '我们的新款。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Looks nice! How much is it?',
          zh: '看着真不错！这个多少钱？',
          rhythm: '**LOOKS** **NICE**! How **MUCH** is it?',
          orderTip: '和逛街一样，老外客户问价也直接说 How much is it!',
          blocks: [
            { en: 'Looks nice!', zh: '看着不错！', role: 'extra' },
            { en: 'How much is it?', zh: '它多少钱？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'How many do you need?',
            zh: '您大概需要多少个？',
            rhythm: 'How **MAN**-y do you **NEED**?',
            orderTip: '报价前必问的一句！全都是初中词，5 个词立刻显得超专业！',
            blocks: [
              { en: 'How many', zh: '多少个', role: 'what' },
              { en: 'do you need?', zh: '您需要？', role: 'action' },
            ],
          },
          {
            en: 'It starts at ten dollars.',
            zh: '10 美元起。',
            rhythm: 'It **STARTS** at **TEN** **DOL**-lars.',
            orderTip: '「starts at + 价格」= ……元起，简单又留有余地！',
            blocks: [
              { en: 'It starts at', zh: '它起价在', role: 'action' },
              { en: 'ten dollars.', zh: '10 美元。', role: 'what' },
            ],
          },
          {
            en: "I'll send you the price list.",
            zh: '我发您一份报价表。',
            rhythm: "I'll **SEND** you the **PRICE** **LIST**.",
            orderTip: '「price list」= 报价单，现场顺理成章加客户联系方式！',
            blocks: [
              { en: "I'll send you", zh: '我发给您', role: 'action' },
              { en: 'the price list.', zh: '报价表。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Great! Do you use WhatsApp?',
          zh: '太好了！你用 WhatsApp 吗？',
          rhythm: '**GREAT**! Do you **USE** **WHATS**-App?',
          orderTip: '海外客户加好友 90% 都会问这 5 个词！',
          blocks: [
            { en: 'Great!', zh: '太好了！', role: 'extra' },
            { en: 'Do you use WhatsApp?', zh: '你用 WhatsApp 吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Yes! Let me scan your code.',
            zh: '用的！我扫一下您的二维码。',
            rhythm: '**YES**! Let me **SCAN** your **CODE**.',
            orderTip: '「scan your code」= 扫你二维码，加微信加 WhatsApp 都通用！',
            blocks: [
              { en: 'Yes!', zh: '用的！', role: 'extra' },
              { en: 'Let me scan', zh: '我扫一下', role: 'action' },
              { en: 'your code.', zh: '您的码。', role: 'what' },
            ],
          },
          {
            en: "Yes, I'll message you tonight.",
            zh: '用呀，我今晚发消息给您。',
            rhythm: "**YES**, I'll **MES**-sage you to-**NIGHT**.",
            orderTip: '「message you」= 给你发消息，简洁大方！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: "I'll message you", zh: '我会发消息给您', role: 'action' },
              { en: 'tonight.', zh: '今晚。', role: 'time' },
            ],
          },
          {
            en: 'Nice meeting you! Enjoy the show.',
            zh: '很高兴见到您！逛展愉快。',
            rhythm: '**NICE** **MEET**-ing you! En-**JOY** the **SHOW**.',
            orderTip: '展会送客黄金 6 词！',
            blocks: [
              { en: 'Nice meeting you!', zh: '很高兴认识您！', role: 'extra' },
              { en: 'Enjoy the show.', zh: '祝逛展愉快。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'trade-quote',
    category: 'trade',
    type: 'dialogue',
    emoji: '📦',
    title: '聊价格 & 寄样品',
    subtitle: '用最简单的词接砍价、报库存和发货天数、温柔跟单',
    duration: '1 分钟',
    level: '外贸入门',
    partner: { name: 'Hannah', role: '英国客户', avatar: '👩‍💼' },
    turns: [
      {
        partnerLine: {
          en: 'Hi! Did you get my email?',
          zh: '嗨！你收到我邮件了吗？',
          rhythm: '**HI**! Did you **GET** my **E**-mail?',
          orderTip: '「Did you get...?」= 你收到……了吗？',
          blocks: [
            { en: 'Hi!', zh: '嗨！', role: 'extra' },
            { en: 'Did you get', zh: '你收到了吗', role: 'action' },
            { en: 'my email?', zh: '我的邮件？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Yes, I just saw it!',
            zh: '收到了，我刚刚看到！',
            rhythm: '**YES**, I just **SAW** it!',
            orderTip: '5 个初中词，直接自然回应！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'I just saw it!', zh: '我刚刚看到！', role: 'action' },
            ],
          },
          {
            en: 'Hi Hannah! How are you?',
            zh: '嗨 Hannah！你最近好吗？',
            rhythm: '**HI** **HAN**-nah! **HOW** are you?',
            orderTip: '聊生意前先寒暄一句，英国客户最看重礼貌！',
            blocks: [
              { en: 'Hi Hannah!', zh: '嗨 Hannah！', role: 'extra' },
              { en: 'How are you?', zh: '你好吗？', role: 'action' },
            ],
          },
          {
            en: 'Yes! Thanks for your email.',
            zh: '收到啦！谢谢您的邮件。',
            rhythm: '**YES**! **THANKS** for your **E**-mail.',
            orderTip: '「Thanks for your email」外贸通话和回信第一高频句！',
            blocks: [
              { en: 'Yes!', zh: '收到了！', role: 'extra' },
              { en: 'Thanks for your email.', zh: '谢谢您的邮件。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'The price is a bit high for us.',
          zh: '这价格对我们来说有点高。',
          rhythm: 'The **PRICE** is a **BIT** **HIGH** for **US**.',
          orderTip: '看！客户砍价也用你早就会的「a bit + high（有点高）」！',
          blocks: [
            { en: 'The price is', zh: '价格是', role: 'who' },
            { en: 'a bit high', zh: '有点高', role: 'what' },
            { en: 'for us.', zh: '对我们来说。', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'What price do you want?',
            zh: '您想要什么价格呀？',
            rhythm: '**WHAT** **PRICE** do you **WANT**?',
            orderTip: '5 个初中词优雅摸底客户心理价！',
            blocks: [
              { en: 'What price', zh: '什么价格', role: 'what' },
              { en: 'do you want?', zh: '您想要？', role: 'action' },
            ],
          },
          {
            en: 'Big order, better price!',
            zh: '订单大一点，价格更好谈！',
            rhythm: '**BIG** **OR**-der, **BET**-ter **PRICE**!',
            orderTip: '4 个词直击重点，老外一听就懂又开心！',
            blocks: [
              { en: 'Big order,', zh: '大订单，', role: 'who' },
              { en: 'better price!', zh: '更好价格！', role: 'what' },
            ],
          },
          {
            en: 'Our quality is really good.',
            zh: '我们的品质真的很好。',
            rhythm: 'Our **QUAL**-i-ty is **REAL**-ly **GOOD**.',
            orderTip: '「quality」（品质）是外贸守价必用词，5 个词超有底气！',
            blocks: [
              { en: 'Our quality', zh: '我们的品质', role: 'who' },
              { en: 'is really good.', zh: '真的很好。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Okay! Can you ship a sample soon?',
          zh: '好吧！能很快寄个样品吗？',
          rhythm: 'O-**KAY**! Can you **SHIP** a **SAM**-ple **SOON**?',
          orderTip: '「ship」= 发货/寄出，简单 4 个字母！',
          blocks: [
            { en: 'Okay!', zh: '好吧！', role: 'extra' },
            { en: 'Can you ship', zh: '你能发出吗', role: 'action' },
            { en: 'a sample soon?', zh: '样品很快？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'We can ship in three days.',
            zh: '我们三天内可以发货。',
            rhythm: 'We can **SHIP** in **THREE** **DAYS**.',
            orderTip: '「ship in + 天数」= 几天内发货，6 个词走遍外贸圈！',
            blocks: [
              { en: 'We can ship', zh: '我们可以发货', role: 'action' },
              { en: 'in three days.', zh: '在三天内。', role: 'time' },
            ],
          },
          {
            en: 'Yes, we have it in stock.',
            zh: '可以，我们有现货。',
            rhythm: '**YES**, we **HAVE** it in **STOCK**.',
            orderTip: '记住「in stock」= 有现货！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'we have it', zh: '我们有它', role: 'action' },
              { en: 'in stock.', zh: '在现货库存里。', role: 'what' },
            ],
          },
          {
            en: 'Please send me your address.',
            zh: '请把您的地址发给我。',
            rhythm: '**PLEASE** **SEND** me your **AD**-dress.',
            orderTip: '5 个词顺滑推进寄样下一步！',
            blocks: [
              { en: 'Please send me', zh: '请发给我', role: 'action' },
              { en: 'your address.', zh: '您的地址。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Sounds good! I'll tell my team.",
          zh: '听起来不错！我跟团队说一下。',
          rhythm: "**SOUNDS** **GOOD**! I'll **TELL** my **TEAM**.",
          orderTip: '「tell my team」= 告诉我团队。',
          blocks: [
            { en: 'Sounds good!', zh: '听起来不错！', role: 'extra' },
            { en: "I'll tell my team.", zh: '我跟团队说下。', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Take your time! Text me anytime.',
            zh: '慢慢看，随时发消息给我。',
            rhythm: '**TAKE** your **TIME**! **TEXT** me **AN**-y-time.',
            orderTip: '把第 1 章学的 Take your time 用在跟单里，超显贴心！',
            blocks: [
              { en: 'Take your time!', zh: '慢慢来！', role: 'extra' },
              { en: 'Text me anytime.', zh: '随时发消息给我。', role: 'action' },
            ],
          },
          {
            en: "I'll check back next week.",
            zh: '我下周再来问问您。',
            rhythm: "I'll **CHECK** **BACK** **NEXT** **WEEK**.",
            orderTip: '「check back」= 回头再跟进，比长词组好记十倍！',
            blocks: [
              { en: "I'll check back", zh: '我会再联系跟进', role: 'action' },
              { en: 'next week.', zh: '下周。', role: 'time' },
            ],
          },
          {
            en: 'Thanks! Hope we work together.',
            zh: '谢谢！希望咱们能合作。',
            rhythm: '**THANKS**! **HOPE** we **WORK** to-**GETH**-er.',
            orderTip: '5 个初中词表达期待合作，真诚又流畅！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'Hope we', zh: '希望我们', role: 'who' },
              { en: 'work together.', zh: '一起合作。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'trade-dinner',
    category: 'trade',
    type: 'dialogue',
    emoji: '🍽️',
    title: '接待客户 · 看厂吃饭送行',
    subtitle: '酒店接人、带看工厂、请吃饭问忌口、祝平安飞回家',
    duration: '1 分钟',
    level: '外贸入门',
    partner: { name: 'Mark', role: '美国老客户', avatar: '✈️' },
    turns: [
      {
        partnerLine: {
          en: 'Long time no see! Thanks for coming.',
          zh: '好久不见！谢谢你来接我。',
          rhythm: '**LONG** **TIME** no **SEE**! **THANKS** for **COM**-ing.',
          orderTip: '「Long time no see」= 好久不见，见老客户必备！',
          blocks: [
            { en: 'Long time no see!', zh: '好久不见！', role: 'extra' },
            { en: 'Thanks for coming.', zh: '谢谢你过来。', role: 'action' },
          ],
        },
        options: [
          {
            en: 'So glad to see you!',
            zh: '见到你太高兴啦！',
            rhythm: 'So **GLAD** to **SEE** you!',
            orderTip: '5 个简单词，热情满满！',
            blocks: [
              { en: 'So glad', zh: '特别高兴', role: 'who' },
              { en: 'to see you!', zh: '见到你！', role: 'action' },
            ],
          },
          {
            en: 'Did you sleep well?',
            zh: '昨晚睡得好吗？',
            rhythm: 'Did you **SLEEP** **WELL**?',
            orderTip: '关心跨国出差的客户，4 个词瞬间拉近距离！',
            blocks: [
              { en: 'Did you', zh: '你……了吗', role: 'who' },
              { en: 'sleep well?', zh: '睡得好？', role: 'action' },
            ],
          },
          {
            en: 'Welcome back to China!',
            zh: '欢迎回到中国！',
            rhythm: '**WEL**-come **BACK** to **CHI**-na!',
            orderTip: '接待老客户再来中国，4 个词超亲切！',
            blocks: [
              { en: 'Welcome back', zh: '欢迎回来', role: 'action' },
              { en: 'to China!', zh: '到中国！', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Your factory is very clean!',
          zh: '你们工厂真干净！',
          rhythm: 'Your **FAC**-to-ry is **VER**-y **CLEAN**!',
          orderTip: '「factory」= 工厂，「clean」= 干净。',
          blocks: [
            { en: 'Your factory', zh: '你们工厂', role: 'who' },
            { en: 'is very clean!', zh: '非常干净！', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Let me show you around.',
            zh: '我带您四处看看。',
            rhythm: 'Let me **SHOW** you a-**ROUND**.',
            orderTip: '带客人逛工厂/逛公司/逛校园万能 5 词：「Let me show you around」!',
            blocks: [
              { en: 'Let me', zh: '让我', role: 'action' },
              { en: 'show you around.', zh: '带你四处逛逛。', role: 'what' },
            ],
          },
          {
            en: 'Thanks! You can take photos.',
            zh: '谢谢！您可以随便拍照。',
            rhythm: '**THANKS**! You can **TAKE** **PHO**-tos.',
            orderTip: '「take photos」= 拍照，简单好记。',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'You can take photos.', zh: '您可以拍照。', role: 'action' },
            ],
          },
          {
            en: 'Glad you like it!',
            zh: '很高兴您喜欢！',
            rhythm: '**GLAD** you **LIKE** it!',
            orderTip: '接住客户夸奖最自然的 4 个词！',
            blocks: [
              { en: 'Glad', zh: '很高兴', role: 'who' },
              { en: 'you like it!', zh: '您喜欢它！', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "I'm ready for some local food!",
          zh: '我都准备好尝当地美食啦！',
          rhythm: "I'm **READ**-y for some **LO**-cal **FOOD**!",
          orderTip: '「local food」= 当地菜/本地美食。',
          blocks: [
            { en: "I'm ready for", zh: '我准备好吃', role: 'action' },
            { en: 'some local food!', zh: '当地美食啦！', role: 'what' },
          ],
        },
        options: [
          {
            en: 'What food do you like?',
            zh: '您喜欢吃什么菜呀？',
            rhythm: '**WHAT** **FOOD** do you **LIKE**?',
            orderTip: '5 个初中词，请老外吃饭百搭！',
            blocks: [
              { en: 'What food', zh: '什么食物', role: 'what' },
              { en: 'do you like?', zh: '您喜欢？', role: 'action' },
            ],
          },
          {
            en: 'Any food you do not eat?',
            zh: '有什么您不吃的东西吗？',
            rhythm: '**AN**-y **FOOD** you do **NOT** **EAT**?',
            orderTip: '不用背“过敏/忌口”的难词！用 6 个初中词问同样体贴清楚！',
            blocks: [
              { en: 'Any food', zh: '有什么食物', role: 'what' },
              { en: 'you do not eat?', zh: '您不吃的吗？', role: 'action' },
            ],
          },
          {
            en: 'I know a great place nearby.',
            zh: '我知道附近有家超好吃的店。',
            rhythm: 'I **KNOW** a **GREAT** **PLACE** near-**BY**.',
            orderTip: '「a great place」= 一家超棒的馆子，比 restaurant 好读多了！',
            blocks: [
              { en: 'I know', zh: '我知道', role: 'action' },
              { en: 'a great place nearby.', zh: '附近一家很棒的店。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Thanks for everything on this trip!',
          zh: '谢谢这一趟的所有照顾！',
          rhythm: '**THANKS** for **EV**-ery-thing on this **TRIP**!',
          orderTip: '「Thanks for everything」= 谢谢一切照顾！',
          blocks: [
            { en: 'Thanks for everything', zh: '谢谢一切', role: 'action' },
            { en: 'on this trip!', zh: '这一趟！', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Have a safe flight!',
            zh: '祝您一路顺风平安！',
            rhythm: 'Have a **SAFE** **FLIGHT**!',
            orderTip: '送机必背 4 词金句：Have a safe flight!（flight 的 gh 不发音）',
            blocks: [
              { en: 'Have a', zh: '祝您有趟', role: 'action' },
              { en: 'safe flight!', zh: '平安的飞行！', role: 'what' },
            ],
          },
          {
            en: 'Text me when you land.',
            zh: '平安落地给我发个消息。',
            rhythm: '**TEXT** me when you **LAND**.',
            orderTip: '5 个简单词，暖心到老客户记你一辈子！',
            blocks: [
              { en: 'Text me', zh: '给我发消息', role: 'action' },
              { en: 'when you land.', zh: '当你落地时。', role: 'time' },
            ],
          },
          {
            en: 'See you next time! Take care.',
            zh: '下次见！多保重。',
            rhythm: '**SEE** you **NEXT** **TIME**! **TAKE** **CARE**.',
            orderTip: '「Take care」= 保重！2 词告别超温暖。',
            blocks: [
              { en: 'See you next time!', zh: '下次见！', role: 'time' },
              { en: 'Take care.', zh: '多保重。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },
];
