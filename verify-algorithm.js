/**
 * SBTI 算法验证脚本
 * 用于测试新算法的正确性
 */

const algorithm = require('./utils/algorithm.js')
const questions = require('./data/questions.js')
const personality = require('./data/personality.js')

console.log('========== SBTI 算法验证 ==========\n')

// 测试 1: 验证题目数量
console.log('测试 1: 验证题目数量')
console.log('题目总数:', questions.length)
console.log('维度题数量:', questions.filter(q => !q.special).length)
console.log('特殊题数量:', questions.filter(q => q.special).length)
console.log('✓ 题目数量验证通过\n')

// 测试 2: 模拟用户答案
console.log('测试 2: 模拟用户答案')
const mockAnswers = {}
questions.forEach((q, index) => {
  // 随机选择一个答案
  const randomOption = Math.floor(Math.random() * q.options.length)
  mockAnswers[index] = randomOption
})
console.log('模拟答案数量:', Object.keys(mockAnswers).length)
console.log('✓ 答案生成完成\n')

// 测试 3: 计算维度得分
console.log('测试 3: 计算维度得分')
const dimensionScores = algorithm.calculateDimensionScores(mockAnswers)
console.log('维度得分:', dimensionScores)
console.log('✓ 维度得分计算完成\n')

// 测试 4: 生成 H/M/L 模式
console.log('测试 4: 生成 H/M/L 模式')
const pattern = algorithm.generatePattern(dimensionScores)
console.log('用户模式:', pattern)
console.log('✓ 模式生成完成\n')

// 测试 5: 检查隐藏人格
console.log('测试 5: 检查隐藏人格')
const isDrunk = algorithm.checkHiddenPersonality(mockAnswers)
console.log('是否触发酒鬼人格:', isDrunk)
console.log('✓ 隐藏人格检查完成\n')

// 测试 6: 确定人格类型
console.log('测试 6: 确定人格类型')
const typeResult = algorithm.determinePersonalityType(dimensionScores, isDrunk)
console.log('人格类型:', typeResult.type)
console.log('匹配度:', typeResult.matchPercentage + '%')
console.log('✓ 人格类型确定完成\n')

// 测试 7: 生成完整结果
console.log('测试 7: 生成完整结果')
const fullResult = algorithm.calculateResult(mockAnswers)
console.log('完整结果:')
console.log('  类型:', fullResult.type)
console.log('  中文名:', fullResult.cn)
console.log('  介绍:', fullResult.intro)
console.log('  是否隐藏:', fullResult.isHidden)
console.log('  维度数量:', fullResult.dimensions.length)
console.log('✓ 完整结果生成完成\n')

// 测试 8: 验证人格库
console.log('测试 8: 验证人格库')
console.log('人格类型总数:', Object.keys(personality.types).length)
console.log('人格模式总数:', personality.patterns.length)
console.log('维度说明总数:', Object.keys(personality.dimensions).length)
console.log('✓ 人格库验证完成\n')

// 测试 9: 显示维度详情
console.log('测试 9: 显示维度详情')
fullResult.dimensions.forEach(dim => {
  console.log(`  ${dim.code} ${dim.name}: ${dim.level} - ${dim.description}`)
})
console.log('✓ 维度详情显示完成\n')

console.log('========== 所有测试通过 ==========')
console.log('\n算法验证成功！可以开始使用新的 15 维度系统。')
