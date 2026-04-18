# SBTI 测试页 Bug 修复说明

## 🐛 问题描述

### 用户报告的问题
1. **缓存问题**：重新进入小程序时，默认选择了几道题（加载了之前的缓存答案）
2. **选中状态不显示**：点击答案后有震动（说明点击事件触发），但不会显示勾选状态

## ✅ 修复方案

### 问题 1：缓存问题

**原因分析：**
- 之前的代码在 `test.js` 的 `onLoad` 函数中无条件加载缓存的答案
- 导致每次重新进入测试页都会显示上次的答案

**修复方案：**

#### 1. 添加全局标志
在 `app.js` 中添加 `isContinuingTest` 标志：
```javascript
globalData: {
  questions: [],
  answers: {},
  currentQuestionIndex: 0,
  result: null,
  isContinuingTest: false  // 新增
}
```

#### 2. 首页智能判断
在 `pages/index/index.js` 的 `startTest` 函数中：
- 检查是否有未完成的测试（答题数 < 31）
- 如果有，弹窗询问用户是否继续
- 如果用户选择"继续"，设置 `isContinuingTest = true`
- 如果用户选择"重新开始"，清除缓存

```javascript
startTest: function () {
  const app = getApp()
  
  // 检查是否有未完成的测试
  const savedAnswers = wx.getStorageSync('answers')
  const hasUnfinishedTest = savedAnswers && Object.keys(savedAnswers).length > 0 && Object.keys(savedAnswers).length < 31
  
  if (hasUnfinishedTest) {
    // 有未完成的测试，询问用户
    wx.showModal({
      title: '发现未完成的测试',
      content: '是否继续上次的答题进度？',
      confirmText: '继续',
      cancelText: '重新开始',
      success: (res) => {
        if (res.confirm) {
          // 继续之前的测试
          app.globalData.isContinuingTest = true
          app.globalData.answers = savedAnswers
          wx.navigateTo({
            url: '/pages/test/test'
          })
        } else if (res.cancel) {
          // 重新开始
          wx.removeStorageSync('answers')
          app.globalData.answers = {}
          wx.navigateTo({
            url: '/pages/test/test'
          })
        }
      }
    })
  } else {
    // 没有未完成的测试，直接开始
    app.globalData.answers = {}
    wx.navigateTo({
      url: '/pages/test/test'
    })
  }
}
```

#### 3. 测试页根据标志加载数据
在 `pages/test/test.js` 的 `onLoad` 函数中：
```javascript
onLoad: function () {
  const app = getApp()
  
  // 如果是继续之前的测试，加载缓存
  if (app.globalData.isContinuingTest) {
    const savedAnswers = wx.getStorageSync('answers')
    if (savedAnswers && Object.keys(savedAnswers).length > 0) {
      this.setData({
        answers: savedAnswers
      })
      this.checkCompletion()
    }
  } else {
    // 新测试，确保 answers 为空
    this.setData({
      answers: {}
    })
  }
}
```

---

### 问题 2：选中状态不显示

**原因分析：**
- WXML 中嵌套循环使用了 `optIndex` 作为内层循环索引
- 在微信小程序中，嵌套循环的变量作用域可能有问题
- 使用 `==` 而不是 `===` 进行比较

**修复方案：**

#### 1. 修改循环索引名称
在 `pages/test/test.wxml` 中，将内层循环索引改为 `index2`：

```xml
<view 
  class="option-item {{answers[index] == index2 ? 'selected' : ''}}" 
  wx:for="{{item.options}}" 
  wx:key="index"
  wx:for-item="option"
  wx:for-index="index2"  <!-- 改为 index2 -->
  bindtap="selectOption"
  data-questionIndex="{{index}}"
  data-optionIndex="{{index2}}"  <!-- 改为 index2 -->
>
  <view class="option-radio">
    <view class="radio-dot" wx:if="{{answers[index] == index2}}"></view>  <!-- 改为 index2 -->
  </view>
  <text class="option-text">{{option.text}}</text>
</view>
```

#### 2. 使用正确的比较运算符
- ❌ 错误：`===`（全等运算符，WXML 不支持）
- ✅ 正确：`==`（相等运算符）

#### 3. 使用驼峰命名的 dataset
在 WXML 中：
```xml
data-questionIndex="{{index}}"
data-optionIndex="{{index2}}"
```

在 JS 中：
```javascript
const questionIndex = e.currentTarget.dataset.questionIndex
const optionIndex = e.currentTarget.dataset.optionIndex
```

---

## 📂 修改文件清单

### 核心修复文件
1. ✅ `app.js` - 添加 `isContinuingTest` 标志
2. ✅ `pages/index/index.js` - 智能判断是否继续未完成的测试
3. ✅ `pages/test/test.js` - 根据标志加载/清空缓存
4. ✅ `pages/test/test.wxml` - 修复循环索引和比较运算符

### 辅助文件
- ✅ `verify.js` - 验证脚本（已更新）
- ✅ `CHANGELOG.md` - 更新日志

---

##  测试流程

### 场景 1：首次开始测试
1. 打开小程序
2. 点击"开始测试"
3. ✅ 所有题目应该是未选择状态

### 场景 2：中途退出，再次进入
1. 打开小程序，点击"开始测试"
2. 选择几道题（不要选完 31 题）
3. 返回首页
4. 再次点击"开始测试"
5. ✅ 应该弹出对话框："发现未完成的测试，是否继续上次的答题进度？"
6. 选择"继续" → 显示之前选择的答案
7. 选择"重新开始" → 清空所有答案

### 场景 3：完成测试后重新进入
1. 完成所有 31 题
2. 提交并查看结果
3. 返回首页
4. 点击"开始测试"
5. ✅ 所有题目应该是未选择状态（不会加载缓存）

### 场景 4：选择答案
1. 在测试页选择任意题目的答案
2. ✅ 应该看到答案被勾选（绿色背景 + 实心圆点）
3. ✅ 应该有轻微震动反馈
4. 修改答案
5. ✅ 应该看到新答案被选中，旧答案取消选中

---

## 🔍 调试技巧

如果还有问题，可以：

### 1. 清除缓存
在微信开发者工具中：
- 工具 → 清除缓存 → 清除全部缓存

### 2. 查看控制台日志
打开微信开发者工具的调试器，查看 Console 面板

### 3. 检查数据绑定
在 `selectOption` 函数中添加日志：
```javascript
console.log('选择答案:', {
  questionIndex,
  optionIndex,
  currentAnswers: this.data.answers
})
```

### 4. 检查 WXML 渲染
在微信开发者工具的 WXML 面板中：
- 查看 `answers` 数据是否正确
- 查看 `selected` 类是否正确应用

---

## 📝 技术要点总结

### 微信小程序数据绑定注意事项

1. **比较运算符**
   - WXML 中使用 `==` 而不是 `===`

2. **嵌套循环变量**
   - 内层循环使用不同的索引名（如 `index2`）
   - 避免变量名冲突

3. **Dataset 命名**
   - 使用驼峰命名：`data-questionIndex`
   - JS 中使用：`dataset.questionIndex`

4. **缓存管理**
   - 使用全局标志控制是否加载缓存
   - 在合适的时机清除缓存

5. **数据更新**
   - 使用 `Object.assign({}, this.data.answers)` 创建新对象
   - 使用 `this.setData()` 更新数据触发视图更新

---

**修复日期**: 2026-04-10  
**版本**: v1.3.1  
**状态**: ✅ 已修复
