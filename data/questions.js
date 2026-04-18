/**
 * SBTI 人格测试题目 - 15 维度版本
 * 共 32 题：30 道维度题 + 2 道特殊题（饮酒门槛）
 * 基于 B 站@蛆肉儿串儿 的 SBTI 测试改编
 */

module.exports = [
  // ========== S 自我模型 ==========
  {
    id: 'q1',
    dimension: 'S1',
    text: '我不够好，周围的人都比我优秀',
    options: [
      { text: '确实', value: 1 },
      { text: '有时', value: 2 },
      { text: '不是', value: 3 }
    ]
  },
  {
    id: 'q2',
    dimension: 'S1',
    text: '我不仅是屌丝，我还是 joker...（省略表述）',
    options: [
      { text: '我哭了。。', value: 1 },
      { text: '这是什么。。', value: 2 },
      { text: '这不是我！', value: 3 }
    ]
  },
  {
    id: 'q3',
    dimension: 'S2',
    text: '我很清楚真正的自己是什么样的',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },
  {
    id: 'q4',
    dimension: 'S2',
    text: '我内心有真正追求的东西',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },
  {
    id: 'q5',
    dimension: 'S3',
    text: '我一定要不断往上爬、变得更厉害',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },
  {
    id: 'q6',
    dimension: 'S3',
    text: '外人的评价对我来说无所吊谓。',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },

  // ========== E 情感模型 ==========
  {
    id: 'q7',
    dimension: 'E1',
    text: '对象超过 5 小时没回消息，说自己窜稀了，你会怎么想？',
    options: [
      { text: '拉稀不可能 5 小时，也许 ta 隐瞒了我。', value: 1 },
      { text: '在信任和怀疑之间摇摆。', value: 2 },
      { text: '也许今天 ta 真的不太舒服。', value: 3 }
    ]
  },
  {
    id: 'q8',
    dimension: 'E1',
    text: '我在感情里经常担心被对方抛弃',
    options: [
      { text: '是的', value: 1 },
      { text: '偶尔', value: 2 },
      { text: '不是', value: 3 }
    ]
  },
  {
    id: 'q9',
    dimension: 'E2',
    text: '我对天发誓，我对待每一份感情都是认真的！',
    options: [
      { text: '并没有', value: 1 },
      { text: '也许？', value: 2 },
      { text: '是的！（问心无愧骄傲脸）', value: 3 }
    ]
  },
  {
    id: 'q10',
    dimension: 'E2',
    text: '你的恋爱对象是一个完美的人，此时你会？',
    options: [
      { text: '就算 ta 再优秀我也不会陷入太深。', value: 1 },
      { text: '会介于 A 和 C 之间。', value: 2 },
      { text: '会非常珍惜 ta，也许会变成恋爱脑。', value: 3 }
    ]
  },
  {
    id: 'q11',
    dimension: 'E3',
    text: '恋爱后，对象非常黏人，你作何感想？',
    options: [
      { text: '那很爽了', value: 1 },
      { text: '都行无所谓', value: 2 },
      { text: '我更喜欢保留独立空间', value: 3 }
    ]
  },
  {
    id: 'q12',
    dimension: 'E3',
    text: '我在任何关系里都很重视个人空间',
    options: [
      { text: '我更喜欢依赖与被依赖', value: 1 },
      { text: '看情况', value: 2 },
      { text: '是的！（斩钉截铁地说道）', value: 3 }
    ]
  },

  // ========== A 态度模型 ==========
  {
    id: 'q13',
    dimension: 'A1',
    text: '大多数人是善良的',
    options: [
      { text: '其实邪恶的人心比世界上的痔疮更多。', value: 1 },
      { text: '也许吧。', value: 2 },
      { text: '是的，我愿相信好人更多。', value: 3 }
    ]
  },
  {
    id: 'q14',
    dimension: 'A1',
    text: '你走在街上，一位萌萌的小女孩递给你一根棒棒糖，此时你作何感想？',
    options: [
      { text: '呜呜她真好真可爱！', value: 3 },
      { text: '一脸懵逼，作挠头状', value: 2 },
      { text: '这也许是一种新型诈骗？', value: 1 }
    ]
  },
  {
    id: 'q15',
    dimension: 'A2',
    text: '快考试了，学校规定必须上晚自习，但今晚你约了女/男神一起玩游戏，你怎么办？',
    options: [
      { text: '翘了！反正就一次！', value: 1 },
      { text: '干脆请个假吧。', value: 2 },
      { text: '都快考试了还去啥。', value: 3 }
    ]
  },
  {
    id: 'q16',
    dimension: 'A2',
    text: '我喜欢打破常规，不喜欢被束缚',
    options: [
      { text: '认同', value: 1 },
      { text: '保持中立', value: 2 },
      { text: '不认同', value: 3 }
    ]
  },
  {
    id: 'q17',
    dimension: 'A3',
    text: '我做事通常有目标。',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },
  {
    id: 'q18',
    dimension: 'A3',
    text: '突然某一天，我意识到人生哪有什么他妈的狗屁意义...',
    options: [
      { text: '是这样的。', value: 1 },
      { text: '也许是，也许不是。', value: 2 },
      { text: '这简直是胡扯', value: 3 }
    ]
  },

  // ========== Ac 行动驱力模型 ==========
  {
    id: 'q19',
    dimension: 'Ac1',
    text: '我做事主要为了取得成果和进步，而不是避免麻烦和风险。',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },
  {
    id: 'q20',
    dimension: 'Ac1',
    text: '你因便秘坐在马桶上（已长达 30 分钟），拉不出很难受。此时你更像？',
    options: [
      { text: '再坐三十分钟看看。', value: 1 },
      { text: '用力拍打自己的屁股并说：死屁股，快拉啊！', value: 2 },
      { text: '使用开塞露。', value: 3 }
    ]
  },
  {
    id: 'q21',
    dimension: 'Ac2',
    text: '我做决定比较果断，不喜欢犹豫',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },
  {
    id: 'q22',
    dimension: 'Ac2',
    text: '此题没有题目，请盲选',
    options: [
      { text: '反复思考后感觉应该选 A？', value: 1 },
      { text: '啊，要不选 B？', value: 2 },
      { text: '不会就选 C？', value: 3 }
    ]
  },
  {
    id: 'q23',
    dimension: 'Ac3',
    text: '别人说你"执行力强"，你内心更接近哪句？',
    options: [
      { text: '我被逼到最后确实执行力超强。。。', value: 1 },
      { text: '啊，有时候吧。', value: 2 },
      { text: '是的，事情本来就该被推进', value: 3 }
    ]
  },
  {
    id: 'q24',
    dimension: 'Ac3',
    text: '我做事常常有计划，____',
    options: [
      { text: '然而计划不如变化快。', value: 1 },
      { text: '有时能完成，有时不能。', value: 2 },
      { text: '我讨厌被打破计划。', value: 3 }
    ]
  },

  // ========== So 社交模型 ==========
  {
    id: 'q25',
    dimension: 'So1',
    text: '你因玩游戏结识许多网友，并被邀请线下见面，你的想法是？',
    options: [
      { text: '网上口嗨下就算了，真见面还是有点忐忑。', value: 1 },
      { text: '见网友也挺好。', value: 2 },
      { text: '我会热情聊天，万一呢？', value: 3 }
    ]
  },
  {
    id: 'q26',
    dimension: 'So1',
    text: '朋友带了 ta 的朋友一起来玩，你最可能的状态是？',
    options: [
      { text: '对"朋友的朋友"天然有点距离感', value: 1 },
      { text: '看对方，能玩就玩。', value: 2 },
      { text: '朋友的朋友应该也算我的朋友！', value: 3 }
    ]
  },
  {
    id: 'q27',
    dimension: 'So2',
    text: '我和人相处主打一个电子围栏，靠太近会自动报警。',
    options: [
      { text: '认同', value: 3 },
      { text: '中立', value: 2 },
      { text: '不认同', value: 1 }
    ]
  },
  {
    id: 'q28',
    dimension: 'So2',
    text: '我渴望和我信任的人关系密切，熟得像失散多年的亲戚。',
    options: [
      { text: '认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '不认同', value: 3 }
    ]
  },
  {
    id: 'q29',
    dimension: 'So3',
    text: '有时候你明明对一件事有不同的、负面的看法，但最后没说出来。多数情况下原因是？',
    options: [
      { text: '这种情况较少。', value: 1 },
      { text: '可能碍于情面或者关系。', value: 2 },
      { text: '不想让别人知道自己是个阴暗的人。', value: 3 }
    ]
  },
  {
    id: 'q30',
    dimension: 'So3',
    text: '我在不同人面前会表现出不一样的自己',
    options: [
      { text: '不认同', value: 1 },
      { text: '中立', value: 2 },
      { text: '认同', value: 3 }
    ]
  },

  // ========== 特殊题目 ==========
  {
    id: 'drink_gate_q1',
    dimension: 'special',
    special: true,
    kind: 'drink_gate',
    text: '您平时有什么爱好？',
    options: [
      { text: '吃喝拉撒', value: 1 },
      { text: '艺术爱好', value: 2 },
      { text: '饮酒', value: 3 },
      { text: '健身', value: 4 }
    ]
  },
  {
    id: 'drink_gate_q2',
    dimension: 'special',
    special: true,
    kind: 'drink_trigger',
    text: '您对饮酒的态度是？',
    options: [
      { text: '小酌怡情，喝不了太多。', value: 1 },
      { text: '我习惯将白酒灌在保温杯，当白开水喝。', value: 2 }
    ]
  }
]
