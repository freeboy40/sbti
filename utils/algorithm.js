/**
 * SBTI 人格测试算法 - 15 维度版本
 * 基于 B 站@蛆肉儿串儿 的 SBTI 测试算法
 */

const personality = require('../data/personality.js')
const questions = require('../data/questions.js')

/**
 * 计算 15 个维度的得分
 * @param {Object} answers - 用户答案 {questionIndex: optionIndex}
 * @returns {Object} dimensionScores - 15 个维度的得分 {S1: 6, S2: 5, ...}
 */
function calculateDimensionScores(answers) {
  // 初始化 15 个维度得分
  const dimensionScores = {
    S1: 0, S2: 0, S3: 0,
    E1: 0, E2: 0, E3: 0,
    A1: 0, A2: 0, A3: 0,
    Ac1: 0, Ac2: 0, Ac3: 0,
    So1: 0, So2: 0, So3: 0
  }

  // 遍历所有问题，累加维度得分
  questions.forEach((question, qIndex) => {
    // 跳过特殊题目
    if (question.special) return

    const answerIndex = answers[qIndex]
    if (answerIndex !== undefined && question.options[answerIndex]) {
      const dimension = question.dimension
      const value = question.options[answerIndex].value
      if (dimensionScores[dimension] !== undefined) {
        dimensionScores[dimension] += value
      }
    }
  })

  return dimensionScores
}

/**
 * 将维度得分转换为 H/M/L 等级
 * @param {number} score - 维度得分 (2-6 分)
 * @returns {string} level - H(高), M(中), L(低)
 */
function scoreToLevel(score) {
  if (score >= 5) return 'H'  // 高分：5-6 分
  if (score >= 3) return 'M'  // 中分：3-4 分
  return 'L'                   // 低分：2 分
}

/**
 * 生成 15 维度的 H/M/L 模式字符串
 * @param {Object} dimensionScores - 维度得分
 * @returns {string} pattern - 模式字符串 "HHH-HMH-MHH-HHH-MHM"
 */
function generatePattern(dimensionScores) {
  const dimensions = ['S1', 'S2', 'S3', 'E1', 'E2', 'E3', 'A1', 'A2', 'A3', 'Ac1', 'Ac2', 'Ac3', 'So1', 'So2', 'So3']
  const levels = dimensions.map(dim => scoreToLevel(dimensionScores[dim]))
  
  // 每 3 个维度用 - 分隔
  const chunks = []
  for (let i = 0; i < levels.length; i += 3) {
    chunks.push(levels.slice(i, i + 3).join(''))
  }
  
  return chunks.join('-')
}

/**
 * 检查是否触发隐藏人格（酒鬼）
 * @param {Object} answers - 用户答案
 * @returns {boolean} isDrunk - 是否触发酒鬼人格
 */
function checkHiddenPersonality(answers) {
  let drinkGatePassed = false
  let drinkTriggered = false

  questions.forEach((question, qIndex) => {
    if (question.special && question.kind === 'drink_gate') {
      const answerIndex = answers[qIndex]
      if (answerIndex !== undefined) {
        const selectedOption = question.options[answerIndex]
        if (selectedOption.value === 3) { // 选择了"饮酒"
          drinkGatePassed = true
        }
      }
    }

    if (question.special && question.kind === 'drink_trigger') {
      const answerIndex = answers[qIndex]
      if (answerIndex !== undefined) {
        const selectedOption = question.options[answerIndex]
        if (selectedOption.value === 2) { // 选择了"白酒灌保温杯"
          drinkTriggered = true
        }
      }
    }
  })

  return drinkGatePassed && drinkTriggered
}

/**
 * 计算与人格模式的匹配度
 * @param {string} userPattern - 用户的 H/M/L 模式
 * @param {string} typePattern - 人格类型的 H/M/L 模式
 * @returns {number} matchScore - 匹配分数 (0-15)
 */
function calculateMatchScore(userPattern, typePattern) {
  // 移除分隔符，逐个比较
  const userLevels = userPattern.replace(/-/g, '').split('')
  const typeLevels = typePattern.replace(/-/g, '').split('')
  
  let matchCount = 0
  for (let i = 0; i < 15; i++) {
    if (userLevels[i] === typeLevels[i]) {
      matchCount++
    }
  }
  
  return matchCount
}

