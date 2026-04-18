App({
  onLaunch: function () {
    console.log('===== [App] SBTI 小程序启动 =====')
  },
  
  globalData: {
    questions: [],
    answers: {},
    currentQuestionIndex: 0,
    result: null,
    isContinuingTest: false
  },
  
  saveHistory: function (result) {
    console.log('===== [App] 保存历史记录 =====')
    console.log('[App] 接收到的结果数据:', result)
    
    const history = this.getHistory()
    console.log('[App] 当前历史记录:', history)
    console.log('[App] 当前历史数量:', history.length)
    
    // 添加新的历史记录（添加到最前面）
    history.unshift(result)
    console.log('[App] 添加后历史数量:', history.length)
    
    // 只保留最近 5 条
    if (history.length > 5) {
      const removed = history.splice(5)
      console.log('[App] 移除的记录:', removed)
      console.log('[App] 保留后历史数量:', history.length)
    }
    
    // 保存到本地存储
    try {
      wx.setStorageSync('testHistory', history)
      console.log('[App] 保存到本地存储成功')
      console.log('[App] 保存的数据:', JSON.stringify(history, null, 2))
    } catch (error) {
      console.error('[App] 保存失败:', error)
    }
    
    console.log('[App] 历史记录保存完成\n')
  },
  
  getHistory: function () {
    console.log('===== [App] 获取历史记录 =====')
    try {
      const history = wx.getStorageSync('testHistory') || []
      console.log('[App] 从本地存储获取:', history)
      console.log('[App] 历史记录数量:', history.length)
      
      // 验证每条记录的结构
      if (history.length > 0) {
        history.forEach((item, index) => {
          console.log(`[App] 记录 ${index + 1}:`, {
            type: item.type,
            name: item.name,
            hasImage: !!item.image,
            hasDimensions: !!item.dimensions,
            dimensionsCount: item.dimensions ? item.dimensions.length : 0,
            isHidden: item.isHidden,
            date: item.date
          })
        })
      }
      
      return history
    } catch (error) {
      console.error('[App] 获取历史失败:', error)
      return []
    }
  },
  
  clearHistory: function () {
    console.log('===== [App] 清空历史记录 =====')
    try {
      wx.removeStorageSync('testHistory')
      console.log('[App] 本地存储已清空')
    } catch (error) {
      console.error('[App] 清空失败:', error)
    }
  }
})
