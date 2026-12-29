// SoftSpeak v4.0 — Funny, Expressive, Witty Mini-Skits using ONLY 2-6 Simple Junior-High Words!
// Built for real daily fun + seamless bridge into real-world foreign trade skits.

export const CATEGORIES = [
  { id: 'all', label: '全部小剧场', emoji: '🎬' },
  { id: 'vibe', label: '美剧嘴替', emoji: '🎭' },
  { id: 'mood', label: '摸鱼与吃货', emoji: '🦥' },
  { id: 'street', label: '逛街与救急', emoji: '🛍️' },
  { id: 'trade', label: '外贸名场面', emoji: '🌍' },
];

export const SCENARIOS = [
  // ==================== 1. 美剧高频嘴替（超短 2~4 词，戏精感拉满！） ====================
  {
    id: 'vibe-drama',
    category: 'vibe',
    type: 'phrases',
    emoji: '🎭',
    title: '美剧嘴替 5 连击',
    subtitle: '甩锅、加油、催人下决定，3 个词演活美剧主角',
    duration: '1 分钟',
    phrases: [
      {
        context: '杯子不是你打翻的，理直气壮甩锅：',
        en: 'Not my fault!',
        zh: '这可不怪我！',
        rhythm: '**NOT** my **FAULT**!',
        orderTip: '美剧里最解气的 3 个词！fault = 过错。',
        blankWord: 'fault',
        blankChoices: ['fault', 'food', 'fast'],
        blocks: [
          { en: 'Not', zh: '不是', role: 'extra' },
          { en: 'my fault!', zh: '我的错！', role: 'what' },
        ],
      },
      {
        context: '朋友/搭子紧张不敢上台，握拳打气：',
        en: 'You got this!',
        zh: '你可以的，冲呀！',
        rhythm: '**YOU** **GOT** **THIS**!',
        orderTip: '比干巴巴的 Good luck 燃一百倍，3 词超提气！',
        blankWord: 'got',
        blankChoices: ['got', 'go', 'good'],
        blocks: [
          { en: 'You', zh: '你', role: 'who' },
          { en: 'got this!', zh: '能搞定这事！', role: 'action' },
        ],
      },
      {
        context: '朋友纠结喝奶茶还是咖啡纠结了十分钟：',
        en: 'Make up your mind!',
        zh: '快下决定别纠结啦！',
        rhythm: '**MAKE** up your **MIND**!',
        orderTip: '「make up your mind」= 下定决心，4 个初中词超有画面感！',
        blankWord: 'mind',
        blankChoices: ['mind', 'milk', 'moon'],
        blocks: [
          { en: 'Make up', zh: '下定', role: 'action' },
          { en: 'your mind!', zh: '你的决心！', role: 'what' },
        ],
      },
      {
        context: '放心交给我吧，拍拍胸脯包在我身上：',
        en: 'Leave it to me!',
        zh: '交给我搞定！',
        rhythm: '**LEAVE** it to **ME**!',
        orderTip: '日常和外贸客户面前说这 4 个词，瞬间靠谱感拉满！',
        blankWord: 'Leave',
        blankChoices: ['Leave', 'Look', 'Love'],
        blocks: [
          { en: 'Leave it', zh: '把这事留给', role: 'action' },
          { en: 'to me!', zh: '我吧！', role: 'who' },
        ],
      },
      {
        context: '突然想到一个点子，叫停一下：',
        en: 'Wait a second!',
        zh: '等等，停一下！',
        rhythm: '**WAIT** a **SEC**-ond!',
        orderTip: '3 个简单词，演戏、救场、思考全都能用！',
        blankWord: 'second',
        blankChoices: ['second', 'sugar', 'small'],
        blocks: [
          { en: 'Wait', zh: '等一下', role: 'action' },
          { en: 'a second!', zh: '一秒钟！', role: 'time' },
        ],
      },
    ],
  },

  {
    id: 'vibe-chat',
    category: 'vibe',
    type: 'phrases',
    emoji: '⚡',
    title: '绝绝子接话 5 连击',
    subtitle: '2~3 个词接住任何聊天，听起来像土生土长老外',
    duration: '1 分钟',
    phrases: [
      {
        context: '对方说个好主意，你立刻点赞同意：',
        en: 'Sounds good!',
        zh: '听起来超赞！',
        rhythm: '**SOUNDS** **GOOD**!',
        orderTip: '只要 2 个词，万能同意神器！',
        blankWord: 'Sounds',
        blankChoices: ['Sounds', 'Sleeps', 'Stops'],
        blocks: [
          { en: 'Sounds', zh: '听起来', role: 'action' },
          { en: 'good!', zh: '不错！', role: 'what' },
        ],
      },
      {
        context: '别人不小心碰掉你的笔一直道歉，你大方摆手：',
        en: 'No big deal!',
        zh: '小事一桩别在意！',
        rhythm: '**NO** **BIG** **DEAL**!',
        orderTip: '比 That\'s OK 潇洒一百倍！big deal = 大事。',
        blankWord: 'deal',
        blankChoices: ['deal', 'day', 'dog'],
        blocks: [
          { en: 'No', zh: '不算', role: 'extra' },
          { en: 'big deal!', zh: '啥大事！', role: 'what' },
        ],
      },
      {
        context: '自己不小心发错表情包，笑着自嘲化解尴尬：',
        en: 'My bad!',
        zh: '我的锅哈哈！',
        rhythm: '**MY** **BAD**!',
        orderTip: '只有 2 个词，超可爱的认错小短语！',
        blankWord: 'bad',
        blankChoices: ['bad', 'bag', 'bed'],
        blocks: [
          { en: 'My', zh: '我的', role: 'who' },
          { en: 'bad!', zh: '小锅！', role: 'what' },
        ],
      },
      {
        context: '朋友决定下雨天不去跑步改在家吃火锅：',
        en: 'Good call!',
        zh: '英明的决定！',
        rhythm: '**GOOD** **CALL**!',
        orderTip: '这里的 call 是“判断/决定”，夸人超地道！',
        blankWord: 'call',
        blankChoices: ['call', 'cold', 'cup'],
        blocks: [
          { en: 'Good', zh: '明智的', role: 'extra' },
          { en: 'call!', zh: '决定！', role: 'what' },
        ],
        wordNotes: {
          call: { zh: '决定/判断', tip: 'Good call 不是打电话，而是“好主意！”' },
        },
      },
      {
        context: '脑子卡顿两秒，从容给自己买点思考时间：',
        en: 'Let me think.',
        zh: '让我想一下。',
        rhythm: '**LET** me **THINK**.',
        orderTip: '开口卡壳绝不冷场，边说边笑超自然！',
        blankWord: 'think',
        blankChoices: ['think', 'thank', 'thing'],
        blocks: [
          { en: 'Let me', zh: '让我', role: 'action' },
          { en: 'think.', zh: '想想。', role: 'what' },
        ],
      },
    ],
  },

  // ==================== 2. 摸鱼、吃货与吃瓜小剧场 ====================
  {
    id: 'mood-lazy',
    category: 'mood',
    type: 'dialogue',
    emoji: '🦥',
    title: '打工人摸鱼自救指南',
    subtitle: '早上起不来、脑子关机、靠咖啡续命的真实瞬间',
    duration: '1 分钟',
    partner: { name: 'Mia', role: '摸鱼搭子', avatar: '🦥' },
    turns: [
      {
        partnerLine: {
          en: 'Wake up! Are you still in bed?',
          zh: '快醒醒！你还在床上躺着呢？',
          rhythm: '**WAKE** **UP**! Are you **STILL** in **BED**?',
          orderTip: '「in bed」= 窝在床上，不用加 the！',
          blocks: [
            { en: 'Wake up!', zh: '醒醒！', role: 'action' },
            { en: 'Are you still in bed?', zh: '你还在床上吗？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Five more minutes, please!',
            zh: '求求再让我睡五分钟！',
            rhythm: '**FIVE** **MORE** **MIN**-utes, **PLEASE**!',
            orderTip: '每天早上的灵魂呐喊：「数字 + more + minutes」！',
            blankWord: 'more',
            blankChoices: ['more', 'most', 'much'],
            blocks: [
              { en: 'Five more', zh: '再来五个', role: 'time' },
              { en: 'minutes,', zh: '分钟，', role: 'time' },
              { en: 'please!', zh: '求求了！', role: 'extra' },
            ],
          },
          {
            en: "Don't talk to me yet.",
            zh: '醒来前先别跟我说话哈哈。',
            rhythm: "**DON'T** **TALK** to me **YET**.",
            orderTip: '句尾加一个 yet，变成“暂时先别……”，又酷又好笑！',
            blankWord: 'talk',
            blankChoices: ['talk', 'take', 'time'],
            blocks: [
              { en: "Don't talk", zh: '先别说话', role: 'action' },
              { en: 'to me yet.', zh: '对我，暂时。', role: 'who' },
            ],
          },
          {
            en: 'My brain is still off.',
            zh: '我的脑子还没开机呢。',
            rhythm: 'My **BRAIN** is **STILL** **OFF**.',
            orderTip: '把脑子当开关一样说「is off」（关机状态），太形象了！',
            blankWord: 'off',
            blankChoices: ['off', 'out', 'old'],
            blocks: [
              { en: 'My brain', zh: '我的脑子', role: 'who' },
              { en: 'is still off.', zh: '还关着机呢。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Haha, go get a big coffee first!',
          zh: '哈哈，先去买杯大咖啡续命吧！',
          rhythm: 'Ha-ha, go **GET** a **BIG** **COF**-fee **FIRST**!',
          orderTip: '「go get」= 快去买/快去拿！',
          blocks: [
            { en: 'Haha, go get', zh: '哈哈，去买', role: 'action' },
            { en: 'a big coffee first!', zh: '一杯大咖啡先！', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Coffee saved my life!',
            zh: '咖啡真是救了我一命！',
            rhythm: '**COF**-fee **SAVED** my **LIFE**!',
            orderTip: '4 个词夸爆救命恩物，换成 Tea / Noodles 都成立！',
            blankWord: 'saved',
            blankChoices: ['saved', 'said', 'sent'],
            blocks: [
              { en: 'Coffee', zh: '咖啡', role: 'who' },
              { en: 'saved', zh: '救了', role: 'action' },
              { en: 'my life!', zh: '我一命！', role: 'what' },
            ],
          },
          {
            en: 'I need a huge cup!',
            zh: '我需要超大杯！',
            rhythm: 'I **NEED** a **HUGE** **CUP**!',
            orderTip: '「huge」比 big 更夸张（超大杯），语气超好玩！',
            blankWord: 'huge',
            blankChoices: ['huge', 'hot', 'half'],
            blocks: [
              { en: 'I need', zh: '我需要', role: 'action' },
              { en: 'a huge cup!', zh: '超大一杯！', role: 'what' },
            ],
          },
          {
            en: 'Good call! On my way.',
            zh: '好主意！已经在路上了。',
            rhythm: '**GOOD** **CALL**! On my **WAY**.',
            orderTip: '「On my way」= 在路上了，迟到发微信第一神句！',
            blocks: [
              { en: 'Good call!', zh: '好决定！', role: 'extra' },
              { en: 'On my way.', zh: '在路上了。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'So much work today. Are you okay?',
          zh: '今天活儿也太多了，你还顶得住吗？',
          rhythm: 'So **MUCH** **WORK** to-**DAY**. Are you o-**KAY**?',
          orderTip: '「So much + 不可数名词」= 也太多……了吧！',
          blocks: [
            { en: 'So much work today.', zh: '今天工作太多了。', role: 'what' },
            { en: 'Are you okay?', zh: '你还好吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Is it Friday yet?',
            zh: '现在到周五了吗？（魂穿打工人）',
            rhythm: 'Is it **FRI**-day **YET**?',
            orderTip: '欧美打工人周一就会灵魂发问的 4 词梗句！',
            blankWord: 'Friday',
            blankChoices: ['Friday', 'Food', 'Fine'],
            blocks: [
              { en: 'Is it', zh: '现在是', role: 'action' },
              { en: 'Friday', zh: '星期五', role: 'time' },
              { en: 'yet?', zh: '了吗？', role: 'extra' },
            ],
          },
          {
            en: 'I need a quick nap.',
            zh: '我急需眯一小觉。',
            rhythm: 'I **NEED** a **QUICK** **NAP**.',
            orderTip: '「nap」就是白天打个小盹儿，3 个字母超可爱！',
            blankWord: 'nap',
            blankChoices: ['nap', 'name', 'nice'],
            blocks: [
              { en: 'I need', zh: '我需要', role: 'action' },
              { en: 'a quick nap.', zh: '小睡一会儿。', role: 'what' },
            ],
          },
          {
            en: 'My brain is fried.',
            zh: '我脑子快烧糊啦。',
            rhythm: 'My **BRAIN** is **FRIED**.',
            orderTip: 'fried 原意是“油炸的”，形容脑子转不动烧焦了超幽默！',
            blocks: [
              { en: 'My brain', zh: '我的脑子', role: 'who' },
              { en: 'is fried.', zh: '已经烧糊了。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: "Let's clock out on time tonight!",
          zh: '今晚咱们一定准点下班溜走！',
          rhythm: "Let's **CLOCK** **OUT** on **TIME** to-**NIGHT**!",
          orderTip: '「clock out」= 打卡下班！「on time」= 准点。',
          blocks: [
            { en: "Let's clock out", zh: '咱们打卡下班', role: 'action' },
            { en: 'on time tonight!', zh: '今晚准点！', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Yes! I am out at six.',
            zh: '必须的！我六点准时闪人。',
            rhythm: '**YES**! I am **OUT** at **SIX**.',
            orderTip: '「I\'m out」= 我闪人啦/撤了，超潇洒！',
            blocks: [
              { en: 'Yes!', zh: '必须的！', role: 'extra' },
              { en: 'I am out', zh: '我闪人', role: 'action' },
              { en: 'at six.', zh: '在六点。', role: 'time' },
            ],
          },
          {
            en: 'Deal! No overtime today.',
            zh: '一言为定！今天绝不加班。',
            rhythm: '**DEAL**! **NO** **O**-ver-time to-**DAY**.',
            orderTip: '「overtime」= 加班，记住了以后天天祝自己 No overtime！',
            blocks: [
              { en: 'Deal!', zh: '成交！', role: 'extra' },
              { en: 'No overtime today.', zh: '今天不加班。', role: 'time' },
            ],
          },
          {
            en: 'Count me in!',
            zh: '算我一个！',
            rhythm: '**COUNT** me **IN**!',
            orderTip: '聚餐、翘班喝奶茶、出去玩全都能用这 3 个词！',
            blocks: [
              { en: 'Count', zh: '算上', role: 'action' },
              { en: 'me in!', zh: '我一个！', role: 'who' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'mood-foodie',
    category: 'mood',
    type: 'dialogue',
    emoji: '🍢',
    title: '深夜吃货减肥破功现场',
    subtitle: '嘴上说减肥、鼻子闻着香，再吃最后一口！',
    duration: '1 分钟',
    partner: { name: 'Sam', role: '投喂狂魔', avatar: '🥟' },
    turns: [
      {
        partnerLine: {
          en: 'Hey! Want some fried chicken tonight?',
          zh: '嘿！今晚要不要来点炸鸡？',
          rhythm: '**HEY**! **WANT** some **FRIED** **CHICK**-en to-**NIGHT**?',
          orderTip: '「fried chicken」= 炸鸡，听着就流口水！',
          blocks: [
            { en: 'Hey! Want', zh: '嘿！想要', role: 'action' },
            { en: 'some fried chicken tonight?', zh: '今晚吃点炸鸡吗？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Diet starts tomorrow!',
            zh: '减肥明天再开始！',
            rhythm: '**DI**-et **STARTS** to-**MOR**-row!',
            orderTip: '全世界吃货统一暗号，3 个简单词爆笑破功！',
            blankWord: 'tomorrow',
            blankChoices: ['tomorrow', 'tired', 'toilet'],
            blocks: [
              { en: 'Diet', zh: '减肥', role: 'who' },
              { en: 'starts', zh: '开始', role: 'action' },
              { en: 'tomorrow!', zh: '在明天！', role: 'time' },
            ],
          },
          {
            en: 'Yes! I am so hungry.',
            zh: '要！我简直饿坏了。',
            rhythm: '**YES**! I am so **HUN**-gry.',
            orderTip: 'so 加强语气，5 个词超级直白！',
            blocks: [
              { en: 'Yes!', zh: '要！', role: 'extra' },
              { en: 'I am so hungry.', zh: '我好饿。', role: 'who' },
            ],
          },
          {
            en: 'Only if you share!',
            zh: '除非你分我一半才吃！',
            rhythm: '**ON**-ly if you **SHARE**!',
            orderTip: '「Only if...」= 只有当你……才行，俏皮又好用！',
            blocks: [
              { en: 'Only if', zh: '只有当你', role: 'extra' },
              { en: 'you share!', zh: '一起分着吃！', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Here it is! Take a bite!',
          zh: '端上来啦！快咬一口试试！',
          rhythm: '**HERE** it **IS**! **TAKE** a **BITE**!',
          orderTip: '「take a bite」= 咬一口尝尝！',
          blocks: [
            { en: 'Here it is!', zh: '来啦！', role: 'extra' },
            { en: 'Take a bite!', zh: '快咬一口！', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Whoa, it smells so good!',
            zh: '哇，这也太香了吧！',
            rhythm: '**WHOA**, it **SMELLS** so **GOOD**!',
            orderTip: '闻着香说「smells good」，吃着香说「tastes good」！',
            blankWord: 'smells',
            blankChoices: ['smells', 'sleeps', 'sells'],
            blocks: [
              { en: 'Whoa,', zh: '哇，', role: 'extra' },
              { en: 'it smells', zh: '它闻起来', role: 'action' },
              { en: 'so good!', zh: '太香了！', role: 'what' },
            ],
          },
          {
            en: 'Not too spicy, right?',
            zh: '不会太辣吧，对吗？',
            rhythm: 'Not too **SPI**-cy, **RIGHT**?',
            orderTip: '吃货探雷 4 词，句尾加 right? 撒娇式确认！',
            blocks: [
              { en: 'Not too spicy,', zh: '不会太辣，', role: 'what' },
              { en: 'right?', zh: '对吧？', role: 'extra' },
            ],
          },
          {
            en: 'Yum! This is so good!',
            zh: '啊呜好香！这也太好吃了！',
            rhythm: '**YUM**! **THIS** is so **GOOD**!',
            orderTip: '「Yum!」就是“哇好美味”，老外吃饭最爱脱口而出的感叹词！',
            blocks: [
              { en: 'Yum!', zh: '好香啊！', role: 'extra' },
              { en: 'This is so good!', zh: '这个太好吃了！', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'There is one piece left. Want it?',
          zh: '还剩最后一块啦，你要吃吗？',
          rhythm: 'There is **ONE** **PIECE** **LEFT**. **WANT** it?',
          orderTip: '「left」在这里不是“左边”，而是“剩下的”！',
          blocks: [
            { en: 'There is one piece left.', zh: '还剩最后一块。', role: 'what' },
            { en: 'Want it?', zh: '要吗？', role: 'action' },
          ],
          wordNotes: {
            left: { zh: '剩下的', tip: 'one piece left = 还剩最后一块！' },
          },
        },
        options: [
          {
            en: 'Just one more bite!',
            zh: '我就再吃最后一口！',
            rhythm: '**JUST** **ONE** **MORE** **BITE**!',
            orderTip: '吃货经典名言 4 个词，和 Five more minutes 一模一样的积木！',
            blankWord: 'bite',
            blankChoices: ['bite', 'book', 'bag'],
            blocks: [
              { en: 'Just', zh: '就', role: 'extra' },
              { en: 'one more', zh: '再来一', role: 'what' },
              { en: 'bite!', zh: '口！', role: 'what' },
            ],
          },
          {
            en: "I'm so full now!",
            zh: '我吃得好撑呀！',
            rhythm: "I'm so **FULL** **NOW**!",
            orderTip: '「I\'m full」= 我吃饱了/撑死了，4 词超实用！',
            blocks: [
              { en: "I'm", zh: '我', role: 'who' },
              { en: 'so full', zh: '太撑了', role: 'what' },
              { en: 'now!', zh: '现在！', role: 'time' },
            ],
          },
          {
            en: 'You take it! All yours.',
            zh: '你吃吧！全归你了。',
            rhythm: '**YOU** **TAKE** it! **ALL** **YOURS**.',
            orderTip: '「All yours」= 全归你，2 词大气让食！',
            blocks: [
              { en: 'You take it!', zh: '你拿着吃吧！', role: 'action' },
              { en: 'All yours.', zh: '全归你。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Haha, worth it, right?',
          zh: '哈哈，这顿胖得值吧？',
          rhythm: 'Ha-ha, **WORTH** it, **RIGHT**?',
          orderTip: '「worth it」= 值了！吃大餐、买好东西都爱说这 2 个词！',
          blocks: [
            { en: 'Haha, worth it,', zh: '哈哈，太值了，', role: 'action' },
            { en: 'right?', zh: '对吧？', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'So worth it!',
            zh: '太值啦！',
            rhythm: '**SO** **WORTH** it!',
            orderTip: '3 个词满血回应！',
            blocks: [
              { en: 'So', zh: '超级', role: 'extra' },
              { en: 'worth it!', zh: '值得！', role: 'action' },
            ],
          },
          {
            en: 'Zero regrets! Haha.',
            zh: '一点都不后悔！哈哈。',
            rhythm: '**ZE**-ro re-**GRETS**! Ha-ha.',
            orderTip: '「Zero regrets」= 绝不后悔，吃夜宵后的超酷宣言！',
            blocks: [
              { en: 'Zero', zh: '零', role: 'extra' },
              { en: 'regrets!', zh: '后悔！', role: 'what' },
            ],
          },
          {
            en: 'Let us walk it off!',
            zh: '走吧，散步消消食！',
            rhythm: 'Let us **WALK** it **OFF**!',
            orderTip: '「walk it off」= 走走路把热量消掉，画面感爆棚！',
            blocks: [
              { en: 'Let us', zh: '咱们', role: 'who' },
              { en: 'walk it off!', zh: '散步消食吧！', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'mood-gossip',
    category: 'mood',
    type: 'dialogue',
    emoji: '🍉',
    title: '闺蜜吃瓜 & 彩虹屁',
    subtitle: '听到劲爆消息惊呼、猛夸朋友好看，情绪价值拉满',
    duration: '1 分钟',
    partner: { name: 'Lily', role: '吃瓜闺蜜', avatar: '🍉' },
    turns: [
      {
        partnerLine: {
          en: 'Guess what! I have big news!',
          zh: '你猜怎么着！我有个大瓜！',
          rhythm: '**GUESS** **WHAT**! I have **BIG** **NEWS**!',
          orderTip: '美剧爆料开场第一句：「Guess what!」（你猜怎么着！）',
          blocks: [
            { en: 'Guess what!', zh: '你猜怎么着！', role: 'action' },
            { en: 'I have big news!', zh: '我有大消息！', role: 'what' },
          ],
        },
        options: [
          {
            en: 'No way! Tell me everything!',
            zh: '不是吧！快把细节全告诉我！',
            rhythm: '**NO** **WAY**! **TELL** me **EV**-ery-thing!',
            orderTip: '吃瓜最高级反应：「No way!」（不会吧/真的假的！）',
            blankWord: 'way',
            blankChoices: ['way', 'day', 'why'],
            blocks: [
              { en: 'No way!', zh: '不是吧！', role: 'extra' },
              { en: 'Tell me everything!', zh: '快全告诉我！', role: 'action' },
            ],
          },
          {
            en: 'Wait, what happened?',
            zh: '等等，发生啥事啦？',
            rhythm: '**WAIT**, **WHAT** **HAP**-pened?',
            orderTip: '「What happened?」= 怎么了/出啥事了？3 词吃瓜必备！',
            blankWord: 'happened',
            blankChoices: ['happened', 'happy', 'helped'],
            blocks: [
              { en: 'Wait,', zh: '等等，', role: 'extra' },
              { en: 'what happened?', zh: '发生了什么？', role: 'action' },
            ],
          },
          {
            en: 'Spill it! I am ready.',
            zh: '快倒豆子说出来！我准备好了。',
            rhythm: '**SPILL** it! I am **READ**-y.',
            orderTip: '「Spill it!」（快招来/快爆料），美剧女生聊天超高频！',
            blocks: [
              { en: 'Spill it!', zh: '快说快爆料！', role: 'action' },
              { en: 'I am ready.', zh: '我准备好了。', role: 'who' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'I got a new haircut today! Look!',
          zh: '我今天剪了个新发型！快看！',
          rhythm: 'I **GOT** a **NEW** **HAIR**-cut to-**DAY**! **LOOK**!',
          orderTip: '剪头发不用说 cut my hair，老外都说「got a haircut」！',
          blocks: [
            { en: 'I got a new haircut', zh: '我剪了新发型', role: 'action' },
            { en: 'today! Look!', zh: '今天！快看！', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Wow, you look so good!',
            zh: '哇，你也太好看了吧！',
            rhythm: '**WOW**, you **LOOK** so **GOOD**!',
            orderTip: '夸人万能彩虹屁 5 词，夸男女老外都超管用！',
            blankWord: 'look',
            blankChoices: ['look', 'like', 'land'],
            blocks: [
              { en: 'Wow,', zh: '哇，', role: 'extra' },
              { en: 'you look', zh: '你看起来', role: 'action' },
              { en: 'so good!', zh: '太好看了！', role: 'what' },
            ],
          },
          {
            en: 'I love your new style!',
            zh: '我超爱你的新风格！',
            rhythm: 'I **LOVE** your **NEW** **STYLE**!',
            orderTip: '夸发型、夸穿搭都能用「I love your style!」',
            blocks: [
              { en: 'I love', zh: '我超爱', role: 'action' },
              { en: 'your new style!', zh: '你的新风格！', role: 'what' },
            ],
          },
          {
            en: 'So cute! Fits you well.',
            zh: '好可爱！特别适合你。',
            rhythm: 'So **CUTE**! **FITS** you **WELL**.',
            orderTip: '「Fits you well」既可夸衣服合身，也可夸造型适合你！',
            blocks: [
              { en: 'So cute!', zh: '太可爱了！', role: 'extra' },
              { en: 'Fits you well.', zh: '超适合你。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'And guess who liked my photo?',
          zh: '而且你猜谁给我照片点赞了？',
          rhythm: 'And **GUESS** **WHO** **LIKED** my **PHO**-to?',
          orderTip: '点赞就叫「like a photo」，超简单！',
          blocks: [
            { en: 'And guess who', zh: '而且猜猜谁', role: 'who' },
            { en: 'liked my photo?', zh: '点赞了我的照片？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'No way! Really?',
            zh: '不是吧！真的假的？',
            rhythm: '**NO** **WAY**! **REAL**-ly?',
            orderTip: '3 个词演活震惊吃瓜表情包！',
            blankWord: 'Really',
            blankChoices: ['Really', 'Ready', 'Right'],
            blocks: [
              { en: 'No way!', zh: '不会吧！', role: 'extra' },
              { en: 'Really?', zh: '真的吗？', role: 'what' },
            ],
          },
          {
            en: 'Haha, I knew it!',
            zh: '哈哈，我就知道！',
            rhythm: 'Ha-ha, I **KNEW** it!',
            orderTip: '「I knew it!」= 我早料到了！knew 的 k 不发音。',
            blocks: [
              { en: 'Haha,', zh: '哈哈，', role: 'extra' },
              { en: 'I knew it!', zh: '我就知道！', role: 'action' },
            ],
          },
          {
            en: 'That is so funny!',
            zh: '这也太好笑了吧！',
            rhythm: '**THAT** is so **FUN**-ny!',
            orderTip: '聊天必备笑声搭子 4 词！',
            blocks: [
              { en: 'That is', zh: '那真是', role: 'who' },
              { en: 'so funny!', zh: '太搞笑了！', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Haha! You always cheer me up.',
          zh: '哈哈！你总能让我开心起来。',
          rhythm: 'Ha-ha! You **AL**-ways **CHEER** me **UP**.',
          orderTip: '「cheer someone up」= 逗某人开心！',
          blocks: [
            { en: 'Haha! You always', zh: '哈哈！你总是', role: 'who' },
            { en: 'cheer me up.', zh: '让我开心起来。', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Good for you!',
            zh: '真替你开心！',
            rhythm: '**GOOD** for **YOU**!',
            orderTip: '听到朋友遇到好事，3 词送上真心祝福！',
            blocks: [
              { en: 'Good', zh: '真好', role: 'what' },
              { en: 'for you!', zh: '替你开心！', role: 'who' },
            ],
          },
          {
            en: 'Anytime! Keep me posted.',
            zh: '随时欢迎！有后续记得告诉我。',
            rhythm: '**AN**-y-time! **KEEP** me **POS**-ted.',
            orderTip: '「Keep me posted」= 有新进展随时发我（吃瓜和外贸都超好用）！',
            blocks: [
              { en: 'Anytime!', zh: '随时！', role: 'extra' },
              { en: 'Keep me posted.', zh: '有后续告诉我。', role: 'action' },
            ],
          },
          {
            en: 'You are the best!',
            zh: '你最棒啦！',
            rhythm: 'You are the **BEST**!',
            orderTip: '温暖夸夸收尾，4 词甜度爆表！',
            blocks: [
              { en: 'You are', zh: '你是', role: 'who' },
              { en: 'the best!', zh: '最棒的！', role: 'what' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 3. 逛街、点咖啡与旅游救急 ====================
  {
    id: 'street-shop',
    category: 'street',
    type: 'dialogue',
    emoji: '🛍️',
    title: '社恐逛街 & 剁手现场',
    subtitle: '礼貌躲推销、一眼心动直接“拿走我的钱”、嫌贵优雅溜走',
    duration: '1 分钟',
    partner: { name: 'Amy', role: '热情店员', avatar: '👗' },
    turns: [
      {
        partnerLine: {
          en: 'Welcome! Looking for anything special?',
          zh: '欢迎！想找点什么特别的吗？',
          rhythm: '**WEL**-come! **LOOK**-ing for **AN**-y-thing **SPE**-cial?',
          orderTip: '店员热情迎上来时，保持微笑接住！',
          blocks: [
            { en: 'Welcome!', zh: '欢迎！', role: 'extra' },
            { en: 'Looking for anything special?', zh: '在找什么特别的吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: "I'm just looking, thanks!",
            zh: '我就随便逛逛，谢谢！',
            rhythm: "I'm just **LOOK**-ing, **THANKS**!",
            orderTip: '社恐逛街金钟罩，4 个词瞬间清静！',
            blankWord: 'looking',
            blankChoices: ['looking', 'landing', 'liking'],
            blocks: [
              { en: "I'm just", zh: '我只是', role: 'who' },
              { en: 'looking,', zh: '随便看看，', role: 'action' },
              { en: 'thanks!', zh: '谢谢！', role: 'extra' },
            ],
          },
          {
            en: 'Ooh, that bag is cute!',
            zh: '哇，那个包包好可爱！',
            rhythm: '**OOH**, that **BAG** is **CUTE**!',
            orderTip: '看到喜欢的东西自然感叹，完全不用复杂句！',
            blocks: [
              { en: 'Ooh,', zh: '哇，', role: 'extra' },
              { en: 'that bag', zh: '那个包', role: 'who' },
              { en: 'is cute!', zh: '真可爱！', role: 'what' },
            ],
          },
          {
            en: 'Can I try this on?',
            zh: '我能试穿这件吗？',
            rhythm: 'Can I **TRY** **THIS** **ON**?',
            orderTip: '「try ... on」= 试穿！',
            blocks: [
              { en: 'Can I try', zh: '我能试穿', role: 'action' },
              { en: 'this on?', zh: '这件吗？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Try it! It is on sale today!',
          zh: '快试试！今天正好打折呢！',
          rhythm: '**TRY** it! It is on **SALE** to-**DAY**!',
          orderTip: '听到「on sale」（打折），钱包就要捂不住啦！',
          blocks: [
            { en: 'Try it!', zh: '试试它！', role: 'action' },
            { en: 'It is on sale today!', zh: '今天在打折！', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Does it look good?',
            zh: '我穿起来好看吗？',
            rhythm: 'Does it **LOOK** **GOOD**?',
            orderTip: '照镜子问朋友/店员最常用的 4 个词！',
            blankWord: 'look',
            blankChoices: ['look', 'left', 'late'],
            blocks: [
              { en: 'Does it', zh: '它是否', role: 'who' },
              { en: 'look good?', zh: '看着好看？', role: 'action' },
            ],
          },
          {
            en: 'How much is it now?',
            zh: '打完折现在多少钱呀？',
            rhythm: 'How **MUCH** is it **NOW**?',
            orderTip: '句尾加个 now，一秒问清折后价！',
            blocks: [
              { en: 'How much', zh: '多少钱', role: 'what' },
              { en: 'is it now?', zh: '现在？', role: 'time' },
            ],
          },
          {
            en: 'Any smaller size?',
            zh: '还有再小一码的吗？',
            rhythm: '**AN**-y **SMALL**-er **SIZE**?',
            orderTip: '3 个词超省力问尺码！换 bigger 就是大一码！',
            blocks: [
              { en: 'Any', zh: '有没有', role: 'extra' },
              { en: 'smaller size?', zh: '小一点的码？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Only thirty dollars! Last one left!',
          zh: '只要 30 美元！还是最后一件啦！',
          rhythm: '**ON**-ly **THIR**-ty **DOL**-lars! **LAST** **ONE** **LEFT**!',
          orderTip: '柜姐经典催单话术：「Last one left!」（最后一件啦！）',
          blocks: [
            { en: 'Only thirty dollars!', zh: '只要 30 美元！', role: 'what' },
            { en: 'Last one left!', zh: '最后一件剩下了！', role: 'extra' },
          ],
        },
        options: [
          {
            en: 'Take my money! I want it.',
            zh: '快拿走我的钱！我要买！',
            rhythm: '**TAKE** my **MON**-ey! I **WANT** it.',
            orderTip: '老外看到心头好必玩的搞笑热梗「Take my money!」哈哈！',
            blankWord: 'money',
            blankChoices: ['money', 'music', 'morning'],
            blocks: [
              { en: 'Take my money!', zh: '快收钱！', role: 'action' },
              { en: 'I want it.', zh: '我要了。', role: 'what' },
            ],
          },
          {
            en: "I'll take it!",
            zh: '就买这件啦！',
            rhythm: "I'll **TAKE** it!",
            orderTip: '3 词酷飒买单！',
            blocks: [
              { en: "I'll", zh: '我会', role: 'who' },
              { en: 'take it!', zh: '买下它！', role: 'action' },
            ],
          },
          {
            en: 'Still too pricey for me.',
            zh: '对我来说还是有点贵啦（优雅溜）。',
            rhythm: 'Still too **PRI**-cey for **ME**.',
            orderTip: '「pricey」= 有点小贵，比 expensive 轻巧好读！',
            blocks: [
              { en: 'Still too pricey', zh: '还是太贵了', role: 'what' },
              { en: 'for me.', zh: '对我来说。', role: 'who' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Great pick! Here is your bag.',
          zh: '眼光真好！这是您的袋子。',
          rhythm: '**GREAT** **PICK**! **HERE** is your **BAG**.',
          orderTip: '「Great pick!」= 挑得真好！',
          blocks: [
            { en: 'Great pick!', zh: '挑得真好！', role: 'extra' },
            { en: 'Here is your bag.', zh: '这是你的袋子。', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Thanks! Love this shop.',
            zh: '谢谢！超爱这家店。',
            rhythm: '**THANKS**! **LOVE** this **SHOP**.',
            orderTip: '4 词开心拎包走人！',
            blocks: [
              { en: 'Thanks!', zh: '谢谢！', role: 'extra' },
              { en: 'Love this shop.', zh: '爱这家店。', role: 'action' },
            ],
          },
          {
            en: 'Can I pay by phone?',
            zh: '能用手机刷吗？',
            rhythm: 'Can I **PAY** by **PHONE**?',
            orderTip: '出门逛街 5 词刚需！',
            blocks: [
              { en: 'Can I pay', zh: '我能付款吗', role: 'action' },
              { en: 'by phone?', zh: '用手机？', role: 'what' },
            ],
          },
          {
            en: 'Thank you! Have a good day.',
            zh: '谢谢！祝今天愉快。',
            rhythm: '**THANK** you! Have a **GOOD** **DAY**.',
            orderTip: '体面微笑告别！',
            blocks: [
              { en: 'Thank you!', zh: '谢谢！', role: 'extra' },
              { en: 'Have a good day.', zh: '祝今天愉快。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'street-sos',
    category: 'street',
    type: 'dialogue',
    emoji: '✈️',
    title: '出国旅游“救急不社死”',
    subtitle: '手机没电、迷路找厕所、不要加冰、请说慢点，真能救命！',
    duration: '1 分钟',
    partner: { name: 'Leo', role: '热心路人/店员', avatar: '🧭' },
    turns: [
      {
        partnerLine: {
          en: 'Hey, are you okay? Need help?',
          zh: '嗨，你还好吗？需要帮忙吗？',
          rhythm: '**HEY**, are you o-**KAY**? **NEED** **HELP**?',
          orderTip: '遇到热心老外搭话，大胆求助！',
          blocks: [
            { en: 'Hey, are you okay?', zh: '嗨，你还好吗？', role: 'who' },
            { en: 'Need help?', zh: '需要帮忙吗？', role: 'action' },
          ],
        },
        options: [
          {
            en: 'My phone is dead!',
            zh: '我手机彻底没电关机了！',
            rhythm: 'My **PHONE** is **DEAD**!',
            orderTip: '老外说手机没电从来不说 no power，都说「is dead」（死机没电了），太生动啦！',
            blankWord: 'dead',
            blankChoices: ['dead', 'done', 'dark'],
            blocks: [
              { en: 'My phone', zh: '我的手机', role: 'who' },
              { en: 'is dead!', zh: '没电关机了！', role: 'action' },
            ],
          },
          {
            en: 'I am lost! Can you help?',
            zh: '我迷路啦！能帮我一下吗？',
            rhythm: 'I am **LOST**! Can you **HELP**?',
            orderTip: '「I am lost」= 我迷路了，旅游第一救命句！',
            blankWord: 'lost',
            blankChoices: ['lost', 'last', 'late'],
            blocks: [
              { en: 'I am lost!', zh: '我迷路了！', role: 'who' },
              { en: 'Can you help?', zh: '能帮帮我吗？', role: 'action' },
            ],
          },
          {
            en: 'Where is the toilet, please?',
            zh: '请问洗手间在哪里呀？',
            rhythm: '**WHERE** is the **TOI**-let, **PLEASE**?',
            orderTip: '真到内急时，5 个初中词直奔主题最管用！',
            blocks: [
              { en: 'Where is', zh: '在哪里', role: 'action' },
              { en: 'the toilet, please?', zh: '洗手间，请问？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Sure! Come inside. We have free Wi-Fi.',
          zh: '没问题！快进店里来，我们有免费 Wi-Fi。',
          rhythm: '**SURE**! **COME** in-**SIDE**. We have **FREE** **WI**-Fi.',
          orderTip: '「come inside」= 进来坐坐！',
          blocks: [
            { en: 'Sure! Come inside.', zh: '当然！快进来。', role: 'action' },
            { en: 'We have free Wi-Fi.', zh: '我们有免费 Wi-Fi。', role: 'what' },
          ],
        },
        options: [
          {
            en: "What's the Wi-Fi code?",
            zh: '请问 Wi-Fi 密码是多少？',
            rhythm: "**WHAT'S** the **WI**-Fi **CODE**?",
            orderTip: '4 词连网救急！',
            blankWord: 'code',
            blankChoices: ['code', 'cold', 'cup'],
            blocks: [
              { en: "What's", zh: '什么是', role: 'action' },
              { en: 'the Wi-Fi code?', zh: 'Wi-Fi 密码？', role: 'what' },
            ],
          },
          {
            en: 'Can I charge my phone?',
            zh: '我能在这充会儿电吗？',
            rhythm: 'Can I **CHARGE** my **PHONE**?',
            orderTip: '「charge my phone」= 给手机充电，出国太常用了！',
            blocks: [
              { en: 'Can I charge', zh: '我能充一下吗', role: 'action' },
              { en: 'my phone?', zh: '我的手机？', role: 'what' },
            ],
          },
          {
            en: 'Thank you! You saved me.',
            zh: '太谢谢了！你救了我一命。',
            rhythm: '**THANK** you! You **SAVED** me.',
            orderTip: '夸热心路人「You saved me」，对方超有成就感！',
            blocks: [
              { en: 'Thank you!', zh: '谢谢你！', role: 'extra' },
              { en: 'You saved me.', zh: '你救了我。', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Want a drink while you wait?',
          zh: '趁充电等着要不要喝一杯？',
          rhythm: '**WANT** a **DRINK** while you **WAIT**?',
          orderTip: '「while you wait」= 趁你等着的时候。',
          blocks: [
            { en: 'Want a drink', zh: '想喝点什么吗', role: 'action' },
            { en: 'while you wait?', zh: '趁你等着的时候？', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Iced latte, no ice, please!',
            zh: '冰拿铁，但千万别加冰（中国胃坚持）！',
            rhythm: '**ICED** **LAT**-te, **NO** **ICE**, **PLEASE**!',
            orderTip: '国外水里全是大冰块，学会「no ice」（去冰）或「warm water」（温水）超重要！',
            blankWord: 'ice',
            blankChoices: ['ice', 'item', 'idea'],
            blocks: [
              { en: 'Iced latte,', zh: '冰拿铁，', role: 'what' },
              { en: 'no ice,', zh: '不要冰，', role: 'extra' },
              { en: 'please!', zh: '谢谢！', role: 'extra' },
            ],
          },
          {
            en: 'Warm water, please.',
            zh: '麻烦来杯温水就好。',
            rhythm: '**WARM** **WA**-ter, **PLEASE**.',
            orderTip: '3 词守护中国胃！',
            blocks: [
              { en: 'Warm water,', zh: '温水，', role: 'what' },
              { en: 'please.', zh: '谢谢。', role: 'extra' },
            ],
          },
          {
            en: 'Half sugar milk tea, please.',
            zh: '麻烦一杯半糖奶茶。',
            rhythm: '**HALF** **SU**-gar **MILK** **TEA**, **PLEASE**.',
            orderTip: '点奶茶 5 词搞定！',
            blocks: [
              { en: 'Half sugar', zh: '半糖', role: 'extra' },
              { en: 'milk tea, please.', zh: '奶茶，谢谢。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Turn left outside, two minutes away!',
          zh: '出门左转，走两分钟就到地铁站啦！',
          rhythm: '**TURN** **LEFT** out-**SIDE**, **TWO** **MIN**-utes a-**WAY**!',
          orderTip: '「turn left」= 左转，「turn right」= 右转！',
          blocks: [
            { en: 'Turn left outside,', zh: '出门左转，', role: 'action' },
            { en: 'two minutes away!', zh: '两分钟就到！', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Please speak slowly, thanks!',
            zh: '麻烦说慢一点，谢谢啦！',
            rhythm: '**PLEASE** **SPEAK** **SLOW**-ly, **THANKS**!',
            orderTip: '对方指路说太快，大方喊慢点完全不丢人！',
            blocks: [
              { en: 'Please', zh: '请', role: 'extra' },
              { en: 'speak slowly,', zh: '慢点说，', role: 'action' },
              { en: 'thanks!', zh: '谢谢！', role: 'extra' },
            ],
          },
          {
            en: 'Got it! Turn left, right?',
            zh: '明白！左转对吧？',
            rhythm: '**GOT** it! **TURN** **LEFT**, **RIGHT**?',
            orderTip: '确认方向超搞笑又实用：「Turn left, right?」（左转，对吧？）',
            blocks: [
              { en: 'Got it!', zh: '明白了！', role: 'extra' },
              { en: 'Turn left, right?', zh: '左转，对吧？', role: 'action' },
            ],
          },
          {
            en: 'Thanks a lot! You are so kind.',
            zh: '太感谢啦！你人真好。',
            rhythm: '**THANKS** a **LOT**! You are so **KIND**.',
            orderTip: '温暖夸奖结束求助！',
            blocks: [
              { en: 'Thanks a lot!', zh: '非常感谢！', role: 'extra' },
              { en: 'You are so kind.', zh: '你人真好。', role: 'who' },
            ],
          },
        ],
      },
    ],
  },

  // ==================== 4. 外贸实战名场面小剧场（好玩、有戏、全用初中词！） ====================
  {
    id: 'trade-booth',
    category: 'trade',
    type: 'dialogue',
    emoji: '🤝',
    title: '展会“社牛”留客实战',
    subtitle: '老外路过想走？用 4 个简单词把他笑眯眯留下来看样品！',
    duration: '1 分钟',
    partner: { name: 'David', role: '路过的海外买家', avatar: '🧑‍💼' },
    turns: [
      {
        partnerLine: {
          en: 'Oh, just walking by. Nice booth!',
          zh: '哦我就路过瞅一眼，你们展位挺好看！',
          rhythm: '**OH**, just **WALK**-ing **BY**. **NICE** **BOOTH**!',
          orderTip: '「walking by」= 路过！老外准备走啦，快亮出你的留客绝招！',
          blocks: [
            { en: 'Oh, just walking by.', zh: '哦，只是路过。', role: 'action' },
            { en: 'Nice booth!', zh: '展位真不错！', role: 'what' },
          ],
          wordNotes: {
            booth: { zh: '展位', tip: '外贸展会必用第一词！' },
          },
        },
        options: [
          {
            en: 'Wait, check this out!',
            zh: '等等，快来看这个好东西！',
            rhythm: '**WAIT**, **CHECK** **THIS** **OUT**!',
            orderTip: '展会留客王牌 4 词：「check this out」（快瞧瞧这个），自然热情不生硬！',
            blankWord: 'check',
            blankChoices: ['check', 'charge', 'cheer'],
            blocks: [
              { en: 'Wait,', zh: '等等，', role: 'extra' },
              { en: 'check this out!', zh: '快看看这个！', role: 'action' },
            ],
          },
          {
            en: 'Free gift for you!',
            zh: '送您一个免费小礼物！',
            rhythm: '**FREE** **GIFT** for **YOU**!',
            orderTip: '没人能拒绝「Free gift」（免费小礼品），4 个词立马停步！',
            blankWord: 'gift',
            blankChoices: ['gift', 'good', 'got'],
            blocks: [
              { en: 'Free gift', zh: '免费小礼物', role: 'what' },
              { en: 'for you!', zh: '送给您！', role: 'who' },
            ],
          },
          {
            en: 'Want some cold water?',
            zh: '逛累了吧，来瓶冰水吗？',
            rhythm: '**WANT** some **COLD** **WA**-ter?',
            orderTip: '老外逛展渴得要命，4 词递水瞬间拉满好感！',
            blocks: [
              { en: 'Want', zh: '想要', role: 'action' },
              { en: 'some cold water?', zh: '一点冰水吗？', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Haha, okay! What is this one?',
          zh: '哈哈行吧！那这款是啥呀？',
          rhythm: 'Ha-ha, o-**KAY**! **WHAT** is **THIS** **ONE**?',
          orderTip: '成功把客户留下来啦！现在把样品塞他手里！',
          blocks: [
            { en: 'Haha, okay!', zh: '哈哈好吧！', role: 'extra' },
            { en: 'What is this one?', zh: '这款是什么？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Touch it! Super soft.',
            zh: '摸摸看！超级柔软舒服。',
            rhythm: '**TOUCH** it! **SU**-per **SOFT**.',
            orderTip: '外贸成交铁律：让客户亲手摸到样品！「Touch it!」2 词破冰！',
            blankWord: 'Touch',
            blankChoices: ['Touch', 'Talk', 'Take'],
            blocks: [
              { en: 'Touch it!', zh: '摸摸看！', role: 'action' },
              { en: 'Super soft.', zh: '超级柔软。', role: 'what' },
            ],
          },
          {
            en: 'This one sells so fast!',
            zh: '这款卖疯了超抢手！',
            rhythm: '**THIS** one **SELLS** so **FAST**!',
            orderTip: '不用难词！初中词「sells so fast」（卖得飞快）买家眼睛直接发亮！',
            blocks: [
              { en: 'This one', zh: '这一款', role: 'who' },
              { en: 'sells so fast!', zh: '卖得飞快！', role: 'action' },
            ],
          },
          {
            en: 'Here is our new sample.',
            zh: '这是我们最新款样品。',
            rhythm: '**HERE** is our **NEW** **SAM**-ple.',
            orderTip: '边递样品边说，5 词自信大方！',
            blocks: [
              { en: 'Here is', zh: '这是', role: 'action' },
              { en: 'our new sample.', zh: '我们的新样品。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Whoa, really nice! Do you have more colors?',
          zh: '哇手感真棒！还有别的颜色吗？',
          rhythm: '**WHOA**, **REAL**-ly **NICE**! Do you **HAVE** **MORE** **COL**-ors?',
          orderTip: '客户开始主动问细节，说明心动啦！',
          blocks: [
            { en: 'Whoa, really nice!', zh: '哇，真不错！', role: 'extra' },
            { en: 'Do you have more colors?', zh: '你们有更多颜色吗？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Yes, we have ten colors!',
            zh: '有的，我们有十种颜色！',
            rhythm: '**YES**, we **HAVE** **TEN** **COL**-ors!',
            orderTip: '直接亮数字最有说服力！',
            blankWord: 'colors',
            blankChoices: ['colors', 'coffee', 'codes'],
            blocks: [
              { en: 'Yes,', zh: '是的，', role: 'extra' },
              { en: 'we have', zh: '我们有', role: 'action' },
              { en: 'ten colors!', zh: '十种颜色！', role: 'what' },
            ],
          },
          {
            en: 'We can make your logo too!',
            zh: '还能帮您印您的品牌 Logo 哦！',
            rhythm: 'We can **MAKE** your **LO**-go **TOO**!',
            orderTip: '海外买家最爱听 OEM 定制，用 6 个初中词就能轻松讲清！',
            blocks: [
              { en: 'We can make', zh: '我们可以做', role: 'action' },
              { en: 'your logo too!', zh: '您的商标哦！', role: 'what' },
            ],
          },
          {
            en: 'Yes! And all in stock.',
            zh: '有呀！而且全都有现货。',
            rhythm: '**YES**! And **ALL** in **STOCK**.',
            orderTip: '「in stock」（有现货）是老外最爱听的两个词！',
            blocks: [
              { en: 'Yes!', zh: '有的！', role: 'extra' },
              { en: 'And all in stock.', zh: '而且全有现货。', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Love it! Let me add you on WhatsApp.',
          zh: '爱了爱了！让我加你 WhatsApp 吧。',
          rhythm: '**LOVE** it! Let me **ADD** you on **WHATS**-App.',
          orderTip: '收网时刻！客户主动要加你好友啦！',
          blocks: [
            { en: 'Love it!', zh: '太喜欢了！', role: 'extra' },
            { en: 'Let me add you on WhatsApp.', zh: '让我加你 WhatsApp。', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Sure! Scan my code here.',
            zh: '好呀！扫我这个二维码。',
            rhythm: '**SURE**! **SCAN** my **CODE** **HERE**.',
            orderTip: '亮出手机二维码，5 个词干脆搞定！',
            blocks: [
              { en: 'Sure!', zh: '好的！', role: 'extra' },
              { en: 'Scan my code here.', zh: '在这里扫我的码。', role: 'action' },
            ],
          },
          {
            en: "I'll send you prices tonight!",
            zh: '今晚我就把报价发给您！',
            rhythm: "I'll **SEND** you **PRI**-ces to-**NIGHT**!",
            orderTip: '顺手约定今晚发报价，跟单闭环！',
            blocks: [
              { en: "I'll send you", zh: '我发给您', role: 'action' },
              { en: 'prices tonight!', zh: '今晚报价！', role: 'time' },
            ],
          },
          {
            en: 'Great! Enjoy the show.',
            zh: '太好了！祝您逛展愉快。',
            rhythm: '**GREAT**! En-**JOY** the **SHOW**.',
            orderTip: '4 词礼貌送客！',
            blocks: [
              { en: 'Great!', zh: '太好了！', role: 'extra' },
              { en: 'Enjoy the show.', zh: '祝逛展愉快。', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'trade-bargain',
    category: 'trade',
    type: 'dialogue',
    emoji: '💰',
    title: '老外疯狂砍价拉锯战！',
    subtitle: '客户一上来对半砍？笑着幽默反杀、稳稳成交握手！',
    duration: '1 分钟',
    partner: { name: 'Hannah', role: '精明英国买家', avatar: '👩‍💼' },
    turns: [
      {
        partnerLine: {
          en: 'Ten dollars? Cut it in half for me!',
          zh: '10 美元？直接帮我砍一半吧！',
          rhythm: '**TEN** **DOL**-lars? **CUT** it in **HALF** for **ME**!',
          orderTip: '真实外贸名场面：老外笑着漫天砍价！别慌，笑着接招！',
          blocks: [
            { en: 'Ten dollars?', zh: '10 美元？', role: 'what' },
            { en: 'Cut it in half for me!', zh: '给我砍一半价吧！', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Haha, you are killing me!',
            zh: '哈哈，您这砍价要我命啦！',
            rhythm: 'Ha-ha, you are **KILL**-ing **ME**!',
            orderTip: '外贸老手最爱用的幽默还价神句！「You are killing me!」（你这是要我老命呀哈哈），气氛瞬间破冰！',
            blankWord: 'killing',
            blankChoices: ['killing', 'keeping', 'kind'],
            blocks: [
              { en: 'Haha,', zh: '哈哈，', role: 'extra' },
              { en: 'you are', zh: '你这是', role: 'who' },
              { en: 'killing me!', zh: '要我命啦！', role: 'action' },
            ],
          },
          {
            en: 'That price is way too low!',
            zh: '这价格实在太低啦！',
            rhythm: 'That **PRICE** is **WAY** too **LOW**!',
            orderTip: '在 too low 前面加一个「way」，意思就是“太离谱地低啦”！',
            blankWord: 'low',
            blankChoices: ['low', 'long', 'lost'],
            blocks: [
              { en: 'That price', zh: '那个价格', role: 'who' },
              { en: 'is way too low!', zh: '实在太低了！', role: 'what' },
            ],
          },
          {
            en: 'Our quality is top level!',
            zh: '我们的品质可是顶级的哦！',
            rhythm: 'Our **QUAL**-i-ty is **TOP** **LEV**-el!',
            orderTip: '「top level」= 顶级水准，守价超有底气！',
            blocks: [
              { en: 'Our quality', zh: '我们的品质', role: 'who' },
              { en: 'is top level!', zh: '是顶级水准！', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Come on! Give me a friend price.',
          zh: '拜托嘛！给个老朋友价呗。',
          rhythm: '**COME** **ON**! **GIVE** me a **FRIEND** **PRICE**.',
          orderTip: '「Come on!」= 拜托啦；「friend price」= 朋友价！',
          blocks: [
            { en: 'Come on!', zh: '拜托嘛！', role: 'extra' },
            { en: 'Give me a friend price.', zh: '给我个朋友价。', role: 'action' },
          ],
        },
        options: [
          {
            en: 'How many do you need?',
            zh: '那您打算订多少个呀？',
            rhythm: 'How **MAN**-y do you **NEED**?',
            orderTip: '砍价必问量！5 个初中词立马掌握主动权！',
            blankWord: 'many',
            blankChoices: ['many', 'money', 'make'],
            blocks: [
              { en: 'How many', zh: '多少个', role: 'what' },
              { en: 'do you need?', zh: '您需要？', role: 'action' },
            ],
          },
          {
            en: 'Big order, better price!',
            zh: '量越大，价格越甜！',
            rhythm: '**BIG** **OR**-der, **BET**-ter **PRICE**!',
            orderTip: '4 词外贸金律，干脆漂亮！',
            blocks: [
              { en: 'Big order,', zh: '大订单，', role: 'who' },
              { en: 'better price!', zh: '更好价！', role: 'what' },
            ],
          },
          {
            en: 'Let me check with my boss.',
            zh: '我帮您去跟老板申请一下（经典缓兵计）。',
            rhythm: 'Let me **CHECK** with my **BOSS**.',
            orderTip: '外贸议价第一实用挡箭牌：「check with my boss」既给面子又留余地！',
            blocks: [
              { en: 'Let me check', zh: '我去问一下', role: 'action' },
              { en: 'with my boss.', zh: '跟我们老板。', role: 'who' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'What if I order five hundred pieces?',
          zh: '要是我一下子订 500 件呢？',
          rhythm: '**WHAT** if I **OR**-der **FIVE** **HUN**-dred **PIE**-ces?',
          orderTip: '「What if...」= 要是……会怎样？大单来啦！',
          blocks: [
            { en: 'What if I order', zh: '要是我订购', role: 'action' },
            { en: 'five hundred pieces?', zh: '五百件呢？', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Okay! Eight dollars, just for you.',
            zh: '好吧！8 美元，专为您破例！',
            rhythm: 'O-**KAY**! **EIGHT** **DOL**-lars, **JUST** for **YOU**.',
            orderTip: '「just for you」（只为你破例），让客户觉得占了大便宜超开心！',
            blankWord: 'just',
            blankChoices: ['just', 'jump', 'jet'],
            blocks: [
              { en: 'Okay! Eight dollars,', zh: '行！8 美元，', role: 'what' },
              { en: 'just for you.', zh: '专为您破例。', role: 'who' },
            ],
          },
          {
            en: 'Deal! Plus free shipping sample.',
            zh: '行！再免费送您寄样品。',
            rhythm: '**DEAL**! **PLUS** **FREE** **SHIP**-ping **SAM**-ple.',
            orderTip: '用小赠品代替降底价，外贸高手都在用！',
            blocks: [
              { en: 'Deal!', zh: '行！', role: 'extra' },
              { en: 'Plus free shipping sample.', zh: '再加免费寄样品。', role: 'what' },
            ],
          },
          {
            en: 'We can ship in three days!',
            zh: '而且我们三天内就能火速发货！',
            rhythm: 'We can **SHIP** in **THREE** **DAYS**!',
            orderTip: '拼完价格拼速度，6 词拿下大单！',
            blocks: [
              { en: 'We can ship', zh: '我们可以发', role: 'action' },
              { en: 'in three days!', zh: '在三天内！', role: 'time' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'You win! Send me the order sheet.',
          zh: '好吧算你赢！把订单发我吧。',
          rhythm: '**YOU** **WIN**! **SEND** me the **OR**-der **SHEET**.',
          orderTip: '「You win!」= 算你厉害，成单啦！',
          blocks: [
            { en: 'You win!', zh: '你赢啦！', role: 'extra' },
            { en: 'Send me the order sheet.', zh: '把订单发我。', role: 'action' },
          ],
        },
        options: [
          {
            en: "Deal! Let's shake on it!",
            zh: '成交！握手一言为定！',
            rhythm: "**DEAL**! Let's **SHAKE** on it!",
            orderTip: '「Let\'s shake on it!」= 握手成交！帅到爆的商务名场面！',
            blocks: [
              { en: 'Deal!', zh: '成交！', role: 'extra' },
              { en: "Let's shake on it!", zh: '握手一言为定！', role: 'action' },
            ],
          },
          {
            en: 'Awesome! Leave it to me.',
            zh: '太棒了！包在我身上。',
            rhythm: '**AWE**-some! **LEAVE** it to **ME**.',
            orderTip: '活学活用刚学的 Leave it to me！',
            blocks: [
              { en: 'Awesome!', zh: '太棒了！', role: 'extra' },
              { en: 'Leave it to me.', zh: '包在我身上。', role: 'action' },
            ],
          },
          {
            en: 'Happy to work with you!',
            zh: '超开心能和您合作！',
            rhythm: '**HAP**-py to **WORK** with **YOU**!',
            orderTip: '5 词温暖收尾，长久合作开始啦！',
            blocks: [
              { en: 'Happy', zh: '开心', role: 'who' },
              { en: 'to work with you!', zh: '和您一起合作！', role: 'action' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'trade-hotpot',
    category: 'trade',
    type: 'dialogue',
    emoji: '🌶️',
    title: '带老外吃中国火锅名场面',
    subtitle: '教老外涮火锅、提醒好烫、给拿叉子、干杯祝生意兴隆！',
    duration: '1 分钟',
    partner: { name: 'Mark', role: '好奇的美国老客户', avatar: '🥢' },
    turns: [
      {
        partnerLine: {
          en: 'Whoa! Hot pot! Looks so cool!',
          zh: '哇塞！这就是火锅呀！看着太酷了！',
          rhythm: '**WHOA**! **HOT** **POT**! **LOOKS** so **COOL**!',
          orderTip: '老外第一次见沸腾的火锅都超兴奋！',
          blocks: [
            { en: 'Whoa! Hot pot!', zh: '哇！火锅！', role: 'what' },
            { en: 'Looks so cool!', zh: '看着太酷了！', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Try this side! Not spicy.',
            zh: '先尝这边清汤！一点都不辣。',
            rhythm: '**TRY** this **SIDE**! Not **SPI**-cy.',
            orderTip: '带老外吃鸳鸯锅必备！5 词指清汤锅这边！',
            blankWord: 'side',
            blankChoices: ['side', 'size', 'safe'],
            blocks: [
              { en: 'Try this side!', zh: '尝尝这边！', role: 'action' },
              { en: 'Not spicy.', zh: '不辣的。', role: 'extra' },
            ],
          },
          {
            en: 'Watch out, very hot!',
            zh: '小心哦，超级烫！',
            rhythm: '**WATCH** **OUT**, **VER**-y **HOT**!',
            orderTip: '「Watch out!」= 当心/小心！提醒烫嘴、过马路全靠这 2 词！',
            blankWord: 'Watch',
            blankChoices: ['Watch', 'Wait', 'Walk'],
            blocks: [
              { en: 'Watch out,', zh: '小心哦，', role: 'action' },
              { en: 'very hot!', zh: '非常烫！', role: 'what' },
            ],
          },
          {
            en: 'Any food you do not eat?',
            zh: '有什么您不吃的东西吗？',
            rhythm: '**AN**-y **FOOD** you do **NOT** **EAT**?',
            orderTip: '点菜前 6 个初中词问忌口，超级细心！',
            blocks: [
              { en: 'Any food', zh: '有什么菜', role: 'what' },
              { en: 'you do not eat?', zh: '您不吃的吗？', role: 'action' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Haha, my chopsticks are slipping!',
          zh: '哈哈，我的筷子一直在打滑夹不住！',
          rhythm: 'Ha-ha, my **CHOP**-sticks are **SLIP**-ping!',
          orderTip: '「chopsticks」= 筷子！经典饭桌搞笑瞬间来啦！',
          blocks: [
            { en: 'Haha, my chopsticks', zh: '哈哈，我的筷子', role: 'who' },
            { en: 'are slipping!', zh: '一直在打滑！', role: 'action' },
          ],
        },
        options: [
          {
            en: 'Do you want a fork?',
            zh: '要不要给您拿把叉子呀？',
            rhythm: 'Do you **WANT** a **FORK**?',
            orderTip: '贴心 5 词！fork = 叉子，spoon = 勺子。',
            blankWord: 'fork',
            blankChoices: ['fork', 'food', 'four'],
            blocks: [
              { en: 'Do you want', zh: '您想要', role: 'action' },
              { en: 'a fork?', zh: '一把叉子吗？', role: 'what' },
            ],
          },
          {
            en: 'You are doing great!',
            zh: '你用得已经很棒啦！（疯狂鼓励）',
            rhythm: 'You are **DO**-ing **GREAT**!',
            orderTip: '「You are doing great!」情商拉满 4 词夸奖！',
            blocks: [
              { en: 'You are', zh: '你', role: 'who' },
              { en: 'doing great!', zh: '做得超棒！', role: 'action' },
            ],
          },
          {
            en: 'Let me show you how!',
            zh: '我来手把手教你！',
            rhythm: 'Let me **SHOW** you **HOW**!',
            orderTip: '5 词拉近距离，氛围瞬间嗨起来！',
            blocks: [
              { en: 'Let me', zh: '让我', role: 'action' },
              { en: 'show you how!', zh: '教你怎么做！', role: 'what' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Yum! Best dinner of my trip!',
          zh: '太香了！这趟旅行最好吃的一顿晚饭！',
          rhythm: '**YUM**! **BEST** **DIN**-ner of my **TRIP**!',
          orderTip: '客户吃嗨了，准备举杯敬酒啦！',
          blocks: [
            { en: 'Yum!', zh: '太美味啦！', role: 'extra' },
            { en: 'Best dinner of my trip!', zh: '这趟最好吃的晚饭！', role: 'what' },
          ],
        },
        options: [
          {
            en: 'Cheers! To our business!',
            zh: '干杯！祝咱们生意红火！',
            rhythm: '**CHEERS**! To our **BUS**-i-ness!',
            orderTip: '外贸饭局必背 4 词敬酒词：「Cheers! To our business!」，全场欢呼！',
            blankWord: 'Cheers',
            blankChoices: ['Cheers', 'Checks', 'Chairs'],
            blocks: [
              { en: 'Cheers!', zh: '干杯！', role: 'action' },
              { en: 'To our business!', zh: '敬咱们的生意！', role: 'what' },
            ],
          },
          {
            en: 'Glad you love it!',
            zh: '太开心您喜欢吃！',
            rhythm: '**GLAD** you **LOVE** it!',
            orderTip: '4 词热情回应夸赞！',
            blocks: [
              { en: 'Glad', zh: '真高兴', role: 'who' },
              { en: 'you love it!', zh: '您喜欢它！', role: 'action' },
            ],
          },
          {
            en: 'Eat more! Dinner is on me.',
            zh: '多吃点！今晚这顿我请客。',
            rhythm: '**EAT** **MORE**! **DIN**-ner is on **ME**.',
            orderTip: '「on me」= 算我的/我请客！帅气又地道！',
            blocks: [
              { en: 'Eat more!', zh: '多吃点！', role: 'action' },
              { en: 'Dinner is on me.', zh: '晚饭我请客。', role: 'who' },
            ],
          },
        ],
      },
      {
        partnerLine: {
          en: 'Thanks for a fun night! Flying home tomorrow.',
          zh: '谢谢这么开心的一晚！明天我就飞回家啦。',
          rhythm: '**THANKS** for a **FUN** **NIGHT**! **FLY**-ing **HOME** to-**MOR**-row.',
          orderTip: '客户明天回国，送上最暖心的一句送别！',
          blocks: [
            { en: 'Thanks for a fun night!', zh: '谢谢开心的一晚！', role: 'extra' },
            { en: 'Flying home tomorrow.', zh: '明天飞回家。', role: 'time' },
          ],
        },
        options: [
          {
            en: 'Have a safe flight home!',
            zh: '祝您平安飞回家！',
            rhythm: 'Have a **SAFE** **FLIGHT** **HOME**!',
            orderTip: '送机经典 5 词金句！',
            blocks: [
              { en: 'Have a', zh: '祝您有趟', role: 'action' },
              { en: 'safe flight home!', zh: '平安的归途！', role: 'what' },
            ],
          },
          {
            en: 'Text me when you land!',
            zh: '落地记得给我发个消息！',
            rhythm: '**TEXT** me when you **LAND**!',
            orderTip: '5 词暖心收尾，变身铁杆老客户！',
            blocks: [
              { en: 'Text me', zh: '发消息告诉我', role: 'action' },
              { en: 'when you land!', zh: '当你落地时！', role: 'time' },
            ],
          },
          {
            en: 'Welcome back anytime, Mark!',
            zh: '随时欢迎再来玩，Mark！',
            rhythm: '**WEL**-come **BACK** **AN**-y-time, **MARK**!',
            orderTip: '热情邀约下次再来！',
            blocks: [
              { en: 'Welcome back', zh: '欢迎回来', role: 'action' },
              { en: 'anytime, Mark!', zh: '随时，Mark！', role: 'time' },
            ],
          },
        ],
      },
    ],
  },
];