/**
 * 确定最终人格类型
 * @param {Object} dimensionScores - 维度得分
 * @param {boolean} isDrunk - 是否触发隐藏人格
 * @returns {Object} result - {type, matchPercentage}
 */
function determinePersonalityType(dimensionScores, isDrunk) {
  // 如果触发隐藏人格，直接返回 DRUNK
  if (isDrunk) {
    return {
      type: 'DRUNK',
      matchPercentage: 100
    }
  }

  // 生成用户的 H/M/L 模式
  const userPattern = generatePattern(dimensionScores)
  
  // 查找最匹配的人格类型
  let bestMatch = null
  let bestMatchScore = -1
  
  personality.patterns.forEach(pattern => {
    const matchScore = calculateMatchScore(userPattern, pattern.pattern)
    if (matchScore > bestMatchScore) {
      bestMatchScore = matchScore
      bestMatch = pattern.code
    }
  })
  
  // 计算匹配百分比
  const matchPercentage = Math.round((bestMatchScore / 15) * 100)
  
  return {
    type: bestMatch || 'CTRL',
    matchPercentage: matchPercentage
  }
}

/**
 * 生成维度详情
 * @param {Object} dimensionScores - 维度得分
 * @returns {Array} dimensions - 维度详情数组
 */
function generateDimensionDetails(dimensionScores) {
  const dimensions = []
  const dimensionOrder = ['S1', 'S2', 'S3', 'E1', 'E2', 'E3', 'A1', 'A2', 'A3', 'Ac1', 'Ac2', 'Ac3', 'So1', 'So2', 'So3']
  
  dimensionOrder.forEach(dimCode => {
    const score = dimensionScores[dimCode]
    const level = scoreToLevel(score)
    const dimInfo = personality.dimensions[dimCode]
    
    if (dimInfo) {
      dimensions.push({
        code: dimCode,
        name: dimInfo.name,
        model: dimInfo.model,
        level: level,
        score: score,
        description: dimInfo[level]
      })
    }
  })
  
  return dimensions
}

/**
 * 主函数：计算测试结果
 * @param {Object} answers - 用户答案
 * @returns {Object} result - 完整的测试结果
 */
function calculateResult(answers) {
  console.log('开始计算测试结果...')
  console.log('答案数量:', Object.keys(answers).length)
  
  // 1. 计算 15 维度得分
  const dimensionScores = calculateDimensionScores(answers)
  console.log('维度得分:', dimensionScores)
  
  // 2. 检查隐藏人格
  const isDrunk = checkHiddenPersonality(answers)
  console.log('是否触发酒鬼人格:', isDrunk)
  
  // 3. 确定人格类型
  const typeResult = determinePersonalityType(dimensionScores, isDrunk)
  console.log('人格类型结果:', typeResult)
  
  // 4. 获取人格详情
  const personalityInfo = personality.types[typeResult.type]
  if (!personalityInfo) {
    console.error('未找到人格类型信息:', typeResult.type)
  }
  
  // 5. 生成维度详情
  const dimensionDetails = generateDimensionDetails(dimensionScores)
  
  // 6. 组装完整结果
  const result = {
    type: typeResult.type,
    code: typeResult.type,
    cn: personalityInfo ? personalityInfo.cn : '未知',
    intro: personalityInfo ? personalityInfo.intro : '',
    desc: personalityInfo ? personalityInfo.desc : '',
    image: personalityInfo ? personalityInfo.image : '',
    matchPercentage: typeResult.matchPercentage,
    dimensions: dimensionDetails,
    dimensionScores: dimensionScores,
    isHidden: personalityInfo ? (personalityInfo.hidden || false) : false,
    timestamp: new Date().getTime()
  }
  
  console.log('最终结果:', result)
  return result
}

module.exports = {
  calculateResult,
  calculateDimensionScores,
  generatePattern,
  checkHiddenPersonality,
  determinePersonalityType,
  generateDimensionDetails,
  scoreToLevel
}
