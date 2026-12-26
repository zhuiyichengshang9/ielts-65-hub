// IELTS 6.5 Scientific Study Hub — Structured Curriculum, Authoritative Resources, IPA & SRS Data
window.IELTS_DATA = (function () {
  // 1. Five Scientific Stages
  const stages = [
    {
      id: 1,
      code: 'Stage 1',
      name: '语音解码与英语启蒙',
      cefr: 'A0 → A1',
      ieltsBand: '2.5 → 3.5',
      weeks: [1, 4],
      days: [1, 28],
      dailyHours: '2.5 小时/天',
      newWordsPerDay: '15–20 词/天',
      reviewWordsPerDay: '30–60 词/天',
      targetVocab: '450 词',
      color: '#0ea5e9',
      summary: '彻底攻克 44 个国际音标与基本拼读规律，打破“不敢开口、见词不会读”的零基础壁垒，掌握生存核心词与极简句型。',
      milestones: [
        '准确听辨并读出 44 个国际音标（20 元音 + 24 辅音）',
        '能看懂音标拼读任意生词，摆脱汉字谐音标注',
        '掌握约 450 个最高频基础词与 Be 动词/一般现在时'
      ]
    },
    {
      id: 2,
      code: 'Stage 2',
      name: '基础文法与日常表达',
      cefr: 'A1 → A2+',
      ieltsBand: '3.5 → 4.5',
      weeks: [5, 12],
      days: [29, 84],
      dailyHours: '3.0 小时/天',
      newWordsPerDay: '25–30 词/天',
      reviewWordsPerDay: '80–120 词/天',
      targetVocab: '1,800 词',
      color: '#10b981',
      summary: '系统学完《剑桥初级语法（红宝书）》与 Oxford 3000 A1-A2 词汇，建立每天英文精听、分级阅读与 5 句话造句习惯。',
      milestones: [
        '掌握全部基础时态、情态动词、基础被动与基本连词',
        '词汇量突破 1,800，能读懂 A2 分级阅读文章',
        '能听懂 British Council A2 慢速对话并进行 30 秒简单口述'
      ]
    },
    {
      id: 3,
      code: 'Stage 3',
      name: '中高级跃迁与学术铺垫',
      cefr: 'A2+ → B2',
      ieltsBand: '4.5 → 5.5',
      weeks: [13, 22],
      days: [85, 154],
      dailyHours: '3.0 小时/天',
      newWordsPerDay: '35–40 词/天',
      reviewWordsPerDay: '120–160 词/天',
      targetVocab: '4,000 词',
      color: '#6366f1',
      summary: '攻克中级复杂语法（三大从句与非谓语）、Oxford 3000 全套 + AWL 学术词表，通过 BBC 6 Minute English 过渡到常速学术英语。',
      milestones: [
        '词汇量达到 4,000（含 AWL 核心学术词族）',
        '能拆解外刊长难句，听懂 BBC 6 Minute English 原速音频',
        '第 22 周末完成剑雅 10 摸底测试，建立 5.0–5.5 基线分'
      ]
    },
    {
      id: 4,
      code: 'Stage 4',
      name: '雅思四科专项突破',
      cefr: 'B2 → IELTS 6.0+',
      ieltsBand: '5.5 → 6.25',
      weeks: [23, 30],
      days: [155, 210],
      dailyHours: '3.5 小时/天',
      newWordsPerDay: '30–35 词/天',
      reviewWordsPerDay: '120–150 词/天',
      targetVocab: '5,500 词',
      color: '#f59e0b',
      summary: '全面进入雅思学术类实战：吃透听/读/写/说全部题型策略、同义替换、王陆语料库拼写、Simon/顾家北写作框架与当季口语串题。',
      milestones: [
        '完成剑雅 10–16 分项精练，听读单科稳定突破 6.5',
        '王陆语料库 3/4/5 章 1.2× 听写正确率 ≥ 90%',
        '掌握 Task 1 四类图表与 Task 2 四类题型架构，备齐 15 个口语万能故事'
      ]
    },
    {
      id: 5,
      code: 'Stage 5',
      name: '全真模考与 6.5 冲刺',
      cefr: 'B2+ / C1-',
      ieltsBand: '6.5 – 7.0',
      weeks: [31, 36],
      days: [211, 252],
      dailyHours: '3.5 小时/天',
      newWordsPerDay: '15–20 词/天（查漏）',
      reviewWordsPerDay: '80–100 词/天',
      targetVocab: '6,000+ 词',
      color: '#ef4444',
      summary: '严格模拟考场 9:00 AM 节律，完成剑雅 17–20 共 16 套全真模考与官方机考演练，精准清零短板，稳拿总分 6.5（L7.0 R7.0 W6.0 S6.0）。',
      milestones: [
        '连续 4 次全真模考稳定达到 6.5+（听读各 ≥ 30/40 题）',
        '60 分钟内稳定完成高质量大小作文，控制语法硬伤',
        '熟悉官方机考系统，流畅完成 14 分钟全套口语面试'
      ]
    }
  ];

  // 2. Week-by-Week Syllabus Metadata (36 Weeks)
  const weekSyllabus = [
    // Stage 1: Weeks 1-4
    { week: 1, stage: 1, title: '单元音攻坚 + 核心生存句型', focus: '12 个单元音 /iː ɪ e æ ɑː ʌ ɔː ɒ uː ʊ ɜː ə/', grammar: '人称代词、Be 动词 (am/is/are) 肯定/否定/疑问句', vocab: '日常问候、数字、星期月份、颜色与家庭（100词）', listening: 'BBC The Sounds of English 单元音示范 + 慢速问候对话', reading: '音标拼读卡片 + 3 句极短自我介绍', output: '录下 12 个单元音对比发音 + 写 5 句自我介绍' },
    { week: 2, stage: 1, title: '双元音 + 爆破/摩擦辅音入门', focus: '8 个双元音 /eɪ aɪ ɔɪ aʊ əʊ ɪə eə ʊə/ + 爆破音 /p b t d k g/', grammar: '名词单复数、冠词 (a/an/the)、指示代词 (this/that)', vocab: '食物、时间、常见物品与地点（110词）', listening: 'BBC 双元音视频 + LearnEnglish A1 基础听力', reading: '带音标简短对话 6 篇（每篇 50 词）', output: '用 30 秒口述你的一日三餐与常见物品' },
    { week: 3, stage: 1, title: '清浊辅音全覆盖（重点攻克 th/v/r）', focus: '摩擦音 /f v θ ð s z ʃ ʒ h/ + 破擦/鼻/舌侧音 /tʃ dʒ m n ŋ l r j w/', grammar: '一般现在时 (do/does)、频度副词 (always/usually/never)', vocab: '常见动作动词、职业与日常作息（120词）', listening: 'BBC 辅音精讲 + 慢速日常作息听力', reading: 'A1 级日常短文（描述日常习惯）', output: '大声朗读 6 组易混辅音绕口令 + 写 6 句作息句子' },
    { week: 4, stage: 1, title: '44 音标总复盘 + 重音与连读启蒙', focus: '最小对立词辨音（ship/sheep, bad/bed, think/sink）+ 单词重音与基础连读', grammar: 'There be 句型、基础方位介词 (in/on/at/under/next to)', vocab: '阶段一 450 词总复盘 + 交通与天气基础词', listening: 'Tim’s Pronunciation Workshop 前 4 集启蒙 + 阶段语音自测', reading: 'A1 趣味小故事 2 篇（完整看懂不查词）', output: '录制 1 分钟英文自我介绍，与第 1 周对比检验' },

    // Stage 2: Weeks 5-12
    { week: 5, stage: 2, title: '现在进行时与过去时启蒙', focus: 'Oxford 3000 A1 词表第 1 组（160 词）', grammar: '现在进行时 vs 一般现在时；规则/不规则动词过去式（红宝书 U1–U12）', vocab: 'Oxford 3000 A1：校园、学习与基础形容词', listening: 'LearnEnglish A1 Listening：校园与购物对话精听', reading: 'LearnEnglish A1 Reading：通知、邮件与简介', output: '用过去时写 5 句“昨天做了什么”并录音朗读' },
    { week: 6, stage: 2, title: '一般将来时与基础情态动词', focus: 'Oxford 3000 A1 词表第 2 组（160 词）', grammar: 'will / be going to 将来表达；can / could / must / should（红宝书 U13–U25）', vocab: 'Oxford 3000 A1：旅行、计划、健康与身体', listening: 'LearnEnglish A1 Listening：问路、预约与就医场景', reading: '牛津书虫 1 级（或 A1 短故事）每天 1 章', output: '口述 45 秒“我周末的计划” + 写 6 句建议句' },
    { week: 7, stage: 2, title: '现在完成时初探与可数/不可数', focus: 'Oxford 3000 A1 词表收官（170 词）', grammar: '现在完成时 (have done) 与过去时区别；some/any/much/many（红宝书 U26–U38）', vocab: 'Oxford 3000 A1：兴趣爱好、运动与情绪表达', listening: 'LearnEnglish A1→A2 过渡听力 + 影子跟读 15 分钟', reading: 'LearnEnglish A2 Reading：人物介绍与生活习惯', output: '写 1 段 70 词英文日记（含完成时与过去时）' },
    { week: 8, stage: 2, title: '形容词比较级/最高级与副词', focus: 'Oxford 3000 A2 第 1 组（170 词）', grammar: '比较级/最高级 (more/most/-er/-est)、as...as、副词位置（红宝书 U39–U52）', vocab: 'Oxford 3000 A2：城市生活、住房与科技基础词', listening: 'LearnEnglish A2 Listening：租房、比较两座城市（贴近雅思 P1）', reading: 'A2 短文精读：开始训练“找关键词”习惯', output: '口述 1 分钟“对比两个城市/两部电影”' },
    { week: 9, stage: 2, title: '动词不定式与动名词 + 基础被动语态', focus: 'Oxford 3000 A2 第 2 组（170 词）', grammar: 'to do vs doing 常见搭配；一般现在/过去时被动语态（红宝书 U53–U68）', vocab: 'Oxford 3000 A2：工作、金钱、消费与媒体', listening: 'LearnEnglish A2 Listening：职场与电话留言精听写', reading: 'LearnEnglish A2 Reading：新闻简讯与产品评价', output: '用被动语态改写 8 个主动句 + 写 80 词短评' },
    { week: 10, stage: 2, title: '核心介词与基础并列/状语从句', focus: 'Oxford 3000 A2 第 3 组（170 词）', grammar: '时间/地点介词精辨；because/so/although/if/when 引导从句（红宝书 U69–U85）', vocab: 'Oxford 3000 A2：自然环境、动物与社会常识', listening: 'A2 级播客/对话常速盲听 + 逐句复述', reading: '牛津书虫 2 级 / A2+ 科普小文（300 词/篇）', output: '写 100 词短文《Why I Learn English》，用上 3 个连词' },
    { week: 11, stage: 2, title: '初识定语从句与条件句', focus: 'Oxford 3000 A2 第 4 组（170 词）', grammar: 'who/which/that 简单定语从句；第一/第二条件句（红宝书 U86–U102）', vocab: 'Oxford 3000 A2：文化、节日与人际沟通', listening: 'Tim’s Pronunciation Workshop 弱读/失去爆破专项 + A2 综合听力', reading: 'A2+ 综合阅读，开始记录“同义表达”', output: '录 1 分钟口语《描述一个我喜欢的地方》' },
    { week: 12, stage: 2, title: '阶段二大复盘与 A2 达标自测', focus: '红宝书 U103–U115 收官 + 阶段二 1,800 词清零', grammar: '基础语法体系总串讲与易错点清单（三单/时态一致/冠词）', vocab: '阶段二顽固错词专项复测（达到 90% 听读识别）', listening: 'British Council 免费英语等级测试（目标达到 A2+/B1）', reading: '完整阅读 3 篇 350 词文章，检验阅读速度', output: '写 120 词阶段总结英文信 + 90 秒自由口语录音' },

    // Stage 3: Weeks 13-22
    { week: 13, stage: 3, title: '中级时态精辨与 BBC 精听起步', focus: 'Oxford 3000 B1 第 1 组（210 词）', grammar: '《蓝宝书》U1–U18：完成进行时、过去完成时、叙事时态组合', vocab: 'Oxford 3000 B1：教育、学习方法与研究基础词', listening: 'BBC 6 Minute English 精听五步法（本周精吃 3 期）', reading: 'LearnEnglish B1 Reading：教育类文章精读 + 段落大意提炼', output: '学习 PEEL 段落法，写 2 个 100 词教育观点段落' },
    { week: 14, stage: 3, title: '中级情态动词推测与被动进阶', focus: 'Oxford 3000 B1 第 2 组（210 词）', grammar: '《蓝宝书》U26–U46：must have / might have / 复杂被动语态', vocab: 'Oxford 3000 B1：科技、互联网与人工智能基础词', listening: 'BBC 6 Minute English（科技话题 3 期）+ 影子跟读', reading: 'LearnEnglish B1 Reading：科技类文章 + 每日拆解 3 个长难句', output: '口语 1 分钟独白（科技如何改变生活）+ 录音自查时态' },
    { week: 15, stage: 3, title: '定语从句精讲（限制/非限制）', focus: 'Oxford 3000 B1 第 3 组（210 词）', grammar: '《蓝宝书》U92–U97：which/that/whose/where/介词+which 定语从句', vocab: 'Oxford 3000 B1：环境、气候变化与能源词群', listening: 'BBC 6 Minute English（环保话题 3 期）+ 笔记速记训练', reading: 'B1+ 环保文章精读，整理 20 组高频同义替换', output: '刻意用 3 个非限制性定语从句写 120 词环保段落' },
    { week: 16, stage: 3, title: '非谓语动词（分词作定状语）', focus: 'Oxford 3000 B1 收官（220 词）', grammar: '《蓝宝书》U53–U68 & U97：doing/done/to do 简化从句（写作 6.5+ 关键）', vocab: 'Oxford 3000 B1：社会、城市化与老龄化词群', listening: 'LearnEnglish B1→B2 播客精听 + 连读听辨', reading: 'B1/B2 过渡文章（500 词），训练跳读（Skimming）', output: '合并 10 组简单句为高级分词/从句 + 口语 90 秒独白' },
    { week: 17, stage: 3, title: '名词性从句与虚拟条件句', focus: 'Oxford 3000 B2 第 1 组 + AWL Sublist 1（220 词）', grammar: '主语/宾语/表语/同位语从句；第三条件句与 wish 虚拟语气', vocab: 'AWL Sublist 1（analyze, assess, establish, factor 等高频学术词）', listening: 'BBC 6 Minute English + TED-Ed 4 分钟科普视频精听', reading: 'LearnEnglish B2 Reading：经济与社会议题（600 词）', output: '写 1 篇 180 词短议论文（首段+1主体段+尾段）' },
    { week: 18, stage: 3, title: '学术词汇 AWL 2–3 级与长难句', focus: 'Oxford 3000 B2 第 2 组 + AWL Sublist 2–3（220 词）', grammar: '强调句、倒装句入门、比较级高级表达（far more / significantly less）', vocab: 'AWL Sublist 2–3 + 数据趋势表达词汇（为小作文铺垫）', listening: 'TED-Ed 科普讲座精听 + 听写关键实词', reading: 'B2 学术短文精读，练习识别作者态度与隐含观点', output: '练习描述 2 张简单折线图/柱状图（各 80 词）' },
    { week: 19, stage: 3, title: '学术词汇 AWL 4–5 级与衔接手段', focus: 'Oxford 3000 B2 第 3 组 + AWL Sublist 4–5（220 词）', grammar: '逻辑衔接词精确使用（however, whereas, consequently, albeit, despite）', vocab: 'AWL Sublist 4–5：法律、犯罪、政府职能话题词', listening: 'BBC 6 Minute English + 澳音/英音多口音适应', reading: 'The Guardian / Economist 精选短文（650 词），限时 15 分钟读完', output: '口语 2 分钟完整独白（模拟雅思 Part 2 结构）' },
    { week: 20, stage: 3, title: '学术词汇 AWL 6–7 级与复述能力', focus: 'Oxford 3000 B2 第 4 组 + AWL Sublist 6–7（220 词）', grammar: '蓝宝书易错语法查漏（主谓一致、标点断句、中式英语修正）', vocab: 'AWL Sublist 6–7：文化、历史、艺术与心理学词群', listening: 'BBC 学术访谈 + 听后 60 秒英文口头复述（Retelling）', reading: '700 词学术长文精读，练习同义改写（Paraphrasing）10 句', output: '写 1 篇完整 250 词四段式短文（不限时，追求零语法硬伤）' },
    { week: 21, stage: 3, title: '学术词汇 AWL 8–10 级与雅思规则初识', focus: 'Oxford 3000 收官 + AWL Sublist 8–10（220 词）', grammar: '学习雅思官方写作与口语 6.0 / 6.5 / 7.0 评分标准细则', vocab: 'AWL 全部 570 词族收官，词汇量达到 4,000', listening: '体验 IELTS.org 官方听力样题，熟悉 4 个 Part 题型与节奏', reading: '体验 IELTS.org 官方学术阅读样题，了解 60 分钟 3 篇 40 题机制', output: '观看 IELTS Advantage 口语 6.5 真实考场示范视频并跟读' },
    { week: 22, stage: 3, title: '阶段三总验收：首次全真基线摸底', focus: '阶段三词汇复盘 + 剑雅 10 Test 1 首次摸底', grammar: '针对摸底写作/口语暴露的语法盲区集中补强', vocab: '复盘 AWL 高频学术词与常见搭配', listening: '剑雅 10 Test 1 完整模考 + 逐题精听分析', reading: '剑雅 10 Test 1 完整模考（摸清 60 分钟节奏与弱项题型）', output: '完成摸底大小作文与口语自测，确立阶段四精准提分靶心' },

    // Stage 4: Weeks 23-30
    { week: 23, stage: 4, title: '雅思专项启动：听力 P1/2 + 阅读填空判断 + 小作文动态图', focus: '高频场景词 + 王陆语料库 Ch3（1.2× 听写）', grammar: '数据对比句型（whereas / compared with / witnessed a sharp rise）', vocab: '租房、旅游、银行、图书馆等 P1/P2 高频拼写词（200词）', listening: '剑雅 10–11 Part 1 & Part 2 填空/单选专项精练', reading: '剑雅 10–11 填空题 + T/F/NG 判断题专项（攻克 False vs Not Given）', output: '小作文动态图（线图/柱图）精讲与仿写 2 篇 + 口语 Part 1 必考题（学习/工作/家乡/住宿）' },
    { week: 24, stage: 4, title: '听力地图/单选 + 阅读定位法 + 小作文静态图', focus: '王陆语料库 Ch3 二刷 + Ch4 吞音连读', grammar: '比例与倍数表达（account for / twice as high as / the majority of）', vocab: '方位表达（地图题）+ 阅读高频同义替换第 1 组（200词）', listening: '剑雅 11–12 Part 2 地图题与选择题专项精练', reading: '学习“平行阅读法”，精练剑雅 11–12 Passage 1（目标 15 分钟 ≤1 错）', output: '小作文静态图（饼图/表格）精写 2 篇 + 口语 Part 1 拓展 15 个高频日常话题' },
    { week: 25, stage: 4, title: '听力 P3 学术讨论 + 阅读标题配对 + 地图/流程图', focus: '王陆语料库 Ch4 精刷 + 学术讨论高频词', grammar: '流程图被动语态与顺序连接词；地图题方位与变迁动词', vocab: '课程研究、导师讨论高频词 + 同义替换第 2 组（200词）', listening: '剑雅 12–13 Part 3 多选与配对题专项（重点抓干扰项与转折词）', reading: '攻克 List of Headings（段落标题配对），精练剑雅 12–13', output: '小作文流程图与地图题各精写 1 篇 + 口语 Part 1 全套流畅自测' },
    { week: 26, stage: 4, title: '听力 P4 学术讲座 + 阅读段落信息配对 + 大作文审题', focus: '王陆语料库 Ch5（核心词复数与名词拼写）', grammar: '大作文四段式黄金结构（Intro + 2 Body + Conclusion）与论点展开', vocab: '生态、生物、考古、商业 P4 讲座高频词（200词）', listening: '剑雅 13–14 Part 4 笔记填空专项（预判词性 + 抓取路标词）', reading: '攻克“段落信息配对（Which paragraph contains）”与人名观点配对', output: '精读 IELTS Simon 10 篇 8 分范文拆解结构 + 口语 Part 2 人物类 4 个万能故事' },
    { week: 27, stage: 4, title: '大作文同意与否类 + 口语 Part 2 地点/物品串题', focus: '语料库错词本 1.4× 加速听写 + 教育/科技写作词伙', grammar: '让步反驳句型（Admittedly...; However, it is undeniable that...）', vocab: '雅思写作教育、科技核心论点词伙 + 阅读同义替换第 3 组', listening: '剑雅 14 完整 4 套听力分 Part 精练 + 错题跟读', reading: '剑雅 14 完整 Passage 2 & 3 限时精练（每篇 20 分钟）', output: '大作文 Opinion（Agree/Disagree）精写 2 篇并精修 + 口语 Part 2 地点与物品故事' },
    { week: 28, stage: 4, title: '大作文双边讨论与利弊类 + 口语 Part 2 事件类串题', focus: '语料库数字/日期/地名专项 + 环保/政府写作词伙', grammar: '因果链条拓展句型（lead to / give rise to / exacerbate / mitigate）', vocab: '环保、城市化、政府财政写作核心词 + 同义替换第 4 组', listening: '剑雅 15 完整 4 套听力精练（严格不暂停一次听完）', reading: '剑雅 15 完整 Passage 1–3 精练（目标正确率 28+/40）', output: '大作文 Discussion & Advantages/Disadvantages 精写 2 篇 + 口语 Part 2 事件类故事' },
    { week: 29, stage: 4, title: '大作文报告类与混合题 + 口语 Part 3 逻辑升维', focus: '高频同义替换总整理 + 社会/文化写作词伙', grammar: 'Part 3 抽象泛化表达（In general / From a societal perspective / It depends on...）', vocab: '犯罪、老龄化、媒体与全球化核心词（累计 5,300 词）', listening: '剑雅 16 Test 1–2 整套计时训练 + 逐句精听错区', reading: '剑雅 16 Test 1–2 整套 60 分钟计时训练 + 深度精读复盘', output: '大作文 Cause & Solution 精写 2 篇 + 口语 Part 3 对比/预测/利弊题型演练' },
    { week: 30, stage: 4, title: '阶段四总复盘：专项封口与 6.0+ 达标验测', focus: '剑雅 16 Test 3–4 完整验收 + 词汇突破 5,500', grammar: '整理个人《写作高频语法错误黑名单》（时态/冠词/主谓一致/逗号拼接）', vocab: '清零阶段四错词与听力拼写错词本', listening: '剑雅 16 Test 3–4 整套模考（目标 ≥ 27/40，即 6.5）', reading: '剑雅 16 Test 3–4 整套模考（目标 ≥ 27/40，即 6.5）', output: '限时完成 1 套大小作文 + 全套 14 分钟口语录像自评' },

    // Stage 5: Weeks 31-36
    { week: 31, stage: 5, title: '全真冲刺第 1 周：剑雅 17 严格模考', focus: '严格上午 9:00 考场生物钟 + 错题精准归因', grammar: '精修大小作文句子多样性与准确度平衡（稳保 GRA 6.0–6.5）', vocab: '剑雅 17 高频同义替换与生词查漏（每日 15–20 词）', listening: '剑雅 17 Test 1–3 整套 9:00 模考 + 错区 1.2× 精听', reading: '剑雅 17 Test 1–3 整套 60 分钟连考 + 定位复盘', output: '限时大小作文 2 套 + 当季口语题库全套模拟 2 次' },
    { week: 32, stage: 5, title: '全真冲刺第 2 周：剑雅 17 收官 + 剑雅 18 启动', focus: '机考熟悉度训练（British Council Familiarisation Test）', grammar: '消除写作中式表达与词汇误用（宁可精准简洁，切忌强行堆砌难词）', vocab: '剑雅 18 高频核心词 + 听力单复数陷阱专项复盘', listening: '剑雅 17 Test 4 + 剑雅 18 Test 1–2 全真模考（目标 30/40 = 7.0）', reading: '剑雅 17 Test 4 + 剑雅 18 Test 1–2 限时模考（目标 30/40 = 7.0）', output: '限时大小作文 2 套（重点练 20 分钟写完高质量小作文）+ 口语弱项话题专攻' },
    { week: 33, stage: 5, title: '全真冲刺第 3 周：剑雅 18 收官 + 弱科定向提分', focus: '针对性突破听/读 7.0 瓶颈（Part 3 选择题 & Passage 3）', grammar: '口语语法流利自纠训练（减少卡顿与自我重复）', vocab: '写作 8 大母题（教育/科技/环保/政府/媒体/工作/文化/健康）观点词库复盘', listening: '剑雅 18 Test 3–4 + 薄弱题型集中刷题复盘', reading: '剑雅 18 Test 3–4 + 限时 20 分钟攻克 3 篇高难 Passage 3', output: '限时大小作文 2 套 + 完整口语 3 次录像（检查眼神、语调与流利度）' },
    { week: 34, stage: 5, title: '全真冲刺第 4 周：剑雅 19 全真模考', focus: '最新出题趋势适应（剑雅 19 难度与真实考场最接近）', grammar: '写作 5 分钟终稿自查清单固化（主谓一致/时态/拼写/字数达标）', vocab: '剑雅 19 同义替换精华整理 + 语料库终极听写检测', listening: '剑雅 19 Test 1–3 全真连续模考（稳定 30–32/40）', reading: '剑雅 19 Test 1–3 全真限时模考（稳定 30–32/40）', output: '限时大小作文 2 套 + 当季口语高频新题全覆盖模拟' },
    { week: 35, stage: 5, title: '全真冲刺第 5 周：剑雅 19 收官 + 剑雅 20 实战', focus: '考场全流程仿真（含 2h40m 无间断耐力演练）', grammar: '全书错题本与高频高分句型最后固化', vocab: '只复习个人错词本 + 写作/口语核心激活词', listening: '剑雅 19 Test 4 + 剑雅 20 Test 1–2 全真模考', reading: '剑雅 19 Test 4 + 剑雅 20 Test 1–2 全真模考', output: '限时大小作文 2 套 + 全真口语模拟面试 3 次（含突发陌生题应对）' },
    { week: 36, stage: 5, title: '考前黄金周：剑雅 20 压轴 + 最佳竞技状态调整', focus: '保持手感、复盘错题、拒绝焦虑、稳拿 6.5+', grammar: '浏览个人写作模板骨架与语法避坑清单，不再学偏难怪语法', vocab: '温习高频听力拼写词与同义替换表，保持语感', listening: '剑雅 20 Test 3–4 保持考场手感（考前 2 天以温和听读为主）', reading: '剑雅 20 Test 3–4 限时保温，固化时间分配（15m + 20m + 25m）', output: '温习 15 个口语万能故事 + 考前一天整理证件、踩点/确认考场，保证 8 小时睡眠！' }
  ];

  // Generate exact Day 1..252 daily tasks
  function generateDailyPlan() {
    const days = [];
    const weekdayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

    // Stage 1 detailed 28-day phonetics progression
    const stage1Phonetics = [
      '长短元音 /iː/ vs /ɪ/（sheep / ship）',
      '前元音 /e/ vs /æ/（bed / bad）',
      '后元音 /ɑː/ vs /ʌ/（cart / cut）',
      '圆唇元音 /ɔː/ vs /ɒ/（sport / spot）',
      '圆唇元音 /uː/ vs /ʊ/（fool / full）',
      '中元音 /ɜː/ vs /ə/（bird / about 弱读之王）',
      '本周 12 个单元音总复习与辨音自测',
      '合口双元音 /eɪ/ /aɪ/ /ɔɪ/（day / my / boy）',
      '合口双元音 /aʊ/ /əʊ/（now / go）',
      '集中双元音 /ɪə/ /eə/ /ʊə/（hear / hair / tour）',
      '清浊爆破音 /p/ vs /b/（送气与不送气）',
      '清浊爆破音 /t/ vs /d/（舌尖齿龈位置）',
      '清浊爆破音 /k/ vs /g/（舌根软腭位置）',
      '本周 8 双元音 + 6 爆破音综合复盘',
      '唇齿摩擦音 /f/ vs /v/（上齿轻咬下唇）',
      '咬舌摩擦音 /θ/ vs /ð/（think / this 核心攻克）',
      '齿龈摩擦音 /s/ vs /z/ 与 /ʃ/ vs /ʒ/',
      '破擦音 /tʃ/ vs /dʒ/（cheap / jeep）',
      '鼻音三兄弟 /m/ /n/ /ŋ/（区分 sin / sing）',
      '声门音 /h/ + 舌侧音 /l/（清晰l与模糊l）+ /r/ /j/ /w/',
      '本周全部辅音精炼与绕口令纠音',
      '最小对立组纠错 1：/iː-ɪ/ /e-æ/ /uː-ʊ/',
      '最小对立组纠错 2：/θ-s/ /ð-z/ /v-w/ /n-ŋ/',
      '单词音节划分与主重音（Stress）规则',
      '句子重读（实词重读、虚词弱读 /ə/）',
      '自然连读入门（辅音+元音连读，如 an apple）',
      '阶段一语音达标演练：朗读 60 词短文并录音',
      '阶段一总复盘：44 音标与 450 核心词验收'
    ];

    for (let w = 1; w <= 36; w++) {
      const syl = weekSyllabus[w - 1];
      const stg = stages.find(s => s.id === syl.stage);

      for (let dow = 1; dow <= 7; dow++) {
        const dayNum = (w - 1) * 7 + dow;
        const isSunday = dow === 7;
        const isSaturday = dow === 6;
        let tasks = [];
        let wordQuota = '';
        let dayTheme = '';

        if (syl.stage === 1) {
          const ph = stage1Phonetics[dayNum - 1];
          dayTheme = isSunday ? `第 ${w} 周语音与词汇复盘日` : ph;
          if (isSunday) {
            wordQuota = '新词 0 个｜复习本周全部 90–120 词（清零 SRS）';
            tasks = [
              { id: `d${dayNum}-1`, cat: '复盘', time: '30m', title: '本周音标盲听自测与口型回看', detail: `复查本周重点：${syl.focus}，将仍发不准的音标在下方“44 音标板”标为待强化。` },
              { id: `d${dayNum}-2`, cat: '词汇', time: '35m', title: '本周全部单词提取复习（零新词）', detail: '用 SRS 闪卡盖住中文听音拼写，把错词加入重点复习队列。' },
              { id: `d${dayNum}-3`, cat: '输出', time: '25m', title: '录制本周语音打卡音频', detail: syl.output }
            ];
          } else {
            wordQuota = '新词 15–20 个｜复习旧词 30–50 个';
            tasks = [
              { id: `d${dayNum}-1`, cat: '音标', time: '35m', title: `精学音标：${ph}`, detail: '打开“44 音标互动板”或 BBC Sounds of English，观察舌位口型，跟读 10 遍并录音对比。' },
              { id: `d${dayNum}-2`, cat: '词汇', time: '30m', title: '音标拼读记新词（15–20 词）', detail: `范围：${syl.vocab}。要求先看音标自己拼读，再点发声校准，按音节拼写。` },
              { id: `d${dayNum}-3`, cat: '语法', time: '35m', title: `零基础语法微课（第 ${dow} 节）`, detail: `本周主题：${syl.grammar}。学完 1 个知识点后，立即手写 5 个自己的日常造句。` },
              { id: `d${dayNum}-4`, cat: '听读', time: '30m', title: '慢速磨耳朵与跟读', detail: `素材：${syl.listening}。盲听 1 遍 → 对照文本听 2 遍 → 逐句大声跟读 3 遍。` },
              { id: `d${dayNum}-5`, cat: '复习', time: '20m', title: '睡前主动提取复习', detail: '不看答案回忆今日 15–20 个新词的读音与拼写，并用英文口头说出今日造的 5 个句子。' }
            ];
          }
        } else if (syl.stage === 2) {
          if (isSunday) {
            dayTheme = `第 ${w} 周复盘清零与听力重温日`;
            wordQuota = '新词 0 个｜复习本周 150–180 个核心词（清零 SRS）';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '40m', title: '本周词汇 SRS 清零测试', detail: `复测本周 ${syl.vocab}，淘汰已滚瓜烂熟的词，标记拼写错词。` },
              { id: `d${dayNum}-2`, cat: '听力', time: '25m', title: '重听本周精听音频（不看文本）', detail: '检验本周听过的 5–6 段音频是否能达到 90% 以上裸听理解。' },
              { id: `d${dayNum}-3`, cat: '语法', time: '25m', title: '语法错题本回顾与下周预热', detail: `复查本周语法：${syl.grammar}，整理 3 条最易犯的规则提醒。` }
            ];
          } else if (isSaturday) {
            dayTheme = `第 ${w} 周综合输出与阶段小测日`;
            wordQuota = '新词 20 个｜复习旧词 100 个';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '35m', title: 'Oxford 3000 新词 20 个 + 周中复习', detail: `重点巩固本周主题词：${syl.vocab}。` },
              { id: `d${dayNum}-2`, cat: '阅读', time: '45m', title: '周六长篇分级阅读体验', detail: `完整读完 1–2 篇 ${syl.reading}，只查影响主旨的关键生词，培养阅读流畅度。` },
              { id: `d${dayNum}-3`, cat: '写作', time: '50m', title: '周输出任务：短文写作与语法自查', detail: `完成本周输出：${syl.output}，检查主谓一致、时态与拼写。` },
              { id: `d${dayNum}-4`, cat: '口语', time: '30m', title: '脱稿口语录音与自我纠音', detail: '将写好的短文转化为口语脱稿讲述，录制 1 分钟音频回听修正发音。' }
            ];
          } else {
            dayTheme = `${syl.title} · 每日进阶 (${weekdayNames[dow - 1]})`;
            wordQuota = '新词 25–30 个｜复习旧词 80–120 个';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '40m', title: 'SRS 背词：25–30 新词 + 80+ 旧词复习', detail: `词表：${syl.vocab}。例句跟读 1 遍，掌握词性与常见搭配。` },
              { id: `d${dayNum}-2`, cat: '语法', time: '40m', title: '《红宝书》/ BC 语法精学 1 单元', detail: `本周目标：${syl.grammar}。看完讲解必须做完配套习题，错题造句。` },
              { id: `d${dayNum}-3`, cat: '听力', time: '40m', title: 'A1–A2 精听与影子跟读（Shadowing）', detail: `材料：${syl.listening}。盲听抓大意 → 逐句听写关键词 → 对照文本 → 延迟半秒影子跟读。` },
              { id: `d${dayNum}-4`, cat: '阅读', time: '35m', title: '分级阅读精读 1 篇', detail: `材料：${syl.reading}。划出 5 个实用短语，用自己的话总结文章大意。` },
              { id: `d${dayNum}-5`, cat: '输出', time: '25m', title: '5 句话英文日记 + 大声朗读', detail: '刻意用上今天刚学的 1 个语法点和 3 个新单词，写完大声朗读 3 遍。' }
            ];
          }
        } else if (syl.stage === 3) {
          if (isSunday) {
            dayTheme = `第 ${w} 周学术词汇清零与复盘日`;
            wordQuota = '新词 0 个｜复习本周 200+ 词（清零 SRS）';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '45m', title: 'Oxford B1/B2 + AWL 本周词族总复测', detail: `重点检验 ${syl.vocab} 的词性转换（动词/名词/形容词形式）。` },
              { id: `d${dayNum}-2`, cat: '听力', time: '30m', title: 'BBC 6 Minute English 周末盲听回温', detail: '连续裸听本周精吃过的 3 期节目，检验连读弱读是否已完全反应过来。' },
              { id: `d${dayNum}-3`, cat: '复盘', time: '25m', title: '长难句笔记与写作段落回看', detail: '挑出本周写得最好和最差的 2 个句子，重写提升准确度。' }
            ];
          } else if (isSaturday) {
            dayTheme = w === 22 ? '里程碑：剑雅 10 首次全真摸底测试' : `第 ${w} 周学术阅读与段落写作实战`;
            wordQuota = '新词 25 个｜复习旧词 130 个';
            tasks = w === 22 ? [
              { id: `d${dayNum}-1`, cat: '模考', time: '100m', title: '剑雅 10 Test 1 听力 + 阅读首次摸底', detail: '严格限时（听力 40m + 阅读 60m），不要中途查词，测出最真实基线分！' },
              { id: `d${dayNum}-2`, cat: '模考', time: '60m', title: '剑雅 10 Test 1 写作摸底', detail: '体验 60 分钟完成 Task 1 + Task 2，记录卡壳点和超时情况。' },
              { id: `d${dayNum}-3`, cat: '复盘', time: '40m', title: '输入算分器核算基线分并诊断短板', detail: '在“6.5 分算分器”记录首次摸底成绩，明确阶段四重点攻克题型。' }
            ] : [
              { id: `d${dayNum}-1`, cat: '词汇', time: '40m', title: '学术词汇 + 词伙搭配巩固（25 新词）', detail: `整理本周 ${syl.vocab} 中的 15 组高分动宾搭配。` },
              { id: `d${dayNum}-2`, cat: '阅读', time: '50m', title: '600 词外刊/B2 长文限时阅读与精析', detail: `材料：${syl.reading}。记录阅读用时，画出文章逻辑结构图。` },
              { id: `d${dayNum}-3`, cat: '写作', time: '50m', title: '周输出任务：段落/短议论文精写', detail: `${syl.output}。完成后对照语法清单自查修改。` },
              { id: `d${dayNum}-4`, cat: '口语', time: '40m', title: '1.5 分钟话题独白录音与复听纠错', detail: '选 2 个社会/生活话题，准备 1 分钟后脱稿说满 1.5 分钟，回听改掉语法硬伤。' }
            ];
          } else {
            const isWritingDay = dow % 2 === 1;
            dayTheme = `${syl.title} · ${isWritingDay ? '读写强化日' : '听说强化日'} (${weekdayNames[dow - 1]})`;
            wordQuota = '新词 35–40 个｜复习旧词 120–160 个';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '45m', title: 'SRS 背词：35–40 新词 + 词伙例句', detail: `范围：${syl.vocab}。重点记住学术词的常用介词搭配与同义替换词。` },
              { id: `d${dayNum}-2`, cat: '语法', time: '30m', title: '《蓝宝书》精讲 + 3 句长难句拆解', detail: `本周核心：${syl.grammar}。找主谓宾、划出从句修饰关系并做仿写。` },
              { id: `d${dayNum}-3`, cat: '听力', time: '40m', title: 'BBC 6 Minute English 精听五步法', detail: `材料：${syl.listening}。①盲听抓主旨 → ②逐句精听抓漏词 → ③对照文本标连读 → ④查生词 → ⑤跟读模仿语调。` },
              { id: `d${dayNum}-4`, cat: '阅读', time: '35m', title: 'B1–B2 学术短文精读与主题句提炼', detail: `材料：${syl.reading}。每读完一段用 1 句英文或中文概括段意。` },
              {
                id: `d${dayNum}-5`,
                cat: isWritingDay ? '写作' : '口语',
                time: '30m',
                title: isWritingDay ? 'PEEL 逻辑段落精写（100 词）' : '1–2 分钟口语话题独白 + 录音自检',
                detail: isWritingDay
                  ? `围绕本周话题写 1 个完整论证段（Point 观点 → Explain 解释 → Example 举例 → Link 回扣），刻意使用今日语法。`
                  : `针对本周主题做 1–2 分钟脱稿口述，回听检查是否有第三人称单数、时态混乱或长时间沉默。`
              }
            ];
          }
        } else if (syl.stage === 4) {
          if (isSunday) {
            dayTheme = `第 ${w} 周雅思错题复盘与同义替换整理日`;
            wordQuota = '新词 0 个｜复习本周 180+ 雅思高频词与同义替换';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '40m', title: '本周同义替换表 + 语料库错词听写复测', detail: '听写本周在王陆语料库与真题听力中拼错的所有单词，确保 100% 拼对。' },
              { id: `d${dayNum}-2`, cat: '复盘', time: '40m', title: '听读错题归因复盘（生词/定位/陷阱）', detail: '统计本周各题型正确率，定位拖后腿的 1 个题型作为下周重点。' },
              { id: `d${dayNum}-3`, cat: '口语', time: '30m', title: '本周口语串题素材默念流畅度训练', detail: '不看稿流畅过一遍本周准备的 Part 1/2 故事，压缩卡顿。' }
            ];
          } else if (isSaturday) {
            dayTheme = `第 ${w} 周雅思实战演练日（整套输出）`;
            wordQuota = '新词 20 个｜复习旧词 120 个';
            tasks = [
              { id: `d${dayNum}-1`, cat: '听力', time: '45m', title: '周六限时完整 1 套听力实战', detail: `素材：${syl.listening}。全程不暂停，完成后立即复盘错区。` },
              { id: `d${dayNum}-2`, cat: '阅读', time: '65m', title: '周六限时完整 3 篇阅读实战', detail: `素材：${syl.reading}。严格 60 分钟，训练时间分配（15m/20m/25m）。` },
              { id: `d${dayNum}-3`, cat: '写作', time: '65m', title: '本周核心题型成文写作与精修', detail: `任务：${syl.output}。写完对照 Simon 范文优化逻辑衔接与词汇精准度。` },
              { id: `d${dayNum}-4`, cat: '口语', time: '35m', title: '模拟考官问答演练（录音）', detail: '随机抽取 4 个 Part 1 + 1 个 Part 2 + 3 个 Part 3 连贯模拟。' }
            ];
          } else {
            dayTheme = `${syl.title} (${weekdayNames[dow - 1]})`;
            wordQuota = '新词 30–35 个｜复习旧词 120–150 个 + 语料库听写';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '40m', title: '雅思高频词（30–35 词）+ 王陆语料库听写', detail: `重点：${syl.focus}。语料库每天听写 1–2 个 Test，红笔订正拼写与单复数。` },
              { id: `d${dayNum}-2`, cat: '听力', time: '45m', title: '剑雅听力分 Part 精练与同义替换提取', detail: `本周目标：${syl.listening}。每道错题必须在原文找到考点句并跟读 3 遍。` },
              { id: `d${dayNum}-3`, cat: '阅读', time: '45m', title: '剑雅阅读单篇精练（限时 18–20 分钟）+ 精读', detail: `本周目标：${syl.reading}。做完后逐题记录“题干词 ↔ 原文词”同义替换。` },
              { id: `d${dayNum}-4`, cat: '写作', time: '40m', title: dow % 2 === 1 ? '小作文/大作文范文精析与框架仿写' : '实战写 1 篇作文/2 个主体段并逐句改错', detail: `本周重点：${syl.output}。` },
              { id: `d${dayNum}-5`, cat: '口语', time: '30m', title: '当季口语题库准备与录音打卡', detail: '准备 2 个 Part 1 问题或打磨 1 个 Part 2 话题卡，大声脱稿说 3 遍直到自然流利。' }
            ];
          }
        } else {
          // Stage 5: Weeks 31-36 Mock Sprint
          const isMockDay = dow === 1 || dow === 3 || dow === 5;
          if (isSunday) {
            dayTheme = `第 ${w} 周冲刺复盘与能量恢复日`;
            wordQuota = '新词 0 个｜复习错题本核心词与高频同义替换';
            tasks = [
              { id: `d${dayNum}-1`, cat: '复盘', time: '45m', title: '全周模考曲线分析与短板清零', detail: '对比本周 3 次模考听读分数，总结重复出现的低级失误（拼写/审题/超时）。' },
              { id: `d${dayNum}-2`, cat: '写作', time: '35m', title: '温习本周精修后的高分范文与语法黑名单', detail: '大声朗读自己改好后的高质量主体段，内化高分表达。' },
              { id: `d${dayNum}-3`, cat: '口语', time: '30m', title: '轻负荷口语热身 + 早睡恢复精力', detail: '快速过一遍 5 个高频 Part 2 提纲，保证 8 小时高质量睡眠。' }
            ];
          } else if (isSaturday) {
            dayTheme = `第 ${w} 周官方机考演练与弱项攻坚`;
            wordQuota = '新词 15 个（真题查漏）｜复习 80 词';
            tasks = [
              { id: `d${dayNum}-1`, cat: '模考', time: '75m', title: 'British Council 机考模拟 / 薄弱题型专攻', detail: '适应电脑屏幕阅读高亮、记笔记与键盘打字写作（不依赖自动拼写检查）。' },
              { id: `d${dayNum}-2`, cat: '写作', time: '60m', title: '限时 60 分钟全真写作模考（Task 1 + Task 2）', detail: 'Task 1 ≤ 20m（160+词），Task 2 ≤ 40m（270+词），留 3 分钟查语法拼写。' },
              { id: `d${dayNum}-3`, cat: '口语', time: '45m', title: '完整 14 分钟全真口语模拟面试（录像）', detail: '严格不中断完成 Part 1+2+3，回看评估流利度、词汇多样性、语法与发音。' }
            ];
          } else if (isMockDay) {
            dayTheme = `${syl.title} · 全真模考日 (${weekdayNames[dow - 1]})`;
            wordQuota = '新词 15–20 个（模考错题提取）｜复习 80–100 词';
            tasks = [
              { id: `d${dayNum}-1`, cat: '模考', time: '100m', title: '上午 9:00 严格限时连考：听力 + 阅读整套', detail: `套题：${syl.listening} / ${syl.reading}。严禁中途暂停、查词或提前看答案！` },
              { id: `d${dayNum}-2`, cat: '复盘', time: '60m', title: '听读错题深度解剖与精听/精读复盘', detail: '在算分器记录今日 Band；每道错题标明原因，听力错区 1.2× 重听直到听清每个词。' },
              { id: `d${dayNum}-3`, cat: '词汇', time: '30m', title: '提取今日模考同义替换与生词入 SRS', detail: '只收录高频影响做题的核心词与拼写错词，不贪多。' },
              { id: `d${dayNum}-4`, cat: '口语', time: '20m', title: '口语保温：随机抽 1 套 Part 1+2 开口热身', detail: '保持每日口腔肌肉记忆与英语思维切换速度。' }
            ];
          } else {
            dayTheme = `${syl.title} · 写作口语精修日 (${weekdayNames[dow - 1]})`;
            wordQuota = '新词 15–20 个（写作口语升级词）｜复习 80–100 词';
            tasks = [
              { id: `d${dayNum}-1`, cat: '词汇', time: '30m', title: 'SRS 错词清零 + 写作高频词伙复盘', detail: `范围：${syl.vocab}。` },
              { id: `d${dayNum}-2`, cat: '写作', time: '65m', title: '限时完成 1 套大小作文（60m 严格倒计时）', detail: `目标：${syl.output}。` },
              { id: `d${dayNum}-3`, cat: '写作', time: '45m', title: '对照 6.5/7.0 评分标准精修作文', detail: '检查：①是否回应全部题干 ②每段中心句清晰 ③逻辑连词自然 ④修正时态/单复数/冠词错误。' },
              { id: `d${dayNum}-4`, cat: '口语', time: '45m', title: '完整 14 分钟口语模拟 + 重点攻克 Part 3', detail: '针对当季高频题练习“观点 + 解释 + 对比/举例”三步展开法，全程录音复盘。' },
              { id: `d${dayNum}-5`, cat: '听读', time: '25m', title: '听读保温：1 篇高难阅读 Passage 3 或 1 个听力 P4', detail: '维持做题手感，检验昨日复盘的同义替换是否已掌握。' }
            ];
          }
        }

        days.push({
          day: dayNum,
          week: w,
          dayOfWeek: dow,
          weekdayName: weekdayNames[dow - 1],
          stage: syl.stage,
          stageCode: stg.code,
          weekTitle: syl.title,
          dayTheme,
          wordQuota,
          isSunday,
          tasks
        });
      }
    }
    return days;
  }

  // 3. Authoritative Full-Suite IELTS 6.5 Resources
  const resources = [
    // Foundation (Phonetics, Grammar, Vocab)
    {
      id: 'res-bbc-sounds',
      category: 'foundation',
      categoryLabel: '基础·音标语法词汇',
      title: 'BBC Learning English — The Sounds of English (44 音标官方课)',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/pronunciation',
      authority: 'BBC 官方免费',
      stages: [1, 2],
      price: '免费',
      desc: '英国广播公司出品的最权威英式 44 国际音标免费视频课，包含每个元音/辅音口型特写、发音要领与对比训练。',
      howToUse: '阶段一（第 1–3 周）每天精学 2 个音标，对着镜子模仿讲师口型并录音对比。'
    },
    {
      id: 'res-bbc-tim',
      category: 'foundation',
      categoryLabel: '基础·音标语法词汇',
      title: 'BBC — Tim’s Pronunciation Workshop（连读/弱读/同化精讲）',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/pronunciation/tims-pronunciation-workshop-ep-1',
      authority: 'BBC 官方免费',
      stages: [1, 2, 3],
      price: '免费',
      desc: '解决“单个单词会读，放进句子就听不懂”的痛点，系统讲解连读、失去爆破、弱读 /ə/ 等真实母语语音现象。',
      howToUse: '阶段一第 4 周起每周看 2–3 集，搭配街头母语者原声跟读，极大提升雅思听力辨音力。'
    },
    {
      id: 'res-bc-learn',
      category: 'foundation',
      categoryLabel: '基础·音标语法词汇',
      title: 'British Council LearnEnglish（A1–B2 官方免费分级课程）',
      url: 'https://learnenglish.britishcouncil.org/',
      authority: '雅思主办方官方免费',
      stages: [1, 2, 3],
      price: '免费',
      desc: '雅思三大主办方之一英国文化教育协会的王牌学习站，严格按 CEFR A1/A2/B1/B2 分级提供语法、听力、阅读、写作与词汇互动练习。',
      howToUse: '零基础到 B2 的核心主线平台！按阶段依次刷 A1 → A2 → B1 → B2，并定期做站内免费英语等级测试。'
    },
    {
      id: 'res-oxford-3000',
      category: 'foundation',
      categoryLabel: '基础·音标语法词汇',
      title: 'Oxford Learner’s Dictionaries — The Oxford 3000™ 核心词表',
      url: 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000',
      authority: '牛津大学出版社官方',
      stages: [1, 2, 3],
      price: '免费',
      desc: '牛津官方按 CEFR（A1–B2）精选的 3,000 个英语最核心词汇，带英/美双音标发音、权威释义和地道例句。',
      howToUse: '阶段二攻克 A1–A2 部分，阶段三攻克 B1–B2 部分。支持按等级筛选，配合每日 SRS 间隔重复记忆。'
    },
    {
      id: 'res-awl',
      category: 'foundation',
      categoryLabel: '基础·音标语法词汇',
      title: 'EAP Foundation — Academic Word List (AWL 学术核心词表)',
      url: 'https://www.eapfoundation.com/vocab/academic/awllists/',
      authority: '权威学术英语站',
      stages: [3, 4],
      price: '免费',
      desc: '语言学家 Averil Coxhead 编制的 570 个高频学术词族（分 10 个子表），覆盖雅思学术类阅读与写作高频核心词。',
      howToUse: '阶段三第 17–21 周系统刷完 Sublist 1–10，重点掌握同一词族的动词/名词/形容词变形及常用搭配。'
    },
    {
      id: 'res-cambridge-grammar',
      category: 'foundation',
      categoryLabel: '基础·音标语法词汇',
      title: '剑桥语法在用系列：Essential (红宝书) & English Grammar in Use (蓝宝书)',
      url: 'https://www.cambridge.org/gb/cambridgeenglish/catalog/grammar-vocabulary-and-pronunciation/english-grammar-use-5th-edition',
      authority: '剑桥大学出版社经典教材',
      stages: [1, 2, 3],
      price: '实体书/正版电子书',
      desc: '全球销量最高的自学语法圣经：左页图解精讲、右页即时练习。红宝书打牢 A1–A2 地基，蓝宝书攻克 B1–B2 复杂句。',
      howToUse: '阶段二每天 1–2 单元红宝书，阶段三按专题精刷蓝宝书（重点：时态、被动、定语从句、非谓语、条件句）。'
    },

    // Listening
    {
      id: 'res-bbc-6min',
      category: 'listening',
      categoryLabel: '听力 Listening',
      title: 'BBC Learning English — 6 Minute English（中级精听王牌）',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      authority: 'BBC 官方免费',
      stages: [3, 4],
      price: '免费',
      desc: '每期 6 分钟探讨科技、环保、社会、心理等高频雅思话题，纯正英音对话，附完整文字稿与 6 个核心词汇解析。',
      howToUse: '阶段三核心精听素材！每 2 天精吃 1 期：盲听→逐句精听→查词→跟读→口头复述。'
    },
    {
      id: 'res-bc-listening',
      category: 'listening',
      categoryLabel: '听力 Listening',
      title: 'British Council — TakeIELTS 免费官方听力真题样题',
      url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/listening',
      authority: '雅思官方免费',
      stages: [4, 5],
      price: '免费',
      desc: '官方出品的完整 4 个 Part 雅思听力练习题，含原声音频、标准答案与完整录音文字稿。',
      howToUse: '进入阶段四后用于熟悉正式考场音质与出题节奏，做完后逐句核对同义转述。'
    },
    {
      id: 'res-wanglu',
      category: 'listening',
      categoryLabel: '听力 Listening',
      title: '《王陆雅思王听力真题语料库》（机考/纸笔拼写提分神书）',
      url: 'https://www.cambridge.org/',
      authority: '中国雅思备考经典权威',
      stages: [4, 5],
      price: '实体书/配套音频',
      desc: '专门针对雅思听力填空题的高频真题考点词听写训练，重点解决“听得懂但反应慢、拼写错、漏复数”的失分重灾区。',
      howToUse: '阶段四起重点听写第 3、4、5、11 章，从 1.0× 加速至 1.4×，直到正确率稳定 ≥ 90%。'
    },
    {
      id: 'res-ted-ed',
      category: 'listening',
      categoryLabel: '听力 Listening',
      title: 'TED-Ed（4–6 分钟科普动画短讲座，衔接雅思 Part 4）',
      url: 'https://ed.ted.com/',
      authority: '权威科普免费',
      stages: [3, 4],
      price: '免费',
      desc: '4–6 分钟高质量学术科普独白（历史、生物、心理、环境），提供英文字幕与配套理解题，完美衔接雅思听力 Part 4。',
      howToUse: '阶段三第 17 周起每周精听 2 个，练习在学术独白中抓住路标词（Firstly, However, As a result）并速记笔记。'
    },

    // Reading
    {
      id: 'res-bc-reading',
      category: 'reading',
      categoryLabel: '阅读 Reading',
      title: 'British Council — 雅思学术类免费官方阅读样题',
      url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/reading/academic',
      authority: '雅思官方免费',
      stages: [4, 5],
      price: '免费',
      desc: '涵盖填空、判断（True/False/Not Given）、段落配对、多选等雅思学术阅读全部核心题型的官方免费样题与解析。',
      howToUse: '第 21–23 周用于熟悉全部题型规则与答题卡规范，配合剑雅真题精读。'
    },
    {
      id: 'res-liz-reading',
      category: 'reading',
      categoryLabel: '阅读 Reading',
      title: 'IELTS Liz — 雅思阅读全题型技巧与免费精练',
      url: 'https://ieltsliz.com/ielts-reading-lessons-information-and-tips/',
      authority: '全球顶级雅思名师免费站',
      stages: [4, 5],
      price: '免费',
      desc: '前雅思考官/资深名师 Liz 整理的免费阅读攻略，把 T/F/NG 判别逻辑、List of Headings、配对题拆解得极其清晰。',
      howToUse: '阶段四每攻克一个新题型前，先读完 IELTS Liz 对应题型指南，再刷剑雅对应题型。'
    },
    {
      id: 'res-guardian',
      category: 'reading',
      categoryLabel: '阅读 Reading',
      title: 'The Guardian（卫报免费英文外刊 · 科技/环境/教育板块）',
      url: 'https://www.theguardian.com/science',
      authority: '英国权威免费主流媒体',
      stages: [3, 4],
      price: '免费',
      desc: '雅思学术阅读文章多改编自英联邦主流报刊与科普期刊，卫报免费开放且用词地道，极适合训练长文快速阅读与同义替换感。',
      howToUse: '阶段三第 18 周起每周选读 2 篇 600–800 词科普/教育短文，计时阅读并总结每段主旨。'
    },

    // Writing
    {
      id: 'res-simon-writing',
      category: 'writing',
      categoryLabel: '写作 Writing',
      title: 'IELTS Simon（前雅思考官极简逻辑高分写作法）',
      url: 'https://www.ielts-simon.com/',
      authority: '前雅思考官权威体系',
      stages: [4, 5],
      price: '免费文章/公开范文',
      desc: '全球公认最适合冲刺 6.5–7.5 的写作流派：不卖弄生僻词，靠极其清晰的四段式结构、精准扣题与地道短语稳拿高分。',
      howToUse: '阶段四起精读其 Task 1 & Task 2 范文，学习他如何用 2 句话写开头、如何用“观点+解释+例子”展开主体段。'
    },
    {
      id: 'res-advantage-writing',
      category: 'writing',
      categoryLabel: '写作 Writing',
      title: 'IELTS Advantage — Task 1 & Task 2 免费系统写作指南',
      url: 'https://www.ieltsadvantage.com/writing-task-2/',
      authority: '权威雅思教学机构免费',
      stages: [4, 5],
      price: '免费',
      desc: '详细拆解各类大作文（Opinion, Discussion, Advantages/Disadvantages, Problem/Solution）与小作文写法，专治“卡在 6.0 上不去”。',
      howToUse: '阶段四写每类题型前先通读对应模板架构与 Task Response 避坑指南。'
    },
    {
      id: 'res-liz-writing',
      category: 'writing',
      categoryLabel: '写作 Writing',
      title: 'IELTS Liz — 大小作文全题型范文与高频词汇库',
      url: 'https://ieltsliz.com/ielts-writing-task-2/',
      authority: '全球顶级雅思名师免费站',
      stages: [4, 5],
      price: '免费',
      desc: '包含 100+ 雅思大作文常考真题题目分类、小作文图表趋势表达词汇表、以及不同分数段范文对比。',
      howToUse: '配合阶段四每周写作训练，重点积累小作文趋势/对比句型及大作文 8 大话题论点词。'
    },
    {
      id: 'res-band-descriptors',
      category: 'writing',
      categoryLabel: '写作 Writing',
      title: 'IELTS.org 官方写作与口语评分标准（Band Descriptors PDF）',
      url: 'https://ielts.org/organisations/ielts-for-organisations/ielts-scoring-in-detail',
      authority: '雅思官方最高标准',
      stages: [3, 4, 5],
      price: '免费',
      desc: '考官打分的唯一官方依据！清晰界定写作四维（TR/CC/LR/GRA）与口语四维（FC/LR/GRA/P）6 分与 7 分的本质差异。',
      howToUse: '第 21 周必读，阶段四/五每次写完作文后逐条对照自查，避免“自我感觉良好但跑题/漏答”的致命坑。'
    },

    // Speaking
    {
      id: 'res-liz-speaking',
      category: 'speaking',
      categoryLabel: '口语 Speaking',
      title: 'IELTS Liz — 口语 Part 1 / 2 / 3 题库、思路与高分技巧',
      url: 'https://ieltsliz.com/ielts-speaking-free-lessons-essential-tips/',
      authority: '全球顶级雅思名师免费站',
      stages: [4, 5],
      price: '免费',
      desc: '涵盖 Part 1 拓展技巧、Part 2 答题卡结构规划、Part 3 抽象问题应对策略以及按话题整理的自然地道表达。',
      howToUse: '阶段四起每天挑选 1–2 个话题，先看思路拓展法，再用自己的真实经历脱稿录音。'
    },
    {
      id: 'res-advantage-speaking',
      category: 'speaking',
      categoryLabel: '口语 Speaking',
      title: 'IELTS Advantage — 真实考生 6.0 / 6.5 / 7.5 口语模拟与点评',
      url: 'https://www.ieltsadvantage.com/speaking/',
      authority: '权威雅思教学机构免费',
      stages: [3, 4, 5],
      price: '免费',
      desc: '大量真实考生完整口语面试视频与考官逐项打分点评，让你直观看到“到底说到什么程度就是 6.0 / 6.5 / 7.0”。',
      howToUse: '第 21 周与阶段四每周看 1 个 6.5–7.0 示范视频，学习自然连接词与停顿填补方式（告别死背稿）。'
    },
    {
      id: 'res-bc-speaking',
      category: 'speaking',
      categoryLabel: '口语 Speaking',
      title: 'British Council — 官方口语测试样题与评分示范',
      url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/speaking',
      authority: '雅思官方免费',
      stages: [4, 5],
      price: '免费',
      desc: '官方提供的口语三部分真实流程说明、样题与考生表现剖析，帮助零基础考生彻底消除考场紧张感。',
      howToUse: '配合国内当季口语题库（每年 1/5/9 月换题季），在阶段五进行完整 14 分钟全真录像模拟。'
    },

    // Official Mock & Authentic Papers
    {
      id: 'res-cambridge-books',
      category: 'mock',
      categoryLabel: '真题模考 & 官方平台',
      title: 'Cambridge IELTS Academic 10–20（剑桥雅思官方真题集）',
      url: 'https://www.cambridge.org/gb/cambridgeenglish/catalog/cambridge-english-exams-ielts/ielts-20-academic',
      authority: '剑桥大学出版社唯一官方真题',
      stages: [3, 4, 5],
      price: '必备官方正版真题书',
      desc: '备考雅思唯一不可替代的圣经！每册含 4 套官方真实考题、听力音频、参考答案及考官点评写作范文。',
      howToUse: '剑 10–16 用于阶段四分题型精练与精读精听；剑 17–20 务必保留到阶段五严格限时全真模考！'
    },
    {
      id: 'res-bc-familiarisation',
      category: 'mock',
      categoryLabel: '真题模考 & 官方平台',
      title: 'British Council — 官方免费全真机考模拟系统（Familiarisation Test）',
      url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/ielts-on-computer/familiarisation-test',
      authority: '雅思官方免费机考模拟',
      stages: [4, 5],
      price: '免费',
      desc: '与正式雅思机考 100% 一致的真实界面！支持阅读分屏高亮、做笔记、字数实时统计，且听读考完即出自动估分。',
      howToUse: '阶段五（第 32、34、35 周）必做，彻底消除机考操作生疏带来的时间损耗。'
    },
    {
      id: 'res-ielts-org',
      category: 'mock',
      categoryLabel: '真题模考 & 官方平台',
      title: 'IELTS.org — 雅思全球官网样题与官方备考指南',
      url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions',
      authority: '雅思全球唯一官网',
      stages: [3, 4, 5],
      price: '免费',
      desc: '官方最新考试动态、学术类/培训类样题、听力答题卡/阅读答题卡 PDF 下载与考场规则说明。',
      howToUse: '纸笔考生可下载官方标准答题卡打印，在阶段五模考时练习填涂与时间控制。'
    },
    {
      id: 'res-idp-prep',
      category: 'mock',
      categoryLabel: '真题模考 & 官方平台',
      title: 'IDP IELTS — 官方免费备考中心与大师课（Masterclass）',
      url: 'https://ielts.idp.com/prepare',
      authority: '雅思三大主办方之一官方免费',
      stages: [4, 5],
      price: '免费',
      desc: '提供免费官方练习题、高频考官纠错文章以及机考/纸笔官方大师课视频。',
      howToUse: '阶段四/五查漏补缺，尤其推荐观看其关于 Writing Task 2 常见扣分项的官方解析。'
    }
  ];

  // 4. Complete 44 IPA Interactive Phonetics Data (Both British RP & General American Isolated Audio)
  const ipaChart = [
    // Monophthongs (12)
    { sym: 'iː', usSym: 'iː', ukAudio: 'audio/ipa/uk_01_i_long.mp3', usAudio: 'audio/ipa/us_01_i_long.mp3', accentNote: '英美发音基本一致，均饱满拉长。', group: '单元音 (长元音)', name: '长衣音', tip: '嘴角向两侧用力拉开呈微笑状，舌尖抵下齿，拖长饱满。', words: ['sheep /ʃiːp/', 'see /siː/', 'read /riːd/'], speak: 'sheep', pitfall: '不要与短音 /ɪ/ 混淆（sheep 绵羊 vs ship 轮船）。' },
    { sym: 'ɪ', usSym: 'ɪ', ukAudio: 'audio/ipa/uk_02_i_short.mp3', usAudio: 'audio/ipa/us_02_i_short.mp3', accentNote: '英美发音基本一致，短促放松。', group: '单元音 (短元音)', name: '短衣音', tip: '口腔肌肉放松，口型比 /iː/ 稍大，短促有力，介于“衣”与“诶”之间。', words: ['ship /ʃɪp/', 'sit /sɪt/', 'big /bɪɡ/'], speak: 'ship', pitfall: '千万不要发成单纯缩短版的“衣”，口型要自然松弛。' },
    { sym: 'e', usSym: 'ɛ', ukAudio: 'audio/ipa/uk_03_e.mp3', usAudio: 'audio/ipa/us_03_e.mp3', accentNote: '英音常标 /e/，美音词典常标 /ɛ/，美音口型略微更开一点。', group: '单元音 (短元音)', name: '小口诶', tip: '上下齿间约容一指宽，嘴唇向两侧微展，短促清晰。', words: ['bed /bed/', 'pen /pen/', 'head /hed/'], speak: 'bed', pitfall: '注意区分 bed /bed/ 与 bad /bæd/，/e/ 开口明显较小。' },
    { sym: 'æ', usSym: 'æ', ukAudio: 'audio/ipa/uk_04_ae.mp3', usAudio: 'audio/ipa/us_04_ae.mp3', accentNote: '美音 /æ/ 往往更长更饱满；且在 bath/fast/ask 等词中英音读 /ɑː/、美音读 /æ/。', group: '单元音 (短元音)', name: '梅花音/大口哎', tip: '嘴巴大幅张开（约容两指），舌尖抵下齿，下巴用力向下压。', words: ['bad /bæd/', 'cat /kæt/', 'apple /ˈæp.əl/'], speak: 'apple', pitfall: '中国学习者最常张口不够大，导致 man 听起来像 men。' },
    { sym: 'ɑː', usSym: 'ɑː', ukAudio: 'audio/ipa/uk_05_a_long.mp3', usAudio: 'audio/ipa/us_05_a_long.mp3', accentNote: '英音 /ɑː/ 靠后深沉且词尾 r 不卷舌（car /kɑː/）；美音遇 r 需卷舌（car /kɑːr/）。', group: '单元音 (长元音)', name: '长啊音', tip: '口腔充分打开，舌身放平后缩，像医生检查喉咙时发的“啊”。', words: ['car /kɑː/', 'father /ˈfɑː.ðə/', 'hard /hɑːd/'], speak: 'father', pitfall: '注意英音词尾 r 不卷舌，保持饱满长音。' },
    { sym: 'ʌ', usSym: 'ʌ', ukAudio: 'audio/ipa/uk_06_uh.mp3', usAudio: 'audio/ipa/us_06_uh.mp3', accentNote: '英美发音高度接近，美音舌位略微更靠中后。', group: '单元音 (短元音)', name: '短啊音', tip: '嘴唇自然放松半开，舌中部微抬，短促发声，类似轻快“啊”。', words: ['cup /kʌp/', 'love /lʌv/', 'study /ˈstʌd.i/'], speak: 'cup', pitfall: '发音短促利落，区别于拖长的 /ɑː/（cut vs cart）。' },
    { sym: 'ɔː', usSym: 'ɔː', ukAudio: 'audio/ipa/uk_07_o_long.mp3', usAudio: 'audio/ipa/us_07_o_long.mp3', accentNote: '英音双唇收圆更紧更高（law /lɔː/）；许多美音口音中 /ɔː/ 较开阔接近 /ɑː/。', group: '单元音 (长元音)', name: '长奥音', tip: '双唇收圆并略向前突出，口腔后部开阔，拉长发声。', words: ['sport /spɔːt/', 'door /dɔː/', 'law /lɔː/'], speak: 'sport', pitfall: '嘴唇一定要收圆，不要扁嘴发成汉语“啊”。' },
    { sym: 'ɒ', usSym: 'ɑː', ukAudio: 'audio/ipa/uk_08_o_short.mp3', usAudio: 'audio/ipa/us_08_o_short.mp3', accentNote: '【核心英美差异】英音短圆唇 /ɒ/（hot /hɒt/）；美音无此音，直接大口不圆唇读 /ɑː/（hot /hɑːt/）。', group: '单元音 (短元音)', name: '短奥音', tip: '口张大，双唇略收圆，短促发出，类似快速“奥”。', words: ['hot /hɒt/', 'dog /dɒɡ/', 'box /bɒks/'], speak: 'hot', pitfall: '英音 /ɒ/ 短圆清晰；美音常发成偏开阔的 /ɑː/。' },
    { sym: 'uː', usSym: 'uː', ukAudio: 'audio/ipa/uk_09_u_long.mp3', usAudio: 'audio/ipa/us_09_u_long.mp3', accentNote: '英美均收圆拉长；在 new/student 等词中英音带 /j/（/njuː/），美音常省去（/nuː/）。', group: '单元音 (长元音)', name: '长乌音', tip: '双唇用力收成小圆孔并向前突出，舌后部抬高，饱满拖长。', words: ['food /fuːd/', 'blue /bluː/', 'school /skuːl/'], speak: 'food', pitfall: '不要与短放松的 /ʊ/ 混淆（fool vs full）。' },
    { sym: 'ʊ', usSym: 'ʊ', ukAudio: 'audio/ipa/uk_10_u_short.mp3', usAudio: 'audio/ipa/us_10_u_short.mp3', accentNote: '英美发音基本一致，均短促松弛。', group: '单元音 (短元音)', name: '短乌音', tip: '双唇微圆但肌肉放松，口型比 /uː/ 略大，短促轻柔。', words: ['book /bʊk/', 'good /ɡʊd/', 'put /pʊt/'], speak: 'book', pitfall: '不要撅嘴太紧，放松短发即可。' },
    { sym: 'ɜː', usSym: 'ɝː', ukAudio: 'audio/ipa/uk_11_er_long.mp3', usAudio: 'audio/ipa/us_11_er_long.mp3', accentNote: '【核心英美差异】英音 /ɜː/ 平滑不卷舌（bird /bɜːd/）；美音 /ɝː/ 明显卷舌（bird /bɝːd/）。', group: '单元音 (长元音)', name: '长鹅音', tip: '舌中部平抬，嘴唇自然放松呈扁平状，发长音“鹅”（英音不卷舌，美音卷舌）。', words: ['bird /bɜːd/', 'work /wɜːk/', 'learn /lɜːn/'], speak: 'learn', pitfall: '英音平稳拉长不卷舌，美音带清晰卷舌 /ɝː/，听辨两种对雅思听力极关键！' },
    { sym: 'ə', usSym: 'ə / ɚ', ukAudio: 'audio/ipa/uk_12_schwa.mp3', usAudio: 'audio/ipa/us_12_schwa.mp3', accentNote: '无 r 拼写时英美均为轻柔 /ə/（about）；词尾 -er（teacher）英音读 /ə/，美音读轻卷舌 /ɚ/。', group: '单元音 (弱读核心)', name: '中央元音 Schwa', tip: '英语出现频率最高的音！口腔完全放松，轻吐一口气发极轻的“呃”。', words: ['about /əˈbaʊt/', 'teacher /ˈtiː.tʃə/', 'banana /bəˈnɑː.nə/'], speak: 'about', pitfall: '永远出现在非重读音节！掌握它，英语节奏感瞬间变地道。' },

    // Diphthongs (8)
    { sym: 'eɪ', usSym: 'eɪ', ukAudio: 'audio/ipa/uk_13_ei.mp3', usAudio: 'audio/ipa/us_13_ei.mp3', accentNote: '英美发音几乎一致，均从 /e/ 滑向 /ɪ/。', group: '双元音', name: '合口双元音', tip: '由 /e/ 自然饱满滑向 /ɪ/，前长后短、前重后轻。', words: ['day /deɪ/', 'make /meɪk/', 'say /seɪ/'], speak: 'make', pitfall: '一定要有滑动过程，不要发成僵硬的单元音。' },
    { sym: 'aɪ', usSym: 'aɪ', ukAudio: 'audio/ipa/uk_14_ai.mp3', usAudio: 'audio/ipa/us_14_ai.mp3', accentNote: '英美发音基本一致，起始口型大、自然滑向 /ɪ/。', group: '双元音', name: '合口双元音', tip: '由开阔的 /a/ 清晰滑向 /ɪ/，口型由大变小。', words: ['time /taɪm/', 'my /maɪ/', 'write /raɪt/'], speak: 'time', pitfall: '起始口型要张够大，结尾轻收。' },
    { sym: 'ɔɪ', usSym: 'ɔɪ', ukAudio: 'audio/ipa/uk_15_oi.mp3', usAudio: 'audio/ipa/us_15_oi.mp3', accentNote: '英美发音基本一致，注意从圆唇到扁唇的滑动。', group: '双元音', name: '合口双元音', tip: '由圆唇 /ɔ/ 顺滑过渡到扁唇 /ɪ/。', words: ['boy /bɔɪ/', 'voice /vɔɪs/', 'choice /tʃɔɪs/'], speak: 'voice', pitfall: '注意唇形从圆到扁的动态变化。' },
    { sym: 'aʊ', usSym: 'aʊ', ukAudio: 'audio/ipa/uk_16_au.mp3', usAudio: 'audio/ipa/us_16_au.mp3', accentNote: '英美发音基本一致，美音起音略微偏前。', group: '双元音', name: '合口双元音', tip: '由大口 /a/ 滑向圆唇 /ʊ/，像惊讶时的“嗷”。', words: ['now /naʊ/', 'house /haʊs/', 'about /əˈbaʊt/'], speak: 'house', pitfall: '结尾双唇必须收圆，不可偷懒。' },
    { sym: 'əʊ', usSym: 'oʊ', ukAudio: 'audio/ipa/uk_17_ou.mp3', usAudio: 'audio/ipa/us_17_ou.mp3', accentNote: '【核心英美差异】英音由中性扁平 /ə/ 起音滑向 /ʊ/（go /ɡəʊ/）；美音从更圆的 /o/ 滑向 /ʊ/（go /ɡoʊ/）。', group: '双元音', name: '合口双元音', tip: '英音由放松的 /ə/ 滑向圆唇 /ʊ/；美音由圆唇 /o/ 滑向 /ʊ/。', words: ['go /ɡəʊ/', 'home /həʊm/', 'know /nəʊ/'], speak: 'home', pitfall: '不要发成汉语静止不动的“欧”，要有向 /ʊ/ 收圆的滑动。' },
    { sym: 'ɪə', usSym: 'ɪr', ukAudio: 'audio/ipa/uk_18_ie.mp3', usAudio: 'audio/ipa/us_18_ie.mp3', accentNote: '【核心英美差异】英音不卷舌（hear /hɪə/）；美音无集中双元音，读 /ɪ/ + 卷舌 /r/（hear /hɪr/）。', group: '双元音', name: '集中双元音', tip: '英音由 /ɪ/ 平滑过渡到放松 /ə/；美音由 /ɪ/ 滑向卷舌 /r/。', words: ['hear /hɪə/', 'ear /ɪə/', 'clear /klɪə/'], speak: 'ear', pitfall: '英音收尾轻柔自然不卷舌，美音明显带卷舌。' },
    { sym: 'eə', usSym: 'er', ukAudio: 'audio/ipa/uk_19_ee.mp3', usAudio: 'audio/ipa/us_19_ee.wav', accentNote: '【核心英美差异】英音不卷舌（hair /heə/）；美音读 /e/ + 卷舌 /r/（hair /her/）。', group: '双元音', name: '集中双元音', tip: '英音由 /e/ 顺滑过渡到 /ə/；美音由 /e/ 滑向卷舌 /r/。', words: ['hair /heə/', 'air /eə/', 'care /keə/'], speak: 'air', pitfall: '区分 here /hɪə/ 与 hair /heə/。' },
    { sym: 'ʊə', usSym: 'ʊr (ɚ)', ukAudio: 'audio/ipa/uk_20_ue.mp3', usAudio: 'audio/ipa/us_er_weak.mp3', accentNote: '【核心英美差异】英音 /ʊə/（tour /tʊə/，现代英音也常读 /ɔː/）；美音无独立 /ʊə/，为 /ʊ/ 接卷舌 /r/ 或卷舌央元音 /ɚ/（tour /tʊr/）。', group: '双元音', name: '集中双元音', tip: '英音由圆唇 /ʊ/ 放松滑向 /ə/；美音滑向卷舌 /r/。', words: ['tour /tʊə/', 'pure /pjʊə/', 'sure /ʃʊə/'], speak: 'tour', pitfall: '口型由圆逐渐放松展开。' },

    // Consonants (24)
    { sym: 'p', usSym: 'p', ukAudio: 'audio/ipa/uk_21_p.mp3', usAudio: 'audio/ipa/us_21_p.mp3', accentNote: '英美发音一致。', group: '辅音 (清爆破)', name: '清双唇爆破音', tip: '双唇紧闭憋气后突然弹开送气，声带不振动。', words: ['pen /pen/', 'paper /ˈpeɪ.pə/', 'stop /stɒp/'], speak: 'paper', pitfall: '在 s 后面（如 speak/sport）要弱化送气，听感偏像 b。' },
    { sym: 'b', usSym: 'b', ukAudio: 'audio/ipa/uk_22_b.mp3', usAudio: 'audio/ipa/us_22_b.mp3', accentNote: '英美发音一致。', group: '辅音 (浊爆破)', name: '浊双唇爆破音', tip: '口型同 /p/，但喉咙声带明显振动，送气较弱。', words: ['book /bʊk/', 'big /bɪɡ/', 'job /dʒɒb/'], speak: 'book', pitfall: '词尾的 /b/ 要轻收，不要加出多余的“布”元音。' },
    { sym: 't', usSym: 't (t̬)', ukAudio: 'audio/ipa/uk_23_t.mp3', usAudio: 'audio/ipa/us_23_t.mp3', accentNote: '词首单音英美一致；但在两个元音中间（water/better），英音发清晰 /t/，美音常闪音化近似轻 /d/。', group: '辅音 (清爆破)', name: '清齿龈爆破音', tip: '舌尖紧抵上齿龈后突然放开送气，声带不振动。', words: ['time /taɪm/', 'table /ˈteɪ.bəl/', 'cat /kæt/'], speak: 'table', pitfall: '注意词尾不要拖出汉语“特”的元音尾巴。' },
    { sym: 'd', usSym: 'd', ukAudio: 'audio/ipa/uk_24_d.mp3', usAudio: 'audio/ipa/us_24_d.mp3', accentNote: '英美发音一致。', group: '辅音 (浊爆破)', name: '浊齿龈爆破音', tip: '口型同 /t/，声带振动。', words: ['day /deɪ/', 'desk /desk/', 'read /riːd/'], speak: 'desk', pitfall: '词尾爆破轻柔点到为止，避免发成“德”。' },
    { sym: 'k', usSym: 'k', ukAudio: 'audio/ipa/uk_25_k.mp3', usAudio: 'audio/ipa/us_25_k.mp3', accentNote: '英美发音一致。', group: '辅音 (清爆破)', name: '清软腭爆破音', tip: '舌后部抵住软腭憋气后爆破送气，声带不振动。', words: ['key /kiː/', 'cake /keɪk/', 'back /bæk/'], speak: 'cake', pitfall: '词尾轻吐气流，勿加“克”的元音。' },
    { sym: 'ɡ', usSym: 'ɡ', ukAudio: 'audio/ipa/uk_26_g.mp3', usAudio: 'audio/ipa/us_26_g.mp3', accentNote: '英美发音一致。', group: '辅音 (浊爆破)', name: '浊软腭爆破音', tip: '口型同 /k/，声带振动。', words: ['go /ɡəʊ/', 'green /ɡriːn/', 'big /bɪɡ/'], speak: 'green', pitfall: '手摸喉结确认发浊音时有明显震动感。' },
    { sym: 'f', usSym: 'f', ukAudio: 'audio/ipa/uk_27_f.mp3', usAudio: 'audio/ipa/us_27_f.mp3', accentNote: '英美发音一致。', group: '辅音 (清摩擦)', name: '清唇齿摩擦音', tip: '上齿轻轻接触下唇内侧，气流从缝隙摩擦而出，声带不振。', words: ['five /faɪv/', 'coffee /ˈkɒf.i/', 'leaf /liːf/'], speak: 'coffee', pitfall: '一定要上齿碰下唇，不能只用双唇吹气。' },
    { sym: 'v', usSym: 'v', ukAudio: 'audio/ipa/uk_28_v.mp3', usAudio: 'audio/ipa/us_28_v.mp3', accentNote: '英美发音一致，均须上齿轻咬下唇。', group: '辅音 (浊摩擦)', name: '浊唇齿摩擦音', tip: '上齿轻咬下唇，声带振动同时摩擦送气。', words: ['very /ˈver.i/', 'voice /vɔɪs/', 'five /faɪv/'], speak: 'very', pitfall: '高频错音！千万不要把 very 读成 wery，必须咬下唇！' },
    { sym: 'θ', usSym: 'θ', ukAudio: 'audio/ipa/uk_29_th_vless.mp3', usAudio: 'audio/ipa/us_29_th_vless.mp3', accentNote: '英美发音一致，均须轻咬舌尖吹气。', group: '辅音 (清摩擦)', name: '清咬舌音', tip: '舌尖轻轻伸到上下齿之间，气流从舌齿缝摩擦而出，声带不振。', words: ['think /θɪŋk/', 'three /θriː/', 'both /bəʊθ/'], speak: 'think', pitfall: '核心攻克音！绝不能读成 /s/（think ≠ sink）。' },
    { sym: 'ð', usSym: 'ð', ukAudio: 'audio/ipa/uk_30_th_voiced.mp3', usAudio: 'audio/ipa/us_30_th_voiced.mp3', accentNote: '英美发音一致，均须轻咬舌尖并振动声带。', group: '辅音 (浊摩擦)', name: '浊咬舌音', tip: '舌尖轻放上下齿之间，同时振动声带摩擦发声。', words: ['this /ðɪs/', 'mother /ˈmʌð.ə/', 'weather /ˈweð.ə/'], speak: 'weather', pitfall: '绝不能用 /z/ 或 /d/ 代替（they ≠ zay）。' },
    { sym: 's', usSym: 's', ukAudio: 'audio/ipa/uk_31_s.mp3', usAudio: 'audio/ipa/us_31_s.mp3', accentNote: '英美发音一致。', group: '辅音 (清摩擦)', name: '清齿龈摩擦音', tip: '上下齿微合，舌尖接近上齿龈，发出清晰嘶嘶声，声带不振。', words: ['sun /sʌn/', 'city /ˈsɪt.i/', 'bus /bʌs/'], speak: 'city', pitfall: '与 /θ/ 严格区分：舌尖不伸出牙齿外。' },
    { sym: 'z', usSym: 'z', ukAudio: 'audio/ipa/uk_32_z.mp3', usAudio: 'audio/ipa/us_32_z.mp3', accentNote: '英美发音一致。', group: '辅音 (浊摩擦)', name: '浊齿龈摩擦音', tip: '口型同 /s/，声带振动，类似蜜蜂嗡嗡声。', words: ['zoo /zuː/', 'zero /ˈzɪə.rəʊ/', 'music /ˈmjuː.zɪk/'], speak: 'zero', pitfall: '许多复数和三单词尾（如 dogs, plays）实际读 /z/ 而非 /s/。' },
    { sym: 'ʃ', usSym: 'ʃ', ukAudio: 'audio/ipa/uk_33_sh.mp3', usAudio: 'audio/ipa/us_33_sh.mp3', accentNote: '英美发音一致。', group: '辅音 (清摩擦)', name: '清卷舌摩擦音', tip: '双唇微圆前突，舌前部抬近硬腭，像示意安静的“嘘”，声带不振。', words: ['she /ʃiː/', 'shop /ʃɒp/', 'nation /ˈneɪ.ʃən/'], speak: 'nation', pitfall: '嘴唇要略向前撅圆，气流饱满。' },
    { sym: 'ʒ', usSym: 'ʒ', ukAudio: 'audio/ipa/uk_34_zh.mp3', usAudio: 'audio/ipa/us_34_zh.mp3', accentNote: '英美发音一致。', group: '辅音 (浊摩擦)', name: '浊卷舌摩擦音', tip: '口型同 /ʃ/，同时振动声带。', words: ['vision /ˈvɪʒ.ən/', 'usually /ˈjuː.ʒu.ə.li/', 'measure /ˈmeʒ.ə/'], speak: 'vision', pitfall: '常见于 -sion / -sure 词尾，注意声带震动。' },
    { sym: 'h', usSym: 'h', ukAudio: 'audio/ipa/uk_35_h.mp3', usAudio: 'audio/ipa/us_35_h.mp3', accentNote: '英美发音一致。', group: '辅音 (清摩擦)', name: '声门摩擦音', tip: '嘴巴自然微张，喉咙轻松哈出一口气，声带不振。', words: ['hat /hæt/', 'hello /həˈləʊ/', 'happy /ˈhæp.i/'], speak: 'happy', pitfall: '不要发得太像汉语生硬的“喝”，要轻柔自然哈气。' },
    { sym: 'tʃ', usSym: 'tʃ', ukAudio: 'audio/ipa/uk_36_ch.mp3', usAudio: 'audio/ipa/us_36_ch.mp3', accentNote: '英美发音一致。', group: '辅音 (清破擦)', name: '清破擦音', tip: '双唇略突，先 /t/ 阻塞再瞬间转为 /ʃ/ 摩擦送气，声带不振。', words: ['chair /tʃeə/', 'teach /tiːtʃ/', 'watch /wɒtʃ/'], speak: 'chair', pitfall: '干脆有力，不要在词尾加上“吃”的拖音。' },
    { sym: 'dʒ', usSym: 'dʒ', ukAudio: 'audio/ipa/uk_37_jh.mp3', usAudio: 'audio/ipa/us_37_jh.mp3', accentNote: '英美发音一致。', group: '辅音 (浊破擦)', name: '浊破擦音', tip: '口型同 /tʃ/，声带振动。', words: ['job /dʒɒb/', 'age /eɪdʒ/', 'bridge /brɪdʒ/'], speak: 'bridge', pitfall: '区分 cheap /tʃiːp/ 与 jeep /dʒiːp/。' },
    { sym: 'm', usSym: 'm', ukAudio: 'audio/ipa/uk_38_m.mp3', usAudio: 'audio/ipa/us_38_m.mp3', accentNote: '英美发音一致。', group: '辅音 (鼻音)', name: '双唇鼻音', tip: '双唇紧闭，气流完全从鼻腔流出，声带振动。', words: ['man /mæn/', 'time /taɪm/', 'home /həʊm/'], speak: 'home', pitfall: '词尾有 /m/ 时（如 time, name），结束时双唇一定要闭拢！' },
    { sym: 'n', usSym: 'n', ukAudio: 'audio/ipa/uk_39_n.mp3', usAudio: 'audio/ipa/us_39_n.mp3', accentNote: '英美发音一致。', group: '辅音 (鼻音)', name: '前鼻音', tip: '舌尖紧抵上齿龈，嘴微张，气流从鼻腔流出，声带振动。', words: ['name /neɪm/', 'sun /sʌn/', 'clean /kliːn/'], speak: 'clean', pitfall: '词尾 /n/ 舌尖必须顶到上齿龈，避免丢掉鼻音。' },
    { sym: 'ŋ', usSym: 'ŋ', ukAudio: 'audio/ipa/uk_40_ng.mp3', usAudio: 'audio/ipa/us_40_ng.mp3', accentNote: '英美发音一致。', group: '辅音 (鼻音)', name: '后鼻音', tip: '舌后部抬起贴近软腭，嘴巴微开，气流从鼻腔浑厚流出。', words: ['sing /sɪŋ/', 'long /lɒŋ/', 'english /ˈɪŋ.ɡlɪʃ/'], speak: 'sing', pitfall: '区分前鼻音 sin /sɪn/ 与后鼻音 sing /sɪŋ/，不要在词尾额外发 /ɡ/。' },
    { sym: 'l', usSym: 'l', ukAudio: 'audio/ipa/uk_41_l.mp3', usAudio: 'audio/ipa/us_41_l.mp3', accentNote: '英音元音前发清晰 /l/；美音整体更偏向深沉的模糊 /ɫ/。', group: '辅音 (舌侧音)', name: '舌侧音', tip: '元音前发清晰 /l/（like）；元音后发模糊 /ɫ/（school），舌尖仍需抵住上齿龈。', words: ['light /laɪt/', 'feel /fiːl/', 'apple /ˈæp.əl/'], speak: 'light', pitfall: '词尾 /l/（如 feel, ball）切忌省略或读成“欧”！' },
    { sym: 'r', usSym: 'r', ukAudio: 'audio/ipa/uk_42_r.mp3', usAudio: 'audio/ipa/us_42_r.mp3', accentNote: '【核心英美差异】词首均可听清；但元音后（car/park）英音不读 r，美音必发强烈卷舌 /r/。', group: '辅音 (近音)', name: '齿龈近音', tip: '双唇微圆前突，舌尖向后上方微卷但不接触上腭，声带振动。', words: ['red /red/', 'right /raɪt/', 'write /raɪt/'], speak: 'right', pitfall: '避免把 right 读成 light（r 不顶齿龈，l 顶齿龈）。' },
    { sym: 'j', usSym: 'j', ukAudio: 'audio/ipa/uk_43_j.mp3', usAudio: 'audio/ipa/us_43_j.mp3', accentNote: '英美发音一致（注意在 student/new 中英音常保留 /j/，美音常省去）。', group: '辅音 (半元音)', name: '硬腭半元音', tip: '舌前部向硬腭抬起，瞬间滑向后面元音，类似极短的“耶”。', words: ['yes /jes/', 'year /jɪə/', 'student /ˈstjuː.dənt/'], speak: 'year', pitfall: '注意 IPA 里的 /j/ 发“耶”而不是字母 j 的 /dʒ/！' },
    { sym: 'w', usSym: 'w', ukAudio: 'audio/ipa/uk_44_w.mp3', usAudio: 'audio/ipa/us_44_w.mp3', accentNote: '英美发音一致。', group: '辅音 (半元音)', name: '双唇软腭半元音', tip: '双唇用力收小圆孔前突，瞬间滑向后续元音，声带振动。', words: ['water /ˈwɔː.tə/', 'work /wɜːk/', 'week /wiːk/'], speak: 'water', pitfall: '与 /v/ 严格区分：/w/ 撅圆嘴不咬唇，/v/ 咬下唇不撅嘴。' }
  ];

  // 5. Built-in Curated SRS Flashcards across 4 Progressive Decks
  const starterDecks = [
    {
      id: 'deck-a1',
      name: '① 零基础核心词 (Stage 1 · A1)',
      desc: '搭配音标拼读的最高频生活基础词，适合第 1–4 周入门。',
      words: [
        { id: 'w-a1-1', word: 'achieve', ipa: '/əˈtʃiːv/', pos: 'v.', meaning: '实现；达到（目标）', example: 'With a clear plan, you can achieve your goal.', tip: '注意弱读开头 /ə/ 与长音 /iː/。' },
        { id: 'w-a1-2', word: 'habit', ipa: '/ˈhæb.ɪt/', pos: 'n.', meaning: '习惯', example: 'Reading every morning is a great study habit.', tip: '重音在第一音节，大口发 /æ/。' },
        { id: 'w-a1-3', word: 'improve', ipa: '/ɪmˈpruːv/', pos: 'v.', meaning: '提高；改善', example: 'Daily listening practice will improve your English.', tip: '雅思口语写作超高频词，常用 improve skills。' },
        { id: 'w-a1-4', word: 'schedule', ipa: '/ˈʃedʒ.uːl/', pos: 'n./v.', meaning: '时间表；安排', example: 'I follow a realistic study schedule every day.', tip: '英音 /ˈʃedʒ.uːl/，美音 /ˈskedʒ.uːl/，两种都需听懂！' },
        { id: 'w-a1-5', word: 'prepare', ipa: '/prɪˈpeə/', pos: 'v.', meaning: '准备', example: 'She is preparing for the IELTS exam.', tip: '搭配：prepare for sth. 为……做准备。' },
        { id: 'w-a1-6', word: 'weather', ipa: '/ˈweð.ə/', pos: 'n.', meaning: '天气', example: 'The weather in London changes very quickly.', tip: '同时练到 /w/ 撅圆嘴与 /ð/ 浊咬舌音！' },
        { id: 'w-a1-7', word: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', pos: 'adv.', meaning: '通常；经常', example: 'I usually review flashcards before going to bed.', tip: '雅思口语 Part 1 展示频度的高频副词。' },
        { id: 'w-a1-8', word: 'library', ipa: '/ˈlaɪ.brər.i/', pos: 'n.', meaning: '图书馆', example: 'The university library opens at eight o’clock.', tip: '雅思听力 Part 1/2 必考高频场景拼写词！' },
        { id: 'w-a1-9', word: 'environment', ipa: '/ɪnˈvaɪ.rən.mənt/', pos: 'n.', meaning: '环境', example: 'We should protect the natural environment.', tip: '高频易拼错词！注意中间有 n：en-vi-ron-ment。' },
        { id: 'w-a1-10', word: 'communicate', ipa: '/kəˈmjuː.nɪ.keɪt/', pos: 'v.', meaning: '交流；沟通', example: 'English helps people communicate around the world.', tip: '搭配：communicate with sb.；注意双写 m。' },
        { id: 'w-a1-11', word: 'decide', ipa: '/dɪˈsaɪd/', pos: 'v.', meaning: '决定', example: 'He decided to study abroad next year.', tip: '名词形式为 decision /dɪˈsɪʒ.ən/。' },
        { id: 'w-a1-12', word: 'health', ipa: '/helθ/', pos: 'n.', meaning: '健康', example: 'Regular exercise is essential for good health.', tip: '结尾清咬舌音 /θ/，形容词为 healthy。' },
        { id: 'w-a1-13', word: 'journey', ipa: '/ˈdʒɜː.ni/', pos: 'n.', meaning: '旅程；历程', example: 'Learning a language is a rewarding journey.', tip: '浊破擦 /dʒ/ + 长音 /ɜː/，听力旅游场景高频词。' },
        { id: 'w-a1-14', word: 'remember', ipa: '/rɪˈmem.bə/', pos: 'v.', meaning: '记得；记住', example: 'Active recall helps you remember new words longer.', tip: '区分 remember to do（记得去做）与 remember doing（记得做过）。' },
        { id: 'w-a1-15', word: 'village', ipa: '/ˈvɪl.ɪdʒ/', pos: 'n.', meaning: '村庄', example: 'My grandparents live in a quiet village.', tip: '开头上齿咬下唇发 /v/，不要读成 willage。' }
      ]
    },
    {
      id: 'deck-b1',
      name: '② 进阶核心高频词 (Stage 2–3 · A2–B2)',
      desc: 'Oxford 3000 进阶核心表达，打通日常到学术的桥梁。',
      words: [
        { id: 'w-b1-1', word: 'advantage', ipa: '/ədˈvɑːn.tɪdʒ/', pos: 'n.', meaning: '优势；好处', example: 'Working from home has several clear advantages.', tip: '雅思大作文与口语超高频，反义词 disadvantage。' },
        { id: 'w-b1-2', word: 'challenge', ipa: '/ˈtʃæl.ɪndʒ/', pos: 'n./v.', meaning: '挑战；质疑', example: 'Time management is a major challenge for students.', tip: '形容词 challenging（有挑战性的）非常适合口语。' },
        { id: 'w-b1-3', word: 'compare', ipa: '/kəmˈpeə/', pos: 'v.', meaning: '比较；对比', example: 'Compared with 2010, online shopping rose sharply.', tip: '雅思小作文黄金分词结构：Compared with...。' },
        { id: 'w-b1-4', word: 'convenient', ipa: '/kənˈviː.ni.ənt/', pos: 'adj.', meaning: '方便的；便利的', example: 'Public transport is fast and convenient in this city.', tip: '切记不能说 I am convenient！主语应是事物或 It is convenient for me。' },
        { id: 'w-b1-5', word: 'encourage', ipa: '/ɪnˈkʌr.ɪdʒ/', pos: 'v.', meaning: '鼓励；促进', example: 'Governments should encourage citizens to cycle.', tip: '搭配：encourage sb. to do sth.，大作文建议类常用。' },
        { id: 'w-b1-6', word: 'flexible', ipa: '/ˈflek.sə.bəl/', pos: 'adj.', meaning: '灵活的；弹性的', example: 'Many companies now offer flexible working hours.', tip: '雅思阅读和听力工作场景高频词。' },
        { id: 'w-b1-7', word: 'influence', ipa: '/ˈɪn.flu.əns/', pos: 'n./v.', meaning: '影响', example: 'Social media has a profound influence on teenagers.', tip: '搭配：have an influence on...（同义替换 impact / effect）。' },
        { id: 'w-b1-8', word: 'majority', ipa: '/məˈdʒɒr.ə.ti/', pos: 'n.', meaning: '大多数', example: 'The vast majority of respondents agreed with the plan.', tip: '小作文和大作文高频词：the majority of...。' },
        { id: 'w-b1-9', word: 'opportunity', ipa: '/ˌɒp.əˈtjuː.nə.ti/', pos: 'n.', meaning: '机会；时机', example: 'Studying overseas provides valuable career opportunities.', tip: '高频拼写词：双写 p，单写 r。' },
        { id: 'w-b1-10', word: 'pollution', ipa: '/pəˈluː.ʃən/', pos: 'n.', meaning: '污染', example: 'Air pollution poses a serious threat to public health.', tip: '环保母题必考词，动词 pollute，形容词 polluted。' },
        { id: 'w-b1-11', word: 'reduce', ipa: '/rɪˈdjuːs/', pos: 'v.', meaning: '减少；降低', example: 'Renewable energy can significantly reduce carbon emissions.', tip: '阅读同义替换常考：reduce ↔ cut down / decrease / lower。' },
        { id: 'w-b1-12', word: 'technology', ipa: '/tekˈnɒl.ə.dʒi/', pos: 'n.', meaning: '科技；技术', example: 'Modern technology has transformed how we access information.', tip: '形容词 technological，注意重音变化 /ˌtek.nəˈlɒdʒ.ɪ.kəl/。' },
        { id: 'w-b1-13', word: 'tradition', ipa: '/trəˈdɪʃ.ən/', pos: 'n.', meaning: '传统', example: 'Preserving local traditions strengthens cultural identity.', tip: '形容词 traditional，雅思口语/写作文化类高频。' },
        { id: 'w-b1-14', word: 'volunteer', ipa: '/ˌvɒl.ənˈtɪə/', pos: 'n./v.', meaning: '志愿者；自愿做', example: 'She works as a volunteer at an animal shelter.', tip: '雅思听力 Part 1/2 极高频填空词！' },
        { id: 'w-b1-15', word: 'accommodation', ipa: '/əˌkɒm.əˈdeɪ.ʃən/', pos: 'n.', meaning: '住宿；膳宿', example: 'University accommodation is available for first-year students.', tip: '听力拼写老大难！记住“两只 c，两张床 m”：a-cc-o-mm-o-dation，不可数名词！' }
      ]
    },
    {
      id: 'deck-awl',
      name: '③ 雅思学术核心词 AWL (Stage 3–4)',
      desc: '精选自 Academic Word List 高频子表，写作/阅读 6.5+ 刚需。',
      words: [
        { id: 'w-awl-1', word: 'significant', ipa: '/sɪɡˈnɪf.ɪ.kənt/', pos: 'adj.', meaning: '显著的；重大的', example: 'There was a significant increase in solar energy use.', tip: '替代 big / very 的顶级学术词，副词 significantly 小作文必备。' },
        { id: 'w-awl-2', word: 'factor', ipa: '/ˈfæk.tə/', pos: 'n.', meaning: '因素；要素', example: 'Cost is a decisive factor when choosing a university.', tip: '大作文原因分析必备：contributing factor（促成因素）。' },
        { id: 'w-awl-3', word: 'evidence', ipa: '/ˈev.ɪ.dəns/', pos: 'n.', meaning: '证据；证明', example: 'There is compelling evidence that sleep affects memory.', tip: '不可数名词！绝不能加 s 或 a，用 a piece of evidence。' },
        { id: 'w-awl-4', word: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', pos: 'adj.', meaning: '可持续的；环保的', example: 'Cities must invest in sustainable public transport.', tip: '环保与经济类大作文 7 分高频词。' },
        { id: 'w-awl-5', word: 'allocate', ipa: '/ˈæl.ə.keɪt/', pos: 'v.', meaning: '分配；拨出（资金/资源）', example: 'Governments should allocate more funding to primary education.', tip: '政府投资类大作文绝佳词伙：allocate funds/resources to...。' },
        { id: 'w-awl-6', word: 'phenomenon', ipa: '/fəˈnɒm.ɪ.nən/', pos: 'n.', meaning: '现象', example: 'Urbanization is a global phenomenon in the 21st century.', tip: '不规则复数为 phenomena！写作开头常用。' },
        { id: 'w-awl-7', word: 'consequence', ipa: '/ˈkɒn.sɪ.kwəns/', pos: 'n.', meaning: '后果；结果', example: 'Ignoring climate change will lead to severe consequences.', tip: '搭配：as a consequence（因此），unintended consequences。' },
        { id: 'w-awl-8', word: 'implement', ipa: '/ˈɪm.plɪ.ment/', pos: 'v.', meaning: '实施；执行（政策）', example: 'Strict regulations must be implemented to curb pollution.', tip: '大作文解决方案段金词：implement policies/measures。' },
        { id: 'w-awl-9', word: 'crucial', ipa: '/ˈkruː.ʃəl/', pos: 'adj.', meaning: '至关重要的', example: 'Early childhood education plays a crucial role in development.', tip: '替换 important 的精准学术词（同义：vital / essential）。' },
        { id: 'w-awl-10', word: 'inevitable', ipa: '/ɪnˈev.ɪ.tə.bəl/', pos: 'adj.', meaning: '不可避免的', example: 'Technological disruption in the job market seems inevitable.', tip: '写作让步句高分用法：While change is inevitable, ...' },
        { id: 'w-awl-11', word: 'perspective', ipa: '/pəˈspek.tɪv/', pos: 'n.', meaning: '视角；观点', example: 'From an economic perspective, tourism generates vital revenue.', tip: '写作与口语 Part 3 升维金句开头：From a ... perspective。' },
        { id: 'w-awl-12', word: 'decline', ipa: '/dɪˈklaɪn/', pos: 'v./n.', meaning: '下降；衰退；婉拒', example: 'Newspaper readership experienced a steady decline after 2005.', tip: '小作文下降趋势高频词，阅读中也常考“衰退”。' },
        { id: 'w-awl-13', word: 'fluctuate', ipa: '/ˈflʌk.tʃu.eɪt/', pos: 'v.', meaning: '波动；起伏', example: 'Oil prices fluctuated considerably over the ten-year period.', tip: '小作文折线图描述波动的核心专属动词。' },
        { id: 'w-awl-14', word: 'mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'v.', meaning: '缓解；减轻（危害）', example: 'Planting urban trees helps mitigate the heat island effect.', tip: '搭配：mitigate risks / negative impacts（大作文 7 分词）。' },
        { id: 'w-awl-15', word: 'priority', ipa: '/praɪˈɒr.ə.ti/', pos: 'n.', meaning: '优先事项；重点', example: 'Public healthcare should remain a top priority for any government.', tip: '政府拨款类大作文高频：top priority / give priority to。' }
      ]
    },
    {
      id: 'deck-paraphrase',
      name: '④ 雅思高频同义替换 (Stage 4–5 · 提分利器)',
      desc: '听力和阅读 7.0 的核心密码：题干词 ↔ 原文同义转述！',
      words: [
        { id: 'w-pp-1', word: 'resemble ↔ look like / similar to', ipa: '/rɪˈzem.bəl/', pos: '同义替换', meaning: '像；与……相似', example: 'The ancient tool closely resembles a modern hammer.', tip: '剑雅阅读/听力极高频替换！注意 resemble 后直接接宾语，不加 with/to。' },
        { id: 'w-pp-2', word: 'abundant ↔ plentiful / a large amount of', ipa: '/əˈbʌn.dənt/', pos: '同义替换', meaning: '丰富的；充裕的', example: 'The region has abundant supplies of fresh water.', tip: '阅读 Passage 1/2 地理生态类高频替换。' },
        { id: 'w-pp-3', word: 'deteriorate ↔ become worse / decline', ipa: '/dɪˈtɪə.ri.ə.reɪt/', pos: '同义替换', meaning: '恶化；变糟', example: 'Without maintenance, road conditions rapidly deteriorate.', tip: '听力 Part 3/4 与阅读高频负面趋势替换。' },
        { id: 'w-pp-4', word: 'feasible ↔ practical / viable / possible', ipa: '/ˈfiː.zə.bəl/', pos: '同义替换', meaning: '可行的；切实可行的', example: 'Building a high-speed rail line is economically feasible.', tip: '题干出现 practical / workable 时，原文常出现 feasible。' },
        { id: 'w-pp-5', word: 'curb ↔ limit / restrict / control', ipa: '/kɜːb/', pos: '同义替换', meaning: '控制；抑制', example: 'New taxes were introduced to curb excessive sugar intake.', tip: '阅读与写作双向提分词：curb emissions / curb spending。' },
        { id: 'w-pp-6', word: 'vulnerable ↔ easily harmed / at risk', ipa: '/ˈvʌl.nər.ə.bəl/', pos: '同义替换', meaning: '脆弱的；易受伤害的', example: 'Coastal ecosystems are particularly vulnerable to rising seas.', tip: '剑雅生态/医疗类文章超高频考点词。' },
        { id: 'w-pp-7', word: 'obsolete ↔ outdated / no longer used', ipa: '/ˌɒb.səlˈiːt/', pos: '同义替换', meaning: '过时的；被淘汰的', example: 'Smartphones have rendered many traditional cameras obsolete.', tip: '科技类阅读与写作极佳词。' },
        { id: 'w-pp-8', word: 'consensus ↔ general agreement', ipa: '/kənˈsen.səs/', pos: '同义替换', meaning: '共识；一致意见', example: 'Scientists have reached a broad consensus on climate trends.', tip: '阅读观点配对题高频词：reach a consensus。' },
        { id: 'w-pp-9', word: 'discrepancy ↔ difference / mismatch', ipa: '/dɪˈskrep.ən.si/', pos: '同义替换', meaning: '差异；不一致', example: 'Researchers noticed a discrepancy between the two datasets.', tip: '剑雅阅读 Passage 3 学术研究类常考替换。' },
        { id: 'w-pp-10', word: 'ubiquitous ↔ everywhere / widespread', ipa: '/juːˈbɪk.wɪ.təs/', pos: '同义替换', meaning: '无处不在的；普遍的', example: 'Digital payment systems have become ubiquitous in daily life.', tip: '替换 everywhere 的高级表达，口语和写作同样出彩。' },
        { id: 'w-pp-11', word: 'exacerbate ↔ make worse / worsen', ipa: '/ɪɡˈzæs.ə.beɪt/', pos: '同义替换', meaning: '加剧；使恶化', example: 'Rapid urban sprawl has exacerbated traffic congestion.', tip: '阅读与大作文问题分析段黄金替换词。' },
        { id: 'w-pp-12', word: 'incentive ↔ motivation / encouragement', ipa: '/ɪnˈsen.tɪv/', pos: '同义替换', meaning: '激励；诱因', example: 'Tax breaks offer a strong financial incentive to buy electric cars.', tip: '经济与政府政策类高频词：financial incentive。' }
      ]
    }
  ];

  // 6. Official IELTS Band Mapping (Raw 0-40 -> Band)
  function rawToListeningBand(score) {
    const s = Number(score);
    if (s >= 39) return 9.0;
    if (s >= 37) return 8.5;
    if (s >= 35) return 8.0;
    if (s >= 32) return 7.5;
    if (s >= 30) return 7.0;
    if (s >= 26) return 6.5;
    if (s >= 23) return 6.0;
    if (s >= 18) return 5.5;
    if (s >= 16) return 5.0;
    if (s >= 13) return 4.5;
    if (s >= 10) return 4.0;
    if (s >= 8) return 3.5;
    if (s >= 6) return 3.0;
    return 2.5;
  }

  function rawToAcademicReadingBand(score) {
    const s = Number(score);
    if (s >= 39) return 9.0;
    if (s >= 37) return 8.5;
    if (s >= 35) return 8.0;
    if (s >= 33) return 7.5;
    if (s >= 30) return 7.0;
    if (s >= 27) return 6.5;
    if (s >= 23) return 6.0;
    if (s >= 19) return 5.5;
    if (s >= 15) return 5.0;
    if (s >= 13) return 4.5;
    if (s >= 10) return 4.0;
    if (s >= 8) return 3.5;
    if (s >= 6) return 3.0;
    return 2.5;
  }

  function calcOverallBand(l, r, w, s) {
    const avg = (l + r + w + s) / 4;
    const frac = avg - Math.floor(avg);
    if (frac < 0.25) return Math.floor(avg);
    if (frac < 0.75) return Math.floor(avg) + 0.5;
    return Math.ceil(avg);
  }

  const dailyPlan = generateDailyPlan();

  return {
    stages,
    weekSyllabus,
    dailyPlan,
    resources,
    ipaChart,
    starterDecks,
    rawToListeningBand,
    rawToAcademicReadingBand,
    calcOverallBand
  };
})();
