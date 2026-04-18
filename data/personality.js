/**
 * SBTI 人格类型库 - 27 种人格类型
 * 基于 B 站@蛆肉儿串儿 的 SBTI 测试改编
 * 包含 26 种标准人格 + 1 种隐藏人格（DRUNK 酒鬼）
 */

module.exports = {
  // ========== 人格类型库 ==========
  types: {
    "CTRL": {
      code: "CTRL",
      cn: "拿捏者",
      intro: "怎么样，被我拿捏了吧？",
      desc: "您是宇宙熵增定律的天然反抗者！CTRL 人格，是行走的人形自走任务管理器。",
      image: "/image/CTRL.png"
    },
    "ATM-er": {
      code: "ATM-er",
      cn: "送钱者",
      intro: "你以为我很有钱吗？",
      desc: "您或将成为金融界的未解之谜——支付时间、支付精力、支付耐心、支付一个本该安宁的夜晚。",
      image: "/image/ATM-er.png"
    },
    "Dior-s": {
      code: "Dior-s",
      cn: "屌丝",
      intro: "等着我屌丝逆袭。",
      desc: "Dior-s 人格，是对当代消费主义陷阱和成功学 PUA 最彻底的蔑视。",
      image: "/image/Dior-s.jpg"
    },
    "BOSS": {
      code: "BOSS",
      cn: "领导者",
      intro: "方向盘给我，我来开。",
      desc: "BOSS 是一个手里永远拿着方向盘的人。效率是他们的信仰，秩序是他们的呼吸。",
      image: "/image/BOSS.png"
    },
    "THAN-K": {
      code: "THAN-K",
      cn: "感恩者",
      intro: "我感谢苍天！我感谢大地！",
      desc: "THAN-K 拥有温润如玉的性格和海纳百川的胸怀。",
      image: "/image/THAN-K.png"
    },
    "OH-NO": {
      code: "OH-NO",
      cn: "哦不人",
      intro: "哦不！我怎么会是这个人格？！",
      desc: "当普通人看到一个杯子放在桌沿，哦不人看到的是一场灾难史诗。",
      image: "/image/OH-NO.png"
    },
    "GOGO": {
      code: "GOGO",
      cn: "行者",
      intro: "gogogo~出发咯",
      desc: "GOGO 活在一个极致的\"所见即所得\"世界里。",
      image: "/image/GOGO.png"
    },
    "SEXY": {
      code: "SEXY",
      cn: "尤物",
      intro: "您就是天生的尤物！",
      desc: "当您走进一个房间，照明系统会自动将您识别为天生的尤物。",
      image: "/image/SEXY.png"
    },
    "LOVE-R": {
      code: "LOVE-R",
      cn: "多情者",
      intro: "爱意太满，现实显得有点贫瘠。",
      desc: "LOVE-R 人格像远古神话时代幸存至今的珍稀物种。",
      image: "/image/LOVE-R.png"
    },
    "MUM": {
      code: "MUM",
      cn: "妈妈",
      intro: "或许...我可以叫你妈妈吗....?",
      desc: "妈妈人格的底色是温柔，擅长感知情绪，具有超强共情力。",
      image: "/image/MUM.png"
    },
    "FAKE": {
      code: "FAKE",
      cn: "伪人",
      intro: "已经，没有人类了。",
      desc: "在社交场合，伪人是八面玲珑的存在，因为他们切换人格面具比切换手机输入法还快。",
      image: "/image/FAKE.png"
    },
    "OJBK": {
      code: "OJBK",
      cn: "无所谓人",
      intro: "我说随便，是真的随便。",
      desc: "OJBK 已经不是一种人格，而是一种统治哲学。",
      image: "/image/OJBK.png"
    },
    "MALO": {
      code: "MALO",
      cn: "吗喽",
      intro: "人生是个副本，而我只是一只吗喽。",
      desc: "朋友，你不是\"童心未泯\"，你压根就没进化。",
      image: "/image/MALO.png"
    },
    "JOKE-R": {
      code: "JOKE-R",
      cn: "小丑",
      intro: "原来我们都是小丑。",
      desc: "JOKE-R 人格不是一个\"人\"，更像一个把笑话穿在身上的小丑。",
      image: "/image/JOKE-R.jpg"
    },
    "WOC!": {
      code: "WOC!",
      cn: "握草人",
      intro: "卧槽，我怎么是这个人格？",
      desc: "WOC! 人拥有两种完全独立的操作系统。",
      image: "/image/WOC.png"
    },
    "THIN-K": {
      code: "THIN-K",
      cn: "思考者",
      intro: "已深度思考 100s。",
      desc: "THIN-K 人格的大脑长时间处于思考状态。",
      image: "/image/THIN-K.png"
    },
    "SHIT": {
      code: "SHIT",
      cn: "愤世者",
      intro: "这个世界，构石一坨。",
      desc: "SHIT 的行为模式是一场惊天动地的悖论戏剧。",
      image: "/image/SHIT.png"
    },
    "ZZZZ": {
      code: "ZZZZ",
      cn: "装死者",
      intro: "我没死，我只是在睡觉。",
      desc: "群里 99+ 条消息您可以视而不见，但当最后通牒出现，您就真正爆发了。",
      image: "/image/ZZZZ.png"
    },
    "POOR": {
      code: "POOR",
      cn: "贫困者",
      intro: "我穷，但我很专。",
      desc: "您不是资源少，你是把资源全部灌进了一个坑里。",
      image: "/image/POOR.png"
    },
    "MONK": {
      code: "MONK",
      cn: "僧人",
      intro: "没有那种世俗的欲望。",
      desc: "MONK 已然看破红尘，不希望闲人来扰其清修。",
      image: "/image/MONK.png"
    },
    "IMSB": {
      code: "IMSB",
      cn: "傻者",
      intro: "认真的么？我真的是傻逼么？",
      desc: "IMSB 人格的大脑里住着两个不死不休的究极战士。",
      image: "/image/IMSB.png"
    },
    "SOLO": {
      code: "SOLO",
      cn: "孤儿",
      intro: "我哭了，我怎么会是孤儿？",
      desc: "孤儿的自我价值感偏低，因此有时主动疏远他人。",
      image: "/image/SOLO.png"
    },
    "FUCK": {
      code: "FUCK",
      cn: "草者",
      intro: "操！这是什么人格？",
      desc: "人类文明城市里，出现了一株无法被任何除草剂杀死的人形野草。",
      image: "/image/FUCK.png"
    },
    "DEAD": {
      code: "DEAD",
      cn: "死者",
      intro: "我，还活着吗？",
      desc: "死者已经看透了那些无意义的哲学思考。",
      image: "/image/DEAD.png"
    },
    "IMFW": {
      code: "IMFW",
      cn: "废物",
      intro: "我真的...是废物吗？",
      desc: "废物的自尊通常有些脆弱，给废物一颗糖，他们会还你一个完全信任你的眼神。",
      image: "/image/IMFW.png"
    },
    "HHHH": {
      code: "HHHH",
      cn: "傻乐者",
      intro: "哈哈哈哈哈哈。",
      desc: "由于您的思维回路过于清奇，标准人格库已全面崩溃。",
      image: "/image/HHHH.png"
    },
    "DRUNK": {
      code: "DRUNK",
      cn: "酒鬼",
      intro: "烈酒烧喉，不得不醉。",
      desc: "您体内流淌的不是血液，是美味的五粮液！",
      image: "/image/DRUNK.png",
      hidden: true
    }
  },

  // ========== 人格匹配模式库 ==========
  // H=High(高), M=Medium(中), L=Low(低)
  // 15 个维度按顺序：S1,S2,S3,E1,E2,E3,A1,A2,A3,Ac1,Ac2,Ac3,So1,So2,So3
  patterns: [
    { code: "CTRL", pattern: "HHH-HMH-MHH-HHH-MHM" },
    { code: "ATM-er", pattern: "HHH-HHM-HHH-HMH-MHL" },
    { code: "Dior-s", pattern: "MHM-MMH-MHM-HMH-LHL" },
    { code: "BOSS", pattern: "HHH-HMH-MMH-HHH-LHL" },
    { code: "THAN-K", pattern: "MHM-HMM-HHM-MMH-MHL" },
    { code: "OH-NO", pattern: "HHL-LMH-LHH-HHM-LHL" },
    { code: "GOGO", pattern: "HHM-HMH-MMH-HHH-MHM" },
    { code: "SEXY", pattern: "HMH-HHL-HMM-HMM-HLH" },
    { code: "LOVE-R", pattern: "MLH-LHL-HLH-MLM-MLH" },
    { code: "MUM", pattern: "MMH-MHL-HMM-LMM-HLL" },
    { code: "FAKE", pattern: "HLM-MML-MLM-MLM-HLH" },
    { code: "OJBK", pattern: "MMH-MMM-HML-LMM-MML" },
    { code: "MALO", pattern: "MLH-MHM-MLH-MLH-LMH" },
    { code: "JOKE-R", pattern: "LLH-LHL-LML-LLL-MLM" },
    { code: "WOC!", pattern: "HHL-HMH-MMH-HHM-LHH" },
    { code: "THIN-K", pattern: "HHL-HMH-MLH-MHM-LHH" },
    { code: "SHIT", pattern: "HHL-HLH-LMM-HHM-LHH" },
    { code: "ZZZZ", pattern: "MHL-MLH-LML-MML-LHM" },
    { code: "POOR", pattern: "HHL-MLH-LMH-HHH-LHL" },
    { code: "MONK", pattern: "HHL-LLH-LLM-MML-LHM" },
    { code: "IMSB", pattern: "LLM-LMM-LLL-LLL-MLM" },
    { code: "SOLO", pattern: "LML-LLH-LHL-LML-LHM" },
    { code: "FUCK", pattern: "MLL-LHL-LLM-MLL-HLH" },
    { code: "DEAD", pattern: "LLL-LLM-LML-LLL-LHM" },
    { code: "IMFW", pattern: "LLH-LHL-LML-LLL-MLL" },
    { code: "HHHH", pattern: "HMH-HMH-HMH-HMH-HMH" }
  ],

  // ========== 维度说明 ==========
  dimensions: {
    "S1": { name: "自尊自信", model: "自我模型", 
      L: "对自己下手比别人还狠，夸你两句你都想先验明真伪。",
      M: "自信值随天气波动，顺风能飞，逆风先缩。",
      H: "心里对自己大致有数，不太会被路人一句话打散。"
    },
    "S2": { name: "自我清晰度", model: "自我模型",
      L: "内心频道雪花较多，常在\"我是谁\"里循环缓存。",
      M: "平时还能认出自己，偶尔也会被情绪临时换号。",
      H: "对自己的脾气、欲望和底线都算门儿清。"
    },
    "S3": { name: "核心价值", model: "自我模型",
      L: "更在意舒服和安全，没必要天天给人生开冲刺模式。",
      M: "想上进，也想躺会儿，价值排序经常内部开会。",
      H: "很容易被目标、成长或某种重要信念推着往前。"
    },
    "E1": { name: "依恋安全感", model: "情感模型",
      L: "感情里警报器灵敏，已读不回都能脑补到大结局。",
      M: "一半信任，一半试探，感情里常在心里拉锯。",
      H: "更愿意相信关系本身，不会被一点风吹草动吓散。"
    },
    "E2": { name: "情感投入度", model: "情感模型",
      L: "感情投入偏克制，心门不是没开，是门禁太严。",
      M: "会投入，但会给自己留后手，不至于全盘梭哈。",
      H: "一旦认定就容易认真，情绪和精力都给得很足。"
    },
    "E3": { name: "边界与依赖", model: "情感模型",
      L: "容易黏人也容易被黏，关系里的温度感很重要。",
      M: "亲密和独立都要一点，属于可调节型依赖。",
      H: "空间感很重要，再爱也得留一块属于自己的地。"
    },
    "A1": { name: "世界观倾向", model: "态度模型",
      L: "看世界自带防御滤镜，先怀疑，再靠近。",
      M: "既不天真也不彻底阴谋论，观望是你的本能。",
      H: "更愿意相信人性和善意，遇事不急着把世界判死刑。"
    },
    "A2": { name: "规则与灵活度", model: "态度模型",
      L: "规则能绕就绕，舒服和自由往往排在前面。",
      M: "该守的时候守，该变通的时候也不死磕。",
      H: "秩序感较强，能按流程来就不爱即兴炸场。"
    },
    "A3": { name: "人生意义感", model: "态度模型",
      L: "意义感偏低，容易觉得很多事都像在走过场。",
      M: "偶尔有目标，偶尔也想摆烂，人生观处于半开机。",
      H: "做事更有方向，知道自己大概要往哪边走。"
    },
    "Ac1": { name: "动机导向", model: "行动驱力模型",
      L: "做事先考虑别翻车，避险系统比野心更先启动。",
      M: "有时想赢，有时只想别麻烦，动机比较混合。",
      H: "更容易被成果、成长和推进感点燃。"
    },
    "Ac2": { name: "决策风格", model: "行动驱力模型",
      L: "做决定前容易多转几圈，脑内会议常常超时。",
      M: "会想，但不至于想死机，属于正常犹豫。",
      H: "拍板速度快，决定一下就不爱回头磨叽。"
    },
    "Ac3": { name: "执行模式", model: "行动驱力模型",
      L: "执行力和死线有深厚感情，越晚越像要觉醒。",
      M: "能做，但状态看时机，偶尔稳偶尔摆。",
      H: "推进欲比较强，事情不落地心里都像卡了根刺。"
    },
    "So1": { name: "社交主动性", model: "社交模型",
      L: "社交启动慢热，主动出击这事通常得攒半天气。",
      M: "有人来就接，没人来也不硬凑，社交弹性一般。",
      H: "更愿意主动打开场子，在人群里不太怕露头。"
    },
    "So2": { name: "人际边界感", model: "社交模型",
      L: "关系里更想亲近和融合，熟了就容易把人划进内圈。",
      M: "既想亲近又想留缝，边界感看对象调节。",
      H: "边界感偏强，靠太近会先本能性后退半步。"
    },
    "So3": { name: "表达与真实度", model: "社交模型",
      L: "表达更直接，心里有啥基本不爱绕。",
      M: "会看气氛说话，真实和体面通常各留一点。",
      H: "对不同场景的自我切换更熟练，真实感会分层发放。"
    }
  }
}
