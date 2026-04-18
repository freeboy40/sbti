# SBTI 小程序优化日志 - 15 维度系统升级

## 优化概述

本次优化基于 `sbti-skill-main` 项目，将原有的 4 维度 MBTI 系统全面升级为 15 维度 SBTI 系统，包含 27 种人格类型（含 1 种隐藏人格）。

## 主要变更

### 1. 题目系统升级 ✨

**变更内容：**
- 题目数量：31 题 → 32 题
- 题目结构：4 维度评分 → 15 维度评分
- 新增特殊题目：2 道（饮酒门槛题）

**题目分布：**
```
自我模型 (S):  S1, S2, S3  - 各 2 题，共 6 题
情感模型 (E):  E1, E2, E3  - 各 2 题，共 6 题
态度模型 (A):  A1, A2, A3  - 各 2 题，共 6 题
行动驱力模型 (Ac): Ac1, Ac2, Ac3 - 各 2 题，共 6 题
社交模型 (So): So1, So2, So3 - 各 2 题，共 6 题
特殊题目：2 题（饮酒门槛）
```

**文件变更：**
- [`data/questions.js`](file:///d:/work/trae/sbti/miniprogram/data/questions.js) - 完全重写

### 2. 人格类型库扩展 🎭

**变更内容：**
- 人格数量：17 种 → 27 种
- 新增隐藏人格：DRUNK（酒鬼）
- 每个人格增加图片路径

**新增人格类型：**
- BOSS 领导者
- THAN-K 感恩者
- OH-NO 哦不人
- GOGO 行者
- SEXY 尤物
- LOVE-R 多情者
- MUM 妈妈
- FAKE 伪人
- OJBK 无所谓人
- MALO 吗喽
- JOKE-R 小丑
- WOC! 握草人
- THIN-K 思考者
- SHIT 愤世者
- ZZZZ 装死者
- POOR 贫困者
- MONK 僧人
- IMSB 傻者
- SOLO 孤儿
- FUCK 草者
- DEAD 死者
- IMFW 废物
- HHHH 傻乐者
- DRUNK 酒鬼（隐藏）

**文件变更：**
- [`data/personality.js`](file:///d:/work/trae/sbti/miniprogram/data/personality.js) - 完全重写

### 3. 算法重构 🔧

**核心算法变更：**

**旧算法：**
```javascript
// 4 维度评分系统
scores: { E, I, S, N, T, F, J, P }
type = 'ESTJ' / 'INFP' etc.
```

**新算法：**
```javascript
// 15 维度评分系统
dimensionScores: { S1, S2, S3, E1, E2, E3, A1, A2, A3, Ac1, Ac2, Ac3, So1, So2, So3 }
pattern: 'HHH-HMH-MHH-HHH-MHM'  // H/M/L 模式
type = 'CTRL' / 'DRUNK' etc.
```

**关键函数：**
- `calculateDimensionScores()` - 计算 15 维度得分
- `scoreToLevel()` - 将得分转换为 H/M/L 等级
- `generatePattern()` - 生成 H/M/L 模式字符串
- `checkHiddenPersonality()` - 检查隐藏人格触发条件
- `calculateMatchScore()` - 计算与人格模式的匹配度
- `determinePersonalityType()` - 确定最终人格类型
- `generateDimensionDetails()` - 生成维度详情

**文件变更：**
- [`utils/algorithm.js`](file:///d:/work/trae/sbti/miniprogram/utils/algorithm.js) - 新建

### 4. 结果页面优化 🎨

**新增功能：**
- ✅ 人格图片展示
- ✅ 15 维度网格布局详解
- ✅ 隐藏人格徽章
- ✅ 维度等级标识 (H/M/L)

**UI 变更：**
- 人格图片区域：600rpx × 600rpx，居中显示
- 维度详解：2 列网格布局，共 15 个维度卡片
- 隐藏人格：紫色渐变徽章标识
- 维度卡片：包含代码、名称、等级、详细描述

**文件变更：**
- [`pages/result/result.wxml`](file:///d:/work/trae/sbti/miniprogram/pages/result/result.wxml) - 重构
- [`pages/result/result.wxss`](file:///d:/work/trae/sbti/miniprogram/pages/result/result.wxss) - 重构
- [`pages/result/result.js`](file:///d:/work/trae/sbti/miniprogram/pages/result/result.js) - 更新算法调用

### 5. 图片资源 🖼️

**新增图片：**
- 27 张人格图片（26 种标准人格 + 1 种隐藏人格）
- 图片格式：PNG (26 张) + JPG (1 张)
- 图片路径：`/image/{TYPE_CODE}.png`

**文件位置：**
```
miniprogram/image/
├── CTRL.png
├── ATM-er.png
├── DRUNK.png
└── ... (共 27 张)
```

## 技术细节

### H/M/L 等级划分

```javascript
H (High): 5-6 分  // 高度认同
M (Medium): 3-4 分 // 中等认同
L (Low): 2 分      // 低度认同
```

### 隐藏人格触发条件

**DRUNK 酒鬼人格：**
1. 特殊题 1（爱好题）选择"饮酒"
2. 特殊题 2（饮酒态度）选择"白酒灌保温杯"

两个条件同时满足时触发隐藏人格。

### 人格匹配算法

```javascript
// 用户模式与人格模式逐维度比较
matchScore = 匹配的维度数量 / 15
matchPercentage = matchScore * 100
```

## 测试验证

**验证脚本：** [`verify-algorithm.js`](file:///d:/work/trae/sbti/miniprogram/verify-algorithm.js)

**测试结果：**
```
✓ 题目数量验证通过
✓ 答案生成完成
✓ 维度得分计算完成
✓ 模式生成完成
✓ 隐藏人格检查完成
✓ 人格类型确定完成
✓ 完整结果生成完成
✓ 人格库验证完成
✓ 维度详情显示完成
```

## 文件清单

### 新增文件
- `utils/algorithm.js` - 核心算法
- `verify-algorithm.js` - 验证脚本

### 修改文件
- `data/questions.js` - 题目数据
- `data/personality.js` - 人格数据
- `pages/result/result.js` - 结果逻辑
- `pages/result/result.wxml` - 结果页面结构
- `pages/result/result.wxss` - 结果页面样式
- `pages/test/test.wxml` - 测试页标题（31→32 题）

### 新增资源
- `image/` 目录（27 张人格图片）

## 兼容性说明

**向后兼容：**
- 历史记录功能保持不变
- 测试流程保持不变
- 分享功能保持不变

**不兼容变更：**
- 旧的测试结果无法与新算法兼容
- 历史记录的维度格式已变更

## 使用说明

1. **开始测试**
   - 用户完成 32 道题目
   - 前 30 题为维度题
   - 最后 2 题为特殊题（饮酒门槛）

2. **结果生成**
   - 系统计算 15 个维度得分
   - 转换为 H/M/L 等级
   - 匹配最接近的人格类型
   - 生成完整报告

3. **隐藏人格**
   - 触发条件苛刻
   - 匹配度显示 100%
   - 带有特殊徽章标识

## 性能优化

- 图片懒加载：`lazy-load` 属性
- 网格布局：CSS Grid 2 列布局
- 算法复杂度：O(n)，n=题目数量

## 未来计划

- [ ] 增加维度雷达图
- [ ] 支持人格对比功能
- [ ] 增加人格详细解读
- [ ] 支持测试结果分享海报生成

## 参考资料

- 原始 Skill 项目：`d:\work\trae\sbti\miniprogram\sbti-skill-main`
- 算法来源：`sbti.py`
- 题目来源：`sbti.py` QUESTION_BANK
- 人格库来源：`sbti.py` TYPE_LIBRARY

---

**优化完成时间：** 2026-04-11  
**优化版本：** v2.0  
**测试状态：** ✅ 通过验证
