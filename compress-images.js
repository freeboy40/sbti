/**
 * 图片压缩脚本
 * 使用 Node.js 的 sharp 库压缩图片
 */

const fs = require('fs')
const path = require('path')

// 检查是否安装了 sharp
let sharp
try {
  sharp = require('sharp')
  console.log('✓ sharp 库已加载\n')
} catch (error) {
  console.error('❌ 未安装 sharp 库')
  console.error('请运行：npm install sharp')
  console.error('\n或者使用在线工具手动压缩图片：')
  console.error('1. https://tinypng.com/')
  console.error('2. https://compressor.io/')
  console.error('3. 使用微信开发者工具的图片压缩功能')
  process.exit(1)
}

const imageDir = path.join(__dirname, 'image')
const outputDir = path.join(__dirname, 'image-compressed')

// 创建输出目录
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir)
  console.log('✓ 创建输出目录:', outputDir, '\n')
}

// 获取所有图片文件
const imageFiles = fs.readdirSync(imageDir)
  .filter(file => /\.(png|jpg|jpeg)$/i.test(file))

console.log(`找到 ${imageFiles.length} 张图片\n`)

// 压缩统计
let totalOriginal = 0
let totalCompressed = 0
const compressionResults = []

// 压缩每张图片
async function compressImages() {
  for (const file of imageFiles) {
    const inputPath = path.join(imageDir, file)
    const outputPath = path.join(outputDir, file)
    
    const stats = fs.statSync(inputPath)
    const originalSize = stats.size
    totalOriginal += originalSize
    
    try {
      // 压缩图片 - 更高压缩率
      await sharp(inputPath)
        .resize(400, 400, { // 调整大小为 400x400
          fit: 'inside',
          withoutEnlargement: true
        })
        .png({ quality: 60, compressionLevel: 9 }) // 更低的 quality
        .toFile(outputPath)
      
      const compressedStats = fs.statSync(outputPath)
      const compressedSize = compressedStats.size
      totalCompressed += compressedSize
      
      const compressionRatio = ((1 - compressedSize / originalSize) * 100).toFixed(2)
      
      compressionResults.push({
        name: file,
        original: originalSize,
        compressed: compressedSize,
        ratio: compressionRatio
      })
      
      console.log(`✓ ${file}`)
      console.log(`  原始：${(originalSize / 1024).toFixed(2)} KB`)
      console.log(`  压缩：${(compressedSize / 1024).toFixed(2)} KB`)
      console.log(`  压缩率：${compressionRatio}%\n`)
      
    } catch (error) {
      console.error(`❌ 压缩 ${file} 失败:`, error.message)
    }
  }
  
  // 输出统计
  console.log('========== 压缩统计 ==========')
  console.log(`图片数量：${imageFiles.length}`)
  console.log(`原始总大小：${(totalOriginal / 1024).toFixed(2)} KB (${(totalOriginal / 1024 / 1024).toFixed(2)} MB)`)
  console.log(`压缩后大小：${(totalCompressed / 1024).toFixed(2)} KB (${(totalCompressed / 1024 / 1024).toFixed(2)} MB)`)
  console.log(`总压缩率：${((1 - totalCompressed / totalOriginal) * 100).toFixed(2)}%`)
  console.log(`节省空间：${((totalOriginal - totalCompressed) / 1024).toFixed(2)} KB`)
  console.log('\n压缩后的图片保存在：', outputDir)
  console.log('\n下一步：')
  console.log('1. 检查压缩后的图片质量')
  console.log('2. 将压缩后的图片复制到 image 目录覆盖原文件')
  console.log('3. 删除 image-compressed 目录')
  console.log('4. 重新上传小程序')
}

compressImages()
