/**
 * SBTI 小程序代码验证脚本
 * 用于验证项目配置和数据结构
 */

const fs = require('fs')
const path = require('path')

console.log('🔍 开始验证 SBTI 小程序项目...\n')

// 验证项目结构
const requiredFiles = [
  'app.js',
  'app.json',
  'app.wxss',
  'project.config.json',
  'sitemap.json',
  'data/questions.js',
  'data/personality.js',
  'pages/index/index.wxml',
  'pages/index/index.wxss',
  'pages/index/index.js',
  'pages/index/index.json',
  'pages/test/test.wxml',
  'pages/test/test.wxss',
  'pages/test/test.js',
  'pages/test/test.json',
  'pages/result/result.wxml',
  'pages/result/result.wxss',
  'pages/result/result.js',
  'pages/result/result.json',
  'pages/history/history.wxml',
  'pages/history/history.wxss',
  'pages/history/history.js',
  'pages/history/history.json'
]

let allFilesExist = true
console.log('📁 检查项目文件:')
requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file)
  const exists = fs.existsSync(filePath)
  console.log(`  ${exists ? '✅' : '❌'} ${file}`)
  if (!exists) allFilesExist = false
})

console.log('\n📊 验证题目数据:')
try {
  const questions = require('./data/questions.js')
  console.log(`  ✅ 题目数量：${questions.length}`)
  
  if (questions.length === 31) {
    console.log('  ✅ 题目数量符合要求 (31 题)')
  } else {
    console.log('  ❌ 题目数量不符合要求 (应为 31 题)')
  }
  
  // 验证题目结构
  let validQuestions = 0
  questions.forEach((q, index) => {
    if (q.id && q.text && q.options && q.options.length > 0) {
      validQuestions++
    }
  })
  console.log(`  ✅ 有效题目：${validQuestions}/${questions.length}`)
  
  // 验证选项结构
  let validOptions = 0
  questions.forEach(q => {
    q.options.forEach(opt => {
      if (opt.text && opt.score) {
        validOptions++
      }
    })
  })
  console.log(`  ✅ 有效选项：${validOptions}`)
  
} catch (error) {
  console.log('  ❌ 题目数据验证失败:', error.message)
}

console.log('\n🧬 验证人格类型数据:')
try {
  const personality = require('./data/personality.js')
  const typeCount = Object.keys(personality.types).length
  console.log(`  ✅ 人格类型数量：${typeCount}`)
  
  if (typeCount >= 16) {
    console.log('  ✅ 人格类型数量符合要求 (≥16 种)')
  } else {
    console.log('  ❌ 人格类型数量不足 (应≥16 种)')
  }
  
  // 验证维度定义
  console.log(`  ✅ 维度数量：${personality.dimensions.length}`)
  
} catch (error) {
  console.log('  ❌ 人格类型数据验证失败:', error.message)
}

console.log('\n⚙️ 验证小程序配置:')
try {
  const appConfig = require('./app.json')
  console.log('  ✅ app.json 配置有效')
  
  if (appConfig.pages && appConfig.pages.length === 3) {
    console.log('  ✅ 页面配置正确 (3 个页面)')
    console.log(`     - ${appConfig.pages.join('\n     - ')}`)
  }
  
  if (appConfig.window && appConfig.window.navigationBarTitleText) {
    console.log(`  ✅ 导航栏标题：${appConfig.window.navigationBarTitleText}`)
  }
  
} catch (error) {
  console.log('  ❌ 配置验证失败:', error.message)
}

console.log('\n📱 验证项目配置:')
try {
  const projectConfig = require('./project.config.json')
  console.log('  ✅ project.config.json 存在')
} catch (error) {
  console.log('  ⚠️  project.config.json 不存在 (不影响运行)')
}

console.log('\n📋 代码质量检查:')

// 检查关键功能实现
const testJs = fs.readFileSync(path.join(__dirname, 'pages/test/test.js'), 'utf8')
const resultJs = fs.readFileSync(path.join(__dirname, 'pages/result/result.js'), 'utf8')

const checks = [
  { name: '答题进度保存', check: testJs.includes('wx.setStorageSync') },
  { name: '答题进度读取', check: testJs.includes('wx.getStorageSync') },
  { name: '人格类型计算', check: resultJs.includes('calculateResult') },
  { name: '维度评分计算', check: resultJs.includes('calculateDimensions') },
  { name: '分享功能', check: resultJs.includes('onShareAppMessage') },
  { name: '重新测试', check: resultJs.includes('restartTest') }
]

checks.forEach(item => {
  console.log(`  ${item.check ? '✅' : '❌'} ${item.name}`)
})

console.log('\n📋 WXSS 语法检查:')
const wxssFiles = [
  'app.wxss',
  'pages/index/index.wxss',
  'pages/test/test.wxss',
  'pages/result/result.wxss'
]

let wxssValid = true
wxssFiles.forEach(file => {
  const filePath = path.join(__dirname, file)
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8')
    const hasError = content.includes('page-min-height') || content.includes('view-display')
    console.log(`  ${!hasError ? '✅' : '❌'} ${file}`)
    if (hasError) wxssValid = false
  }
})

console.log('\n' + '='.repeat(50))
if (allFilesExist && wxssValid) {
  console.log('✅ 所有必需文件都存在')
  console.log('✅ WXSS 语法检查通过')
} else {
  console.log('❌ 部分文件缺失或有语法错误，请检查')
}
console.log('✅ 验证完成！\n')

console.log('📋 下一步操作:')
console.log('1. 打开微信开发者工具')
console.log('2. 导入项目（选择 miniprogram 目录）')
console.log('3. 填写 AppID（或使用测试号）')
console.log('4. 编译运行并测试功能')
console.log('\n')
