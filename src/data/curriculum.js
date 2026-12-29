// 12 handcrafted 3-5 min micro-scenarios across 4 categories
// Every line includes super-nanny Lego building blocks, rhythm stress guide, Chinese-English word-order tip, and contextual word notes.

export const CATEGORIES = [
  { id: 'all', label: '全部场景', emoji: '🌿' },
  { id: 'daily', label: '日常闲聊', emoji: '☕' },
  { id: 'life', label: '生活实用', emoji: '🥐' },
  { id: 'short', label: '万能金句', emoji: '✨' },
  { id: 'work', label: '轻职场科研', emoji: '📚' },
  { id: 'trade', label: '外贸日常', emoji: '🌍' },
];

export const SCENARIOS = [
  // ==================== 1. 日常闲聊 ====================
  {
    id: 'daily-unwind',
    category: 'daily',
    type: 'dialogue',
    emoji: '🛋️',
    title: '忙完喘口气 · 聊聊怎么放空',
    subtitle: '刚忙完一阵突然闲下来，和朋友聊聊疲惫和放松',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Mia', role: '温柔好朋友', avatar: '🧸' },
    turns: [
      {
        partnerLine: {
          en: 'Hey! You finally got a little breather today. How are you feeling?',
          zh: '嗨！你今天终于能喘口气啦。现在感觉怎么样？',
          rhythm: '**HEY**! You **FI**-nal-ly got a lit-tle **BREATH**-er to-**DAY**. How are you **FEEL**-ing?',
          orderTip: '英文打招呼常用「finally + 动词」表示“终于……”，「get a breather」是一整块固定词组，意思是“喘口气/歇会儿”。',
          blocks: [
            { en: 'Hey! You finally', zh: '嗨！你终于', role: 'who' },
            { en: 'got a little breather', zh: '能稍微喘口气', role: 'action' },
            { en: 'today.', zh: '今天。', role: 'time' },
            { en: 'How are you feeling?', zh: '你感觉怎么样？', role: 'what' },
          ],
          wordNotes: {
            breather: { zh: '喘口气/短暂休息', tip: 'th 要轻轻吐一点舌尖，别读成 z' },
          },
        },
        options: [
          {
            en: "I'm a bit tired, so I just want to chill.",
            zh: '我有点累，所以就想躺平放空一下。',
            rhythm: "I'm a bit **TIRED**, so I just want to **CHILL**.",
            orderTip: '结构超简单：前面说状态「I\'m a bit tired」（我有点累），用「so」（所以）直接连上想做的事「I just want to chill」。',
            blocks: [
              { en: "I'm a bit tired,", zh: '我有点累，', role: 'who' },
              { en: 'so I just want', zh: '所以我只想', role: 'action' },
              { en: 'to chill.', zh: '放松放空一下。', role: 'what' },
            ],
            wordNotes: {
              chill: { zh: '放松/放空', tip: '口语超高频！不用说 relax 那么正式' },
            },
          },
          {
            en: "Pretty good, just glad I'm done for today.",
            zh: '挺好的，就是庆幸今天终于忙完了。',
            rhythm: "**PRET**-ty **GOOD**, just **GLAD** I'm **DONE** for to-**DAY**.",
            orderTip: '口语里经常省掉开头的 I\'m，直接说「Pretty good」；「be done for today」意思是“今天的活儿都干完了”。',
            blocks: [
              { en: 'Pretty good,', zh: '挺好的，', role: 'who' },
              { en: 'just glad', zh: '只是很高兴', role: 'action' },
              { en: "I'm done for today.", zh: '我今天收工了。', role: 'time' },
            ],
            wordNotes: {
              done: { zh: '完成了/收工了', tip: 'I\'m done for today = 今天下班/收工' },
            },
          },
          {
            en: "Honestly, I don't know what to do right now.",
            zh: '老实说，我现在都不知道该干点啥。',
            rhythm: "**HON**-est-ly, I don't **KNOW** what to **DO** right **NOW**.",
            orderTip: '记住这个黄金积木：「I don\'t know + what to do」，不用说 what should I do，直接拼上就超地道！',
            blocks: [
              { en: 'Honestly,', zh: '老实说，', role: 'extra' },
              { en: "I don't know", zh: '我不知道', role: 'action' },
              { en: 'what to do', zh: '该做什么', role: 'what' },
              { en: 'right now.', zh: '现在。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'I totally get that. Do you feel like reading a book or going for a walk?',
          zh: '我太懂那种感觉了。你想看会儿书，还是出去散散步？',
          rhythm: 'I **TO**-tal-ly **GET** that. Do you **FEEL** like **READ**-ing a **BOOK** or **GO**-ing for a **WALK**?',
          orderTip: '「I totally get that」= 我完全懂！想问别人“想不想做某事”，用「Do you feel like + 动词ing」比 Do you want to 更温柔自然。',
          blocks: [
            { en: 'I totally get that.', zh: '我完全懂那种感觉。', role: 'extra' },
            { en: 'Do you feel like', zh: '你现在想不想', role: 'action' },
            { en: 'reading a book', zh: '看会儿书', role: 'what' },
            { en: 'or going for a walk?', zh: '或者出去散散步？', role: 'what' },
          ],
          wordNotes: {
            get: { zh: '理解/懂', tip: 'I get it / I get that 是口语最常用的“我懂”' },
          },
        },
        options: [
          {
            en: "The light isn't working, so reading is hard on my eyes.",
            zh: '灯坏了不亮，看书太伤眼睛了。',
            rhythm: "The **LIGHT** isn't **WORK**-ing, so **READ**-ing is **HARD** on my **EYES**.",
            orderTip: '“灯坏了”用「isn\'t working」；“伤眼睛”直接套固定词块「hard on my eyes」，把两个简单句用「so」粘起来就行！',
            blocks: [
              { en: 'The light', zh: '这盏灯', role: 'who' },
              { en: "isn't working,", zh: '不亮了/坏了，', role: 'action' },
              { en: 'so reading is', zh: '所以看书', role: 'what' },
              { en: 'hard on my eyes.', zh: '很伤眼睛。', role: 'extra' },
            ],
            wordNotes: {
              hard: { zh: '费劲的/伤…的', tip: 'hard on + 身体部位 = 对……负担重/伤……' },
            },
          },
          {
            en: 'A short walk sounds really nice right now.',
            zh: '现在出去溜达一小会儿听起来真不错。',
            rhythm: 'A **SHORT** **WALK** sounds **REAL**-ly **NICE** right **NOW**.',
            orderTip: '英文超爱用「某件事 + sounds nice」（听起来不错）来夸一个提议，把“散一小会儿步”当主语放最前面就行。',
            blocks: [
              { en: 'A short walk', zh: '一小段散步', role: 'who' },
              { en: 'sounds really nice', zh: '听起来真不错', role: 'action' },
              { en: 'right now.', zh: '现在。', role: 'time' },
            ],
          },
          {
            en: 'Maybe I will just listen to some music instead.',
            zh: '也许我就改听会儿音乐吧。',
            rhythm: '**MAY**-be I will just **LIS**-ten to some **MU**-sic in-**STEAD**.',
            orderTip: '把「instead」（改为/替代）放在句子最后，是英语母语者超级常用的小习惯！注意 listen 的 t 不发音。',
            blocks: [
              { en: 'Maybe I will', zh: '也许我会', role: 'who' },
              { en: 'just listen to', zh: '只是听听', role: 'action' },
              { en: 'some music', zh: '一些音乐', role: 'what' },
              { en: 'instead.', zh: '作为替代。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Good call! Sometimes doing nothing is the best way to recharge.',
          zh: '好主意！有时候什么都不干就是最好的充电方式。',
          rhythm: '**GOOD** **CALL**! **SOME**-times **DO**-ing **NOTH**-ing is the **BEST** way to re-**CHARGE**.',
          orderTip: '「Good call!」记住这俩词，夸别人“决定得真明智”；「recharge」本意是给手机充电，用来形容人“回血充电”超地道。',
          blocks: [
            { en: 'Good call!', zh: '好决定！', role: 'extra' },
            { en: 'Sometimes doing nothing', zh: '有时候什么都不干', role: 'who' },
            { en: 'is the best way', zh: '是最好的办法', role: 'action' },
            { en: 'to recharge.', zh: '来给自己充电。', role: 'what' },
          ],
          wordNotes: {
            call: { zh: '决定/判断', tip: 'Good call = 明智的决定/说得好' },
          },
        },
        options: [
          {
            en: 'True! I really need to take it easy tonight.',
            zh: '确实！今晚我真得好好放松一下。',
            rhythm: '**TRUE**! I **REAL**-ly **NEED** to take it **EA**-sy to-**NIGHT**.',
            orderTip: '「take it easy」是一整块黄金表达，意思是“放轻松、别绷着”；英文把时间「tonight」习惯放在句尾。',
            blocks: [
              { en: 'True!', zh: '没错！', role: 'extra' },
              { en: 'I really need', zh: '我真的很需要', role: 'who' },
              { en: 'to take it easy', zh: '放轻松歇一歇', role: 'action' },
              { en: 'tonight.', zh: '今晚。', role: 'time' },
            ],
          },
          {
            en: 'Yeah, my brain needs a break too.',
            zh: '是啊，我的脑子也需要放个假了。',
            rhythm: '**YEAH**, my **BRAIN** **NEEDS** a **BREAK** **TOO**.',
            orderTip: '谁 + needs a break = 谁需要歇会儿。把“我”换成「my brain」，表达一下子变得幽默又地道！',
            blocks: [
              { en: 'Yeah,', zh: '是啊，', role: 'extra' },
              { en: 'my brain', zh: '我的大脑', role: 'who' },
              { en: 'needs a break', zh: '需要休息一下', role: 'action' },
              { en: 'too.', zh: '也。', role: 'extra' },
            ],
          },
          {
            en: 'Thanks, that makes me feel much better.',
            zh: '谢谢你，听你这么说我心里轻松多了。',
            rhythm: '**THANKS**, that **MAKES** me **FEEL** much **BET**-ter.',
            orderTip: '「make me feel + 形容词」= 让我觉得……；在 better 前面加个「much」表示“好多了”。',
            blocks: [
              { en: 'Thanks,', zh: '谢谢，', role: 'extra' },
              { en: 'that makes me', zh: '那让我', role: 'action' },
              { en: 'feel much better.', zh: '感觉好多了。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Anytime! Go grab a warm drink and enjoy your quiet evening.',
          zh: '随时欢迎！去弄杯热饮，好好享受你的安静夜晚吧。',
          rhythm: '**AN**-y-time! Go **GRAB** a **WARM** **DRINK** and en-**JOY** your **QUI**-et **EVE**-ning.',
          orderTip: '别人说 Thanks，回一句「Anytime!」（别客气/随时找我）比 You\'re welcome 更温暖亲切；「go grab」= 去买/去拿。',
          blocks: [
            { en: 'Anytime!', zh: '不客气！', role: 'extra' },
            { en: 'Go grab a warm drink', zh: '去拿杯热饮', role: 'action' },
            { en: 'and enjoy', zh: '并且好好享受', role: 'action' },
            { en: 'your quiet evening.', zh: '你安静的夜晚。', role: 'what' },
          ],
          wordNotes: {
            grab: { zh: '顺手拿/买', tip: '口语里买咖啡、拿吃的都爱用 grab' },
          },
        },
        options: [
          {
            en: 'Will do! Talk to you later.',
            zh: '好嘞照办！回头再聊呀。',
            rhythm: '**WILL** **DO**! **TALK** to you **LA**-ter.',
            orderTip: '「Will do!」是超简短的“好的没问题/照办！”；告别时用「Talk to you later」自然不生硬。',
            blocks: [
              { en: 'Will do!', zh: '好嘞照办！', role: 'action' },
              { en: 'Talk to you later.', zh: '回头聊。', role: 'time' },
            ],
          },
          {
            en: 'Sounds like a plan. Have a great night!',
            zh: '就这么愉快地决定了！晚安祝你有个好夜晚！',
            rhythm: '**SOUNDS** like a **PLAN**. Have a **GREAT** **NIGHT**!',
            orderTip: '「Sounds like a plan」= 就这么定了！是一句百搭到极点的口语顺口溜。',
            blocks: [
              { en: 'Sounds like a plan.', zh: '就这么定了。', role: 'action' },
              { en: 'Have a great night!', zh: '祝你晚安好梦！', role: 'extra' },
            ],
          },
          {
            en: 'Thanks! You have a cozy evening too.',
            zh: '谢谢！也祝你度过一个惬意的晚上。',
            rhythm: '**THANKS**! You have a **CO**-zy **EVE**-ning **TOO**.',
            orderTip: '「cozy」形容温暖舒服、窝在家里很惬意的感觉，特别适合晚上聊天用！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'You have', zh: '祝你也有', role: 'action' },
              { en: 'a cozy evening too.', zh: '一个惬意的夜晚。', role: 'what' },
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
    title: '饿了！晚饭吃点什么好？',
    subtitle: '每天必考题：想吃热乎的、纠结点什么外卖',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Sam', role: '饭搭子朋友', avatar: '🥟' },
    turns: [
      {
        partnerLine: {
          en: "I'm starving! What do you want for dinner tonight?",
          zh: '我快饿扁了！今晚你想吃点啥？',
          rhythm: "I'm **STARV**-ing! **WHAT** do you **WANT** for **DIN**-ner to-**NIGHT**?",
          orderTip: '「I\'m starving」比 I\'m hungry 更有画面感（饿扁了）；「for dinner」固定搭配表示“作为晚饭”。',
          blocks: [
            { en: "I'm starving!", zh: '我快饿扁了！', role: 'who' },
            { en: 'What do you want', zh: '你想吃什么', role: 'action' },
            { en: 'for dinner tonight?', zh: '作为今晚的晚餐？', role: 'time' },
          ],
        },
        options: [
          {
            en: "I'm craving something warm, like noodles.",
            zh: '我好想吃点热乎的，比如面条。',
            rhythm: "I'm **CRAV**-ing **SOME**-thing **WARM**, like **NOO**-dles.",
            orderTip: '英文把形容词放在 something 后面：「something warm」（热乎的东西），而不是 warm something！',
            blocks: [
              { en: "I'm craving", zh: '我特别馋', role: 'action' },
              { en: 'something warm,', zh: '热乎的东西，', role: 'what' },
              { en: 'like noodles.', zh: '比如面条。', role: 'extra' },
            ],
          },
          {
            en: "I'm not sure yet. Anything light is fine.",
            zh: '我还没想好呢，清淡点的都行。',
            rhythm: "I'm not **SURE** **YET**. **AN**-y-thing **LIGHT** is **FINE**.",
            orderTip: '和 something 一样，「anything light」（任何清淡的）也是把形容词放后面！',
            blocks: [
              { en: "I'm not sure yet.", zh: '我还不确定。', role: 'who' },
              { en: 'Anything light', zh: '任何清淡点的', role: 'what' },
              { en: 'is fine.', zh: '都可以。', role: 'action' },
            ],
            wordNotes: {
              light: { zh: '清淡的/不油腻的', tip: '形容食物时 light 不是“灯”，而是“清淡的”' },
            },
          },
          {
            en: 'I feel like eating hot pot today!',
            zh: '我今天好想吃火锅呀！',
            rhythm: 'I **FEEL** like **EAT**-ing **HOT** **POT** to-**DAY**!',
            orderTip: '「I feel like + 动词ing」= 我现在特别想……，百搭又自然。',
            blocks: [
              { en: 'I feel like', zh: '我很想', role: 'action' },
              { en: 'eating hot pot', zh: '吃火锅', role: 'what' },
              { en: 'today!', zh: '今天！', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Ooh, that sounds awesome. Should we eat out or order in?',
          zh: '哇，听起来超棒。咱们出去吃还是点外卖？',
          rhythm: 'Ooh, that **SOUNDS** **AWE**-some. Should we **EAT** **OUT** or **OR**-der **IN**?',
          orderTip: '记这一对超实用反义词块：「eat out」（出去下馆子）vs「order in」（叫外卖送到家里）。',
          blocks: [
            { en: 'Ooh, that sounds awesome.', zh: '哇，听起来太棒了。', role: 'extra' },
            { en: 'Should we', zh: '我们应该', role: 'who' },
            { en: 'eat out', zh: '出去吃', role: 'action' },
            { en: 'or order in?', zh: '还是点外卖？', role: 'action' },
          ],
        },
        options: [
          {
            en: "Let's order in. I'm too lazy to go out.",
            zh: '点外卖吧，我懒得出门了。',
            rhythm: "Let's **OR**-der **IN**. I'm too **LA**-zy to **GO** **OUT**.",
            orderTip: '「too + 形容词 + to + 动词」= 太……以至于不想/不能……，比如 too tired to walk（累得走不动）。',
            blocks: [
              { en: "Let's order in.", zh: '咱们点外卖吧。', role: 'action' },
              { en: "I'm too lazy", zh: '我太懒了', role: 'who' },
              { en: 'to go out.', zh: '不想出门。', role: 'what' },
            ],
          },
          {
            en: "Let's walk over to the place nearby.",
            zh: '咱们溜达到附近那家店吃吧。',
            rhythm: "Let's **WALK** **O**-ver to the **PLACE** near-**BY**.",
            orderTip: '「walk over to」比单纯的 go to 更有画面感，意思是“走过去”；「nearby」放名词后面表示“附近的”。',
            blocks: [
              { en: "Let's walk over", zh: '咱们走过去', role: 'action' },
              { en: 'to the place nearby.', zh: '到附近那家店。', role: 'what' },
            ],
          },
          {
            en: 'Either way works for me! You pick.',
            zh: '我怎么都行！你来选吧。',
            rhythm: '**EI**-ther **WAY** **WORKS** for **ME**! **YOU** **PICK**.',
            orderTip: '「Either way works for me」= 两种都行；「You pick」两个词搞定“你来选”！',
            blocks: [
              { en: 'Either way', zh: '两种方式', role: 'who' },
              { en: 'works for me!', zh: '我都行！', role: 'action' },
              { en: 'You pick.', zh: '你来挑。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Deal! Do you eat spicy food, or should we keep it mild?',
          zh: '成交！你吃辣吗，还是咱们点不辣/微辣的？',
          rhythm: '**DEAL**! Do you **EAT** **SPI**-cy **FOOD**, or should we **KEEP** it **MILD**?',
          orderTip: '「keep it mild」= 保持清淡/微辣，点菜超好用！',
          blocks: [
            { en: 'Deal!', zh: '成交！', role: 'extra' },
            { en: 'Do you eat spicy food,', zh: '你吃辣吗，', role: 'action' },
            { en: 'or should we keep it mild?', zh: '还是咱们选微辣/不辣？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'A little spicy is great, not too hot.',
            zh: '微辣就很棒，别太辣就行。',
            rhythm: 'A **LIT**-tle **SPI**-cy is **GREAT**, not too **HOT**.',
            orderTip: '英文里形容辣既可以用「spicy」也可以用「hot」，口语里「not too hot」就是“别太辣”。',
            blocks: [
              { en: 'A little spicy', zh: '一点点辣', role: 'who' },
              { en: 'is great,', zh: '很棒，', role: 'action' },
              { en: 'not too hot.', zh: '别太辣。', role: 'extra' },
            ],
          },
          {
            en: "Let's keep it mild today, please.",
            zh: '今天咱们还是吃清淡不辣的吧。',
            rhythm: "Let's **KEEP** it **MILD** to-**DAY**, **PLEASE**.",
            orderTip: '直接顺着对方刚才说过的词块「keep it mild」接话，是最省力的“借词聊天法”！',
            blocks: [
              { en: "Let's keep it mild", zh: '咱们选清淡不辣的', role: 'action' },
              { en: 'today, please.', zh: '今天，麻烦啦。', role: 'time' },
            ],
          },
          {
            en: 'I love spicy food! The spicier, the better.',
            zh: '我超爱吃辣！越辣越爽。',
            rhythm: 'I **LOVE** **SPI**-cy **FOOD**! The **SPI**-ci-er, the **BET**-ter.',
            orderTip: '「The + 比较级, the better」= 越……越好！比如 The sooner, the better（越快越好）。',
            blocks: [
              { en: 'I love spicy food!', zh: '我爱吃辣！', role: 'action' },
              { en: 'The spicier, the better.', zh: '越辣越好。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Got it! I'll place the order now. It should arrive in twenty minutes.",
          zh: '收到！我现在就下单，大概二十分钟送到。',
          rhythm: '**GOT** it! I\'ll **PLACE** the **OR**-der **NOW**. It should ar-**RIVE** in **TWEN**-ty **MIN**-utes.',
          orderTip: '“下单”的地道搭配是「place the order」；「in + 时间」表示“在……时间之后（送到）”。',
          blocks: [
            { en: 'Got it!', zh: '收到！', role: 'extra' },
            { en: "I'll place the order now.", zh: '我现在下单。', role: 'action' },
            { en: 'It should arrive', zh: '应该会送到', role: 'what' },
            { en: 'in twenty minutes.', zh: '在二十分钟后。', role: 'time' },
          ],
        },
        options: [
          {
            en: "Awesome, I can't wait!",
            zh: '太棒了，我都等不及啦！',
            rhythm: "**AWE**-some, I **CAN'T** **WAIT**!",
            orderTip: '「I can\'t wait!」三个词表达满满的期待，吃饭、放假、收快递都能用！',
            blocks: [
              { en: 'Awesome,', zh: '太棒了，', role: 'extra' },
              { en: "I can't wait!", zh: '我等不及啦！', role: 'action' },
            ],
          },
          {
            en: 'Thanks! Let me pay my share later.',
            zh: '谢谢！回头我把我那份钱转你。',
            rhythm: '**THANKS**! Let me **PAY** my **SHARE** **LA**-ter.',
            orderTip: 'AA 制各自付自己的那一份，叫「pay my share」，既自然又礼貌！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'Let me pay', zh: '让我来付', role: 'action' },
              { en: 'my share later.', zh: '我那份，回头。', role: 'what' },
            ],
          },
          {
            en: "Perfect! I'll grab some drinks while we wait.",
            zh: '完美！趁等着我去拿点喝的。',
            rhythm: "**PER**-fect! I'll **GRAB** some **DRINKS** while we **WAIT**.",
            orderTip: '「while we wait」= 趁我们等着的时候，接在句尾特别顺滑！',
            blocks: [
              { en: 'Perfect!', zh: '完美！', role: 'extra' },
              { en: "I'll grab some drinks", zh: '我去拿点喝的', role: 'action' },
              { en: 'while we wait.', zh: '趁我们等待的时候。', role: 'time' },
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
    title: '周末怎么过 & 宅家追剧',
    subtitle: '轻松聊聊睡懒觉、看剧、没什么安排也很好',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Lily', role: '爱分享的朋友', avatar: '🌻' },
    turns: [
      {
        partnerLine: {
          en: 'Any fun plans for the weekend?',
          zh: '周末有什么好玩的安排吗？',
          rhythm: '**AN**-y **FUN** **PLANS** for the **WEEK**-end?',
          orderTip: '口语问周末安排不需要说 Do you have any plans...，直接丢出「Any fun plans for the weekend?」超地道！',
          blocks: [
            { en: 'Any fun plans', zh: '有什么好玩计划', role: 'what' },
            { en: 'for the weekend?', zh: '给这个周末的？', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Not really. I just want to sleep in.',
            zh: '倒也没啥安排，我就想睡个懒觉。',
            rhythm: 'Not **REAL**-ly. I just **WANT** to **SLEEP** **IN**.',
            orderTip: '「Not really」比直接说 No 柔和一百倍；「sleep in」= 睡懒觉/睡到自然醒！',
            blocks: [
              { en: 'Not really.', zh: '其实没啥。', role: 'extra' },
              { en: 'I just want', zh: '我只是想', role: 'action' },
              { en: 'to sleep in.', zh: '睡个懒觉。', role: 'what' },
            ],
          },
          {
            en: 'I might stay home and watch a show.',
            zh: '我可能会宅在家里追会儿剧。',
            rhythm: 'I **MIGHT** **STAY** **HOME** and **WATCH** a **SHOW**.',
            orderTip: '英文里“追剧/看节目”直接说「watch a show」就行，简单又地道！',
            blocks: [
              { en: 'I might', zh: '我可能', role: 'who' },
              { en: 'stay home', zh: '待在家里', role: 'action' },
              { en: 'and watch a show.', zh: '然后追会儿剧。', role: 'what' },
            ],
          },
          {
            en: 'I plan to tidy up my room a bit.',
            zh: '我打算稍微收拾一下房间。',
            rhythm: 'I **PLAN** to **TI**-dy **UP** my **ROOM** a **BIT**.',
            orderTip: '「tidy up」= 整理收拾；句尾加「a bit」（稍微/一点点）听起来更轻松不严肃。',
            blocks: [
              { en: 'I plan to', zh: '我打算', role: 'action' },
              { en: 'tidy up my room', zh: '收拾一下房间', role: 'what' },
              { en: 'a bit.', zh: '稍微。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Honestly, a slow weekend is the best. Are you watching anything good lately?",
          zh: '说真的，慢悠悠的周末最舒服了。你最近有在看什么好剧吗？',
          rhythm: "**HON**-est-ly, a **SLOW** **WEEK**-end is the **BEST**. Are you **WATCH**-ing an-y-thing **GOOD** **LATE**-ly?",
          orderTip: '「anything good」形容词放后面；「lately」（最近）放句尾！',
          blocks: [
            { en: 'Honestly, a slow weekend', zh: '说真的，慢悠悠的周末', role: 'who' },
            { en: 'is the best.', zh: '是最棒的。', role: 'action' },
            { en: 'Are you watching anything good', zh: '你在看什么好看的吗', role: 'what' },
            { en: 'lately?', zh: '最近？', role: 'time' },
          ],
        },
        options: [
          {
            en: "Not yet, do you have any good picks?",
            zh: '还没呢，你有什么好看的推荐吗？',
            rhythm: 'Not **YET**, do you **HAVE** an-y **GOOD** **PICKS**?',
            orderTip: '不用背 recommendation 那么长的词！口语里「good picks」（好推荐/精选）又短又潮！',
            blocks: [
              { en: 'Not yet,', zh: '还没有，', role: 'extra' },
              { en: 'do you have', zh: '你有没有', role: 'action' },
              { en: 'any good picks?', zh: '什么好推荐？', role: 'what' },
            ],
            wordNotes: {
              picks: { zh: '推荐/精选', tip: '代替超长单词 recommendation，超省力！' },
            },
          },
          {
            en: 'I like light comedies that make me laugh.',
            zh: '我喜欢能让人笑出来的轻松喜剧。',
            rhythm: 'I **LIKE** **LIGHT** **COM**-e-dies that **MAKE** me **LAUGH**.',
            orderTip: '「light comedies」= 轻喜剧；「make me laugh」= 逗我笑，超有生活感！',
            blocks: [
              { en: 'I like light comedies', zh: '我喜欢轻喜剧', role: 'action' },
              { en: 'that make me laugh.', zh: '能让我发笑的那种。', role: 'what' },
            ],
          },
          {
            en: "I've been watching short videos mostly.",
            zh: '我最近主要都在刷短视频。',
            rhythm: "I've been **WATCH**-ing **SHORT** **VID**-e-os **MOST**-ly.",
            orderTip: '「mostly」（主要/大多）直接甩在句子末尾，表达“最近大多都在干嘛”特别地道。',
            blocks: [
              { en: "I've been watching", zh: '我一直在看', role: 'action' },
              { en: 'short videos', zh: '短视频', role: 'what' },
              { en: 'mostly.', zh: '主要是。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "I'll send you a super cozy show later. It's easy to watch and really funny!",
          zh: '回头我发你一部超治愈的剧，很下饭又很好笑！',
          rhythm: "I'll **SEND** you a **SU**-per **CO**-zy **SHOW** **LA**-ter. It's **EA**-sy to **WATCH** and **REAL**-ly **FUN**-ny!",
          orderTip: '「easy to watch」= 很轻松下饭、不用动脑子看！',
          blocks: [
            { en: "I'll send you", zh: '我发给你', role: 'action' },
            { en: 'a super cozy show later.', zh: '一部超治愈的剧，待会儿。', role: 'what' },
            { en: "It's easy to watch", zh: '它看着很轻松', role: 'extra' },
            { en: 'and really funny!', zh: '而且真的很好笑！', role: 'extra' },
          ],
        },
        options: [
          {
            en: "Yes please! I'll add it to my list.",
            zh: '好呀太需要了！我把它加进片单里。',
            rhythm: "**YES** **PLEASE**! I'll **ADD** it to my **LIST**.",
            orderTip: '「Yes please!」是又礼貌又热情的“好呀麻烦你啦！”；「add it to my list」= 加入收藏/片单。',
            blocks: [
              { en: 'Yes please!', zh: '好呀麻烦啦！', role: 'extra' },
              { en: "I'll add it", zh: '我会把它加入', role: 'action' },
              { en: 'to my list.', zh: '我的清单里。', role: 'what' },
            ],
          },
          {
            en: 'Sounds right up my alley. Thanks!',
            zh: '听起来太合我胃口了，谢谢！',
            rhythm: '**SOUNDS** **RIGHT** up my **AL**-ley. **THANKS**!',
            orderTip: '「right up my alley」是一句超级加分的地道词块，意思是“正合我意/太对我的胃口了”！',
            blocks: [
              { en: 'Sounds', zh: '听起来', role: 'action' },
              { en: 'right up my alley.', zh: '正合我胃口。', role: 'what' },
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
            ],
          },
          {
            en: "Great! I'll check it out tonight.",
            zh: '太好了！我今晚就去看看。',
            rhythm: "**GREAT**! I'll **CHECK** it **OUT** to-**NIGHT**.",
            orderTip: '「check it out」= 去瞧瞧/去看看，看剧、逛店、试软件全都能用这 3 个词！',
            blocks: [
              { en: 'Great!', zh: '太好了！', role: 'extra' },
              { en: "I'll check it out", zh: '我会去看看它', role: 'action' },
              { en: 'tonight.', zh: '今晚。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Enjoy your weekend! Text me if you end up loving it.',
          zh: '周末愉快呀！要是你看了觉得超好看记得发消息告诉我。',
          rhythm: 'En-**JOY** your **WEEK**-end! **TEXT** me if you **END** up **LOV**-ing it.',
          orderTip: '「Text me」= 给我发微信/发消息；「end up + 动词ing」= 结果/最后竟然……。',
          blocks: [
            { en: 'Enjoy your weekend!', zh: '享受你的周末！', role: 'action' },
            { en: 'Text me', zh: '给我发消息', role: 'action' },
            { en: 'if you end up loving it.', zh: '如果你最后很喜欢它。', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'For sure! Have a wonderful weekend.',
            zh: '一定一定！祝你周末超开心。',
            rhythm: 'For **SURE**! Have a **WON**-der-ful **WEEK**-end.',
            orderTip: '「For sure!」= 必须的/一定！口语高频度第一梯队。',
            blocks: [
              { en: 'For sure!', zh: '一定的！', role: 'extra' },
              { en: 'Have a wonderful weekend.', zh: '祝你周末愉快。', role: 'action' },
            ],
          },
          {
            en: 'You too! Rest well and see you next week.',
            zh: '你也是！好好休息，下周见。',
            rhythm: '**YOU** **TOO**! **REST** **WELL** and **SEE** you **NEXT** **WEEK**.',
            orderTip: '别人祝你开心，直接「You too!」接住，再补一句「Rest well」（好好休息），温暖又省力！',
            blocks: [
              { en: 'You too!', zh: '你也是！', role: 'extra' },
              { en: 'Rest well', zh: '好好休息', role: 'action' },
              { en: 'and see you next week.', zh: '下周见。', role: 'time' },
            ],
          },
          {
            en: "I will! Can't wait to chat about it.",
            zh: '会的！等不及看完跟你一起吐槽/聊啦。',
            rhythm: "I **WILL**! **CAN'T** **WAIT** to **CHAT** a-**BOUT** it.",
            orderTip: '「chat about it」= 聊聊这件事，比 talk 更轻松愉快。',
            blocks: [
              { en: 'I will!', zh: '我会的！', role: 'who' },
              { en: "Can't wait", zh: '等不及', role: 'action' },
              { en: 'to chat about it.', zh: '聊聊它了。', role: 'what' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 2. 高频生活实用 ====================
  {
    id: 'life-cafe',
    category: 'life',
    type: 'dialogue',
    emoji: '☕',
    title: '咖啡馆轻松点一杯拿铁',
    subtitle: '选冰热、少冰少糖、堂食还是带走，一套全拿下',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Leo', role: '咖啡馆店员', avatar: '🧑‍🍳' },
    turns: [
      {
        partnerLine: {
          en: 'Hi there! Welcome in. What can I get for you today?',
          zh: '你好呀！欢迎光临。今天想喝点什么？',
          rhythm: '**HI** there! **WEL**-come **IN**. **WHAT** can I **GET** for you to-**DAY**?',
          orderTip: '国外咖啡店员最常问的就是「What can I get for you?」，意思就是“你想点什么？”，听到直接报饮料名就行！',
          blocks: [
            { en: 'Hi there! Welcome in.', zh: '你好！欢迎光临。', role: 'extra' },
            { en: 'What can I get', zh: '我可以给你拿点什么', role: 'action' },
            { en: 'for you today?', zh: '今天？', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Hi! Can I get an iced latte, please?',
            zh: '你好！可以给我来一杯冰拿铁吗？',
            rhythm: '**HI**! Can I **GET** an **ICED** **LAT**-te, **PLEASE**?',
            orderTip: '点单万能句型：忘记 I want，记住「Can I get + 想要的东西 + please?」，礼貌又像本地人！',
            blocks: [
              { en: 'Hi!', zh: '你好！', role: 'extra' },
              { en: 'Can I get', zh: '我可以要', role: 'action' },
              { en: 'an iced latte,', zh: '一杯冰拿铁，', role: 'what' },
              { en: 'please?', zh: '麻烦了？', role: 'extra' },
            ],
          },
          {
            en: "I'd like a hot Americano, please.",
            zh: '我想要一杯热美式，谢谢。',
            rhythm: "I'd **LIKE** a **HOT** A-mer-i-**CA**-no, **PLEASE**.",
            orderTip: '「I\'d like」就是 I would like 的缩写，念起来轻轻的“艾德莱克”，点餐永远不会出错！',
            blocks: [
              { en: "I'd like", zh: '我想要', role: 'action' },
              { en: 'a hot Americano,', zh: '一杯热美式，', role: 'what' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'Could I have a warm milk tea, please?',
            zh: '麻烦可以给我一杯温奶茶吗？',
            rhythm: 'Could I **HAVE** a **WARM** **MILK** **TEA**, **PLEASE**?',
            orderTip: '「Could I have...」也是超级温柔礼貌的点单开头，和 Can I get 可以互换。',
            blocks: [
              { en: 'Could I have', zh: '我可以要', role: 'action' },
              { en: 'a warm milk tea,', zh: '一杯温奶茶，', role: 'what' },
              { en: 'please?', zh: '麻烦啦？', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Sure thing! What size would you like? And is less ice or less sugar okay?',
          zh: '没问题！您要什么杯型？需要少冰或者少糖吗？',
          rhythm: '**SURE** **THING**! What **SIZE** would you **LIKE**? And is **LESS** **ICE** or **LESS** **SU**-gar o-**KAY**?',
          orderTip: '记住这俩“减配神器”：「less ice」（少冰）、「less sugar」（少糖），no ice（去冰）！',
          blocks: [
            { en: 'Sure thing!', zh: '没问题！', role: 'extra' },
            { en: 'What size would you like?', zh: '您要什么杯型？', role: 'what' },
            { en: 'And is less ice or less sugar okay?', zh: '需要少冰或少糖吗？', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'Medium, please. With less ice and half sugar.',
            zh: '中杯就好，麻烦少冰半糖。',
            rhythm: '**ME**-di-um, **PLEASE**. With **LESS** **ICE** and **HALF** **SU**-gar.',
            orderTip: '不用说完整长句！直接「杯型 + with + 定制要求」：with less ice（加少冰）、half sugar（半糖），干净利落！',
            blocks: [
              { en: 'Medium, please.', zh: '中杯，谢谢。', role: 'what' },
              { en: 'With less ice', zh: '要少冰', role: 'extra' },
              { en: 'and half sugar.', zh: '和半糖。', role: 'extra' },
            ],
          },
          {
            en: 'A small one, please. No sugar for me.',
            zh: '小杯就行，我不要加糖。',
            rhythm: 'A **SMALL** one, **PLEASE**. **NO** **SU**-gar for **ME**.',
            orderTip: '「No sugar for me」= 我不加糖，在后面加个「for me」听起来特别客气顺耳。',
            blocks: [
              { en: 'A small one, please.', zh: '一小杯，麻烦了。', role: 'what' },
              { en: 'No sugar for me.', zh: '我不要糖。', role: 'extra' },
            ],
          },
          {
            en: 'Large, please. Regular sweetness is fine.',
            zh: '大杯吧，正常甜度就可以。',
            rhythm: '**LARGE**, **PLEASE**. **REG**-u-lar **SWEET**-ness is **FINE**.',
            orderTip: '“正常糖/正常冰”用「regular」（常规的）来表示，超级好记！',
            blocks: [
              { en: 'Large, please.', zh: '大杯，谢谢。', role: 'what' },
              { en: 'Regular sweetness', zh: '正常甜度', role: 'who' },
              { en: 'is fine.', zh: '就可以。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Got it! Is that for here or to go?',
          zh: '好嘞！这是在这里喝，还是打包带走？',
          rhythm: '**GOT** it! Is **THAT** for **HERE** or to **GO**?',
          orderTip: '国外点餐 100% 会听到的灵魂二选一：「for here」（堂食）还是「to go」（打包带走）！',
          blocks: [
            { en: 'Got it!', zh: '记下啦！', role: 'extra' },
            { en: 'Is that', zh: '这杯是', role: 'who' },
            { en: 'for here', zh: '堂食', role: 'what' },
            { en: 'or to go?', zh: '还是带走？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'For here, please. I want to sit for a bit.',
            zh: '在这喝，我想坐一会儿。',
            rhythm: 'For **HERE**, **PLEASE**. I **WANT** to **SIT** for a **BIT**.',
            orderTip: '「for a bit」= 一小会儿，用在 sit / rest / wait 后面都超地道！',
            blocks: [
              { en: 'For here, please.', zh: '在这里喝，谢谢。', role: 'what' },
              { en: 'I want to sit', zh: '我想坐着', role: 'action' },
              { en: 'for a bit.', zh: '一小会儿。', role: 'time' },
            ],
          },
          {
            en: 'To go, please. Can I also get a napkin?',
            zh: '打包带走，能顺便给我张纸巾吗？',
            rhythm: 'To **GO**, **PLEASE**. Can I **AL**-so get a **NAP**-kin?',
            orderTip: '顺便再要一样小东西：直接用「Can I also get + 物品?」，超实用！',
            blocks: [
              { en: 'To go, please.', zh: '打包带走，谢谢。', role: 'what' },
              { en: 'Can I also get', zh: '我还能顺便要', role: 'action' },
              { en: 'a napkin?', zh: '一张餐巾纸吗？', role: 'what' },
            ],
          },
          {
            en: 'To go, please. That is all for today.',
            zh: '带走就行，今天就点这些。',
            rhythm: 'To **GO**, **PLEASE**. **THAT** is **ALL** for to-**DAY**.',
            orderTip: '「That is all」（就这些啦）用来结束点单，店员立刻就明白可以结账了！',
            blocks: [
              { en: 'To go, please.', zh: '打包带走，谢谢。', role: 'what' },
              { en: 'That is all', zh: '就这些了', role: 'action' },
              { en: 'for today.', zh: '今天。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "That'll be five dollars. You can tap your card right here!",
          zh: '一共 5 美元，您可以在这里刷一下卡！',
          rhythm: "That'll be **FIVE** **DOL**-lars. You can **TAP** your **CARD** right **HERE**!",
          orderTip: '「tap your card」= 轻碰/闪付刷卡（现在国外基本都用 tap 而不是 swipe 划卡啦）。',
          blocks: [
            { en: "That'll be five dollars.", zh: '一共 5 美元。', role: 'what' },
            { en: 'You can tap your card', zh: '您可以感应刷卡', role: 'action' },
            { en: 'right here!', zh: '就在这里！', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'Sure, here you go. Thank you!',
            zh: '好的给你，谢谢啦！',
            rhythm: '**SURE**, **HERE** you **GO**. **THANK** you!',
            orderTip: '递东西、付钱时永远万能的三个词：「Here you go!」（给你/拿好）。',
            blocks: [
              { en: 'Sure,', zh: '好的，', role: 'extra' },
              { en: 'here you go.', zh: '给你。', role: 'action' },
              { en: 'Thank you!', zh: '谢谢！', role: 'extra' },
            ],
          },
          {
            en: 'Can I pay with my phone?',
            zh: '我可以用手机支付吗？',
            rhythm: 'Can I **PAY** with my **PHONE**?',
            orderTip: '问支付方式：「Can I pay with + 工具?」（phone / card / cash），简单 6 个词走遍全球！',
            blocks: [
              { en: 'Can I pay', zh: '我可以付款吗', role: 'action' },
              { en: 'with my phone?', zh: '用我的手机？', role: 'what' },
            ],
          },
          {
            en: 'Great, no receipt needed. Thanks!',
            zh: '好的，不用小票啦，谢谢！',
            rhythm: '**GREAT**, no re-**CEIPT** **NEED**-ed. **THANKS**!',
            orderTip: '注意「receipt」（小票）里的字母 p 是哑巴，**完全不发音**，读作 /rɪˈsiːt/！',
            blocks: [
              { en: 'Great,', zh: '太好了，', role: 'extra' },
              { en: 'no receipt needed.', zh: '不需要小票。', role: 'what' },
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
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
    title: '逛街买东西 · 随便看看 & 找尺码',
    subtitle: '社恐逛街必备：礼貌谢绝推销、问尺码、试穿',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Amy', role: '热情的店员', avatar: '👗' },
    turns: [
      {
        partnerLine: {
          en: 'Hello! Let me know if you need help finding anything.',
          zh: '你好！如果找什么东西需要帮忙随时叫我哦。',
          rhythm: 'Hel-**LO**! Let me **KNOW** if you **NEED** **HELP** **FIND**-ing an-y-thing.',
          orderTip: '「Let me know if...」= 如果……请告诉我，逛街、工作邮件里天天见！',
          blocks: [
            { en: 'Hello!', zh: '你好！', role: 'extra' },
            { en: 'Let me know', zh: '告诉我一声', role: 'action' },
            { en: 'if you need help', zh: '如果你需要帮忙', role: 'extra' },
            { en: 'finding anything.', zh: '找任何东西。', role: 'what' },
          ],
        },
        options: [
          {
            en: "Thanks! I'm just looking around for now.",
            zh: '谢谢！我先随便逛逛看看。',
            rhythm: "**THANKS**! I'm just **LOOK**-ing a-**ROUND** for **NOW**.",
            orderTip: '社恐逛街第一救命句：「I\'m just looking around」（我就随便看看），店员立马微笑走开不打扰！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: "I'm just looking around", zh: '我就随便逛逛', role: 'action' },
              { en: 'for now.', zh: '暂时。', role: 'time' },
            ],
          },
          {
            en: 'Actually, do you have this in a medium?',
            zh: '其实有的，请问这件有中码吗？',
            rhythm: '**AC**-tu-al-ly, do you **HAVE** **THIS** in a **ME**-di-um?',
            orderTip: '问尺码和颜色都用「in + 尺码/颜色」：in a medium（中码）、in black（黑色）！',
            blocks: [
              { en: 'Actually,', zh: '其实，', role: 'extra' },
              { en: 'do you have this', zh: '你们有这件吗', role: 'action' },
              { en: 'in a medium?', zh: '中码的？', role: 'what' },
            ],
          },
          {
            en: "I'm looking for a warm sweater.",
            zh: '我想找一件暖和点的毛衣。',
            rhythm: "I'm **LOOK**-ing for a **WARM** **SWEAT**-er.",
            orderTip: '「I\'m looking for + 想要的东西」= 我在找……，简单直给！',
            blocks: [
              { en: "I'm looking for", zh: '我在找', role: 'action' },
              { en: 'a warm sweater.', zh: '一件暖和的毛衣。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Yes, we do! Here is a medium. Would you like to try it on?',
          zh: '有的！这件就是中码。你想试穿一下吗？',
          rhythm: '**YES**, we **DO**! **HERE** is a **ME**-di-um. Would you **LIKE** to **TRY** it **ON**?',
          orderTip: '「try it on」= 试穿它！记住代词 it 必须夹在 try 和 on 中间哦。',
          blocks: [
            { en: 'Yes, we do!', zh: '是的，我们有！', role: 'extra' },
            { en: 'Here is a medium.', zh: '这是一件中码。', role: 'what' },
            { en: 'Would you like to try it on?', zh: '你想试穿一下吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Yes, please! Where are the fitting rooms?',
            zh: '好呀麻烦了！请问试衣间在哪？',
            rhythm: '**YES**, **PLEASE**! **WHERE** are the **FIT**-ting **ROOMS**?',
            orderTip: '试衣间叫「fitting room」，记住“合身(fit)的房间”！',
            blocks: [
              { en: 'Yes, please!', zh: '好的谢谢！', role: 'extra' },
              { en: 'Where are', zh: '在哪里', role: 'action' },
              { en: 'the fitting rooms?', zh: '试衣间？', role: 'what' },
            ],
          },
          {
            en: 'Do you also have this in another color?',
            zh: '请问这件还有别的颜色吗？',
            rhythm: 'Do you **AL**-so **HAVE** **THIS** in a-**NOTH**-er **COL**-or?',
            orderTip: '套用刚才的「in + 颜色」积木，把颜色换成「another color」（另一种颜色）！',
            blocks: [
              { en: 'Do you also have this', zh: '你们这件还有吗', role: 'action' },
              { en: 'in another color?', zh: '别的颜色的？', role: 'what' },
            ],
          },
          {
            en: 'How much is this one, by the way?',
            zh: '顺便问一下，这件多少钱呀？',
            rhythm: 'How **MUCH** is **THIS** one, by the **WAY**?',
            orderTip: '「by the way」（顺便问一下）放句尾，问价格就不会显得太突兀！',
            blocks: [
              { en: 'How much is this one,', zh: '这件多少钱，', role: 'what' },
              { en: 'by the way?', zh: '顺便问下？', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "It's forty dollars, and it's on sale today! How did it fit?",
          zh: '这件 40 美元，今天正好打折！刚才试穿合身吗？',
          rhythm: "It's **FOR**-ty **DOL**-lars, and it's on **SALE** to-**DAY**! How did it **FIT**?",
          orderTip: '「on sale」= 在打折促销；「How did it fit?」= 穿着合身吗？',
          blocks: [
            { en: "It's forty dollars,", zh: '它是 40 美元，', role: 'what' },
            { en: "and it's on sale today!", zh: '而且今天在打折！', role: 'time' },
            { en: 'How did it fit?', zh: '穿着合身吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: "It fits really well! I'll take it.",
            zh: '特别合身！我就买这件了。',
            rhythm: "It **FITS** **REAL**-ly **WELL**! I'll **TAKE** it.",
            orderTip: '买东西说“我要这个”，老外很少说 I will buy it，几乎都说「I\'ll take it」——3 个词搞定！',
            blocks: [
              { en: 'It fits really well!', zh: '它特别合身！', role: 'action' },
              { en: "I'll take it.", zh: '我买了。', role: 'what' },
            ],
          },
          {
            en: "It's a little tight. Can I try a large?",
            zh: '有点紧呢，我能试一下大码吗？',
            rhythm: "It's a **LIT**-tle **TIGHT**. Can I **TRY** a **LARGE**?",
            orderTip: '试穿两句万能反馈：「a little tight」（有点紧）或「a little loose」（有点松）。',
            blocks: [
              { en: "It's a little tight.", zh: '它有点紧。', role: 'who' },
              { en: 'Can I try a large?', zh: '我能试试大码吗？', role: 'action' },
            ],
          },
          {
            en: "It's cute, but I'll think about it first.",
            zh: '挺好看的，不过我先考虑一下。',
            rhythm: "It's **CUTE**, but I'll **THINK** a-**BOUT** it **FIRST**.",
            orderTip: '礼貌不买的终极金句：「I\'ll think about it first」（我先考虑考虑），完全不尴尬！',
            blocks: [
              { en: "It's cute,", zh: '挺好看的，', role: 'who' },
              { en: "but I'll think about it", zh: '但我再想想', role: 'action' },
              { en: 'first.', zh: '先。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'No problem at all! Let me know if you need anything else.',
          zh: '完全没问题！还需要啥随时喊我哦。',
          rhythm: 'No **PROB**-lem at **ALL**! Let me **KNOW** if you **NEED** an-y-thing **ELSE**.',
          orderTip: '「anything else」= 其他任何东西，else 永远跟在 anything / something 后面。',
          blocks: [
            { en: 'No problem at all!', zh: '完全没问题！', role: 'extra' },
            { en: 'Let me know', zh: '告诉我', role: 'action' },
            { en: 'if you need anything else.', zh: '如果你还需要别的。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Thank you so much for your help!',
            zh: '太感谢你的帮忙啦！',
            rhythm: '**THANK** you so **MUCH** for your **HELP**!',
            orderTip: '「Thank you for + 名词」表达具体感谢，加上「so much」温度翻倍！',
            blocks: [
              { en: 'Thank you so much', zh: '非常感谢你', role: 'action' },
              { en: 'for your help!', zh: '为了你的帮助！', role: 'what' },
            ],
          },
          {
            en: "That's all for now. Have a nice day!",
            zh: '先这些就好，祝你今天愉快！',
            rhythm: "That's **ALL** for **NOW**. Have a **NICE** **DAY**!",
            orderTip: '「for now」（目前/暂时）+「Have a nice day!」，最体面的礼貌告别！',
            blocks: [
              { en: "That's all for now.", zh: '目前就这些啦。', role: 'extra' },
              { en: 'Have a nice day!', zh: '祝你今天愉快！', role: 'action' },
            ],
          },
          {
            en: 'Thanks! Do you have a small bag for this?',
            zh: '谢谢！能给我一个小袋子装一下吗？',
            rhythm: '**THANKS**! Do you **HAVE** a **SMALL** **BAG** for **THIS**?',
            orderTip: '「Do you have + 物品 + for this?」= 你有给这个用的……吗？实用度满分！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'Do you have a small bag', zh: '你有小袋子吗', role: 'action' },
              { en: 'for this?', zh: '装这个的？', role: 'what' },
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
    title: '旅行酒店入住 & 问 Wi-Fi 早餐',
    subtitle: '出国旅游最实用的 4 轮对话，背会这一套就能安心住店',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Emma', role: '酒店前台', avatar: '🛎️' },
    turns: [
      {
        partnerLine: {
          en: 'Welcome to our hotel! Are you checking in today?',
          zh: '欢迎入住我们酒店！您今天是办理入住吗？',
          rhythm: '**WEL**-come to our ho-**TEL**! Are you **CHECK**-ing **IN** to-**DAY**?',
          orderTip: '入住叫「check in」，退房叫「check out」，一对词块走天下！',
          blocks: [
            { en: 'Welcome to our hotel!', zh: '欢迎来到我们酒店！', role: 'extra' },
            { en: 'Are you checking in', zh: '您是来办理入住的吗', role: 'action' },
            { en: 'today?', zh: '今天？', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Hi! Yes, I have a booking under Chen.',
            zh: '你好！是的，我用陈这个姓预订了房间。',
            rhythm: '**HI**! **YES**, I **HAVE** a **BOOK**-ing **UN**-der **CHEN**.',
            orderTip: '记「booking」代替难读的 reservation！用谁的名字订的，就说「under + 你的姓」。',
            blocks: [
              { en: 'Hi! Yes,', zh: '你好！是的，', role: 'extra' },
              { en: 'I have a booking', zh: '我有一个预订', role: 'action' },
              { en: 'under Chen.', zh: '在 Chen 这个名字下。', role: 'what' },
            ],
          },
          {
            en: "Yes, I'd like to check in, please.",
            zh: '是的，麻烦帮我办理一下入住。',
            rhythm: "**YES**, I'd **LIKE** to **CHECK** **IN**, **PLEASE**.",
            orderTip: '顺着前台的词说「I\'d like to check in」，零记忆成本！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: "I'd like to check in,", zh: '我想办理入住，', role: 'action' },
              { en: 'please.', zh: '麻烦啦。', role: 'extra' },
            ],
          },
          {
            en: 'Hi! Here is my passport for check-in.',
            zh: '你好！这是我办入住用的护照。',
            rhythm: '**HI**! **HERE** is my **PASS**-port for **CHECK**-in.',
            orderTip: '边递护照边说「Here is my passport」，哪怕紧张也能稳稳接住！',
            blocks: [
              { en: 'Hi!', zh: '你好！', role: 'extra' },
              { en: 'Here is my passport', zh: '这是我的护照', role: 'what' },
              { en: 'for check-in.', zh: '用来办入住。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Found it! Here is your room key. You're in room four zero five.",
          zh: '找到啦！这是您的房卡，您在 405 房间。',
          rhythm: '**FOUND** it! **HERE** is your **ROOM** **KEY**. You\'re in **ROOM** **FOUR** **ZE**-ro **FIVE**.',
          orderTip: '房间号一般一位一位拆着读：405 读作 four zero five（或 four oh five）。',
          blocks: [
            { en: 'Found it!', zh: '找到了！', role: 'action' },
            { en: 'Here is your room key.', zh: '这是您的房卡。', role: 'what' },
            { en: "You're in room four zero five.", zh: '您在 405 房间。', role: 'extra' },
          ],
        },
        options: [
          {
            en: "Thank you! What's the Wi-Fi password?",
            zh: '谢谢！请问 Wi-Fi 密码是什么呀？',
            rhythm: "**THANK** you! **WHAT'S** the **WI**-Fi **PASS**-word?",
            orderTip: '住店第一刚需句：「What\'s the Wi-Fi password?」，4 个词直接搞定！',
            blocks: [
              { en: 'Thank you!', zh: '谢谢！', role: 'extra' },
              { en: "What's", zh: '什么是', role: 'action' },
              { en: 'the Wi-Fi password?', zh: 'Wi-Fi 密码？', role: 'what' },
            ],
          },
          {
            en: 'Thanks! What time is breakfast?',
            zh: '谢谢！请问早餐是几点呀？',
            rhythm: '**THANKS**! **WHAT** **TIME** is **BREAK**-fast?',
            orderTip: '问任何事情几点开始，直接用「What time is + 事情?」，超好用！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'What time is', zh: '几点是', role: 'time' },
              { en: 'breakfast?', zh: '早餐？', role: 'what' },
            ],
          },
          {
            en: 'Great! Which way is the elevator?',
            zh: '太好了！请问电梯往哪边走？',
            rhythm: '**GREAT**! **WHICH** **WAY** is the **EL**-e-va-tor?',
            orderTip: '问路万能句型：「Which way is + 地点?」（……往哪边走？），比 How can I get to 短一半！',
            blocks: [
              { en: 'Great!', zh: '太好了！', role: 'extra' },
              { en: 'Which way is', zh: '哪边是', role: 'action' },
              { en: 'the elevator?', zh: '电梯？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Breakfast is from seven to ten, and the Wi-Fi code is on your key card.',
          zh: '早餐是 7 点到 10 点，Wi-Fi 密码就印在您的房卡套上哦。',
          rhythm: '**BREAK**-fast is from **SEV**-en to **TEN**, and the **WI**-Fi **CODE** is on your **KEY** **CARD**.',
          orderTip: '「from A to B」= 从几点到几点；「on your key card」= 印在你的房卡上。',
          blocks: [
            { en: 'Breakfast is', zh: '早餐时间是', role: 'who' },
            { en: 'from seven to ten,', zh: '从 7 点到 10 点，', role: 'time' },
            { en: 'and the Wi-Fi code is', zh: '而且 Wi-Fi 密码', role: 'what' },
            { en: 'on your key card.', zh: '就在房卡上。', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'Oh, I see it! What time is check-out?',
            zh: '哦我看到啦！请问几点退房呀？',
            rhythm: '**OH**, I **SEE** it! **WHAT** **TIME** is **CHECK**-out?',
            orderTip: '再次复用「What time is...」积木，把 breakfast 换成 check-out，学一顶十！',
            blocks: [
              { en: 'Oh, I see it!', zh: '哦，我看到了！', role: 'action' },
              { en: 'What time is check-out?', zh: '退房是几点？', role: 'time' },
            ],
          },
          {
            en: 'Got it, thanks! Is there a convenience store nearby?',
            zh: '明白谢谢！附近有便利店吗？',
            rhythm: '**GOT** it, **THANKS**! Is there a con-**VE**-nience **STORE** near-**BY**?',
            orderTip: '问附近有什么：「Is there a + 地方 + nearby?」，找地铁、便利店、药店全靠它！',
            blocks: [
              { en: 'Got it, thanks!', zh: '知道了，谢谢！', role: 'extra' },
              { en: 'Is there a convenience store', zh: '那里有便利店吗', role: 'what' },
              { en: 'nearby?', zh: '在附近？', role: 'extra' },
            ],
          },
          {
            en: 'That is super clear. Thank you!',
            zh: '讲得太清楚了，谢谢你！',
            rhythm: '**THAT** is **SU**-per **CLEAR**. **THANK** you!',
            orderTip: '夸别人解释清楚，说「That is super clear」比 I understand 更真诚友好。',
            blocks: [
              { en: 'That is', zh: '那真是', role: 'who' },
              { en: 'super clear.', zh: '超级清楚。', role: 'what' },
              { en: 'Thank you!', zh: '谢谢！', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Check-out is at noon. Enjoy your stay with us!",
          zh: '退房是中午 12 点。祝您在这里住得愉快！',
          rhythm: '**CHECK**-out is at **NOON**. En-**JOY** your **STAY** with **US**!',
          orderTip: '「at noon」= 在中午 12 点；「Enjoy your stay!」是酒店最经典的祝福语。',
          blocks: [
            { en: 'Check-out is at noon.', zh: '退房在中午 12 点。', role: 'time' },
            { en: 'Enjoy your stay', zh: '祝您入住愉快', role: 'action' },
            { en: 'with us!', zh: '在我们这里！', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'Thank you! Have a great day.',
            zh: '谢谢你！祝你今天愉快。',
            rhythm: '**THANK** you! Have a **GREAT** **DAY**.',
            orderTip: '最稳的礼貌收尾，简单两小块，微笑说出就满分！',
            blocks: [
              { en: 'Thank you!', zh: '谢谢你！', role: 'extra' },
              { en: 'Have a great day.', zh: '祝你有美好的一天。', role: 'action' },
            ],
          },
          {
            en: 'Awesome, thanks a lot!',
            zh: '太棒了，多谢啦！',
            rhythm: '**AWE**-some, **THANKS** a **LOT**!',
            orderTip: '「thanks a lot」轻轻连读像 thanks-a-lot，真诚又好念！',
            blocks: [
              { en: 'Awesome,', zh: '太棒了，', role: 'extra' },
              { en: 'thanks a lot!', zh: '非常感谢！', role: 'action' },
            ],
          },
          {
            en: "Thanks! I'm excited to rest.",
            zh: '谢谢！好期待回房间休息一下。',
            rhythm: "**THANKS**! I'm ex-**CI**-ted to **REST**.",
            orderTip: '「I\'m excited to + 动词」= 我好期待去……，心情立马传递出来。',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: "I'm excited", zh: '我很期待', role: 'who' },
              { en: 'to rest.', zh: '去休息。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 3. 超短万能金句（3~6词脱口而出） ====================
  {
    id: 'short-react',
    category: 'short',
    type: 'phrases',
    emoji: '💬',
    title: '万能接话 5 连击（3~5 词）',
    subtitle: '聊任何话题都能顺口接住，彻底告别只会说 OK / Yes',
    duration: '约 2 分钟',
    level: '超短秒会',
    phrases: [
      {
        context: '朋友提议“今晚去吃面吧”，你觉得挺好：',
        en: 'Sounds good to me.',
        zh: '听起来不错，我没意见。',
        rhythm: '**SOUNDS** **GOOD** to **ME**.',
        orderTip: '省掉了开头的 It，直接 4 个词「Sounds good to me」，比 OK 温暖十倍！',
        blocks: [
          { en: 'Sounds good', zh: '听起来不错', role: 'action' },
          { en: 'to me.', zh: '对我来说。', role: 'who' },
        ],
      },
      {
        context: '别人做了一个很明智的决定（比如灯坏了就不硬看书）：',
        en: 'Good call!',
        zh: '明智的决定！/ 好主意！',
        rhythm: '**GOOD** **CALL**!',
        orderTip: '只有 2 个词！这里的 call 不是打电话，而是“判断/决定”。',
        blocks: [
          { en: 'Good', zh: '很好的', role: 'extra' },
          { en: 'call!', zh: '决定！', role: 'what' },
        ],
        wordNotes: {
          call: { zh: '决定/判断', tip: '固定搭配 Good call = 好决定' },
        },
      },
      {
        context: '对方的理由说得通，你表示理解并接受：',
        en: 'Fair enough.',
        zh: '有道理，行吧。',
        rhythm: '**FAIR** e-**NOUGH**.',
        orderTip: '老外每天说十遍的神仙短语！别人解释完原因，回一句「Fair enough」显得英语超地道。',
        blocks: [
          { en: 'Fair', zh: '公平合理的', role: 'what' },
          { en: 'enough.', zh: '足够了（有道理）。', role: 'extra' },
        ],
      },
      {
        context: '听懂了别人的解释，想说“原来如此，讲得通”：',
        en: 'That makes sense.',
        zh: '这讲得通 / 难怪呢。',
        rhythm: '**THAT** **MAKES** **SENSE**.',
        orderTip: '别只会说 I see！听懂原理或建议时说「That makes sense」超自然。',
        blocks: [
          { en: 'That', zh: '那个', role: 'who' },
          { en: 'makes sense.', zh: '有道理/说得通。', role: 'action' },
        ],
      },
      {
        context: '对方跟你道谢或道歉，你想说“完全没事别放心里”：',
        en: 'No worries at all.',
        zh: '完全没关系 / 别担心。',
        rhythm: 'No **WOR**-ries at **ALL**.',
        orderTip: '「No worries」已经很亲切，后面加上「at all」（一点也不），语气立刻温柔满分！',
        blocks: [
          { en: 'No worries', zh: '别担心/没事', role: 'action' },
          { en: 'at all.', zh: '完全（不）。', role: 'extra' },
        ],
      },
    ],
  },

  {
    id: 'short-mood',
    category: 'short',
    type: 'phrases',
    emoji: '🫧',
    title: '表达状态 5 连击（3~5 词）',
    subtitle: '累了、想歇会、有同感、不着急，张嘴就能说',
    duration: '约 2 分钟',
    level: '超短秒会',
    phrases: [
      {
        context: '忙了一整天，累得电量彻底归零时：',
        en: "I'm wiped out.",
        zh: '我彻底累瘫了。',
        rhythm: "I'm **WIPED** **OUT**.",
        orderTip: '比 I\'m very tired 地道一百倍！wiped out 就像电池被“擦空/耗光”了。',
        blocks: [
          { en: "I'm", zh: '我是', role: 'who' },
          { en: 'wiped out.', zh: '电量耗尽/累瘫了。', role: 'action' },
        ],
      },
      {
        context: '盯电脑太久，想小小休息一下：',
        en: 'I need a break.',
        zh: '我需要歇一会儿。',
        rhythm: 'I **NEED** a **BREAK**.',
        orderTip: '「need a break」像一个整体积木，工作、学习、聊天时随时可用。',
        blocks: [
          { en: 'I need', zh: '我需要', role: 'action' },
          { en: 'a break.', zh: '一次休息。', role: 'what' },
        ],
      },
      {
        context: '朋友说“我好想睡懒觉”，你狠狠共鸣：',
        en: 'Same here!',
        zh: '我也是！/ 一模一样！',
        rhythm: '**SAME** **HERE**!',
        orderTip: '比 Me too 更轻快地道，只有 2 个词，脱口而出零负担！',
        blocks: [
          { en: 'Same', zh: '一样的', role: 'what' },
          { en: 'here!', zh: '我这边也是！', role: 'extra' },
        ],
      },
      {
        context: '别人问“还要再加点水/再点点什么吗”，你暂时够了：',
        en: "I'm good for now.",
        zh: '我目前够了，谢谢。',
        rhythm: "I'm **GOOD** for **NOW**.",
        orderTip: '「I\'m good」在拒绝别人递东西时意思就是“不用啦我够了”，非常礼貌！',
        blocks: [
          { en: "I'm good", zh: '我够了/挺好的', role: 'who' },
          { en: 'for now.', zh: '目前来说。', role: 'time' },
        ],
      },
      {
        context: '别人有点赶、怕让你等，你安慰对方别着急：',
        en: 'Take your time.',
        zh: '慢慢来，不着急。',
        rhythm: '**TAKE** your **TIME**.',
        orderTip: '千万别说 Don\'t worry slowly！「Take your time」这三个词温柔又地道。',
        blocks: [
          { en: 'Take', zh: '慢慢用', role: 'action' },
          { en: 'your time.', zh: '你的时间（不急）。', role: 'what' },
        ],
      },
    ],
  },

  {
    id: 'short-rescue',
    category: 'short',
    type: 'phrases',
    emoji: '🛟',
    title: '开口救场 5 连击（社恐护身符）',
    subtitle: '脑子突然卡壳、没听清、说错词？这 5 句帮你优雅救场',
    duration: '约 2 分钟',
    level: '超短秒会',
    phrases: [
      {
        context: '需要对方稍微等一下（比如找东西或翻手机）：',
        en: 'Hold on a second.',
        zh: '稍微等我一下下。',
        rhythm: '**HOLD** **ON** a **SEC**-ond.',
        orderTip: '比 Wait a minute 更客气自然，on 和 a 轻轻连读成 on-a！',
        blocks: [
          { en: 'Hold on', zh: '稍等一下', role: 'action' },
          { en: 'a second.', zh: '一秒钟。', role: 'time' },
        ],
      },
      {
        context: '一时想不起某个词，需要 2 秒缓冲思考：',
        en: 'Let me think.',
        zh: '让我想一下。',
        rhythm: '**LET** me **THINK**.',
        orderTip: '开口卡壳时千万别僵住！大声说一句「Let me think」就能给自己争取思考时间，反而显自然！',
        blocks: [
          { en: 'Let me', zh: '让我', role: 'action' },
          { en: 'think.', zh: '想一想。', role: 'what' },
        ],
      },
      {
        context: '不小心说错个词或弄错小事，轻松化解尴尬：',
        en: 'My bad!',
        zh: '我的锅 / 不好意思搞错了！',
        rhythm: '**MY** **BAD**!',
        orderTip: '超级可爱的 2 词救场句！说错小事时笑着说「My bad!」，气氛立马轻松。',
        blocks: [
          { en: 'My', zh: '我的', role: 'who' },
          { en: 'bad!', zh: '小失误！', role: 'what' },
        ],
      },
      {
        context: '对方帮了你一个小忙或给了一个好提示：',
        en: 'That helps a lot.',
        zh: '这帮大忙了！',
        rhythm: '**THAT** **HELPS** a **LOT**.',
        orderTip: '用「That helps a lot」夸赞对方的帮助，比单纯说 Thank you 更暖心！',
        blocks: [
          { en: 'That helps', zh: '那个很有帮助', role: 'action' },
          { en: 'a lot.', zh: '非常多。', role: 'extra' },
        ],
      },
      {
        context: '没听清对方刚说的话，请对方礼貌再说一遍：',
        en: 'Could you repeat that?',
        zh: '请问能再重复一遍吗？',
        rhythm: 'Could you re-**PEAT** **THAT**?',
        orderTip: '听不懂绝不丢人！礼貌说出这 4 个词，对方一定会放慢语速重新讲一遍。',
        blocks: [
          { en: 'Could you', zh: '你可以', role: 'who' },
          { en: 'repeat that?', zh: '重复一下刚才那句吗？', role: 'action' },
        ],
      },
    ],
  },

  // ==================== 4. 学习/科研/轻职场寒暄 ====================
  {
    id: 'work-greet',
    category: 'work',
    type: 'dialogue',
    emoji: '👋',
    title: '实验室 / 会议破冰打招呼',
    subtitle: '第一次见同行或工程师，不冷场、自然寒暄 3 句',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Alex', role: '海外同行工程师', avatar: '🧑‍💻' },
    turns: [
      {
        partnerLine: {
          en: "Hi! I'm Alex. Nice to finally meet you!",
          zh: '你好！我是 Alex，很高兴终于见到你了！',
          rhythm: "**HI**! I'm **AL**-ex. **NICE** to **FI**-nal-ly **MEET** you!",
          orderTip: '前面加个「finally」表示“之前邮件/群里聊过，今天终于见到本人啦”，很亲切。',
          blocks: [
            { en: "Hi! I'm Alex.", zh: '你好！我是 Alex。', role: 'who' },
            { en: 'Nice to finally meet you!', zh: '很高兴终于见到你！', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Hi Alex! Nice to meet you too.',
            zh: '你好 Alex！我也很高兴见到你。',
            rhythm: '**HI** **AL**-ex! **NICE** to **MEET** you **TOO**.',
            orderTip: '打招呼叫一下对方名字，瞬间拉近距离！',
            blocks: [
              { en: 'Hi Alex!', zh: '你好 Alex！', role: 'extra' },
              { en: 'Nice to meet you too.', zh: '我也很高兴认识你。', role: 'action' },
            ],
          },
          {
            en: 'Great to meet you! Thanks for joining today.',
            zh: '很高兴认识你！谢谢你今天来参加。',
            rhythm: '**GREAT** to **MEET** you! **THANKS** for **JOIN**-ing to-**DAY**.',
            orderTip: '开线上会超好用的一句：「Thanks for joining today」（谢谢今天参会）。',
            blocks: [
              { en: 'Great to meet you!', zh: '很高兴见到你！', role: 'action' },
              { en: 'Thanks for joining today.', zh: '谢谢今天加入。', role: 'time' },
            ],
          },
          {
            en: "Hi! I've heard a lot about your work.",
            zh: '你好！久仰大名，常听说你的工作。',
            rhythm: "**HI**! I've **HEARD** a **LOT** a-**BOUT** your **WORK**.",
            orderTip: '社交加分句：「I\'ve heard a lot about your work」（听说过很多你的成果），对方听了肯定开心！',
            blocks: [
              { en: 'Hi!', zh: '你好！', role: 'extra' },
              { en: "I've heard a lot", zh: '我听说过很多', role: 'action' },
              { en: 'about your work.', zh: '关于你的工作。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "How's your week going so far?",
          zh: '你这周目前过得怎么样？',
          rhythm: "**HOW'S** your **WEEK** **GO**-ing so **FAR**?",
          orderTip: '「so far」= 到目前为止。这是欧美职场开会前 90% 会问的暖场句！',
          blocks: [
            { en: "How's your week going", zh: '你这周进展如何', role: 'action' },
            { en: 'so far?', zh: '到目前为止？', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Pretty busy, but things are going well.',
            zh: '挺忙的，不过事情都进展顺利。',
            rhythm: '**PRET**-ty **BUS**-y, but **THINGS** are **GO**-ing **WELL**.',
            orderTip: '万能职场暖场回答：「Pretty busy, but things are going well」，真实又积极！',
            blocks: [
              { en: 'Pretty busy,', zh: '挺忙的，', role: 'who' },
              { en: 'but things are going well.', zh: '但一切进展顺利。', role: 'action' },
            ],
          },
          {
            en: 'Not bad at all! How about you?',
            zh: '挺不错的！你呢？',
            rhythm: 'Not **BAD** at **ALL**! How a-**BOUT** **YOU**?',
            orderTip: '答完马上抛回一句「How about you?」，把话筒交给对方，自己就能喘口气啦！',
            blocks: [
              { en: 'Not bad at all!', zh: '一点也不差（挺好的）！', role: 'extra' },
              { en: 'How about you?', zh: '你怎么样？', role: 'who' },
            ],
          },
          {
            en: 'A bit hectic, but I am hanging in there.',
            zh: '稍微有点手忙脚乱，但还顶得住。',
            rhythm: 'A bit **HEC**-tic, but I am **HANG**-ing in **THERE**.',
            orderTip: '「hanging in there」= 坚持着/顶得住，是很幽默地道的轻职场表达。',
            blocks: [
              { en: 'A bit hectic,', zh: '有点忙乱，', role: 'who' },
              { en: 'but I am hanging in there.', zh: '但我还顶得住。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Same here, lots of testing this week. Are you ready to jump in?",
          zh: '我也是，这周好多测试。准备好开始聊正事了吗？',
          rhythm: '**SAME** **HERE**, **LOTS** of **TEST**-ing this **WEEK**. Are you **READ**-y to **JUMP** **IN**?',
          orderTip: '「jump in」= 直接切入正题/开始！开会切正题特别爱用这个词。',
          blocks: [
            { en: 'Same here, lots of testing this week.', zh: '我也是，这周好多测试。', role: 'extra' },
            { en: 'Are you ready', zh: '你准备好了吗', role: 'who' },
            { en: 'to jump in?', zh: '切入正题？', role: 'action' },
          ],
        },
        options: [
          {
            en: "Yes, let's get started!",
            zh: '好的，咱们开始吧！',
            rhythm: "**YES**, let's **GET** **STAR**-ted!",
            orderTip: '「Let\'s get started」比 Let\'s begin 更自然口语化。',
            blocks: [
              { en: 'Yes,', zh: '好的，', role: 'extra' },
              { en: "let's get started!", zh: '咱们开始吧！', role: 'action' },
            ],
          },
          {
            en: 'Sure! Let me share my screen first.',
            zh: '没问题！我先共享一下屏幕。',
            rhythm: '**SURE**! Let me **SHARE** my **SCREEN** **FIRST**.',
            orderTip: '线上会议必会金句：「Let me share my screen」（我共享一下屏幕）！',
            blocks: [
              { en: 'Sure!', zh: '好的！', role: 'extra' },
              { en: 'Let me share my screen', zh: '让我共享我的屏幕', role: 'action' },
              { en: 'first.', zh: '先。', role: 'time' },
            ],
          },
          {
            en: 'Ready! Feel free to go first.',
            zh: '准备好了！你先请说吧。',
            rhythm: '**READ**-y! **FEEL** **FREE** to **GO** **FIRST**.',
            orderTip: '「Feel free to + 动词」= 随时/请随意……，是职场里最显礼貌的万能词块！',
            blocks: [
              { en: 'Ready!', zh: '准备好了！', role: 'extra' },
              { en: 'Feel free', zh: '请随意', role: 'action' },
              { en: 'to go first.', zh: '先开始。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Awesome, thanks! Stop me anytime if anything is unclear.',
          zh: '太棒了谢谢！有任何不清楚的地方随时打断我。',
          rhythm: '**AWE**-some, **THANKS**! **STOP** me **AN**-y-time if an-y-thing is un-**CLEAR**.',
          orderTip: '「Stop me anytime」= 随时打断我，不用觉得打断别人不礼貌。',
          blocks: [
            { en: 'Awesome, thanks!', zh: '太棒了谢谢！', role: 'extra' },
            { en: 'Stop me anytime', zh: '随时叫停我', role: 'action' },
            { en: 'if anything is unclear.', zh: '如果有任何不清楚的。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Will do, thank you!',
            zh: '好的没问题，谢谢你！',
            rhythm: '**WILL** **DO**, **THANK** you!',
            orderTip: '再次复现「Will do」（好嘞照办），超顺口！',
            blocks: [
              { en: 'Will do,', zh: '好的照办，', role: 'action' },
              { en: 'thank you!', zh: '谢谢你！', role: 'extra' },
            ],
          },
          {
            en: 'Sounds good, I appreciate it!',
            zh: '好的，非常感谢你的体贴！',
            rhythm: '**SOUNDS** **GOOD**, I ap-**PRE**-ci-ate it!',
            orderTip: '「I appreciate it」= 我很感激/谢谢你，职场里比单纯的 Thanks 高级很多！',
            blocks: [
              { en: 'Sounds good,', zh: '挺好的，', role: 'extra' },
              { en: 'I appreciate it!', zh: '非常感谢！', role: 'action' },
            ],
          },
          {
            en: "Got it! I'm all ears.",
            zh: '收到！我洗耳恭听。',
            rhythm: "**GOT** it! I'm **ALL** **EARS**.",
            orderTip: '「I\'m all ears」（我全是耳朵 = 洗耳恭听），超俏皮又好记的 3 词地道表达！',
            blocks: [
              { en: 'Got it!', zh: '收到！', role: 'extra' },
              { en: "I'm all ears.", zh: '我洗耳恭听。', role: 'action' },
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
    title: '礼貌请教 & 请对方说慢点',
    subtitle: '遇到陌生术语或对方语速太快？大大方方请教超体面',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Ben', role: '耐心热心的工程师', avatar: '🔧' },
    turns: [
      {
        partnerLine: {
          en: 'Hey, do you have any questions about the new setup?',
          zh: '嗨，关于这套新配置你有什么问题吗？',
          rhythm: '**HEY**, do you **HAVE** an-y **QUES**-tions a-**BOUT** the **NEW** **SET**-up?',
          orderTip: '「setup」可以指一整套软件/硬件配置环境，超实用！',
          blocks: [
            { en: 'Hey, do you have', zh: '嗨，你有没有', role: 'action' },
            { en: 'any questions', zh: '任何问题', role: 'what' },
            { en: 'about the new setup?', zh: '关于这套新配置的？', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'Yes, I have one quick question.',
            zh: '有的，我有一个小问题想很快问一下。',
            rhythm: '**YES**, I **HAVE** **ONE** **QUICK** **QUES**-tion.',
            orderTip: '请教别人前加个「quick」（很快的/小小的），对方心理负担瞬间为零！',
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'I have', zh: '我有', role: 'action' },
              { en: 'one quick question.', zh: '一个小问题。', role: 'what' },
            ],
          },
          {
            en: "I'm still practicing English. Could you speak a bit slower?",
            zh: '我英语还在练习中，请问能稍微说慢一点吗？',
            rhythm: "I'm still **PRAC**-tic-ing **ENG**-lish. Could you **SPEAK** a bit **SLOW**-er?",
            orderTip: '大大方方亮出「I\'m still practicing English」，99% 的老外都会瞬间变温柔、放慢语速！',
            blocks: [
              { en: "I'm still practicing English.", zh: '我还在练习英语。', role: 'who' },
              { en: 'Could you speak', zh: '你可以说得', role: 'action' },
              { en: 'a bit slower?', zh: '稍微慢一点吗？', role: 'extra' },
            ],
          },
          {
            en: 'Could you explain this term in simple words?',
            zh: '能用大白话解释一下这个名词吗？',
            rhythm: 'Could you ex-**PLAIN** this **TERM** in **SIM**-ple **WORDS**?',
            orderTip: '专治陌生技术名词的终极法宝：「in simple words」（用简单的话/大白话）！',
            blocks: [
              { en: 'Could you explain', zh: '你能解释一下', role: 'action' },
              { en: 'this term', zh: '这个术语', role: 'what' },
              { en: 'in simple words?', zh: '用大白话吗？', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Of course! No rush at all. Basically, it just checks if the device is connected.",
          zh: '当然可以！完全不急。简单说，它就是检查设备有没有连上。',
          rhythm: 'Of **COURSE**! No **RUSH** at **ALL**. **BA**-si-cal-ly, it just **CHECKS** if the de-**VICE** is con-**NEC**-ted.',
          orderTip: '「No rush」= 不着急；「Basically」= 简单来说/本质上，讲清一件事的开场神词。',
          blocks: [
            { en: 'Of course! No rush at all.', zh: '当然！完全不急。', role: 'extra' },
            { en: 'Basically, it just checks', zh: '简单说，它就是检查', role: 'action' },
            { en: 'if the device is connected.', zh: '设备是不是连上了。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Oh! That makes much more sense now.',
            zh: '哦！现在听起来明白多啦。',
            rhythm: '**OH**! That **MAKES** **MUCH** more **SENSE** **NOW**.',
            orderTip: '在「makes sense」中间塞进「much more」，就是“明白多了/清楚多了”！',
            blocks: [
              { en: 'Oh!', zh: '哦！', role: 'extra' },
              { en: 'That makes much more sense', zh: '这下明白多了', role: 'action' },
              { en: 'now.', zh: '现在。', role: 'time' },
            ],
          },
          {
            en: 'Got it! So I just check the status here, right?',
            zh: '明白！所以我只要在这里看状态就行了，对吧？',
            rhythm: '**GOT** it! So I just **CHECK** the **STA**-tus **HERE**, **RIGHT**?',
            orderTip: '听懂后用自己的话复述一遍，句尾加一个「right?」（对吧？），是最高效的确认技巧！',
            blocks: [
              { en: 'Got it!', zh: '明白了！', role: 'extra' },
              { en: 'So I just check', zh: '所以我只要检查', role: 'action' },
              { en: 'the status here, right?', zh: '这里的状态，对吧？', role: 'what' },
            ],
          },
          {
            en: 'Sorry, could you say that last part again?',
            zh: '不好意思，最后那半句能再说一遍吗？',
            rhythm: '**SOR**-ry, could you **SAY** that **LAST** **PART** a-**GAIN**?',
            orderTip: '精准追问听漏的那一小段：「that last part」（最后那部分），比整段重听省事多啦！',
            blocks: [
              { en: 'Sorry, could you say', zh: '抱歉，你能再说一遍', role: 'action' },
              { en: 'that last part', zh: '最后那部分', role: 'what' },
              { en: 'again?', zh: '再一次吗？', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Spot on! You got it right away. Want me to write down the steps for you?',
          zh: '完全正确！你一下就懂了。需要我把步骤写下来给你吗？',
          rhythm: '**SPOT** **ON**! You **GOT** it **RIGHT** a-**WAY**. Want me to **WRITE** **DOWN** the **STEPS** for you?',
          orderTip: '「Spot on!」= 完全说中/一点没错；「write down」= 写下来。',
          blocks: [
            { en: 'Spot on!', zh: '完全说中！', role: 'extra' },
            { en: 'You got it right away.', zh: '你马上就懂了。', role: 'action' },
            { en: 'Want me to write down the steps?', zh: '要我把步骤写下来吗？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Yes, that would be super helpful!',
            zh: '好呀，那可太帮大忙了！',
            rhythm: '**YES**, that would be **SU**-per **HELP**-ful!',
            orderTip: '接受别人好意时的黄金高情商句：「That would be super helpful!」。',
            blocks: [
              { en: 'Yes,', zh: '好呀，', role: 'extra' },
              { en: 'that would be', zh: '那将会', role: 'action' },
              { en: 'super helpful!', zh: '超级有帮助！', role: 'what' },
            ],
          },
          {
            en: "I'm good! I already took a quick note.",
            zh: '不用麻烦啦！我刚才已经随手记下来了。',
            rhythm: "I'm **GOOD**! I al-**READ**-y **TOOK** a **QUICK** **NOTE**.",
            orderTip: '记笔记叫「take a note」（过去式 took a note），加个 quick 很轻松。',
            blocks: [
              { en: "I'm good!", zh: '我搞定啦！', role: 'extra' },
              { en: 'I already took', zh: '我已经记了', role: 'action' },
              { en: 'a quick note.', zh: '一个小笔记。', role: 'what' },
            ],
          },
          {
            en: 'Thanks! A short message in chat is plenty.',
            zh: '谢谢！在聊天框发我短短一句就够啦。',
            rhythm: '**THANKS**! A **SHORT** **MES**-sage in **CHAT** is **PLEN**-ty.',
            orderTip: '「is plenty」= 就足够多啦，温柔体贴不给对方添麻烦！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'A short message in chat', zh: '聊天里发条短消息', role: 'who' },
              { en: 'is plenty.', zh: '就足够了。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Just sent it! Ping me anytime if you run into any trouble.",
          zh: '刚发过去啦！要是遇到任何麻烦随时戳我。',
          rhythm: 'Just **SENT** it! **PING** me **AN**-y-time if you **RUN** **IN**-to an-y **TROU**-ble.',
          orderTip: '技术圈超高频词：「Ping me」= 发消息戳我一下；「run into trouble」= 遇到问题/踩坑。',
          blocks: [
            { en: 'Just sent it!', zh: '刚发给你了！', role: 'action' },
            { en: 'Ping me anytime', zh: '随时发消息戳我', role: 'action' },
            { en: 'if you run into any trouble.', zh: '如果你遇到任何麻烦。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Thanks a ton! You explained it so clearly.',
            zh: '万分感谢！你讲得实在太清楚了。',
            rhythm: '**THANKS** a **TON**! You ex-**PLAINED** it so **CLEAR**-ly.',
            orderTip: '「Thanks a ton!」（感谢一吨 = 万分感谢），比 Thanks a lot 更俏皮温暖！',
            blocks: [
              { en: 'Thanks a ton!', zh: '万分感谢！', role: 'extra' },
              { en: 'You explained it', zh: '你解释得', role: 'action' },
              { en: 'so clearly.', zh: '太清楚了。', role: 'extra' },
            ],
          },
          {
            en: 'Got it! Thanks for being so patient.',
            zh: '收到！谢谢你这么有耐心。',
            rhythm: '**GOT** it! **THANKS** for **BE**-ing so **PA**-tient.',
            orderTip: '夸对方有耐心：「Thanks for being so patient」，对方听完心里暖洋洋的！',
            blocks: [
              { en: 'Got it!', zh: '收到！', role: 'extra' },
              { en: 'Thanks for', zh: '谢谢你', role: 'action' },
              { en: 'being so patient.', zh: '这么有耐心。', role: 'what' },
            ],
          },
          {
            en: 'Awesome, will do! Have a good one.',
            zh: '太棒了，好的！祝你顺心！',
            rhythm: '**AWE**-some, **WILL** **DO**! Have a **GOOD** **ONE**.',
            orderTip: '「Have a good one!」万能告别语，白天晚上周末全都能用，再也不用纠结该说 morning 还是 evening！',
            blocks: [
              { en: 'Awesome, will do!', zh: '太棒了，好的！', role: 'extra' },
              { en: 'Have a good one.', zh: '祝你一切顺利。', role: 'action' },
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
    title: '3 句话轻松同步工作进度',
    subtitle: '不用背长篇大论，3 个简单句优雅汇报进度',
    duration: '约 3 分钟',
    level: '零基础友好',
    partner: { name: 'Chris', role: '团队伙伴', avatar: '🧑‍🔬' },
    turns: [
      {
        partnerLine: {
          en: 'Morning! Just checking in—how is the test going?',
          zh: '早呀！随便问一声，那个测试进展得怎么样啦？',
          rhythm: '**MORN**-ing! Just **CHECK**-ing **IN**—how is the **TEST** **GO**-ing?',
          orderTip: '「Just checking in」= 顺便问一下进度，听起来温柔不催命。',
          blocks: [
            { en: 'Morning! Just checking in—', zh: '早！顺便问一声——', role: 'extra' },
            { en: 'how is the test going?', zh: '测试进展怎么样？', role: 'action' },
          ],
        },
        options: [
          {
            en: "It's running smoothly right now with zero errors.",
            zh: '现在跑得特别顺，零报错。',
            rhythm: "It's **RUN**-ning **SMOOTH**-ly right **NOW** with **ZE**-ro **ER**-rors.",
            orderTip: '汇报测试稳定的金句：「running smoothly」（运行顺畅）+「with zero errors」（零报错）！',
            blocks: [
              { en: "It's running smoothly", zh: '它正在顺畅运行', role: 'action' },
              { en: 'right now', zh: '此刻', role: 'time' },
              { en: 'with zero errors.', zh: '带着零报错。', role: 'extra' },
            ],
          },
          {
            en: 'I just fixed the main issue this morning.',
            zh: '我今天早上刚把主要问题修好啦。',
            rhythm: 'I just **FIXED** the **MAIN** **IS**-sue this **MORN**-ing.',
            orderTip: '「fixed the main issue」= 修好了主要问题，英文把时间「this morning」放最后。',
            blocks: [
              { en: 'I just fixed', zh: '我刚刚修好了', role: 'action' },
              { en: 'the main issue', zh: '那个主要问题', role: 'what' },
              { en: 'this morning.', zh: '今天早上。', role: 'time' },
            ],
          },
          {
            en: "It's still in progress, almost done.",
            zh: '还在进行中，马上就快弄完啦。',
            rhythm: "It's **STILL** in **PRO**-gress, **AL**-most **DONE**.",
            orderTip: '「in progress」（进行中）+「almost done」（快完了），两块拼一起超省心！',
            blocks: [
              { en: "It's still in progress,", zh: '还在进行中，', role: 'action' },
              { en: 'almost done.', zh: '快完成了。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "That's great news! Did anything unexpected come up?",
          zh: '太好的消息了！中间有没有冒出什么意外情况？',
          rhythm: "That's **GREAT** **NEWS**! Did an-y-thing un-ex-**PEC**-ted **COME** **UP**?",
          orderTip: '「come up」= 突然冒出/出现（问题或事情）。',
          blocks: [
            { en: "That's great news!", zh: '那真是好消息！', role: 'extra' },
            { en: 'Did anything unexpected', zh: '有没有什么意外的', role: 'who' },
            { en: 'come up?', zh: '冒出来？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Nothing major. Just one small setting to adjust.',
            zh: '没啥大事，就一个小设置微调了一下。',
            rhythm: '**NOTH**-ing **MA**-jor. Just **ONE** **SMALL** **SET**-ting to ad-**JUST**.',
            orderTip: '「Nothing major」（没啥大问题）直接给对方吃定心丸！',
            blocks: [
              { en: 'Nothing major.', zh: '没啥大问题。', role: 'extra' },
              { en: 'Just one small setting', zh: '只是一个小设置', role: 'what' },
              { en: 'to adjust.', zh: '需要微调。', role: 'action' },
            ],
          },
          {
            en: 'So far so good! Everything looks stable.',
            zh: '目前为止一切都好！看着非常稳。',
            rhythm: 'So **FAR** so **GOOD**! **EV**-ery-thing **LOOKS** **STA**-ble.',
            orderTip: '「So far so good」= 目前一切顺利！4 个超短词，顺口到停不下来。',
            blocks: [
              { en: 'So far so good!', zh: '目前一切顺利！', role: 'extra' },
              { en: 'Everything looks stable.', zh: '一切看起来都很稳。', role: 'action' },
            ],
          },
          {
            en: 'One small bug, but we already sorted it out.',
            zh: '出了一个小 Bug，不过我们已经解决掉啦。',
            rhythm: 'One **SMALL** **BUG**, but we al-**READ**-y **SOR**-ted it **OUT**.',
            orderTip: '「sort it out」= 把它理顺解决掉，比 solve 更地道有松弛感！',
            blocks: [
              { en: 'One small bug,', zh: '一个小问题，', role: 'what' },
              { en: 'but we already', zh: '但是我们已经', role: 'who' },
              { en: 'sorted it out.', zh: '把它解决了。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Nice work! When do you think we can see the final results?',
          zh: '干得漂亮！你觉得大概什么时候能看到最终结果呀？',
          rhythm: '**NICE** **WORK**! **WHEN** do you **THINK** we can **SEE** the **FI**-nal re-**SULTS**?',
          orderTip: '「When do you think...?」= 你觉得什么时候……，比直接问 When can we... 礼貌很多。',
          blocks: [
            { en: 'Nice work!', zh: '干得漂亮！', role: 'extra' },
            { en: 'When do you think', zh: '你觉得什么时候', role: 'time' },
            { en: 'we can see the final results?', zh: '我们能看到最终结果？', role: 'what' },
          ],
        },
        options: [
          {
            en: "I'll send you the summary tomorrow morning.",
            zh: '我明天早上把总结发给你。',
            rhythm: "I'll **SEND** you the **SUM**-ma-ry to-**MOR**-row **MORN**-ing.",
            orderTip: '英文习惯：先说动作和东西「send you the summary」，最后才放时间「tomorrow morning」。',
            blocks: [
              { en: "I'll send you", zh: '我会发给你', role: 'action' },
              { en: 'the summary', zh: '这份总结', role: 'what' },
              { en: 'tomorrow morning.', zh: '明天早上。', role: 'time' },
            ],
          },
          {
            en: 'Probably by the end of the day.',
            zh: '大概今天下班前就可以。',
            rhythm: '**PROB**-a-bly by the **END** of the **DAY**.',
            orderTip: '「by the end of the day」= 今天结束前/下班前，职场时间表达第一高频句！',
            blocks: [
              { en: 'Probably', zh: '大概', role: 'extra' },
              { en: 'by the end of the day.', zh: '在今天结束之前。', role: 'time' },
            ],
          },
          {
            en: 'I need a bit more time to double-check.',
            zh: '我还需要稍微多一点时间再核对一遍。',
            rhythm: 'I **NEED** a bit **MORE** **TIME** to **DOU**-ble-**CHECK**.',
            orderTip: '「double-check」= 再核对一遍，显得做事严谨又靠谱！',
            blocks: [
              { en: 'I need a bit more time', zh: '我需要多一点时间', role: 'action' },
              { en: 'to double-check.', zh: '来再核对一遍。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'No rush at all! Thanks for keeping me in the loop.',
          zh: '完全不急！谢谢你随时同步进度给我。',
          rhythm: 'No **RUSH** at **ALL**! **THANKS** for **KEEP**-ing me in the **LOOP**.',
          orderTip: '「keep someone in the loop」= 让某人知情/保持同步，职场超地道短语！',
          blocks: [
            { en: 'No rush at all!', zh: '完全不急！', role: 'extra' },
            { en: 'Thanks for keeping me', zh: '谢谢你让我', role: 'action' },
            { en: 'in the loop.', zh: '保持知情同步。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Sure thing! Talk soon.',
            zh: '没问题！回头聊。',
            rhythm: '**SURE** **THING**! **TALK** **SOON**.',
            orderTip: '「Talk soon」两个词表示“很快再聊”，干脆温暖！',
            blocks: [
              { en: 'Sure thing!', zh: '没问题！', role: 'extra' },
              { en: 'Talk soon.', zh: '回头聊。', role: 'time' },
            ],
          },
          {
            en: "Of course! I'll keep you posted.",
            zh: '当然啦！有新进展我随时告诉你。',
            rhythm: "Of **COURSE**! I'll **KEEP** you **POS**-ted.",
            orderTip: '「I\'ll keep you posted」= 有消息我随时同步你，和 in the loop 是黄金搭档！',
            blocks: [
              { en: 'Of course!', zh: '当然！', role: 'extra' },
              { en: "I'll keep you posted.", zh: '我会随时同步给你。', role: 'action' },
            ],
          },
          {
            en: 'Happy to help! Have a great afternoon.',
            zh: '乐意效劳！祝你下午愉快。',
            rhythm: '**HAP**-py to **HELP**! Have a **GREAT** af-ter-**NOON**.',
            orderTip: '「Happy to help!」= 很乐意帮忙，比 You\'re welcome 更有能量！',
            blocks: [
              { en: 'Happy to help!', zh: '很乐意帮忙！', role: 'action' },
              { en: 'Have a great afternoon.', zh: '祝你下午愉快。', role: 'time' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 5. 外贸客户轻松聊 ====================
  {
    id: 'trade-expo',
    category: 'trade',
    type: 'dialogue',
    emoji: '🤝',
    title: '展会破冰 · 递样品 & 聊起订量',
    subtitle: '外贸展会实战：自然打招呼、递样品、聊 MOQ、加 WhatsApp',
    duration: '约 3 分钟',
    level: '外贸实用',
    partner: { name: 'David', role: '海外采购商', avatar: '🧑‍💼' },
    turns: [
      {
        partnerLine: {
          en: 'Hi there! Your booth looks great. Just stopped by to take a quick look.',
          zh: '你好呀！你们展位看起来真不错，我顺路过来随便看看。',
          rhythm: '**HI** there! Your **BOOTH** looks **GREAT**. Just **STOPPED** by to take a **QUICK** **LOOK**.',
          orderTip: '展会高频词：「booth」就是展位；「stop by」= 顺路过来逛逛。',
          blocks: [
            { en: 'Hi there! Your booth looks great.', zh: '你好！你们展位真不错。', role: 'extra' },
            { en: 'Just stopped by', zh: '顺路过来', role: 'action' },
            { en: 'to take a quick look.', zh: '快速看一眼。', role: 'what' },
          ],
          wordNotes: {
            booth: { zh: '展位/摊位', tip: '外贸展会必会第一词！th 轻轻吐舌尖' },
          },
        },
        options: [
          {
            en: 'Welcome to our booth! Would you like some water or coffee?',
            zh: '欢迎来我们展位！想喝点水还是咖啡吗？',
            rhythm: '**WEL**-come to our **BOOTH**! Would you **LIKE** some **WA**-ter or **COF**-fee?',
            orderTip: '外贸接待第一暖场句：先欢迎「Welcome to our booth!」，再端水问「Would you like...」，客户立马放松！',
            blocks: [
              { en: 'Welcome to our booth!', zh: '欢迎光临我们展位！', role: 'extra' },
              { en: 'Would you like', zh: '您想要一点', role: 'action' },
              { en: 'some water or coffee?', zh: '水还是咖啡吗？', role: 'what' },
            ],
          },
          {
            en: 'Hi! Feel free to look around. How was your flight?',
            zh: '你好！请随便逛逛。这次飞过来还顺利吗？',
            rhythm: '**HI**! **FEEL** **FREE** to **LOOK** a-**ROUND**. **HOW** was your **FLIGHT**?',
            orderTip: '跟海外买家拉近距离的神仙寒暄：「How was your flight?」（航班顺利吗？），绝不冷场！',
            blocks: [
              { en: 'Hi! Feel free to look around.', zh: '你好！请随意看看。', role: 'action' },
              { en: 'How was your flight?', zh: '您的航班顺利吗？', role: 'what' },
            ],
          },
          {
            en: 'Welcome! Is this your first time visiting China?',
            zh: '欢迎！这是您第一次来中国吗？',
            rhythm: '**WEL**-come! Is **THIS** your **FIRST** **TIME** **VIS**-it-ing **CHI**-na?',
            orderTip: '「Is this your first time + 动词ing?」= 这是你第一次……吗？外贸破冰百试百灵！',
            blocks: [
              { en: 'Welcome!', zh: '欢迎！', role: 'extra' },
              { en: 'Is this your first time', zh: '这是您第一次', role: 'who' },
              { en: 'visiting China?', zh: '来中国吗？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Thanks, water is great! Could I see a sample of this model?',
          zh: '谢谢，喝水就好！我能看看这款的样品吗？',
          rhythm: '**THANKS**, **WA**-ter is **GREAT**! Could I **SEE** a **SAM**-ple of this **MOD**-el?',
          orderTip: '「sample」= 样品，「model」= 型号/款式，外贸每天挂嘴边的两个核心词！',
          blocks: [
            { en: 'Thanks, water is great!', zh: '谢谢，水就很好！', role: 'extra' },
            { en: 'Could I see a sample', zh: '我能看下样品吗', role: 'action' },
            { en: 'of this model?', zh: '这个型号的？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Sure, here is our latest sample. Feel free to hold it.',
            zh: '当然，这是我们最新的样品，您随便拿起来看看。',
            rhythm: '**SURE**, **HERE** is our **LA**-test **SAM**-ple. **FEEL** **FREE** to **HOLD** it.',
            orderTip: '递样品时别干巴巴沉默，说一句「Here is our latest sample」专业又大方！',
            blocks: [
              { en: 'Sure,', zh: '当然，', role: 'extra' },
              { en: 'here is our latest sample.', zh: '这是我们最新样品。', role: 'what' },
              { en: 'Feel free to hold it.', zh: '请随意拿起来看。', role: 'action' },
            ],
          },
          {
            en: 'This is our most popular item this year.',
            zh: '这是我们今年最畅销的一款。',
            rhythm: '**THIS** is our **MOST** **POP**-u-lar **I**-tem this **YEAR**.',
            orderTip: '推荐爆款不用背复杂词，直接说「most popular item」（最受欢迎的单品）老外秒懂！',
            blocks: [
              { en: 'This is', zh: '这是', role: 'who' },
              { en: 'our most popular item', zh: '我们最热销的产品', role: 'what' },
              { en: 'this year.', zh: '今年。', role: 'time' },
            ],
          },
          {
            en: 'Of course! I can send you our catalog too.',
            zh: '没问题！我也可以把电子画册发给您。',
            rhythm: 'Of **COURSE**! I can **SEND** you our **CAT**-a-log **TOO**.',
            orderTip: '「catalog」= 产品画册/目录，外贸加客户联系方式的最佳借口！',
            blocks: [
              { en: 'Of course!', zh: '当然！', role: 'extra' },
              { en: 'I can send you', zh: '我可以发给您', role: 'action' },
              { en: 'our catalog too.', zh: '我们的产品目录。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Nice finish! What's your MOQ and rough price for this?",
          zh: '做工真不错！这款的起订量和大概价格是多少呀？',
          rhythm: '**NICE** **FIN**-ish! **WHAT\'S** your **M-O-Q** and **ROUGH** **PRICE** for **THIS**?',
          orderTip: '「MOQ」直接按三个字母念 M-O-Q（最小起订量）；「rough price」= 大概报价。',
          blocks: [
            { en: 'Nice finish!', zh: '做工真不错！', role: 'extra' },
            { en: "What's your MOQ", zh: '你们最小起订量是多少', role: 'what' },
            { en: 'and rough price for this?', zh: '以及这款大概价格？', role: 'what' },
          ],
          wordNotes: {
            finish: { zh: '表面工艺/做工', tip: '外贸里 Nice finish 不是“完成”，而是夸“做工/表面质感好”！' },
            moq: { zh: '最小起订量', tip: 'Minimum Order Quantity，逐个字母念 M-O-Q' },
          },
        },
        options: [
          {
            en: 'Our MOQ is usually one hundred pieces.',
            zh: '我们的起订量通常是一百件。',
            rhythm: 'Our **M-O-Q** is **U**-su-al-ly one **HUN**-dred **PIE**-ces.',
            orderTip: '报起订量万能公式：「Our MOQ is usually + 数量 + pieces」，加个 usually 留足谈判余地！',
            blocks: [
              { en: 'Our MOQ is', zh: '我们的起订量是', role: 'who' },
              { en: 'usually', zh: '通常', role: 'extra' },
              { en: 'one hundred pieces.', zh: '一百件。', role: 'what' },
            ],
          },
          {
            en: 'For a trial order, we can start with a smaller quantity.',
            zh: '如果是试单的话，我们可以先从小批量开始合作。',
            rhythm: 'For a **TRI**-al **OR**-der, we can **START** with a **SMALL**-er **QUAN**-ti-ty.',
            orderTip: '留住小客户金句：「trial order」（试单）+「smaller quantity」（更小数量），超显诚意！',
            blocks: [
              { en: 'For a trial order,', zh: '如果是试单，', role: 'extra' },
              { en: 'we can start with', zh: '我们可以先从……开始', role: 'action' },
              { en: 'a smaller quantity.', zh: '更小的数量。', role: 'what' },
            ],
          },
          {
            en: 'Let me send you a clear price list right after this.',
            zh: '聊完我马上发一份清晰的报价表给您。',
            rhythm: 'Let me **SEND** you a **CLEAR** **PRICE** **LIST** right **AF**-ter **THIS**.',
            orderTip: '展会现场人多不想口头乱报价？说「send you a clear price list」（发清晰报价单）既稳重又能顺利加好友！',
            blocks: [
              { en: 'Let me send you', zh: '我发给您', role: 'action' },
              { en: 'a clear price list', zh: '一份清晰的报价表', role: 'what' },
              { en: 'right after this.', zh: '就在这之后马上。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Sounds great! Let's stay in touch on WhatsApp.",
          zh: '听起来太棒了！咱们加个 WhatsApp 保持联系吧。',
          rhythm: '**SOUNDS** **GREAT**! Let\'s **STAY** in **TOUCH** on **WHATS**-App.',
          orderTip: '「stay in touch」= 保持联系，国外客户最常用的加好友开场白！',
          blocks: [
            { en: 'Sounds great!', zh: '听起来很棒！', role: 'extra' },
            { en: "Let's stay in touch", zh: '咱们保持联系', role: 'action' },
            { en: 'on WhatsApp.', zh: '在 WhatsApp 上。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Sure! Let me scan your QR code.',
            zh: '好的！我来扫一下您的二维码。',
            rhythm: '**SURE**! Let me **SCAN** your **Q-R** **CODE**.',
            orderTip: '展会每天说二十遍：「scan your QR code」（扫你二维码），Q-R 逐字母念就行！',
            blocks: [
              { en: 'Sure!', zh: '好的！', role: 'extra' },
              { en: 'Let me scan', zh: '让我扫一下', role: 'action' },
              { en: 'your QR code.', zh: '您的二维码。', role: 'what' },
            ],
          },
          {
            en: "Great! I'll message you tonight with all the details.",
            zh: '太好了！今晚我把详细资料发消息给您。',
            rhythm: '**GREAT**! I\'ll **MES**-sage you to-**NIGHT** with **ALL** the **DE**-tails.',
            orderTip: '把「message」直接当动词用（发消息给你），后面接「with all the details」（附上全部详情），超干练！',
            blocks: [
              { en: 'Great!', zh: '太好了！', role: 'extra' },
              { en: "I'll message you tonight", zh: '我今晚发消息给您', role: 'action' },
              { en: 'with all the details.', zh: '附上全部细节。', role: 'what' },
            ],
          },
          {
            en: 'Lovely meeting you! Enjoy the rest of the show.',
            zh: '很高兴见到您！祝您后面逛展愉快。',
            rhythm: '**LOVE**-ly **MEET**-ing you! En-**JOY** the **REST** of the **SHOW**.',
            orderTip: '展会送客高情商句：「Enjoy the rest of the show!」（祝接下来逛展顺利），瞬间好感度拉满！',
            blocks: [
              { en: 'Lovely meeting you!', zh: '很高兴认识您！', role: 'extra' },
              { en: 'Enjoy the rest', zh: '祝您享受剩下的', role: 'action' },
              { en: 'of the show.', zh: '展会时光。', role: 'what' },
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
    title: '日常聊报价 · 礼貌议价 & 寄样品',
    subtitle: '欧洲英音客户觉得有点贵？怎么不卑不亢接话、报快递时效',
    duration: '约 3 分钟',
    level: '外贸实用',
    partner: { name: 'Hannah', role: '英国客户', avatar: '👩‍💼' },
    turns: [
      {
        partnerLine: {
          en: "Hi! Hope you're having a lovely week. Did you get my email about the quote?",
          zh: '嗨！祝你这周愉快。你收到我关于报价的邮件了吗？',
          rhythm: '**HI**! Hope you\'re **HAV**-ing a **LOVE**-ly **WEEK**. Did you **GET** my **E**-mail a-**BOUT** the **QUOTE**?',
          orderTip: '外贸里「quote」就是报价/报价单（比 quotation 短一半，口语全说 quote！）。',
          blocks: [
            { en: "Hi! Hope you're having a lovely week.", zh: '嗨！祝你这周愉快。', role: 'extra' },
            { en: 'Did you get my email', zh: '你收到我的邮件了吗', role: 'action' },
            { en: 'about the quote?', zh: '关于报价的那封？', role: 'what' },
          ],
          wordNotes: {
            quote: { zh: '报价/报价单', tip: '口语几乎都说 quote，不用背长词 quotation' },
          },
        },
        options: [
          {
            en: 'Hi Hannah! Yes, I just checked your email.',
            zh: '嗨 Hannah！收到了，我刚刚看了你的邮件。',
            rhythm: '**HI** **HAN**-nah! **YES**, I just **CHECKED** your **E**-mail.',
            orderTip: '礼貌回应邮件：「I just checked your email」（刚看过您的邮件），简单明了！',
            blocks: [
              { en: 'Hi Hannah! Yes,', zh: '嗨 Hannah！是的，', role: 'extra' },
              { en: 'I just checked', zh: '我刚看了', role: 'action' },
              { en: 'your email.', zh: '您的邮件。', role: 'what' },
            ],
          },
          {
            en: "Doing great, thanks! How's the weather in London?",
            zh: '我挺好的谢谢！伦敦那边最近天气怎么样？',
            rhythm: '**DO**-ing **GREAT**, **THANKS**! **HOW\'S** the **WEATH**-er in **LON**-don?',
            orderTip: '跟英国/欧洲客户聊正事前问一句天气，是永不踩雷的破冰礼仪！',
            blocks: [
              { en: 'Doing great, thanks!', zh: '挺好的，谢谢！', role: 'extra' },
              { en: "How's the weather", zh: '天气怎么样', role: 'what' },
              { en: 'in London?', zh: '在伦敦？', role: 'extra' },
            ],
          },
          {
            en: "Yes, thanks for reaching out! Let's go over the details.",
            zh: '收到了，谢谢联系！咱们一起过一下细节吧。',
            rhythm: '**YES**, **THANKS** for **REACH**-ing **OUT**! Let\'s **GO** **O**-ver the **DE**-tails.',
            orderTip: '记两个外贸高频词块：「reach out」（主动联系）、「go over the details」（一起核对细节）。',
            blocks: [
              { en: 'Yes, thanks for reaching out!', zh: '是的，谢谢您联系！', role: 'extra' },
              { en: "Let's go over", zh: '咱们一起过一遍', role: 'action' },
              { en: 'the details.', zh: '具体细节。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'The price is a little higher than our budget. Can we do any better?',
          zh: '这个价格比我们预算稍微高了一点，还能再优惠些吗？',
          rhythm: 'The **PRICE** is a **LIT**-tle **HIGH**-er than our **BUD**-get. Can we **DO** an-y **BET**-ter?',
          orderTip: '客户砍价经典句型：「higher than our budget」（超出预算）、「Can we do any better?」（能再便宜点吗？）。',
          blocks: [
            { en: 'The price is a little higher', zh: '价格稍微高了一点', role: 'who' },
            { en: 'than our budget.', zh: '比我们的预算。', role: 'what' },
            { en: 'Can we do any better?', zh: '能再给点优惠吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'I understand! For a bigger order, we can offer a discount.',
            zh: '我完全理解！如果订货量大一些，我们可以给折扣。',
            rhythm: 'I un-der-**STAND**! For a **BIG**-ger **OR**-der, we can **OF**-fer a **DIS**-count.',
            orderTip: '先共情「I understand!」，再给条件「For a bigger order, we can offer a discount」，不卑不亢超专业！',
            blocks: [
              { en: 'I understand!', zh: '我理解！', role: 'extra' },
              { en: 'For a bigger order,', zh: '如果是更大的订单，', role: 'extra' },
              { en: 'we can offer a discount.', zh: '我们可以给折扣。', role: 'action' },
            ],
          },
          {
            en: 'What target price do you have in mind?',
            zh: '您心里大概的目标价是多少呀？',
            rhythm: '**WHAT** **TAR**-get **PRICE** do you **HAVE** in **MIND**?',
            orderTip: '外贸反问神句：「target price」（目标价）+「have in mind」（心里想的），把球温柔抛回去！',
            blocks: [
              { en: 'What target price', zh: '什么样的目标价', role: 'what' },
              { en: 'do you have in mind?', zh: '您心里有数呢？', role: 'action' },
            ],
          },
          {
            en: 'This quote already includes solid quality and safe packing.',
            zh: '这份报价已经包含了过硬的品质和结实的包装哦。',
            rhythm: '**THIS** **QUOTE** al-**READ**-y in-**CLUDES** **SOL**-id **QUAL**-i-ty and **SAFE** **PACK**-ing.',
            orderTip: '优雅守价法：用「already includes」（已经包含）强调品质（quality）和包装（packing）！',
            blocks: [
              { en: 'This quote already includes', zh: '这份报价已经包含', role: 'action' },
              { en: 'solid quality', zh: '过硬的品质', role: 'what' },
              { en: 'and safe packing.', zh: '和安全稳固的包装。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Fair enough! How soon can you ship a sample to London?',
          zh: '有道理！你们最快什么时候能寄一个样品到伦敦呀？',
          rhythm: '**FAIR** e-**NOUGH**! How **SOON** can you **SHIP** a **SAM**-ple to **LON**-don?',
          orderTip: '「How soon」= 最快多久能……；「ship」不仅指海运，在口语里泛指“发货/寄出”！',
          blocks: [
            { en: 'Fair enough!', zh: '有道理！', role: 'extra' },
            { en: 'How soon can you ship', zh: '你们最快多久能寄出', role: 'action' },
            { en: 'a sample to London?', zh: '一个样品到伦敦？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'We have samples in stock, so we can ship within three days.',
            zh: '我们有现货样品，三天内就能发出。',
            rhythm: 'We **HAVE** **SAM**-ples in **STOCK**, so we can **SHIP** with-**IN** **THREE** **DAYS**.',
            orderTip: '「in stock」= 有现货；「within three days」= 三天之内，报交期必会组合！',
            blocks: [
              { en: 'We have samples in stock,', zh: '我们有现货样品，', role: 'who' },
              { en: 'so we can ship', zh: '所以我们可以发出', role: 'action' },
              { en: 'within three days.', zh: '在三天之内。', role: 'time' },
            ],
          },
          {
            en: 'It takes about five days by express delivery.',
            zh: '走国际快递大概需要五天左右。',
            rhythm: 'It **TAKES** a-**BOUT** **FIVE** **DAYS** by ex-**PRESS** de-**LIV**-er-y.',
            orderTip: '「It takes about + 时间」= 大约需要多久；「express delivery」= 国际快递（DHL/FedEx 等）。',
            blocks: [
              { en: 'It takes about five days', zh: '大约需要五天', role: 'time' },
              { en: 'by express delivery.', zh: '通过国际快递。', role: 'extra' },
            ],
          },
          {
            en: "Just send me your address, and I'll arrange it right away.",
            zh: '把您的收件地址发我就行，我马上给您安排寄出。',
            rhythm: 'Just **SEND** me your ad-**DRESS**, and I\'ll ar-**RANGE** it **RIGHT** a-**WAY**.',
            orderTip: '「arrange it right away」= 立刻安排！显得响应神速又靠谱。',
            blocks: [
              { en: 'Just send me your address,', zh: '把您地址发我就好，', role: 'action' },
              { en: "and I'll arrange it", zh: '然后我会安排好', role: 'action' },
              { en: 'right away.', zh: '马上立刻。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Awesome! I'll check with my team and get back to you soon.",
          zh: '太棒了！我跟团队商量一下，很快回复你。',
          rhythm: '**AWE**-some! I\'ll **CHECK** with my **TEAM** and **GET** **BACK** to you **SOON**.',
          orderTip: '「get back to you」= 回头答复你，外贸邮件和通话里最常见的收尾！',
          blocks: [
            { en: 'Awesome!', zh: '太棒了！', role: 'extra' },
            { en: "I'll check with my team", zh: '我跟团队商量一下', role: 'action' },
            { en: 'and get back to you soon.', zh: '很快回复你。', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Take your time! Feel free to message me anytime.',
            zh: '您慢慢看，随时发消息联系我就好。',
            rhythm: '**TAKE** your **TIME**! **FEEL** **FREE** to **MES**-sage me **AN**-y-time.',
            orderTip: '零压迫感跟单金句：让客户舒服，成单率反而更高！',
            blocks: [
              { en: 'Take your time!', zh: '慢慢来不着急！', role: 'extra' },
              { en: 'Feel free to message me', zh: '随时给我发消息', role: 'action' },
              { en: 'anytime.', zh: '任何时候。', role: 'time' },
            ],
          },
          {
            en: "Sounds good! I'll follow up with you next week.",
            zh: '好的没问题！那我下周再跟您跟进一下。',
            rhythm: '**SOUNDS** **GOOD**! I\'ll **FOL**-low **UP** with you **NEXT** **WEEK**.',
            orderTip: '「follow up with you」= 跟进您，提前说好下周联系，既礼貌又不怕被当成骚扰！',
            blocks: [
              { en: 'Sounds good!', zh: '挺好的！', role: 'extra' },
              { en: "I'll follow up with you", zh: '我会跟您跟进', role: 'action' },
              { en: 'next week.', zh: '下周。', role: 'time' },
            ],
          },
          {
            en: 'Thanks Hannah! Looking forward to working together.',
            zh: '谢谢 Hannah！期待咱们接下来的合作。',
            rhythm: '**THANKS** **HAN**-nah! **LOOK**-ing **FOR**-ward to **WORK**-ing to-**GETH**-er.',
            orderTip: '「Looking forward to working together」（期待合作），记住 to 后面接动词 ing！',
            blocks: [
              { en: 'Thanks Hannah!', zh: '谢谢 Hannah！', role: 'extra' },
              { en: 'Looking forward to', zh: '非常期待', role: 'action' },
              { en: 'working together.', zh: '一起合作。', role: 'what' },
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
    title: '接待老客户 · 看厂、请吃饭与送行',
    subtitle: '聊倒时差、带逛车间、贴心问忌口、温暖送机一路顺风',
    duration: '约 3 分钟',
    level: '外贸实用',
    partner: { name: 'Mark', role: '美国老客户', avatar: '✈️' },
    turns: [
      {
        partnerLine: {
          en: 'Long time no see! Thanks for picking me up at the hotel.',
          zh: '好久不见！谢谢你专门来酒店接我。',
          rhythm: '**LONG** **TIME** no **SEE**! **THANKS** for **PICK**-ing me **UP** at the ho-**TEL**.',
          orderTip: '开车去接人叫「pick someone up」，注意人称代词 me 夹在中间！',
          blocks: [
            { en: 'Long time no see!', zh: '好久不见！', role: 'extra' },
            { en: 'Thanks for picking me up', zh: '谢谢你来接我', role: 'action' },
            { en: 'at the hotel.', zh: '在酒店。', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'My pleasure! Did you sleep well last night?',
            zh: '不客气应该的！昨晚睡得好吗？',
            rhythm: 'My **PLEA**-sure! Did you **SLEEP** **WELL** **LAST** **NIGHT**?',
            orderTip: '「My pleasure!」（我的荣幸）比 You\'re welcome 更显热情周到，接待客户超加分！',
            blocks: [
              { en: 'My pleasure!', zh: '我的荣幸！', role: 'extra' },
              { en: 'Did you sleep well', zh: '您睡得好吗', role: 'action' },
              { en: 'last night?', zh: '昨晚？', role: 'time' },
            ],
          },
          {
            en: 'So glad to see you again! Are you feeling jet-lagged?',
            zh: '太高兴又见到你了！现在还有在倒时差吗？',
            rhythm: 'So **GLAD** to **SEE** you a-**GAIN**! Are you **FEEL**-ing **JET**-lagged?',
            orderTip: '「jet-lagged」= 倒时差犯困！跨国见客户随口一问，显得你超贴心懂国际礼仪！',
            blocks: [
              { en: 'So glad to see you again!', zh: '真高兴再见到您！', role: 'extra' },
              { en: 'Are you feeling jet-lagged?', zh: '您还在倒时差吗？', role: 'action' },
            ],
          },
          {
            en: 'No problem! The factory is only twenty minutes away.',
            zh: '小事一桩！工厂离这儿也就二十分钟车程。',
            rhythm: 'No **PROB**-lem! The **FAC**-to-ry is **ON**-ly **TWEN**-ty **MIN**-utes a-**WAY**.',
            orderTip: '告诉客户车程多远：「only + 时间 + away」（只要……就到了），让对方心里有底！',
            blocks: [
              { en: 'No problem!', zh: '没问题！', role: 'extra' },
              { en: 'The factory is', zh: '工厂距离这里', role: 'who' },
              { en: 'only twenty minutes away.', zh: '只有二十分钟车程。', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Your factory looks really clean and well-organized!',
          zh: '你们工厂看起来真干净、井井有条！',
          rhythm: 'Your **FAC**-to-ry **LOOKS** **REAL**-ly **CLEAN** and **WELL**-or-ga-nized!',
          orderTip: '「well-organized」= 井井有条/管理规范，听懂老外的夸奖马上开心接住！',
          blocks: [
            { en: 'Your factory looks', zh: '你们工厂看起来', role: 'who' },
            { en: 'really clean', zh: '非常干净', role: 'what' },
            { en: 'and well-organized!', zh: '而且井井有条！', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Thank you! Let me show you our testing area next.',
            zh: '谢谢！接下来我带您看看我们的测试区。',
            rhythm: '**THANK** you! Let me **SHOW** you our **TEST**-ing **AR**-e-a **NEXT**.',
            orderTip: '带客户参观万能句：「Let me show you + 区域 + next」（接下来我带您看……）！',
            blocks: [
              { en: 'Thank you!', zh: '谢谢！', role: 'extra' },
              { en: 'Let me show you', zh: '我带您看一下', role: 'action' },
              { en: 'our testing area next.', zh: '我们的测试区，接下来。', role: 'what' },
            ],
          },
          {
            en: 'Glad you like it! Feel free to take photos if you want.',
            zh: '很高兴您喜欢！如果想拍照随时拍就行。',
            rhythm: '**GLAD** you **LIKE** it! **FEEL** **FREE** to **TAKE** **PHO**-tos if you **WANT**.',
            orderTip: '「Glad you like it!」接住别人的夸奖大方不扭捏，再补一句「Feel free to take photos」超显敞亮！',
            blocks: [
              { en: 'Glad you like it!', zh: '很高兴您喜欢！', role: 'extra' },
              { en: 'Feel free to take photos', zh: '请随意拍照', role: 'action' },
              { en: 'if you want.', zh: '如果您想的话。', role: 'extra' },
            ],
          },
          {
            en: 'Thanks! Our team cares a lot about quality control.',
            zh: '谢谢！我们团队非常重视质量把控。',
            rhythm: '**THANKS**! Our **TEAM** **CARES** a **LOT** a-**BOUT** **QUAL**-i-ty con-**TROL**.',
            orderTip: '「care a lot about」= 非常重视/在意；「quality control」就是外贸人常说的 QC 质检！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'Our team cares a lot', zh: '我们团队非常重视', role: 'action' },
              { en: 'about quality control.', zh: '质量控制（QC）。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "I'm ready for some local food! What do you recommend?",
          zh: '我都准备好尝尝当地美食啦！你有什么推荐吗？',
          rhythm: "I'm **READ**-y for some **LO**-cal **FOOD**! **WHAT** do you rec-om-**MEND**?",
          orderTip: '「local food」= 当地特色菜，「recommend」= 推荐。',
          blocks: [
            { en: "I'm ready for", zh: '我已经准备好享受', role: 'action' },
            { en: 'some local food!', zh: '一些当地美食！', role: 'what' },
            { en: 'What do you recommend?', zh: '你推荐什么呀？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Do you have any food allergies or things you avoid?',
            zh: '您有没有什么食物过敏或者不吃的东西呀？',
            rhythm: 'Do you **HAVE** an-y **FOOD** **AL**-ler-gies or **THINGS** you a-**VOID**?',
            orderTip: '请老外吃饭必问的超高情商句：「food allergies」（食物过敏），问完对方觉得你超级细心！',
            blocks: [
              { en: 'Do you have', zh: '您有没有', role: 'action' },
              { en: 'any food allergies', zh: '任何食物过敏', role: 'what' },
              { en: 'or things you avoid?', zh: '或者忌口的东西？', role: 'what' },
            ],
          },
          {
            en: "Let's try a cozy local place nearby—not too spicy.",
            zh: '咱们去附近一家很舒服的本地小馆子——不会太辣。',
            rhythm: "Let's **TRY** a **CO**-zy **LO**-cal **PLACE** near-**BY**—not too **SPI**-cy.",
            orderTip: '带客户吃饭怕踩辣度雷区，顺口加一句「not too spicy」贴心又自然！',
            blocks: [
              { en: "Let's try", zh: '咱们去尝尝', role: 'action' },
              { en: 'a cozy local place nearby', zh: '附近一家惬意的本地馆子', role: 'what' },
              { en: '—not too spicy.', zh: '——不会太辣。', role: 'extra' },
            ],
          },
          {
            en: 'I booked a quiet restaurant with really tasty dishes.',
            zh: '我订了一家安静的餐厅，菜都特别好吃。',
            rhythm: 'I **BOOKED** a **QUI**-et **RES**-tau-rant with **REAL**-ly **TA**-sty **DISH**-es.',
            orderTip: '「booked」= 提前订好位子；「tasty dishes」= 美味的菜肴，简单又让人流口水！',
            blocks: [
              { en: 'I booked', zh: '我预订了', role: 'action' },
              { en: 'a quiet restaurant', zh: '一家安静的餐厅', role: 'what' },
              { en: 'with really tasty dishes.', zh: '有超级好吃的菜。', role: 'extra' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Thanks for taking such good care of me on this trip!',
          zh: '太感谢你这一趟这么周到地照顾我啦！',
          rhythm: '**THANKS** for **TAK**-ing such **GOOD** **CARE** of me on this **TRIP**!',
          orderTip: '「take good care of」= 照顾得很周到，「on this trip」= 这一趟出差/旅行。',
          blocks: [
            { en: 'Thanks for taking', zh: '谢谢你给予', role: 'action' },
            { en: 'such good care of me', zh: '这么周到的照顾', role: 'what' },
            { en: 'on this trip!', zh: '在这一趟行程中！', role: 'time' },
          ],
        },
        options: [
          {
            en: 'It was great having you here! Have a safe flight home.',
            zh: '特别开心你能来！祝你回程一路平安。',
            rhythm: 'It was **GREAT** **HAV**-ing you **HERE**! Have a **SAFE** **FLIGHT** **HOME**.',
            orderTip: '送机必背满分金句：「Have a safe flight home!」（祝回程飞行平安），温暖得体！',
            blocks: [
              { en: 'It was great having you here!', zh: '有你来真开心！', role: 'extra' },
              { en: 'Have a safe flight home.', zh: '祝你平安飞回家。', role: 'action' },
            ],
          },
          {
            en: 'Anytime! Text me when you land safely.',
            zh: '别客气！平安落地记得给我发个消息。',
            rhythm: '**AN**-y-time! **TEXT** me when you **LAND** **SAFE**-ly.',
            orderTip: '「land safely」= 安全落地，这一句能瞬间把纯生意关系变成老朋友！',
            blocks: [
              { en: 'Anytime!', zh: '别客气！', role: 'extra' },
              { en: 'Text me', zh: '发消息告诉我', role: 'action' },
              { en: 'when you land safely.', zh: '当你平安落地时。', role: 'time' },
            ],
          },
          {
            en: 'Hope to see you again soon! Take care, Mark.',
            zh: '希望很快能再见面！保重哦，Mark。',
            rhythm: '**HOPE** to **SEE** you a-**GAIN** **SOON**! **TAKE** **CARE**, **MARK**.',
            orderTip: '告别最后带上对方名字「Take care, Mark」，亲切又真诚！',
            blocks: [
              { en: 'Hope to see you again soon!', zh: '希望很快再相见！', role: 'action' },
              { en: 'Take care, Mark.', zh: '多保重，Mark。', role: 'extra' },
            ],
          },
        ],
      },
    ],
  },
];
