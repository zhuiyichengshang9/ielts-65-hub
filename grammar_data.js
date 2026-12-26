// IELTS 6.5 Scientific Study Hub — Complete 30-Unit Interactive Grammar Curriculum (A0 → IELTS 6.5+)
// Covers the full scope of Essential + English Grammar in Use + IELTS Writing/Speaking Grammar without buying textbooks.
window.IELTS_GRAMMAR_DATA = [
  // ===================== STAGE 1 (Units 1–6 · A0 → A1) =====================
  {
    id: 'g-01', stage: 1, weekRef: 'W1', level: 'A0 → A1',
    title: '英语核心语序：SVO 主谓宾与五大基本句型',
    coreRule: '英语是严格的“语序驱动”语言：几乎所有陈述句都必须先说【谁（主语 S）+ 做什么/是什么（谓语 V）】，再说【对象（宾语 O）+ 地点 + 时间】；时间状语通常放句尾（与中文“我昨天在图书馆看书”语序相反！）。',
    formulas: [
      '主 + 谓 (S + V)：The rain stopped.（雨停了。）',
      '主 + 谓 + 宾 (S + V + O)：I study English every day.（我每天学英语。）',
      '主 + 系 + 表 (S + Link-V + P)：The plan is scientific.（这个计划很科学。）',
      '地点 + 时间放句尾：I read books [in the library] [every morning].'
    ],
    examples: [
      { en: 'I practice phonetics at home every evening.', zh: '我每天晚上在家练习音标。（地点 at home 在时间 every evening 之前）' },
      { en: 'She gave me a useful dictionary yesterday.', zh: '她昨天给了我一本很实用的词典。（主+谓+间宾+直宾）' },
      { en: 'Regular review makes memory stronger.', zh: '定期复习让记忆更牢固。（主+谓+宾+宾补）' }
    ],
    pitfalls: [
      '❌ 中式语序：I every day in the library study English. → ✅ I study English in the library every day.',
      '❌ 漏掉谓语动词：I very happy today. → ✅ I am very happy today.（形容词不能直接当动词！）'
    ],
    quiz: [
      {
        q: '选出语序最符合地道英语习惯的句子：',
        options: ['I yesterday at home watched a BBC video.', 'I watched a BBC video at home yesterday.', 'Yesterday I at home watched a BBC video.', 'I watched at home yesterday a BBC video.'],
        ans: 1,
        exp: '英语标准语序为：主语 + 动词 + 宾语 + 地点（at home）+ 时间（yesterday）。'
      },
      {
        q: '下面哪一句存在“缺少谓语动词”的典型中式错误？',
        options: ['The weather feels cool.', 'This book is very helpful.', 'My hometown very quiet.', 'Students need daily practice.'],
        ans: 2,
        exp: 'quiet 是形容词，不能单独作谓语，必须加上系动词 is：My hometown is very quiet.'
      },
      {
        q: '“每天早上读英语让我的发音更清晰。”最准确的句型结构是：',
        options: ['Reading English every morning makes my pronunciation clearer.', 'Reading English every morning my pronunciation clearer.', 'Every morning reading English is make my pronunciation clear.', 'Read English every morning makes clearer my pronunciation.'],
        ans: 0,
        exp: '动名词短语作主语 + makes（谓语）+ my pronunciation（宾语）+ clearer（宾语补足语）。'
      }
    ]
  },
  {
    id: 'g-02', stage: 1, weekRef: 'W1', level: 'A0 → A1',
    title: '人称代词与 Be 动词（am / is / are）',
    coreRule: 'Be 动词表示“是 / 在 / 处于某种状态”，必须严格随主语人称和单复数变化：I 用 am；he/she/it/单数名词用 is；you/we/they/复数名词用 are。',
    formulas: [
      '肯定句：I am / He is / They are + 名词 / 形容词 / 介词短语',
      '否定句：直接在 am / is / are 后加 not（isn’t / aren’t）',
      '一般疑问句：把 Am / Is / Are 直接提前到句首'
    ],
    examples: [
      { en: 'I am a beginner, and my target is Band 6.5.', zh: '我是零基础，我的目标是雅思 6.5 分。' },
      { en: 'Are these flashcards helpful for your listening?', zh: '这些闪卡对你的听力有帮助吗？' },
      { en: 'The library is not open on public holidays.', zh: '图书馆在公共假日不开放。' }
    ],
    pitfalls: [
      '❌ 把 Be 动词和实义动词原形混用：I am like coffee. → ✅ I like coffee.',
      '❌ 主格与宾格混用：Her is my teacher. → ✅ She is my teacher.（主语用主格 she，宾语用宾格 her）'
    ],
    quiz: [
      {
        q: 'The information on this website ___ very clear and reliable.',
        options: ['am', 'is', 'are', 'be'],
        ans: 1,
        exp: 'information 是不可数名词，作主语时 Be 动词必须用单数 is！'
      },
      {
        q: '选出完全正确的句子：',
        options: ['I am agree with your plan.', 'Are you study IELTS?', 'Is she ready for the speaking test?', 'They is from southern China.'],
        ans: 2,
        exp: 'agree 和 study 都是实义动词，不能和 am/are 直接连用原形；ready 是形容词，用 Is she ready 正确。'
      },
      {
        q: 'My classmates and I ___ preparing for the exam together.',
        options: ['am', 'is', 'are', 'was'],
        ans: 2,
        exp: 'My classmates and I 是复数主语（等于 we），因此用 are。'
      }
    ]
  },
  {
    id: 'g-03', stage: 1, weekRef: 'W2', level: 'A0 → A1',
    title: '名词单复数与冠词铁律（a / an / the）',
    coreRule: '英语里可数名词单数几乎绝不“裸奔”（前面必加 a/an/the/my/this 等限定词，或者变复数）！a/an 看后面单词的【发音】而非字母（an hour, a university）；the 表示特指或独一无二；不可数名词不能加 a/an 或 s。',
    formulas: [
      'an + 元音音素开头：an apple / an hour / an IELTS exam',
      'a + 辅音音素开头：a book / a university /juː/ / a useful tip',
      'the 表特指/序数词/最高级：the first step / the best method / the sun',
      '雅思高频不可数名词：information, advice, furniture, luggage, equipment, research, evidence'
    ],
    examples: [
      { en: 'It takes an hour to finish an academic reading test.', zh: '完成一场学术阅读考试需要一小时。（hour 开头 h 不发音，发元音 /aʊ/，用 an）' },
      { en: 'She hopes to attend a university in the UK.', zh: '她希望去英国的一所大学读书。（university 开头读 /j/ 是辅音，用 a！）' },
      { en: 'Can you give me some practical advice on writing?', zh: '你能给我一些实用的写作建议吗？（advice 不可数，不能说 an advice）' }
    ],
    pitfalls: [
      '❌ 可数单数裸奔：I bought book yesterday. → ✅ I bought a book yesterday.',
      '❌ 不可数加 s：many informations / useful advices → ✅ a lot of information / useful advice。'
    ],
    quiz: [
      {
        q: 'He spent ___ hour reading ___ useful article about climate change.',
        options: ['a; an', 'an; a', 'an; an', 'a; a'],
        ans: 1,
        exp: 'hour 首音素是元音 /aʊ/ 用 an；useful 首音素是半元音 /j/（辅音）用 a！'
      },
      {
        q: '下面哪一句的冠词和名词用法完全正确？',
        options: ['We need more equipments for the lab.', 'She gave me a very good advice.', 'There is compelling evidence to support this view.', 'Student should review notes every night.'],
        ans: 2,
        exp: 'equipment、advice、evidence 均为不可数名词；D 项可数单数 student 不能裸奔。'
      },
      {
        q: 'Listening is ___ first section of ___ IELTS exam.',
        options: ['a; an', 'the; the', 'the; a', '/; the'],
        ans: 1,
        exp: '序数词 first 前加 the；特指雅思考试用 the IELTS exam。'
      }
    ]
  },
  {
    id: 'g-04', stage: 1, weekRef: 'W3', level: 'A0 → A1',
    title: '一般现在时（习惯、事实与第三人称单数）',
    coreRule: '表示日常习惯、客观真理或当前稳定状态。主语为第三人称单数（he/she/it/单数名词）时，肯定句动词必须加 -s/-es；变否定或疑问时借用助动词 does，后面实义动词立刻打回原形！',
    formulas: [
      '非三单：I/You/We/They + 动词原形｜否定：don’t + 原形｜疑问：Do + 主语 + 原形？',
      '三单：He/She/It + 动词-s/-es｜否定：doesn’t + 原形｜疑问：Does + 主语 + 原形？',
      '频度副词位置：实义动词前，Be 动词后（I usually study... / He is always punctual.）'
    ],
    examples: [
      { en: 'The museum opens at nine and closes at six.', zh: '博物馆九点开门、六点关门。（客观日程）' },
      { en: 'Does your brother live near the train station?', zh: '你哥哥住在火车站附近吗？（用了 Does，live 变回原形）' },
      { en: 'She doesn’t drink coffee after 4 p.m.', zh: '她下午四点以后不喝咖啡。' }
    ],
    pitfalls: [
      '❌ 雅思口语头号扣分点：My mother work in a hospital. → ✅ My mother works in a hospital.',
      '❌ 助动词后重复加 s：Does he likes music? → ✅ Does he like music?'
    ],
    quiz: [
      {
        q: 'Regular exercise ___ both physical and mental health.',
        options: ['improve', 'improves', 'improving', 'is improve'],
        ans: 1,
        exp: 'Regular exercise 作单数主语，一般现在时动词需加 s → improves。'
      },
      {
        q: '___ the local library ___ on Sundays?',
        options: ['Do; open', 'Does; opens', 'Does; open', 'Is; open'],
        ans: 2,
        exp: '用助动词 Does 提问时，后面的实义动词 open 必须用原形。（注：若选 D，is open 表状态也常见，但此处考动宾助动词规则，Does...open 表动作“开门营业”。）'
      },
      {
        q: 'She ___ late for class because she always leaves home early.',
        options: ['never is', 'is never', 'doesn’t never', 'never be'],
        ans: 1,
        exp: '频度副词（always/usually/never）放在 Be 动词之后、实义动词之前：is never。'
      }
    ]
  },
  {
    id: 'g-05', stage: 1, weekRef: 'W4', level: 'A0 → A1',
    title: 'There be 句型与核心时间/地点介词（in / on / at）',
    coreRule: '表达“某地有某物”必须用 There is/are（绝不能用 There have！），且遵循“就近原则”。介词口诀：时间大 in（年月季）中 on（星期具体日期）小 at（时刻）；空间大 in（内部/城市）面 on（表面）点 at（具体点）。',
    formulas: [
      'There is + 单数/不可数名词｜There are + 复数名词',
      '时间：in 2026 / in July / in the morning｜on Monday / on May 1st｜at 8:30 / at night',
      '地点：in Beijing / in the room｜on the table / on the second floor｜at the entrance / at home'
    ],
    examples: [
      { en: 'There is a quiet café opposite the university entrance.', zh: '大学入口对面有一家安静的咖啡馆。' },
      { en: 'There are several practical ways to improve listening.', zh: '有好几种实用的方法能提升听力。' },
      { en: 'The speaking exam starts at 9:30 a.m. on Saturday.', zh: '口语考试周六上午九点半开始。' }
    ],
    pitfalls: [
      '❌ 致命病句：There have many students in the hall. → ✅ There are many students in the hall.',
      '❌ 日期用错介词：in Monday / in July 5th → ✅ on Monday / on July 5th。'
    ],
    quiz: [
      {
        q: '___ two parks and a modern museum near my apartment.',
        options: ['There have', 'There is', 'There are', 'Have'],
        ans: 2,
        exp: 'There be 遵循就近原则，紧跟复数 two parks，所以用 There are；绝不能用 There have！'
      },
      {
        q: 'The orientation lecture will be held ___ 2:00 p.m. ___ Friday ___ September.',
        options: ['at; on; in', 'on; at; in', 'in; on; at', 'at; in; on'],
        ans: 0,
        exp: '具体时刻用 at，星期用 on，月份用 in。'
      },
      {
        q: 'There ___ plenty of fresh water in this mountain area.',
        options: ['are', 'is', 'have', 'be'],
        ans: 1,
        exp: 'water 是不可数名词，There be 句型中谓语用单数 is。'
      }
    ]
  },
  {
    id: 'g-06', stage: 1, weekRef: 'W4', level: 'A0 → A1',
    title: '指示代词、物主代词与 Wh- 特殊疑问句',
    coreRule: '形容词性物主代词（my/your/their）后必须接名词；名词性物主代词（mine/yours/theirs）单独使用。特殊疑问句基本公式：疑问词（What/Where/When/Why/How）+ 助动词/Be + 主语 + 动词。',
    formulas: [
      '近指：this (单) / these (复)｜远指：that (单) / those (复)',
      '物主：my book = mine｜her plan = hers｜their scores = theirs',
      '疑问：How long（多久）/ How often（多久一次）/ How much（多少钱/不可数）'
    ],
    examples: [
      { en: 'How often do you review your vocabulary flashcards?', zh: '你多久复习一次单词闪卡？' },
      { en: 'My accent is different from hers, but both are clear.', zh: '我的口音和她的不同，但都很清晰。' },
      { en: 'Why does the graph show a drop in 2020?', zh: '为什么这张图表在 2020 年显示下降？' }
    ],
    pitfalls: [
      '❌ 疑问句漏掉助动词：Where you live? → ✅ Where do you live?',
      '❌ 混淆 How long 与 How often：询问频率（每周几次）用 How often，询问持续时长用 How long。'
    ],
    quiz: [
      {
        q: '— ___ do you practice listening? — Almost every morning for 40 minutes.',
        options: ['How long', 'How often', 'How much', 'How many'],
        ans: 1,
        exp: '回答“Almost every morning”是频率，所以用 How often 提问。'
      },
      {
        q: 'Your study notes are more organized than ___.',
        options: ['me', 'my', 'mine', 'I'],
        ans: 2,
        exp: '后面没有名词，需要名词性物主代词 mine（= my study notes）。'
      },
      {
        q: '选出语序完全正确的特殊疑问句：',
        options: ['What time does the bus leave?', 'What time the bus leaves?', 'What time does the bus leaves?', 'What time is the bus leave?'],
        ans: 0,
        exp: '特殊疑问词 + 助动词 does + 主语 + 动词原形 leave。'
      }
    ]
  },

  // ===================== STAGE 2 (Units 7–14 · A1 → A2+) =====================
  {
    id: 'g-07', stage: 2, weekRef: 'W5', level: 'A1 → A2',
    title: '现在进行时 vs 一般现在时（含状态动词避坑）',
    coreRule: '现在进行时（am/is/are + doing）表“此刻正在进行”或“现阶段正在变化/推进的趋势”（大作文描述当下趋势极好用！）。但表达情绪、认知、拥有的状态动词（know, believe, understand, belong, prefer）通常不用进行时！',
    formulas: [
      '此刻/现阶段：I am currently learning English phonetics.',
      '描述趋势：More and more people are switching to electric cars.',
      '状态动词（不用进行时）：know / believe / remember / prefer / own / consist of'
    ],
    examples: [
      { en: 'Online education is becoming increasingly popular worldwide.', zh: '在线教育正在全球变得越来越普及。（现阶段变化趋势）' },
      { en: 'I usually work in an office, but this week I am working from home.', zh: '我通常在办公室上班，但这周我在家办公。（常态 vs 暂时）' },
      { en: 'Now I understand why schwa /ə/ matters so much.', zh: '现在我明白为什么弱读央元音这么重要了。（understand 不用 am understanding）' }
    ],
    pitfalls: [
      '❌ 错用状态动词进行时：I am knowing the answer. → ✅ I know the answer.',
      '❌ 漏掉 Be 动词：The number rising quickly. → ✅ The number is rising quickly.'
    ],
    quiz: [
      {
        q: 'Right now, cities around the world ___ heavily in renewable energy.',
        options: ['invest', 'are investing', 'invested', 'investing'],
        ans: 1,
        exp: 'Right now 提示当前阶段正在进行的趋势，用现在进行时 are investing。'
      },
      {
        q: '哪一个句子是【错误】的？',
        options: ['She is preparing for her IELTS exam this month.', 'I am preferring tea to coffee.', 'Traffic is getting worse every year.', 'He usually reads before sleeping.'],
        ans: 1,
        exp: 'prefer 是表示偏好的状态动词，不能用进行时，应改为 I prefer tea to coffee。'
      },
      {
        q: 'Look! The teacher ___ how to pronounce the /θ/ sound.',
        options: ['demonstrates', 'demonstrated', 'is demonstrating', 'demonstrate'],
        ans: 2,
        exp: 'Look! 提示此刻正在发生的动作，用现在进行时 is demonstrating。'
      }
    ]
  },
  {
    id: 'g-08', stage: 2, weekRef: 'W5', level: 'A1 → A2',
    title: '一般过去时（过去经历与小作文历史数据核心）',
    coreRule: '只要动作发生在过去且已结束（yesterday, last year, in 2010, two days ago），全句动词必须用过去式！这是雅思口语 Part 2 讲过去故事和雅思小作文写历史年份图表的绝对主时态！',
    formulas: [
      '肯定句：主语 + 动词过去式（worked / went / rose / fell / became）',
      '否定句：主语 + didn’t + 动词原形（didn’t go / didn’t rise）',
      '疑问句：Did + 主语 + 动词原形？｜Be 动词过去式：was / were'
    ],
    examples: [
      { en: 'In 2015, solar power consumption rose sharply across Europe.', zh: '2015 年，欧洲的太阳能消费量急剧上升。（小作文历史数据必用过去时）' },
      { en: 'Last summer, I visited a picturesque village in Yunnan.', zh: '去年夏天，我去了云南一个风景如画的村庄。（口语 Part 2）' },
      { en: 'He didn’t realize how important pronunciation was until he recorded himself.', zh: '直到自己录音后，他才意识到发音有多重要。' }
    ],
    pitfalls: [
      '❌ 口语讲过去故事忘记变过去式：Yesterday I go to the park and meet my friend. → ✅ went ... met。',
      '❌ didn’t 后仍用过去式：I didn’t went there. → ✅ I didn’t go there.'
    ],
    quiz: [
      {
        q: 'Between 2000 and 2010, the number of commuters ___ from 20,000 to 35,000.',
        options: ['rises', 'rose', 'has risen', 'rising'],
        ans: 1,
        exp: 'Between 2000 and 2010 是完全结束的过去时间段，小作文必须用一般过去时 rose！'
      },
      {
        q: 'Why ___ you ___ the seminar yesterday afternoon?',
        options: ['didn’t; attended', 'don’t; attend', 'didn’t; attend', 'weren’t; attend'],
        ans: 2,
        exp: '过去时否定疑问用 didn’t + 动词原形 attend。'
      },
      {
        q: 'She ___ very nervous at first, but soon she ___ fluently.',
        options: ['was; spoke', 'is; speaks', 'were; spoke', 'was; speak'],
        ans: 0,
        exp: '描述过去经历保持时态一致：she 配单数 was，speak 的过去式为 spoke。'
      }
    ]
  },
  {
    id: 'g-09', stage: 2, weekRef: 'W6', level: 'A1 → A2',
    title: '一般将来时（will / be going to 与“主将从现”）',
    coreRule: 'will 表预测、临时决定或承诺；be going to 表已经计划好的打算或有明显迹象将要发生。铁律：在 when / if / before / after / until 引导的时间/条件从句里，用【一般现在时】代替将来时（主将从现）！',
    formulas: [
      '预测/决定：will + 动词原形（Electric cars will dominate the market by 2035.）',
      '已有计划：am/is/are going to + 动词原形（I am going to take IELTS in October.）',
      '主将从现：I will celebrate [when I get Band 6.5].（从句不用 will get！）'
    ],
    examples: [
      { en: 'Scientists predict that sea levels will continue to rise.', zh: '科学家预测海平面将继续上升。' },
      { en: 'I am going to complete two mock tests this weekend.', zh: '我计划这个周末完成两套模考。' },
      { en: 'If you stick to 25 words a day, you will see real progress in a month.', zh: '如果你坚持每天 25 词，一个月后就会看到明显进步。' }
    ],
    pitfalls: [
      '❌ 时间/条件从句里错加 will：When I will arrive in London, I will call you. → ✅ When I arrive in London, I will call you.',
      '❌ will 后加 to：It will to improve. → ✅ It will improve.'
    ],
    quiz: [
      {
        q: 'If the government ___ public transport, more commuters ___ leave their cars at home.',
        options: ['will subsidize; will', 'subsidizes; will', 'subsidized; will', 'subsidizes; would'],
        ans: 1,
        exp: '“主将从现”原则：if 条件从句用一般现在时 subsidizes，主句用 will。'
      },
      {
        q: 'I have already booked the flight. I ___ study in Melbourne next September.',
        options: ['am going to', 'go to', 'was going to', 'will be go to'],
        ans: 0,
        exp: '已经订好机票属于明确计划，用 be going to 最地道。'
      },
      {
        q: 'Please send me an email as soon as you ___ the exam results.',
        options: ['will receive', 'received', 'receive', 'receiving'],
        ans: 2,
        exp: 'as soon as 引导时间状语从句，遵守“主祈/主将从现”，用一般现在时 receive。'
      }
    ]
  },
  {
    id: 'g-10', stage: 2, weekRef: 'W6', level: 'A1 → A2',
    title: '情态动词（can / could / must / should / might）',
    coreRule: '情态动词后永远接【动词原形】，且不随主语加 s！雅思大作文中，用 should / ought to 提建议，用 must 强调迫切性，用 can / may / might 避免绝对化表达（学术写作严谨度直接加分！）。',
    formulas: [
      '能力/可能：can / could + 原形（Technology can facilitate learning.）',
      '建议/义务：should / ought to / must / have to + 原形',
      '谨慎推测（学术防绝对化）：may / might / could + 原形（may lead to...）'
    ],
    examples: [
      { en: 'Local authorities should invest more in cycling lanes.', zh: '地方当局应该在自行车道上投入更多资金。' },
      { en: 'Overuse of smartphones might negatively affect teenagers’ sleep.', zh: '过度使用智能手机可能会对青少年的睡眠产生负面影响。（用 might 更严谨）' },
      { en: 'You don’t have to buy expensive books to master grammar.', zh: '你不必买昂贵的书也能掌握语法。（don’t have to = 不必；mustn’t = 严禁！）' }
    ],
    pitfalls: [
      '❌ 混淆 mustn’t 与 don’t have to：mustn’t 是“禁止/千万不能”，表示“不需要/不必”必须用 don’t have to！',
      '❌ 情态动词后加 to 或三单：She shoulds to review. → ✅ She should review.'
    ],
    quiz: [
      {
        q: 'Entrance to the museum is free, so visitors ___ buy a ticket.',
        options: ['mustn’t', 'don’t have to', 'can’t', 'shouldn’t to'],
        ans: 1,
        exp: '表示“不需要、不必”用 don’t have to；mustn’t 表示“严禁”，语意完全不同！'
      },
      {
        q: '大作文中为了避免论断过于绝对、让语气更学术严谨，最好将 “Social media always ruins communication” 改为：',
        options: ['Social media must ruins communication.', 'Social media might undermine face-to-face communication.', 'Social media can to ruin communication.', 'Social media should ruin communication.'],
        ans: 1,
        exp: '用情态动词 might/may 缓和语气（hedging），是雅思写作 6.5–7.0 的核心学术特征！'
      },
      {
        q: 'Passengers ___ smoke anywhere inside the airport terminal.',
        options: ['don’t have to', 'needn’t', 'mustn’t', 'might not'],
        ans: 2,
        exp: '机场航站楼内“严禁吸烟”，用 mustn’t。'
      }
    ]
  },
  {
    id: 'g-11', stage: 2, weekRef: 'W7', level: 'A1 → A2',
    title: '现在完成时（have/has + done）与过去时核心区分',
    coreRule: '现在完成时连接【过去】与【现在】：表示过去发生但对现在仍有影响，或从过去一直持续到现在（常搭配 since / for / in recent years / over the past decade）。若句中有明确的过去时间点（yesterday / in 2018），绝不能用现在完成时，必须用一般过去时！',
    formulas: [
      '结构：have / has + 过去分词（done / risen / changed / lived）',
      '大作文开头黄金句型：Over the past decade, smartphones have transformed daily life.',
      '持续时间：since + 过去时间点（since 2020）｜for + 时间段（for three years）'
    ],
    examples: [
      { en: 'In recent years, online shopping has grown dramatically.', zh: '近年来，网购大幅增长。（从近年持续至今，必用现在完成时）' },
      { en: 'I have studied English for three months, and my listening is much better.', zh: '我已经学了三个月英语，听力好多了。' },
      { en: 'I visited Beijing in 2022. / I have visited Beijing twice.', zh: '对比：带具体过去年份 in 2022 用过去时 visited；强调人生经历不提具体时间用 have visited。' }
    ],
    pitfalls: [
      '❌ 具体过去时间错用完成时：I have graduated in 2023. → ✅ I graduated in 2023.',
      '❌ since 和 for 混用：since three years → ✅ for three years / since 2023。'
    ],
    quiz: [
      {
        q: 'Over the last two decades, artificial intelligence ___ rapid progress.',
        options: ['made', 'has made', 'makes', 'is make'],
        ans: 1,
        exp: 'Over the last/past two decades 表示“过去二十年来一直到现在”，是现在完成时的经典标志！'
      },
      {
        q: 'She ___ in London since 2019, so she knows the subway system well.',
        options: ['lived', 'lives', 'has lived', 'is living'],
        ans: 2,
        exp: 'since + 过去时间点（2019）表持续至今的状态，必须用现在完成时 has lived。'
      },
      {
        q: '下面哪一句的时态使用完全正确？',
        options: ['The company has launched this product in 2018.', 'I have seen that documentary yesterday.', 'Public awareness of climate change has increased significantly in recent years.', 'He has joined the club for two years ago.'],
        ans: 2,
        exp: 'A、B、D 均带有明确过去时间点（in 2018 / yesterday / ago），不能用现在完成时；C 项 in recent years 搭配现在完成时完全正确。'
      }
    ]
  },
  {
    id: 'g-12', stage: 2, weekRef: 'W8', level: 'A2',
    title: '形容词/副词比较级、最高级与倍数表达',
    coreRule: '雅思小作文和口语对比的核心工具！短词加 -er/-est（faster / fastest），多音节词前加 more/most（more efficient / most popular）。用 far / much / significantly 修饰比较级可精准描述幅度！',
    formulas: [
      '比较：A is much more affordable than B.（切忌用 very 修饰比较级！）',
      '同等：A is as popular as B / not as expensive as B',
      '最高级：the highest / the most significant + 范围（in the chart / among all age groups）',
      '倍数：twice as high as... / three times higher than...'
    ],
    examples: [
      { en: 'Train travel was far more popular than air travel in 1990.', zh: '1990 年，火车出行远比航空出行更受欢迎。' },
      { en: 'Housing accounted for the largest proportion of household spending.', zh: '住房占家庭支出的最大比例。' },
      { en: 'Solar output in 2025 was nearly twice as high as that in 2015.', zh: '2025 年太阳能发电量几乎是 2015 年的两倍。（注意用 that 指代单数 output！）' }
    ],
    pitfalls: [
      '❌ 用 very 修饰比较级：very better / very more expensive → ✅ much better / far more expensive。',
      '❌ 重复比较：more faster / more easier → ✅ faster / easier。'
    ],
    quiz: [
      {
        q: 'Studying with spaced repetition is ___ effective than cramming overnight.',
        options: ['very more', 'much more', 'more much', 'most'],
        ans: 1,
        exp: '修饰比较级用 much / far / significantly，绝不能用 very！'
      },
      {
        q: 'In 2020, the population of City A was twice ___ that of City B.',
        options: ['as large as', 'as larger as', 'larger as', 'so large than'],
        ans: 0,
        exp: '倍数标准结构：twice as + 形容词原级 + as...。'
      },
      {
        q: 'The climate of Kunming is much milder than ___ of Beijing.',
        options: ['it', 'this', 'that', 'those'],
        ans: 2,
        exp: '同类事物比较时，用 that 指代前面的单数/不可数名词（the climate），复数名词用 those。'
      }
    ]
  },
  {
    id: 'g-13', stage: 2, weekRef: 'W9', level: 'A2',
    title: '基础被动语态（be + done）：客观学术与流程图基石',
    coreRule: '当动作的承受者比执行者更重要，或不知道/没必要说谁做的，就用被动语态（be + 过去分词）。雅思小作文流程图、地图题及大作文客观建议句高频必备！',
    formulas: [
      '一般现在被动：is / are + done（Glass is sorted by color.）',
      '一般过去被动：was / were + done（The old factory was demolished in 2010.）',
      '情态动词被动：should / must / can be + done（Strict laws must be enforced.）',
      '现在完成被动：has / have been + done（A new park has been constructed.）'
    ],
    examples: [
      { en: 'First, the collected plastic bottles are washed and crushed into flakes.', zh: '首先，收集来的塑料瓶会被清洗并碾碎成碎片。（小作文流程图）' },
      { en: 'More funding should be allocated to rural schools.', zh: '应该将更多资金分配给乡村学校。（大作文客观建议）' },
      { en: 'The historic library has been converted into a cultural center.', zh: '这座历史图书馆已被改建为文化中心。（地图题）' }
    ],
    pitfalls: [
      '❌ 不及物动词误用被动：The accident was happened yesterday. / Sales were increased. → ✅ happened / increased（happen, occur, rise, fall, appear 均无被动！）。',
      '❌ 漏掉 be 动词：Plastic recycled in the factory. → ✅ Plastic is recycled in the factory.'
    ],
    quiz: [
      {
        q: 'After harvesting, the coffee beans ___ in the sun for two weeks.',
        options: ['dry', 'are dried', 'are drying', 'dried'],
        ans: 1,
        exp: '咖啡豆是“被晾晒”，流程图客观步骤用一般现在时被动语态 are dried。'
      },
      {
        q: '下面哪一句【错误】地使用了被动语态？',
        options: ['Strict regulations must be implemented.', 'The warehouse was demolished in 2015.', 'A sharp decline was occurred in 2008.', 'Several parks have been built since 2010.'],
        ans: 2,
        exp: 'occur（发生）是不及物动词，永远没有被动语态！应直接写 A sharp decline occurred in 2008。'
      },
      {
        q: 'Effective measures must ___ immediately to curb air pollution.',
        options: ['take', 'be taken', 'be taking', 'took'],
        ans: 1,
        exp: 'measures（措施）是“被采取”，情态动词被动结构为 must be taken。'
      }
    ]
  },
  {
    id: 'g-14', stage: 2, weekRef: 'W9', level: 'A2',
    title: '动名词（doing）与不定式（to do）高频搭配',
    coreRule: '一个简单句里只能有一个谓语动词；当出现第二个动作时，必须变成非谓语（doing 或 to do）。记住核心分组：介词后 100% 用 doing；表示目的用 to do；特定动词固定搭配需牢记！',
    formulas: [
      '必接 doing：enjoy / finish / avoid / suggest / practice / consider / mind + doing',
      '介词后必接 doing：be good at / look forward to / contribute to / instead of + doing',
      '必接 to do：decide / plan / hope / afford / fail / manage / encourage sb. + to do',
      '动名词作主语（单数！）：Learning a foreign language broadens one’s horizons.'
    ],
    examples: [
      { en: 'Experts suggest limiting children’s screen time before bed.', zh: '专家建议限制儿童睡前的屏幕时间。（suggest + doing）' },
      { en: 'I am looking forward to receiving my university offer.', zh: '我期待收到大学录取通知书。（look forward to 里的 to 是介词，后接 doing！）' },
      { en: 'Governments should encourage citizens to use public transit.', zh: '政府应当鼓励市民乘坐公共交通。（encourage sb. to do）' }
    ],
    pitfalls: [
      '❌ 高频扣分：suggest sb. to do → ✅ suggest doing / suggest that sb. (should) do。',
      '❌ 介词 to 后用原形：contribute to reduce pollution → ✅ contribute to reducing pollution！'
    ],
    quiz: [
      {
        q: 'To avoid ___ grammatical mistakes, always leave three minutes to proofread.',
        options: ['make', 'to make', 'making', 'made'],
        ans: 2,
        exp: 'avoid 后必须接动名词 doing → avoid making mistakes。'
      },
      {
        q: 'Expanding metro lines contributes to ___ urban traffic congestion.',
        options: ['alleviate', 'alleviating', 'alleviated', 'be alleviate'],
        ans: 1,
        exp: 'contribute to 中的 to 是介词，后接名词或动名词 alleviating！'
      },
      {
        q: '___ daily mock listening tests helps students adapt to exam speed.',
        options: ['Do', 'Did', 'Doing', 'Done'],
        ans: 2,
        exp: '动词原形不能直接作主语，必须用动名词 Doing 作主语，且谓语用单数 helps。'
      }
    ]
  },

  // ===================== STAGE 3 (Units 15–22 · A2+ → B2) =====================
  {
    id: 'g-15', stage: 3, weekRef: 'W13', level: 'B1',
    title: '终结“逗号拼接”：并列句与连接副词的标点铁律',
    coreRule: '雅思写作 5.5 卡分最隐蔽的杀手就是 Run-on Sentence（两个完整句子只用逗号连在一起）！两个独立完整句子只能通过：① 句号分开；② 逗号 + 并列连词（FANBOYS: for, and, nor, but, or, yet, so）；③ 分号 + 连接副词（; however, / ; therefore,）连接！',
    formulas: [
      '✅ 逗号 + 并列连词：Remote work saves commuting time, but it can feel isolating.',
      '✅ 分号 + 连接副词：Remote work saves time; however, it can feel isolating.',
      '❌ 逗号 + however（大忌！）：Remote work saves time, however, it can feel isolating.'
    ],
    examples: [
      { en: 'Public transport is affordable, and it significantly lowers carbon emissions.', zh: '公共交通价格亲民，而且能显著降低碳排放。' },
      { en: 'Tuition fees have risen sharply; consequently, more students work part-time.', zh: '学费大幅上涨；因此，更多学生选择兼职。' },
      { en: 'The policy sounds appealing; nevertheless, it is difficult to enforce.', zh: '这项政策听起来很吸引人；然而却很难执行。' }
    ],
    pitfalls: [
      '❌ 逗号拼接：Many people like online shopping, it is very convenient. → ✅ ...shopping because it is very convenient. 或 ...shopping; it is very convenient.',
      '❌ 把 however / therefore 当连词：..., therefore, ... → ✅ ; therefore, ... 或 . Therefore, ...'
    ],
    quiz: [
      {
        q: '下面哪一句的标点与句子连接完全符合雅思 7 分语法标准？',
        options: ['Cars are convenient, however, they cause severe pollution.', 'Cars are convenient; however, they cause severe pollution.', 'Cars are convenient, they cause severe pollution.', 'Because cars are convenient, so many people buy them.'],
        ans: 1,
        exp: 'however 是副词不是连词，连接两个完整分句前必须用分号或句号！'
      },
      {
        q: '选出【不存在】逗号拼接错误（Run-on Sentence）的句子：',
        options: ['I love reading, it relaxes my mind.', 'The city is bustling, therefore, living costs are high.', 'Online courses are flexible, yet they demand strong self-discipline.', 'She studied hard, she passed with Band 7.'],
        ans: 2,
        exp: 'yet 属于 FANBOYS 并列连词，可用“逗号 + yet”正确连接两个完整分句。'
      },
      {
        q: 'Solar panels require high initial costs ___ they save money in the long run.',
        options: [', however', '; but', ', whereas', ', therefore'],
        ans: 2,
        exp: 'whereas 是从属对比连词，可用“逗号 + whereas”引导对比分句；however/therefore 前需用分号。'
      }
    ]
  },
  {
    id: 'g-16', stage: 3, weekRef: 'W14', level: 'B1',
    title: '状语从句精讲（让步 / 原因 / 对比：告别中式重复连词）',
    coreRule: '状语从句是写出自然复合句（雅思 GRA 6.0→7.0 核心要求）的最快途径。铁律：although/while 不能和 but 连用；because 不能和 so 连用；despite / in spite of 是介词，后接名词短语而非完整句子！',
    formulas: [
      '让步连词（接句子）：Although / Even though / While + 句子，主句',
      '让步介词（接名词/doing）：Despite / In spite of + 名词短语，主句',
      '强对比（小作文/大作文）：A increased steadily, whereas / while B declined.',
      '原因：because / since / as + 句子｜because of / due to + 名词短语'
    ],
    examples: [
      { en: 'While automation improves efficiency, it may displace routine jobs.', zh: '虽然自动化提高了效率，但它可能会取代重复性工作。（大作文万能让步句！）' },
      { en: 'Despite the high initial cost, renewable energy pays off in the long run.', zh: '尽管初期成本高昂，可再生能源从长远看依然划算。' },
      { en: 'Traffic congestion worsened due to rapid urban expansion.', zh: '由于城市快速扩张，交通拥堵加剧了。' }
    ],
    pitfalls: [
      '❌ Although it was expensive, but I bought it. → ✅ Although it was expensive, I bought it.',
      '❌ Despite it rained heavily, we went hiking. → ✅ Despite the heavy rain / Despite the fact that it rained heavily, ...'
    ],
    quiz: [
      {
        q: '___ the rapid development of AI, human empathy remains irreplaceable.',
        options: ['Although', 'Despite', 'Even though', 'Because'],
        ans: 1,
        exp: 'the rapid development of AI 是名词短语而非完整句子，必须用介词 Despite（不能用连词 Although）。'
      },
      {
        q: '选出完全正确的复合句：',
        options: ['Because she practiced every day, so her fluency improved.', 'Although online study saves time, but it lacks interaction.', 'While tourism boosts local revenue, it can strain natural habitats.', 'Due to the roads were icy, the bus arrived late.'],
        ans: 2,
        exp: 'While 引导让步状语从句且主句未重复加 but，结构地道高级！'
      },
      {
        q: 'Flights were delayed ___ severe winter storms.',
        options: ['because', 'since', 'due to', 'although'],
        ans: 2,
        exp: 'severe winter storms 是名词短语，用介词短语 due to / because of。'
      }
    ]
  },
  {
    id: 'g-17', stage: 3, weekRef: 'W15', level: 'B1 → B2',
    title: '定语从句精讲（限制性 vs 非限制性 which 升维句型）',
    coreRule: '用从句修饰名词（人用 who/that，物用 which/that，所属用 whose，地点用 where）。非限制性定语从句（逗号 + which）可指代前面【一整句话】并顺势引出结果或评价——这是雅思写作 6.5–7.0 性价比最高的高分句型！',
    formulas: [
      '修饰人/物：Students who review daily retain more vocabulary.',
      '整句延伸（大作文神句！）：主句, which + 动词单数（..., which leads to... / ..., which helps reduce...）',
      '地点/时间：a city where public transport is reliable｜a period when coal dominated'
    ],
    examples: [
      { en: 'Car sharing reduces the number of vehicles on the road, which helps alleviate congestion.', zh: '拼车减少了道路上的车辆数，这有助于缓解拥堵。（逗号 + which 指代前整句，动词用单数 helps！）' },
      { en: 'Students whose parents read to them early tend to have larger vocabularies.', zh: '父母早年给他们读书的孩子往往词汇量更大。（whose 表“……的”）' },
      { en: 'Kyoto is a historic city where ancient temples stand beside modern cafés.', zh: '京都是一座古老寺庙与现代咖啡馆并存的历史名城。' }
    ],
    pitfalls: [
      '❌ 逗号后面错用 that：..., that causes pollution. → ✅ ..., which causes pollution.（非限制性定语从句绝不能用 that！）',
      '❌ 关系词和代词重复：The book which I bought it is great. → ✅ The book which I bought is great.'
    ],
    quiz: [
      {
        q: 'Many offices now allow flexible hours, ___ significantly improves staff morale.',
        options: ['that', 'which', 'what', 'where'],
        ans: 1,
        exp: '逗号后指代前面整件事，只能用 which，绝不能用 that 或 what！'
      },
      {
        q: 'This is the rural village ___ my grandfather grew up.',
        options: ['which', 'where', 'that', 'whose'],
        ans: 1,
        exp: 'grew up 是不及物动词短语，从句缺地点状语（in the village），因此用 where（或 in which）。'
      },
      {
        q: 'The university aims to support students ___ families face financial hardship.',
        options: ['who', 'which', 'whose', 'that'],
        ans: 2,
        exp: '表示“学生的家庭”，所属关系用 whose。'
      }
    ]
  },
  {
    id: 'g-18', stage: 3, weekRef: 'W17', level: 'B1 → B2',
    title: '名词性从句（主语/宾语/表语/同位语从句）',
    coreRule: '把一个完整句子当成一个“大名词”来用！常见引导词：that（无词义不作成分）、whether（是否）、what（所……的东西/事情，在从句中作主语或宾语）。用 What... / It is undeniable that... 可大幅提升大作文句式多样性！',
    formulas: [
      '形式主语 It（写作高频）：It is widely believed that + 完整句子',
      'What 主语从句（极高级！）：What matters most is + 观点/名词（最重要的是……）',
      '同位语从句：the fact that... / growing evidence that...（解释抽象名词内容）',
      '宾语从句用陈述语序：We should examine how technology affects sleep.（不倒装！）'
    ],
    examples: [
      { en: 'It is undeniable that early education shapes a child’s future.', zh: '不可否认，早期教育塑造孩子的未来。' },
      { en: 'What makes this city attractive is its blend of nature and convenience.', zh: '让这座城市迷人的是自然与便利的融合。（口语 Part 2/3 & 写作通杀！）' },
      { en: 'Whether universities should be completely free remains a heated debate.', zh: '大学是否应该完全免费仍然是一场激烈争论。' }
    ],
    pitfalls: [
      '❌ 宾语从句错用疑问语序：I don’t know where does he live. → ✅ I don’t know where he lives.',
      '❌ 混淆 that 与 what：What matters is consistency.（缺主语用 what）vs That he passed surprised us.（不缺成分用 that）。'
    ],
    quiz: [
      {
        q: '___ concerns parents most is the addictive design of short-video apps.',
        options: ['That', 'What', 'Which', 'Whether'],
        ans: 1,
        exp: '主语从句里缺少 concerns 的主语（“最让家长担忧的事情”），必须用 What！'
      },
      {
        q: 'Could you tell me ___?',
        options: ['when does the library close', 'when the library closes', 'when closes the library', 'when is the library close'],
        ans: 1,
        exp: '宾语从句必须使用陈述语序：when + 主语 + 动词（when the library closes）。'
      },
      {
        q: 'There is compelling evidence ___ regular sleep strengthens long-term memory.',
        options: ['what', 'which', 'that', 'where'],
        ans: 2,
        exp: '从句成分完整，解释 evidence 的具体内容，为同位语从句，用 that 引导。'
      }
    ]
  },
  {
    id: 'g-19', stage: 3, weekRef: 'W16', level: 'B2',
    title: '非谓语动词作定状语（doing / done / to do 简化从句）',
    coreRule: '从 6.0 迈向 6.5–7.0 的核心语法分水岭！用现在分词（doing 表主动/伴随结果）、过去分词（done 表被动/状态）、不定式（to do 表目的）代替冗长从句，但分词的逻辑主语必须与主句主语保持一致！',
    formulas: [
      '现在分词表自然结果（大作文神技）：主句, leading to / resulting in / causing...',
      '过去分词作状语（小作文必备）：Compared with 2000, car use doubled in 2020.',
      '分词作后置定语：the amount of water [used in agriculture] / students [studying abroad]'
    ],
    examples: [
      { en: 'Factories release untreated waste, severely polluting nearby rivers.', zh: '工厂排放未经处理的废料，严重污染了附近河流。（doing 表自然而然的结果）' },
      { en: 'Compared with printed books, e-books are much easier to carry.', zh: '与纸质书相比，电子书携带方便得多。（e-books 是“被比较”，用 Compared）' },
      { en: 'The proportion of people living in urban areas reached 65%.', zh: '居住在城市地区的人口比例达到了 65%。（people 主动居住，用 living）' }
    ],
    pitfalls: [
      '❌ 悬垂分词（主语不一致）：Walking down the street, the museum appeared. → ✅ Walking down the street, I saw the museum.',
      '❌ 主动/被动分词混用：Comparing with 2010, sales rose. → ✅ Compared with 2010, sales rose.'
    ],
    quiz: [
      {
        q: '___ with 2010, the percentage of online shoppers nearly tripled in 2020.',
        options: ['Comparing', 'Compared', 'Compare', 'To compare'],
        ans: 1,
        exp: '主语 the percentage 与 compare 之间是被动关系（被拿来比较），用过去分词 Compared！'
      },
      {
        q: 'Excessive noise disrupts sleep, ___ to lower daytime concentration.',
        options: ['lead', 'led', 'leading', 'to leading'],
        ans: 2,
        exp: '逗号后用现在分词 leading 表示前面整件事自然引发的结果。'
      },
      {
        q: 'The electricity ___ by wind turbines supplies over half the island.',
        options: ['generating', 'generated', 'generate', 'was generated'],
        ans: 1,
        exp: '句中已有谓语 supplies，electricity 是“被风力涡轮机产生”，用过去分词 generated 作后置定语。'
      }
    ]
  },
  {
    id: 'g-20', stage: 3, weekRef: 'W13–14', level: 'B1 → B2',
    title: '进阶时态与情态推测（过去完成时 / 完成进行时 / must have done）',
    coreRule: '① 过去完成时（had done）表示“过去的过去”（小作文常与 by 2015 连用！）；② 现在完成进行时（have been doing）强调动作从过去持续到现在且仍在进行；③ 情态动词 + have done 表示对过去事情的推测或遗憾（should have done 本该做却没做）。',
    formulas: [
      'By + 过去年份：By 2015, mobile payments had overtaken cash.（到 2015 年底已经反超）',
      '完成进行时：I have been practicing shadowing for six weeks.',
      '过去推测/遗憾：must have done（一定做过）｜might have done（可能做过）｜should have done（本该做）'
    ],
    examples: [
      { en: 'By 2020, renewable sources had accounted for nearly 40% of total power.', zh: '到 2020 年时，可再生能源已经占到总发电量的近 40%。（小作文 7 分时态亮点）' },
      { en: 'She has been studying for the IELTS exam since March.', zh: '她从三月起就一直在备考雅思（至今仍在坚持）。' },
      { en: 'City planners should have expanded the subway much earlier.', zh: '城市规划者本应该更早扩建地铁的。' }
    ],
    pitfalls: [
      '❌ 没有“过去的参照点”却乱用 had done：必须先有一个过去时间点（by 2010 / before he arrived），才能用 had done。',
      '❌ 混淆 must have done 与 can’t have done：肯定推测用 must have done，否定推测“不可能做过”用 can’t have done（不用 mustn’t have done！）。'
    ],
    quiz: [
      {
        q: 'By the end of 2018, streaming services ___ traditional DVD rentals.',
        options: ['have overtaken', 'had overtaken', 'overtake', 'are overtaking'],
        ans: 1,
        exp: 'By + 过去时间点（the end of 2018）是过去完成时 had done 的典型标志！'
      },
      {
        q: 'I am exhausted because I ___ mock reading papers all morning.',
        options: ['have been doing', 'did', 'had done', 'am do'],
        ans: 0,
        exp: '强调从早一直持续到现在的动作及其当下后果（累），用现在完成进行时 have been doing。'
      },
      {
        q: 'The streets are completely dry; it ___ heavily last night.',
        options: ['mustn’t have rained', 'can’t have rained', 'shouldn’t have rained', 'might rained'],
        ans: 1,
        exp: '对过去事情的否定推测“不可能下过大雨”用 can’t have done。'
      }
    ]
  },
  {
    id: 'g-21', stage: 3, weekRef: 'W17', level: 'B2',
    title: '条件句与虚拟语气（第一 / 第二 / 第三条件句）',
    coreRule: '雅思口语 Part 3 预测假设与大作文反面论证的绝佳提分利器！① 真实可能（第一条件句：If + 现在，will）；② 与现在/未来事实相反的假设（第二条件句：If + 过去式/were，would + 原形）；③ 与过去事实相反的假设（第三条件句：If + had done，would have done）。',
    formulas: [
      '第一条件（现实可能）：If cities ban old diesel cars, air quality will improve.',
      '第二条件（虚拟假设·极高频！）：If everyone worked remotely, traffic would drop dramatically.',
      '第三条件（过去遗憾）：If they had acted earlier, the crisis would have been avoided.',
      'Wish 虚拟：I wish I had more free time to travel.（对现在遗憾用过去式）'
    ],
    examples: [
      { en: 'If governments invested more in rail, fewer citizens would rely on private cars.', zh: '如果政府多投资铁路，依赖私家车的市民就会减少。（大作文第二条件句提分利器）' },
      { en: 'If I were you, I would focus on listening and reading first.', zh: '如果我是你，我会先主攻听力和阅读。（口语建议）' },
      { en: 'Without clean water, local agriculture would collapse.', zh: '如果没有洁净水源，当地农业就会崩溃。（含蓄虚拟条件 Without...）' }
    ],
    pitfalls: [
      '❌ 主句和从句时态错配：If I had a million dollars, I will buy a house. → ✅ would buy。',
      '❌ 忘记虚拟条件里的 would：If people cycle more, pollution dropped. → ✅ If people cycled more, pollution would drop.'
    ],
    quiz: [
      {
        q: 'If public transport ___ completely free, urban traffic congestion ___ significantly.',
        options: ['were; would decrease', 'is; would decrease', 'were; will decrease', 'was; decreased'],
        ans: 0,
        exp: '第二条件句（对现在的假设）：if 从句用过去式/were，主句用 would + 动词原形。'
      },
      {
        q: 'Without strict environmental regulations, industrial waste ___ rivers even faster.',
        options: ['pollutes', 'would pollute', 'polluted', 'will polluting'],
        ans: 1,
        exp: 'Without... 构成含蓄虚拟条件（= If there were no...），主句用 would + 原形。'
      },
      {
        q: 'If the city ___ flood defenses ten years ago, last year’s storm ___ less damage.',
        options: ['built; would cause', 'had built; would have caused', 'has built; will cause', 'builds; caused'],
        ans: 1,
        exp: '与过去事实相反的第三条件句：从句 had done，主句 would have done。'
      }
    ]
  },
  {
    id: 'g-22', stage: 3, weekRef: 'W18', level: 'B2',
    title: '高分多样句式：强调句、形式主语 It 与部分倒装',
    coreRule: '雅思写作 GRA 想稳冲 6.5–7.0，整篇大作文里只需精准穿插 1–2 个高阶结构（强调句或 Not only... but also 部分倒装），切忌过度堆砌！',
    formulas: [
      '强调句：It is + 被强调部分 + that/who + 其余部分',
      '形式主语：It is vital for governments to regulate online ads.',
      'Not only 倒装（否定副词置句首）：Not only does cycling improve health, but it also cuts emissions.',
      'Only 状语置句首倒装：Only by working together can nations tackle climate change.'
    ],
    examples: [
      { en: 'Not only does reading expand vocabulary, but it also strengthens critical thinking.', zh: '阅读不仅扩大词汇量，还能增强批判性思维。（Not only 置句首，前面半句倒装，后面不倒装！）' },
      { en: 'Only through strict enforcement can such laws truly protect consumers.', zh: '只有通过严格执法，这类法律才能真正保护消费者。' },
      { en: 'It is consistent daily effort, rather than innate talent, that leads to Band 6.5.', zh: '正是每天持续的努力，而非天生才华，带来雅思 6.5 分。' }
    ],
    pitfalls: [
      '❌ Not only 置句首忘记倒装：Not only it saves time, but also... → ✅ Not only does it save time, but it also...',
      '❌ Only + 主语误倒装：Only students can enter.（Only 修饰主语时不倒装；修饰状语 Only in this way can we... 才倒装！）'
    ],
    quiz: [
      {
        q: 'Not only ___ carbon emissions, but electric buses also reduce street noise.',
        options: ['they cut', 'do they cut', 'they do cut', 'cut they'],
        ans: 1,
        exp: 'Not only 位于句首时，前半句必须部分倒装（助动词 do 提到主语 they 之前）！'
      },
      {
        q: 'Only by balancing economic growth with green policies ___ achieve lasting prosperity.',
        options: ['we can', 'can we', 'we will', 'do we can'],
        ans: 1,
        exp: 'Only + 介词短语状语位于句首，主句情态动词 can 必须提前倒装：can we。'
      },
      {
        q: 'It is the lack of daily review ___ causes learners to forget new words quickly.',
        options: ['what', 'which', 'that', 'where'],
        ans: 2,
        exp: '强调句固定框架：It is + 被强调部分 + that + 句子剩余部分（去掉 It is...that 句子依然完整！）。'
      }
    ]
  },

  // ===================== STAGE 4 (Units 23–26 · IELTS Specific) =====================
  {
    id: 'g-23', stage: 4, weekRef: 'W23–24', level: 'IELTS 6.0+',
    title: '雅思小作文核心语法：动态趋势与静态对比句型库',
    coreRule: '小作文想稳拿 6.5+，核心是能用【3 种不同句式】交替描述数据变化，而不是反复写 “A increased, B decreased”。掌握“动词+副词”、“witnessed + 形容词+名词”和“介词 at / by / to 精准区分”！',
    formulas: [
      '句式 1（主语+动词+副词）：Car sales rose sharply from 10% to 45%.',
      '句式 2（时间/主体+witnessed+形容词+名词）：The decade witnessed a sharp rise in car sales.',
      '句式 3（There was + 名词）：There was a dramatic drop in coal use.',
      '介词铁律：上升【到】用 to（rose to 50%）；上升【了】用 by（rose by 20%）；保持【在】用 at（remained at 30%）'
    ],
    examples: [
      { en: 'Between 2005 and 2015, solar usage rose by 15%, reaching a peak of 35%.', zh: '2005 至 2015 年间，太阳能使用量上升了 15%，达到 35% 的峰值。' },
      { en: 'France recorded the highest figure at 62%, whereas Italy stood at just 24%.', zh: '法国以 62% 位居最高，而意大利仅为 24%。' },
      { en: 'Spending on food and housing accounted for 30% and 42%, respectively.', zh: '食品和住房支出分别占 30% 和 42%。' }
    ],
    pitfalls: [
      '❌ 混用 to 和 by：从 20% 涨到 50%，是 rose to 50% 或 rose by 30%，绝不能写 rose by 50%！',
      '❌ 把图表当人写：The chart increased sharply. → ✅ The figure / proportion in the chart increased sharply.'
    ],
    quiz: [
      {
        q: '某数据从 20% 上升到 50%，下面哪种表达是【准确】的？',
        options: ['It increased by 50%.', 'It increased to 30%.', 'It increased by 30%, reaching 50%.', 'It increased at 50%.'],
        ans: 2,
        exp: '增加了的差值是 30%（by 30%），最终到达的值是 50%（to 50% / reaching 50%）。'
      },
      {
        q: 'The period from 2010 to 2020 ___ a steady decline in newspaper readership.',
        options: ['witnessed', 'was witnessed', 'increased', 'declined'],
        ans: 0,
        exp: '“时间段 + witnessed / experienced + a + 形容词 + 名词”是小作文主动语态 7 分黄金句型！'
      },
      {
        q: 'After peaking ___ 80 units in June, sales leveled off ___ around 65 units.',
        options: ['by; to', 'at; at', 'to; by', 'in; on'],
        ans: 1,
        exp: '在某数值处达到峰值（peak at）和稳定在某数值（level off at / remain at）均用介词 at！'
      }
    ]
  },
  {
    id: 'g-24', stage: 4, weekRef: 'W25', level: 'IELTS 6.0+',
    title: '雅思小作文地图题 & 流程图专属语法',
    coreRule: '地图题核心 = 【被动语态 + 时态（过去比过去用 was done；过去比现在用 has been done；未来规划用 is planned to be done）+ 方位介词】；流程图核心 = 【一般现在时被动语态 + 顺序衔接 + 定语/状语合并相邻步骤】。',
    formulas: [
      '地图变迁（过去→现在）：The farmland in the north has been replaced by a housing estate.',
      '地图方位：to the east of（外部东边）｜in the northern part of（内部北边）｜adjacent to（毗邻）',
      '流程串联：Once the bottles have been sorted, they are transported to a recycling plant.'
    ],
    examples: [
      { en: 'In the northwest corner, the old factory was demolished to make way for a public park.', zh: '在西北角，旧工厂被拆除，为一座公园腾出空间。' },
      { en: 'Once washed, the crushed plastic is heated before being molded into new products.', zh: '清洗完毕后，碎塑料经加热，随后被塑造成新产品。（分词+被动合并三步，7分神句！）' },
      { en: 'A pedestrian bridge is scheduled to be built across the river by 2030.', zh: '一座人行天桥计划于 2030 年前跨河建成。（未来地图规划）' }
    ],
    pitfalls: [
      '❌ 流程图通篇都是 First... Then... Then... Next... → ✅ 改用 Once... / Before being... / Following this, ... / Subsequently, ...',
      '❌ 地图题现在时间点仍全用一般过去时 → ✅ “2000 年 vs 现在（Now）”对比图，必须用现在完成被动 has/have been done！'
    ],
    quiz: [
      {
        q: '地图题对比 “1995 vs Now”：在镇子南边，旧停车场已经被改建成了一座超市。最准确的时态是：',
        options: ['The old car park converted into a supermarket.', 'The old car park has been converted into a supermarket.', 'The old car park will be converted into a supermarket.', 'The old car park is converting into a supermarket.'],
        ans: 1,
        exp: '1995 年到现在的改建结果，最标准的地图题时态是现在完成时被动语态 has been converted into！'
      },
      {
        q: '___ the tea leaves have been picked, they are spread out to wither.',
        options: ['Once', 'Despite', 'During', 'Because of'],
        ans: 0,
        exp: 'Once（一旦……之后）引导时间状语从句，串联流程图的两个连续步骤非常地道！'
      },
      {
        q: 'Before ___ into bottles, the liquid is filtered to remove impurities.',
        options: ['pour', 'pouring', 'being poured', 'poured'],
        ans: 2,
        exp: '液体是“被倒入”瓶子，介词 Before 后接动名词被动形式 being poured。'
      }
    ]
  },
  {
    id: 'g-25', stage: 4, weekRef: 'W26–29', level: 'IELTS 6.5',
    title: '雅思大作文黄金逻辑语法：让步反驳与因果链条',
    coreRule: 'IELTS Simon 与 7 分大作文的核心不是背生僻词，而是用清晰的【因果链条 + 让步反驳】把一个论点讲透！学会用 Admittedly / While 先承认对方合理之处，再用 However / Yet 精准反驳。',
    formulas: [
      '让步反驳：Admittedly, [对方观点]. However, it is undeniable that [己方更强论点].',
      '因果链条：This leads to [直接结果], which in turn exacerbates [深层后果].',
      '举例自然引入：A case in point is... / Take ... as an example（别总写 For example, ...）',
      '避免人称口语化：少用 You / We，改用 individuals / citizens / passive voice'
    ],
    examples: [
      { en: 'Admittedly, online courses lack face-to-face supervision; however, they offer unmatched flexibility for working adults.', zh: '诚然，网课缺乏面对面监督；但对在职成年人而言，它提供了无可比拟的灵活性。' },
      { en: 'Long working hours reduce family time, which in turn weakens social bonds.', zh: '长时间工作减少了陪伴家人的时间，这反过来又削弱了社会纽带。' },
      { en: 'Rather than banning private vehicles outright, cities should make public transit faster and cheaper.', zh: '与其彻底禁止私家车，城市不如让公共交通变得更快更便宜。（Rather than doing 高分句型！）' }
    ],
    pitfalls: [
      '❌ 滥用模板空话：With the rapid development of society, every coin has two sides. → ✅ 直接切题改写题干！',
      '❌ 连接词机械堆砌：Firstly, ... Secondly, ... Thirdly, ... Besides, ... In addition, ... → ✅ 每段只用一个清晰路标，内部靠指代（This trend / Such measures）自然衔接。'
    ],
    quiz: [
      {
        q: '___ banning junk food altogether, schools should teach students nutrition skills.',
        options: ['Rather than', 'Instead', 'Because of', 'Although'],
        ans: 0,
        exp: 'Rather than doing sth.（与其……不如……）是雅思大作文极高分建议句型；Instead 后面不能直接接动名词（需用 Instead of）。'
      },
      {
        q: 'Rising housing costs force young workers to live far from work, ___ increases daily commuting stress.',
        options: ['what in turn', 'which in turn', 'that in turn', 'it in turn'],
        ans: 1,
        exp: '逗号 + which in turn（这反过来又……）是极其流畅的因果链条拓展句型。'
      },
      {
        q: '下面哪句开头最符合雅思学术写作风格（去口语化）？',
        options: ['You know, nowadays cars are everywhere and we must stop them.', 'Every coin has two sides when we talk about cars.', 'Growing reliance on private vehicles has placed severe strain on urban infrastructure.', 'I think cars is very bad for you and me.'],
        ans: 2,
        exp: 'C 项用名词化短语（Growing reliance on...）+ 现在完成时 + 学术词伙，简洁客观，直达 7 分标准！'
      }
    ]
  },
  {
    id: 'g-26', stage: 4, weekRef: 'W24–28', level: 'IELTS 6.5',
    title: '雅思阅读长难句 3 步拆解法（专治 40 词学术长句）',
    coreRule: '雅思阅读 Passage 2/3 经常出现 35–50 词的超长句，千万别从头逐词翻译！用【3 步解剖法】：① 先括出介词短语、插入语（双逗号/双破折号）和定语从句；② 锁定全句唯一【主干（主语 + 谓语 + 宾语）】；③ 特别警惕转折词（yet / however / rather than）和否定词（little / seldom / far from）后的真考点！',
    formulas: [
      '抓主干：The study [conducted across twelve nations] [by Dr. Lin] reveals [that...]. → 核心：The study reveals that...',
      '识破双逗号插入语：Urban trees, [often overlooked in city budgets], lower summer heat. → 跳过插入语直连主谓！',
      '识别隐性否定：little evidence（几乎没证据）｜fail to prove（未能证明）｜far from clear（远不清楚）'
    ],
    examples: [
      { en: 'The theory, once dismissed by mainstream geologists as implausible, eventually reshaped modern climate science.', zh: '主干：The theory eventually reshaped modern climate science.（双逗号中间是过去分词插入语“曾被主流地质学家斥为不可信”）' },
      { en: 'Far from reducing paperwork, the new digital system initially doubled administrative hours.', zh: '远非减少文书工作，新数字系统起初反而让行政工时翻了一倍。（Far from = 绝非/远没有）' },
      { en: 'Few researchers anticipated how rapidly coastal wetlands would recover once dams were removed.', zh: '很少有研究者预料到，大坝拆除后沿海湿地恢复得如此之快。（Few = 几乎没有，表否定！）' }
    ],
    pitfalls: [
      '❌ 漏看隐性否定导致 T/F/NG 翻车：few / little = 几乎没有（否定）；a few / a little = 有一些（肯定）！',
      '❌ 把插入语里的动词当成全句主谓语，导致找错句子真正的主语。'
    ],
    quiz: [
      {
        q: '阅读句 “The ancient canal network, built over three centuries by local farming communities, still irrigates thousands of hectares today.” 的核心主干是：',
        options: ['Local farming communities built over three centuries.', 'The ancient canal network still irrigates thousands of hectares today.', 'Three centuries still irrigates hectares.', 'Local communities irrigates the canal network.'],
        ans: 1,
        exp: '剥离双逗号插入语（built over...communities）后，主干瞬间清晰：The ancient canal network still irrigates thousands of hectares today。'
      },
      {
        q: '原文说 “There is little evidence that the supplement boosts memory.” 题干说 “Studies have proved the supplement improves memory.” 这道判断题应选：',
        options: ['TRUE', 'FALSE', 'NOT GIVEN', '无法判断'],
        ans: 1,
        exp: 'little evidence 表示“几乎没有证据”（否定），与题干“已经证明（proved）”直接矛盾，选 FALSE！'
      },
      {
        q: '“Far from solving congestion, widening highways often attracts more cars.” 这句话的意思是：',
        options: ['拓宽高速最终解决了拥堵。', '拓宽高速非但没解决拥堵，反而常吸引更多车辆。', '高速太远了所以没解决拥堵。', '车辆减少让高速更宽敞。'],
        ans: 1,
        exp: 'Far from doing... 是雅思阅读超高频隐性否定结构，意为“远非……；非但没有……”。'
      }
    ]
  },

  // ===================== STAGE 5 (Units 27–30 · 6.5–7.0 Sprint) =====================
  {
    id: 'g-27', stage: 5, weekRef: 'W31', level: 'IELTS 6.5+',
    title: '考官视角：写作 GRA 6.0 vs 6.5 vs 7.0 评分标准拆解',
    coreRule: '很多零基础考生误以为语法高分靠写“50 词超长难句”。错！雅思考官评分标准明确写着：6 分看“混合简单句与复合句，错误不阻碍理解”；7 分看“大部分句子零错误（error-free sentences）+ 自然使用多样复杂结构”。【准确度 > 炫技】！',
    formulas: [
      '6.0 稳态配方：每段至少 2–3 个准确复合句（because / although / which / if）+ 消除逗号拼接',
      '6.5–7.0 冲刺配方：混合定语从句 + 非谓语分词 + 被动语态 + 让步句，且 70%+ 句子零语法错误',
      '黄金句长控制：每句 14–24 词最安全清晰，超过 35 词极易失控出错！'
    ],
    examples: [
      { en: 'Simple (5.5): Cars cause pollution. Cities should build metros. People will take metros.', zh: '全是短碎简单句，句式单一。' },
      { en: 'Band 7.0 Upgrade: Because private cars generate severe pollution, cities should expand metro networks, encouraging commuters to leave their vehicles at home.', zh: '用“原因从句 + 主句 + 现在分词结果”合并为 22 词清晰零错误复合句！' }
    ],
    pitfalls: [
      '❌ 为追求长难句把 4 个从句套在一起，导致缺主语或动词打架（直接掉回 5.5！）。',
      '❌ 写完不留 3–5 分钟检查，丢掉大量本可秒改的三单、复数和时态低级分。'
    ],
    quiz: [
      {
        q: '根据雅思官方写作评分标准（GRA），以下哪种策略最容易让零基础考生稳稳突破 6.0 冲刺 6.5–7.0？',
        options: ['每句都写 40 词以上的超长句，即使有语法错误也没关系。', '全篇只写 6–8 词的极短简单句以保证零错误。', '保持 15–25 词适中句长，自然混用简单句与多种准确复合句，并留时间检查低级错误。', '背诵一段与题目无关的华丽倒装句强行套进首段。'],
        ans: 2,
        exp: '官方评分同时考核 Range（多样性）和 Accuracy（准确度），适中长度+多类准确复合句+高无错句比例才是得分王道！'
      },
      {
        q: '下面哪一句属于无语法硬伤的 Band 7.0 级高分改写？',
        options: ['Working from home is good, it saves time, people feel happy.', 'Although working from home saves commuting time, it may blur the boundary between work and rest.', 'Working from home saving time and can making people happy.', 'Despite working from home saves time, however it has drawbacks.'],
        ans: 1,
        exp: 'B 项让步复合句准确自然，词汇搭配（blur the boundary）地道且零语法错误。'
      },
      {
        q: '终稿 5 分钟语法自查，最应该优先扫描的 4 项是：',
        options: ['标点美不美观、字体大小、是否用了冷门古英语、字数是否超过 500 词', '主谓一致、时态统一、名词单复数/冠词、有无逗号拼接与缺动词', '只检查第一段第一句', '把所有简单词都换成自己不确定的生僻词'],
        ans: 1,
        exp: '主谓一致、时态、单复数/冠词和断句错误占中国考生语法扣分的 80% 以上！'
      }
    ]
  },
  {
    id: 'g-28', stage: 5, weekRef: 'W32–33', level: 'IELTS 6.5+',
    title: '中国考生写作 Top 10 致命语法错误黑名单（专场纠错）',
    coreRule: '考前消除这 10 类反复出现的高频病句，写作分数往往能直接上涨 0.5–1.0 分！每次模考写完作文，逐条用这份黑名单“排雷”。',
    formulas: [
      '雷区 1：动词连用（go study / want achieve）→ 加 to 或改非谓语',
      '雷区 2：介词后接句子（Because of it rained）→ 改 Because it rained 或 Because of the rain',
      '雷区 3：主谓一致失误（The number of cars are rising）→ the number of 用单数 is！a number of 用复数 are！',
      '雷区 4：中式主语（China has great changes / Very convenient to live here）→ Great changes have taken place in China / It is very convenient...'
    ],
    examples: [
      { en: 'The number of university graduates has doubled. / A large number of graduates are seeking jobs.', zh: '对比：the number of（……的数量）谓语用单数；a number of（许多）谓语用复数！' },
      { en: 'It is extremely convenient for elderly residents to use community clinics.', zh: '修正中式病句：不能说 Elderly residents are convenient to use...！' },
      { en: 'Studying online enables students to review lectures at their own pace.', zh: '修正：不能写 Studying online can makes students review...！' }
    ],
    pitfalls: [
      '❌ 漏掉形式主语 It：Is important to protect wildlife. → ✅ It is important to protect wildlife.',
      '❌ 动名词作主语错用复数谓语：Playing video games for hours are harmful. → ✅ ...is harmful.'
    ],
    quiz: [
      {
        q: 'The number of people cycling to work ___ risen steadily since 2018.',
        options: ['have', 'has', 'are', 'were'],
        ans: 1,
        exp: 'the number of + 复数名词 表示“……的数量”，中心词是单数 number，谓语必须用单数 has！'
      },
      {
        q: '请找出下面【唯一完全正确】、没有中式病句的选项：',
        options: ['I am very convenient to take the subway.', 'Is necessary for cities to build more parks.', 'A large number of students prefer digital textbooks.', 'There are many people want to study abroad.'],
        ans: 2,
        exp: 'A 错用 convenient 主语；B 缺少形式主语 It；D 两个谓语动词 are 和 want 冲突（应加 who want）；C 项 a number of 配复数动词 prefer 完全正确！'
      },
      {
        q: '将病句 “There are many teenagers spend too much time on phones.” 修正为正确英语句子：',
        options: ['There have many teenagers spending too much time on phones.', 'Many teenagers spend too much time on phones.', 'There are many teenagers to spend too much time on phones.', 'Many teenagers are spend too much time on phones.'],
        ans: 1,
        exp: '避免无意义的 There be + 双谓语冲突，直接写成简洁有力的 Many teenagers spend...（或 There are many teenagers who spend...）。'
      }
    ]
  },
  {
    id: 'g-29', stage: 5, weekRef: 'W34', level: 'IELTS 6.5+',
    title: '雅思口语语法稳分术：Part 1 / 2 / 3 时态精准切换',
    coreRule: '口语考官听语法最敏感的不是高级倒装，而是【时态对不对得上问题】和【he/she 不分、复数漏 s】！记住三部分黄金时态地图：Part 1（一般现在 + 现在完成）、Part 2（讲故事紧盯一般过去 + 过去进行）、Part 3（情态推测 + 第二条件句假设 + 对比）。',
    formulas: [
      'Part 1（日常与现状）：I usually... / I’ve lived there for about five years.',
      'Part 2（描述经历）：Last year, I went to... While I was walking, I noticed... It was unforgettable.',
      'Part 3（社会泛化与假设）：In general, younger people tend to... If salaries were higher, more people would...',
      '口误自救金句：...sorry, I meant she worked there...（自然微自纠不扣分，切忌卡死重头背！）'
    ],
    examples: [
      { en: 'When I was preparing for the test, I realized how much pronunciation mattered.', zh: '在我备考的时候，我意识到发音有多重要。（过去进行 + 一般过去，Part 2 黄金组合！）' },
      { en: 'Generally speaking, older generations tend to prefer face-to-face shopping, whereas young adults rely heavily on apps.', zh: '总的来说，老一辈倾向于线下购物，而年轻人高度依赖应用。（Part 3 对比展开）' },
      { en: 'My sister is really thoughtful—she always remembers my birthday and sends me handwritten cards.', zh: '刻意盯紧第三人称单数 she + remembers / sends，绝不把 she 说成 he！' }
    ],
    pitfalls: [
      '❌ Part 2 题目写 “Describe a trip you took”，全程却用一般现在时 go / see / eat → 语法直接压到 5.5！',
      '❌ 口语中男女不分：My mother is kind, and he cooks well. → 录音练习时专门盯紧 she / her！'
    ],
    quiz: [
      {
        q: '口语 Part 2 题目是 “Describe a helpful person you met recently”，讲具体相遇经过时主时态应该是：',
        options: ['一般将来时（will meet）', '一般过去时与过去进行时（met / was looking）', '纯一般现在时（meet / look）', '过去完成进行时'],
        ans: 1,
        exp: '描述过去发生的一次具体经历，必须以一般过去时为主干，穿插过去进行时描绘背景画面！'
      },
      {
        q: '口语 Part 3 考官问 “How might schools change in the next 20 years?” 最契合时态的开头是：',
        options: ['In my opinion, schools will probably rely much more on AI tutors...', 'Yesterday my school had a computer class...', 'Schools have changed in 1990...', 'I always went to school by bus...'],
        ans: 0,
        exp: '题目问未来 20 年变化（might），回答用 will probably / might / are likely to 精准呼应！'
      },
      {
        q: '在口语考试中，如果你刚说出 “My sister live in...” 立刻意识到漏了 s，最好的做法是：',
        options: ['立刻停住沉默 5 秒，然后整段从头重背。', '自然顺口微纠 “...sorry, lives in Shanghai” 然后继续流畅往下说。', '用中文说一句“不好意思说错了”。', '假装没听到，后面继续全部不加 s。'],
        ans: 1,
        exp: '母语者说话也会偶尔自我修正（self-correction），自然轻快地纠正并保持流利度反而能向考官证明你具备语法监控意识！'
      }
    ]
  },
  {
    id: 'g-30', stage: 5, weekRef: 'W35–36', level: 'IELTS 6.5+',
    title: '冲刺 6.5 终极语法毕业诊断（全套综合排雷）',
    coreRule: '恭喜你走完从零基础到雅思 6.5 的全部核心语法体系！你现在完全不需要再啃任何 400 页厚重语法书——冲刺期只需把错题本里反复出错的 2–3 个单元回看复习，并完成下方终极毕业诊断！',
    formulas: [
      '核心检核 1：任意写 10 句话，零“逗号拼接”、零“缺谓语”、零“there have”',
      '核心检核 2：熟练运用 5 大提分引擎：定语从句（, which）+ 非谓语分词 + 被动语态 + 让步句 + 条件虚拟',
      '核心检核 3：小作文准确区分 to / by / at 与历史/现在完成时；口语 Part 2 过去时稳定不滑档'
    ],
    examples: [
      { en: 'Although building a solid grammar foundation takes patience, it enables you to express complex ideas clearly and accurately.', zh: '虽然打牢语法基础需要耐心，但它能让你清晰准确地表达复杂思想。' },
      { en: 'By combining daily input, spaced vocabulary review, and targeted output, learners from zero can steadily achieve Band 6.5.', zh: '通过结合每日输入、间隔背词和定向输出，零基础学习者完全可以稳步考取雅思 6.5 分。' }
    ],
    pitfalls: [
      '考前最后一周切忌再去学偏难怪的冷门语法规则，把已掌握的 30 个核心单元用稳、用准，就是最高分策略！'
    ],
    quiz: [
      {
        q: '【终极综合 1】___ from zero, she followed a structured plan for nine months, ___ eventually earned her an overall Band 6.5.',
        options: ['Started; that', 'Starting; which', 'Start; what', 'Being start; which'],
        ans: 1,
        exp: 'she 主动从零开始（现在分词 Starting）；逗号后指代整件事用非限制性定语从句 which！'
      },
      {
        q: '【终极综合 2】Not only ___ urban air quality, but expanding green parks also ___ residents’ mental wellbeing.',
        options: ['does it improve; enhances', 'it improves; enhance', 'does it improves; enhances', 'is it improve; enhancing'],
        ans: 0,
        exp: 'Not only 置句首半倒装（does it improve，动词用原形）；后半句主语动名词短语 expanding green parks 为单数，动词用 enhances！'
      },
      {
        q: '【终极综合 3】By 2020, the proportion of renewable energy ___ to 35%, whereas coal consumption ___ dramatically.',
        options: ['has risen; drops', 'had risen; had dropped', 'rose; dropping', 'was risen; dropped'],
        ans: 1,
        exp: 'By + 过去年份（2020）配过去完成时 had risen / had dropped，rise 不及物无被动，whereas 精准表对比！'
      }
    ]
  }
];
