# 调试指南 - 答案选择问题

## 🔧 最新修复

### 核心问题
微信小程序的嵌套 `wx:for` 循环中，内层循环无法直接访问外层循环的变量 `index`。

### 修复方案
使用明确的索引名称来区分外层和内层循环：

**外层循环（题目）：**
- `wx:for-index="qIndex"` - 题目索引
- 使用 `qIndex` 访问题目序号

**内层循环（选项）：**
- `wx:for-index="oIndex"` - 选项索引  
- 使用 `oIndex` 访问选项序号

**修改后的代码：**
```xml
<view class="question-block" wx:for="{{questions}}" wx:key="index" wx:for-index="qIndex">
  <text class="question-number">第{{qIndex + 1}}题</text>
  
  <view class="options-list">
    <view 
      class="option-item {{answers[qIndex] == oIndex ? 'selected' : ''}}" 
      wx:for="{{item.options}}" 
      wx:for-index="oIndex"
      bindtap="selectOption"
      data-questionIndex="{{qIndex}}"
      data-optionIndex="{{oIndex}}"
    >
      <view class="radio-dot" wx:if="{{answers[qIndex] == oIndex}}"></view>
    </view>
  </view>
</view>
```

---

## 🐛 调试步骤

### 步骤 1：清除缓存
在微信开发者工具中：
1. 点击菜单栏 "工具"
2. 选择 "清除缓存"
3. 点击 "清除全部缓存"

### 步骤 2：打开调试控制台
1. 点击微信开发者工具右上角的 "调试器" 标签
2. 选择 "Console" 面板

### 步骤 3：开始测试
1. 点击首页的 "开始测试" 按钮
2. 尝试选择第一题的任意答案

### 步骤 4：查看控制台输出

**正常情况下，你应该看到类似这样的日志：**

```
点击事件触发：{
  questionIndex: 0,
  optionIndex: 0,
  type: "number",
  answersBefore: {}
}

新答案对象：{0: 0}
设置第 0 题答案为：0

setData 完成后的 answers: {0: 0}
第 0 题的答案值：0
```

**第二题：**
```
点击事件触发：{
  questionIndex: 1,
  optionIndex: 1,
  type: "number",
  answersBefore: {0: 0}
}

新答案对象：{0: 0, 1: 1}
设置第 1 题答案为：1

setData 完成后的 answers: {0: 0, 1: 1}
第 1 题的答案值：1
```

---

## ❌ 可能的问题及解决方案

### 问题 1：点击后没有任何日志输出

**原因：** 点击事件没有绑定成功

**解决方案：**
1. 检查 WXML 中 `bindtap="selectOption"` 是否正确
2. 检查 `data-questionIndex` 和 `data-optionIndex` 属性是否存在
3. 重新编译项目

### 问题 2：日志显示 `questionIndex: undefined`

**原因：** dataset 属性名称不正确

**解决方案：**
检查 WXML 中的属性名：
```xml
<!-- ✅ 正确：驼峰命名 -->
data-questionIndex="{{qIndex}}"
data-optionIndex="{{oIndex}}"

<!-- ❌ 错误：连字符命名 -->
data-question-index="{{qIndex}}"
data-option-index="{{oIndex}}"
```

### 问题 3：日志显示 `type: "string"`

**原因：** dataset 返回的是字符串而不是数字

**解决方案：**
在 JS 中转换类型：
```javascript
selectOption: function (e) {
  const questionIndex = parseInt(e.currentTarget.dataset.questionIndex)
  const optionIndex = parseInt(e.currentTarget.dataset.optionIndex)
  
  // 后续代码...
}
```

### 问题 4：日志正常但视图不更新

**原因：** WXML 中的条件判断有问题

**解决方案：**
1. 检查 WXML 中使用的是 `==` 而不是 `===`
2. 检查 `answers[qIndex]` 和 `oIndex` 的值是否匹配
3. 在调试器的 WXML 面板中查看 `answers` 数据

**在 WXML 面板中：**
- 展开 `.questions-container`
- 展开第一个 `.question-block`
- 查看 `answers` 的值
- 选择某个选项后，查看 `selected` 类是否被应用

---

## 🎯 验证成功的标准

### 视觉反馈
1. ✅ 点击选项后，该选项背景变为浅绿色（#edf6ef）
2. ✅ 选项边框变为深绿色（#4d6a53）
3. ✅ 单选按钮中心出现白色圆点
4. ✅ 有轻微震动反馈

### 数据反馈
1. ✅ 控制台输出点击日志
2. ✅ `questionIndex` 和 `optionIndex` 都是数字
3. ✅ `answers` 对象正确更新
4. ✅ 提交按钮在完成后激活

### 功能反馈
1. ✅ 可以修改已选答案
2. ✅ 完成 31 题后提交按钮变亮
3. ✅ 点击提交按钮可以跳转到结果页

---

## 🔍 高级调试技巧

### 1. 实时查看数据
在微信开发者工具的调试器中：
1. 选择 "WXML" 面板
2. 找到 `.questions-container`
3. 在右侧 "Data" 标签中查看 `answers` 的值
4. 点击选项，观察数据变化

### 2. 使用断点调试
在 `selectOption` 函数中设置断点：
```javascript
selectOption: function (e) {
  debugger;  // ← 添加这行
  
  const questionIndex = e.currentTarget.dataset.questionIndex
  // ...
}
```

### 3. 检查样式
在调试器的 "Styles" 面板中：
1. 选择任意 `.option-item` 元素
2. 查看应用的 CSS 样式
3. 检查 `.selected` 类是否正确应用

---

## 📞 如果问题依旧存在

请提供以下信息：

1. **控制台日志**
   - 点击选项时的完整日志
   - 包括所有 `console.log` 输出

2. **WXML 数据**
   - 在调试器中截图 `answers` 的值
   - 截图某个选项的完整 HTML 结构

3. **问题描述**
   - 点击后是否有震动？
   - 控制台是否有日志输出？
   - 日志中的值是什么？

4. **环境信息**
   - 微信开发者工具版本
   - 基础库版本

---

**更新日期**: 2026-04-10  
**版本**: v1.3.2  
**状态**: 🔧 调试中
