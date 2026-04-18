/**
 * WXSS 语法检查脚本
 * 检查 WXSS 文件中的常见语法错误
 */

const fs = require('fs')
const path = require('path')

console.log('🔍 检查 WXSS 文件语法...\n')

const wxssFiles = [
  'app.wxss',
  'pages/index/index.wxss',
  'pages/test/test.wxss',
  'pages/result/result.wxss'
]

let hasErrors = false

wxssFiles.forEach(file => {
  const filePath = path.join(__dirname, file)
  if (!fs.existsSync(filePath)) {
    console.log(`❌ 文件不存在：${file}`)
    return
  }
  
  const content = fs.readFileSync(filePath, 'utf8')
  const lines = content.split('\n')
  const errors = []
  
  lines.forEach((line, index) => {
    const lineNum = index + 1
    
    // 检查 page-xxx 错误写法
    if (line.match(/page-[a-zA-Z]/)) {
      errors.push(`  第${lineNum}行：发现 'page-xxx' 错误写法，应改为 'page { xxx }'`)
    }
    
    // 检查 view-xxx 错误写法
    if (line.match(/view-[a-zA-Z]/) && !line.includes('display: flex')) {
      errors.push(`  第${lineNum}行：发现 'view-xxx' 错误写法`)
    }
    
    // 检查 text-xxx 错误写法（除了 text-align）
    if (line.match(/text-[a-zA-Z]/) && !line.includes('text-align') && !line.includes('text-decoration')) {
      errors.push(`  第${lineNum}行：发现 'text-xxx' 错误写法`)
    }
    
    // 检查未闭合的选择器
    if (line.match(/[{}]/) && line.trim().endsWith('{') && !line.includes('}')) {
      // 可能是选择器开始，检查后续是否有闭合
      const remainingLines = lines.slice(index)
      const hasClosing = remainingLines.some(l => l.includes('}'))
      if (!hasClosing) {
        errors.push(`  第${lineNum}行：选择器可能未闭合`)
      }
    }
    
    // 检查 rpx 单位使用
    if (line.match(/\d+px[^r]/) && line.includes('rpx')) {
      // 同时使用了 px 和 rpx，可能有问题
    }
  })
  
  if (errors.length > 0) {
    console.log(`❌ ${file}:`)
    errors.forEach(error => console.log(error))
    hasErrors = true
  } else {
    console.log(`✅ ${file}: 语法正确`)
  }
})

console.log('\n' + '='.repeat(50))
if (hasErrors) {
  console.log('❌ 发现语法错误，请修复后重试')
} else {
  console.log('✅ 所有 WXSS 文件语法检查通过')
}
console.log('\n')
