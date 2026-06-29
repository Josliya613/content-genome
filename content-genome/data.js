// === Content Genome — Mock Dataset ===
// 模拟某位"职场成长 + 个人IP"赛道创作者的 3 年历史内容，以及全网考古数据
window.CG_DATA = (function () {
  const creator = {
    name: "林晓 / Echo Lin",
    handle: "@echo.lin",
    track: "职场成长 · 个人IP · 副业认知",
    activeSince: "2023-01",
    platforms: ["公众号", "小红书", "知乎", "微博", "视频脚本", "播客", "评论区"],
    totalPieces: 412,
    totalReads: "1,287万",
    totalFollowers: "38.2万"
  };

  // Agent 1: Content Repository（精选 18 条做演示）
  const repository = [
    { id: 1, title: "为什么我劝你别太早辞职做自由职业", platform: "公众号", date: "2023-02-14", reads: 128000, likes: 4200, comments: 612, type: "认知反转", emotion: "冷静劝退", hook: "数据+反共识" },
    { id: 2, title: "月薪3千到3万，我只做对了一件事", platform: "小红书", date: "2023-04-09", reads: 412000, likes: 31000, comments: 2100, type: "成长叙事", emotion: "热血爽文", hook: "数字对比" },
    { id: 3, title: "副业不是答案，资产化才是", platform: "知乎", date: "2023-06-22", reads: 89000, likes: 5800, comments: 430, type: "认知升级", emotion: "深度冷思考", hook: "概念重塑" },
    { id: 4, title: "凌晨四点的北京，没有奇迹", platform: "公众号", date: "2023-08-30", reads: 234000, likes: 8900, comments: 1340, type: "情绪共振", emotion: "疲惫共情", hook: "场景白描" },
    { id: 5, title: "我整理了200位35+裸辞者的去向", platform: "知乎", date: "2023-10-11", reads: 521000, likes: 23000, comments: 3200, type: "调研报告", emotion: "理性焦虑", hook: "样本量背书" },
    { id: 6, title: "停止用'努力'安慰自己", platform: "小红书", date: "2023-12-05", reads: 678000, likes: 52000, comments: 4100, type: "金句重锤", emotion: "清醒一击", hook: "动词命令式" },
    { id: 7, title: "2024年，请把'稳定'重新定义", platform: "公众号", date: "2024-01-02", reads: 312000, likes: 12000, comments: 980, type: "年度纲领", emotion: "笃定希望", hook: "时间锚点" },
    { id: 8, title: "AI不会取代你，但用AI的人会", platform: "知乎", date: "2024-03-17", reads: 892000, likes: 41000, comments: 5600, type: "趋势预警", emotion: "紧迫感", hook: "句式对仗" },
    { id: 9, title: "我花6万学的课，3条建议免费送你", platform: "小红书", date: "2024-05-08", reads: 1240000, likes: 98000, comments: 7800, type: "干货输出", emotion: "慷慨感", hook: "价格锚定" },
    { id: 10, title: "为什么大厂P8都在偷偷做这件事", platform: "公众号", date: "2024-07-19", reads: 456000, likes: 18000, comments: 2100, type: "圈层窥探", emotion: "好奇驱动", hook: "身份悬念" },
    { id: 11, title: "30岁，我学会了不解释", platform: "微博", date: "2024-09-02", reads: 2310000, likes: 187000, comments: 12000, type: "人生切片", emotion: "通透感", hook: "年龄+反抗" },
    { id: 12, title: "副业第一桶金：我做错的7件事", platform: "知乎", date: "2024-11-14", reads: 387000, likes: 15600, comments: 2300, type: "踩坑复盘", emotion: "袒露真诚", hook: "负面清单" },
    { id: 13, title: "2025，做一个'反算法'的人", platform: "公众号", date: "2025-01-03", reads: 567000, likes: 28000, comments: 3400, type: "价值观宣言", emotion: "对抗感", hook: "反潮流" },
    { id: 14, title: "我把ChatGPT当陪练，月入翻倍", platform: "小红书", date: "2025-03-21", reads: 1890000, likes: 142000, comments: 9100, type: "工具×结果", emotion: "兴奋安利", hook: "AI+收入" },
    { id: 15, title: "停更3个月后，我想清楚的5件事", platform: "公众号", date: "2025-06-08", reads: 689000, likes: 34000, comments: 4800, type: "归来叙事", emotion: "沉淀感", hook: "悬念回归" },
    { id: 16, title: "为什么我开始拒绝'快'", platform: "知乎", date: "2025-09-12", reads: 412000, likes: 21000, comments: 2900, type: "节奏哲学", emotion: "慢生活", hook: "反时代" },
    { id: 17, title: "AI时代，真正稀缺的是判断力", platform: "公众号", date: "2025-12-20", reads: 934000, likes: 47000, comments: 5200, type: "时代论断", emotion: "笃定", hook: "稀缺性话术" },
    { id: 18, title: "我重看了10年前的自己，哭了", platform: "小红书", date: "2026-03-15", reads: 1560000, likes: 121000, comments: 8400, type: "时间回望", emotion: "怀旧+成长", hook: "时间对照" }
  ];

  // Agent 2: Genome（基因画像）
  const genome = {
    dimensions: [
      { name: "主题密度", score: 88, note: "高度聚焦：职场×成长×认知" },
      { name: "叙事张力", score: 92, note: "擅长'反共识开场+数据中段+金句收尾'" },
      { name: "情绪曲线", score: 81, note: "冷静起 → 共情中段 → 笃定收束" },
      { name: "标题工程", score: 95, note: "数字、对仗、悬念、反潮流四种武器" },
      { name: "价值观一致性", score: 97, note: "始终倡导'长期主义+反内卷'" },
      { name: "互动设计", score: 76, note: "评论区固定3个引导话术" },
      { name: "视觉锤", score: 72, note: "封面统一深绿+米白，IP识别强" },
      { name: "发布节律", score: 84, note: "周二/周日晚8点 双峰" }
    ],
    topThemes: [
      { tag: "长期主义", count: 67, lift: 1.42 },
      { tag: "反内卷", count: 54, lift: 1.31 },
      { tag: "AI×个体", count: 48, lift: 1.78 },
      { tag: "副业资产化", count: 41, lift: 1.22 },
      { tag: "认知升级", count: 39, lift: 1.18 },
      { tag: "中年焦虑", count: 33, lift: 1.05 },
      { tag: "数字游民", count: 22, lift: 0.86 }
    ],
    signatureMoves: [
      "开头用'我'+具体场景，3 秒卷入",
      "中段必插一段调研或数据（200位样本/6万学费等）",
      "金句永远在倒数第二段，留白一行后收尾",
      "评论区第一条永远是反问句，触发讨论",
      "封面色卡固定：墨绿 #1F3A2E + 米白 #F4EFE6"
    ],
    voicePrint: { 冷静: 32, 共情: 24, 笃定: 22, 反讽: 12, 热血: 10 },
    publishHeatmap: [
      // 周日~周六 × 0~23h（简化为4个时段）
      [2,1,1,8], [3,1,2,6], [4,1,2,10], [2,1,1,5], [3,2,2,7], [2,1,1,4], [3,1,2,9]
    ]
  };

  // Agent 3: Content Archaeology（互联网考古）
  const archaeology = [
    { topic: "数字游民", peak: "2019", state: "周期性复活", revivalScore: 78, reason: "远程办公常态化 + AI 工具普及，2026 重新具备语境" },
    { topic: "35岁危机", peak: "2021", state: "长期存在", revivalScore: 92, reason: "代际焦虑结构未变，但叙事需要从'危机'转向'重启'" },
    { topic: "FIRE 财务自由", peak: "2020", state: "短暂热点", revivalScore: 41, reason: "高利率环境下叙事失效，需迭代为'半 FIRE'" },
    { topic: "反内卷", peak: "2022", state: "持续存在", revivalScore: 85, reason: "用户疲劳但仍刚需，需要新隐喻替代'内卷'一词" },
    { topic: "斜杠青年", peak: "2017", state: "已消亡", revivalScore: 28, reason: "概念被'个体户/超级个体'迭代" },
    { topic: "超级个体", peak: "2024", state: "正在爆发", revivalScore: 96, reason: "AI 让一人公司成为可能，话题红利窗口期 12 个月" },
    { topic: "长期主义", peak: "2019", state: "周期性复活", revivalScore: 88, reason: "短期主义疲劳期，重新被需要" },
    { topic: "数字极简", peak: "2018", state: "周期性复活", revivalScore: 73, reason: "信息过载+AI噪音，新一轮渴望" },
    { topic: "副业刚需", peak: "2023", state: "持续存在", revivalScore: 81, reason: "话题不会消失但需差异化角度" },
    { topic: "AI陪练/AI协作", peak: "2025", state: "正在爆发", revivalScore: 98, reason: "工具成熟到方法论沉淀的关键窗口" }
  ];

  // Agent 4: Evolution（规律演化）
  const evolution = {
    stillWorking: [
      { rule: "数字+反共识标题", since: "2018", health: 94, note: "10年验证，跨平台通用" },
      { rule: "第一人称场景化开头", since: "2019", health: 91, note: "对抗AI同质化的护城河" },
      { rule: "评论区运营反问句", since: "2020", health: 88, note: "算法依旧奖励互动深度" },
      { rule: "金句单段排版", since: "2017", health: 86, note: "适合截图传播，长青" }
    ],
    fading: [
      { rule: "震惊体/标题党", since: "2016", health: 22, note: "平台风控 + 用户疲劳双杀" },
      { rule: "鸡汤式励志收尾", since: "2015", health: 31, note: "Z世代天然反感" },
      { rule: "纯干货清单文", since: "2019", health: 38, note: "AI 一键生成，失去稀缺性" },
      { rule: "焦虑贩卖型选题", since: "2021", health: 29, note: "舆论环境转向'反PUA'" }
    ],
    reemerging: [
      { rule: "长文深度调研", since: "2014→2026", health: 82, note: "在AI快餐内容反噬下重新值钱" },
      { rule: "播客式慢内容", since: "2017→2025", health: 79, note: "陪伴感稀缺品" },
      { rule: "作者本人出镜", since: "2016→2026", health: 84, note: "对抗AI生成的最后堡垒" },
      { rule: "纸质感排版", since: "2015→2026", health: 71, note: "审美回潮" }
    ]
  };

  // Agent 5: Opportunity Map
  const opportunities = [
    {
      id: "O1",
      title: "超级个体 × AI协作方法论：一人公司的 12 个月路线图",
      why: "Genome 中'AI×个体'lift 1.78，全网考古'超级个体'revival 96，窗口期 12 个月",
      platforms: ["公众号", "知乎", "播客"],
      bestTime: "周日 20:00",
      audience: "25-38 岁职场转型者 / 自由职业意向者",
      competition: "中（账号约 80 个但深度不足）",
      longevity: 92,
      heat: 96,
      fitGenome: 94
    },
    {
      id: "O2",
      title: "反算法生活：在推荐流之外，重建你的注意力主权",
      why: "对应作者'反潮流'基因 + 数字极简考古复活信号",
      platforms: ["公众号", "小红书"],
      bestTime: "周二 21:00",
      audience: "信息过载的资深用户 / 内容创作者同行",
      competition: "低",
      longevity: 88,
      heat: 74,
      fitGenome: 97
    },
    {
      id: "O3",
      title: "35+ 重启计划：不是危机，是第二曲线的入口",
      why: "35岁危机话题 revival 92，但叙事需翻转，符合作者'反共识'基因",
      platforms: ["知乎", "公众号"],
      bestTime: "周三 12:30",
      audience: "32-42 岁中年职场人",
      competition: "高（但作者具备调研壁垒）",
      longevity: 95,
      heat: 88,
      fitGenome: 90
    },
    {
      id: "O4",
      title: "把 AI 当陪练：我每天 30 分钟的'认知健身房'",
      why: "'AI陪练'考古 revival 98 + 作者过往同主题爆款验证",
      platforms: ["小红书", "视频脚本"],
      bestTime: "周日 20:00",
      audience: "Z世代+轻中年学习者",
      competition: "高",
      longevity: 76,
      heat: 98,
      fitGenome: 89
    },
    {
      id: "O5",
      title: "停更复盘：在内容工业化时代，为什么我选择慢下来",
      why: "作者历史'归来叙事'稳定爆款 + 慢内容规律 reemerging 79",
      platforms: ["公众号", "播客"],
      bestTime: "周日 21:30",
      audience: "深度读者 / 同行创作者",
      competition: "低",
      longevity: 90,
      heat: 70,
      fitGenome: 96
    },
    {
      id: "O6",
      title: "半FIRE：在高利率时代，我重新定义了财务自由",
      why: "FIRE 概念失效但'半FIRE'迭代叙事空白，作者具备资产化基因",
      platforms: ["知乎", "公众号"],
      bestTime: "周六 10:00",
      audience: "30-45 岁中产 / 一线城市职场人",
      competition: "中",
      longevity: 86,
      heat: 78,
      fitGenome: 85
    }
  ];

  // Agent 6: Generated Drafts（针对 O1）
  const drafts = [
    {
      version: "V1 · 公众号长文版",
      title: "一人公司的 12 个月：我把自己拆成了一家小型 SaaS",
      hook: "上周三凌晨两点，我盯着自己 Notion 里的 7 个角色：CEO、产品、运营、客服、财务、HR、还有那个负责给我自己写周报的'打工人'。",
      body: "三年前我说'副业不是答案，资产化才是'。今天我想更新这句话——\n\n资产化也不是答案。**自我系统化**才是。\n\n我整理了过去 12 个月，一个人完成了 4 条产品线、187 万营收的全过程。不讲鸡汤，只讲三件最反直觉的事……",
      ending: "AI 不会让你成为超级个体。\n但它会让那些早就把自己当公司在经营的人，第一次拥有了一支真正的团队。\n\n你准备好当自己的 CEO 了吗？",
      style: "冷静起 / 数据中段 / 笃定收尾"
    },
    {
      version: "V2 · 小红书图文版",
      title: "30岁，我把自己注册成了一家公司｜超级个体的12个月",
      hook: "📌 不是辞职做自由职业\n📌 不是搞副业\n📌 是把'我'这个人，当成一家公司在运营",
      body: "1️⃣ 我有 7 个角色，每周三复盘\n2️⃣ AI 是我的第 8 位员工\n3️⃣ 月度财报比朋友圈更新更频繁\n4️⃣ ……",
      ending: "评论区告诉我，如果你要给'你这家公司'起名字，叫什么？",
      style: "标签化 / 短句 / 互动收尾"
    },
    {
      version: "V3 · 播客口播版",
      title: "EP47｜一个人，一家公司，一年——超级个体的真实账本",
      hook: "（开场 BGM 渐入）大家好，我是林晓。今天这期节目，我想跟你聊一个我憋了一年才敢讲的故事——我把自己活成了一家公司。",
      body: "我先给你报一组数字：12 个月，4 条产品线，187 万营收，0 个员工，1 个 AI 助理。听起来像凡尔赛，但今天我要讲的不是结果，是过程里那些没人告诉过我的坑……",
      ending: "如果你也在想'我能不能成为超级个体'，先别急着答案。问问自己第一个问题——你愿意每周三凌晨两点，给自己开一次复盘会吗？",
      style: "陪伴感 / 长叙事 / 提问收尾"
    }
  ];

  // Agent 7: Impact Forecast（针对 V1）
  const forecast = {
    metrics: [
      { name: "阅读", p50: 520000, p90: 940000, baseline: 280000 },
      { name: "点赞", p50: 24000, p90: 46000, baseline: 12000 },
      { name: "收藏", p50: 38000, p90: 71000, baseline: 14000 },
      { name: "评论", p50: 3100, p90: 5800, baseline: 1400 },
      { name: "转发", p50: 8900, p90: 17200, baseline: 3600 }
    ],
    qualityScore: 87,
    lifecycle: [
      { day: 0, heat: 100 },
      { day: 1, heat: 92 },
      { day: 3, heat: 64 },
      { day: 7, heat: 41 },
      { day: 14, heat: 28 },
      { day: 30, heat: 19 },
      { day: 90, heat: 14 },
      { day: 180, heat: 12 },
      { day: 365, heat: 11 }
    ],
    longTermValue: "高（预计 12 个月内可被引用/二创 ≥ 24 次）",
    riskFlags: ["'187万营收'数据需脱敏或加披露", "AI 主题已饱和，开头务必差异化"],
    confidence: 0.82
  };

  return { creator, repository, genome, archaeology, evolution, opportunities, drafts, forecast };
})();
