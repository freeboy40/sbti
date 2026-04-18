const algorithm = require('../../utils/algorithm.js')
const app = getApp()

Page({
  data: {
    result: null,
    dimensions: [],
    matchPercentage: 0,
    showShare: false
  },

  onLoad: function () {
    this.calculateResult()
  },

  calculateResult: function () {
    console.log('开始计算结果...')
    console.log('当前 answers:', app.globalData.answers)
    
    const answers = app.globalData.answers
    
    if (!answers || Object.keys(answers).length === 0) {
      console.error('没有找到答案数据！')
      wx.showToast({
        title: '请先完成测试',
        icon: 'none'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
      return
    }
    
    try {
      // 使用新算法计算结果
      const result = algorithm.calculateResult(answers)
      
      console.log('计算结果:', result)
      
      this.setData({
        result: result,
        dimensions: result.dimensions,
        matchPercentage: result.matchPercentage
      }, () => {
        console.log('setData 完成，页面数据:', this.data)
      })
      
      // 保存历史记录
      const historyRecord = {
        type: result.type,
        name: result.cn,
        intro: result.intro,
        desc: result.desc,
        image: result.image,
        dimensions: result.dimensions,
        matchPercentage: result.matchPercentage,
        timestamp: result.timestamp,
        date: this.formatDate(new Date()),
        isHidden: result.isHidden
      }
      
      app.saveHistory(historyRecord)
      
      // 清理缓存
      wx.removeStorageSync('currentQuestionIndex')
      wx.removeStorageSync('answers')
      app.globalData.answers = {}
      app.globalData.currentQuestionIndex = 0
      
      console.log('结果页面加载完成')
    } catch (error) {
      console.error('计算结果时出错:', error)
      wx.showToast({
        title: '计算失败',
        icon: 'none'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }
  },

  formatDate: function (date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    
    return `${year}-${month}-${day} ${hours}:${minutes}`
  },

  /**
   * 转发给好友 - 动态生成分享内容
   */
  onShareAppMessage: function () {
    const { result, matchPercentage } = this.data
    return {
      title: `我的 SBTI 人格类型是${result.cn}(${result.type})，匹配度${matchPercentage}%，快来测测你的！`,
      path: '/pages/index/index?from=share&resultType=' + result.type,
      imageUrl: result.image || '' // 使用人格图片作为分享卡片
    }
  },

  /**
   * 分享到朋友圈 - 动态生成分享内容
   */
  onShareTimeline: function () {
    const { result, matchPercentage } = this.data
    return {
      title: `我的 SBTI 人格类型：${result.cn}(${result.type})`,
      query: 'from=timeline&resultType=' + result.type,
      imageUrl: result.image || ''
    }
  },

  shareResult: function () {
    this.setData({ showShare: true })
  },

  closeShare: function () {
    this.setData({ showShare: false })
  },

  restartTest: function () {
    wx.showModal({
      title: '提示',
      content: '确定要重新测试吗？',
      success: (res) => {
        if (res.confirm) {
          app.globalData.answers = {}
          app.globalData.currentQuestionIndex = 0
          wx.reLaunch({
            url: '/pages/index/index'
          })
        }
      }
    })
  },

  goHome: function () {
    wx.reLaunch({
      url: '/pages/index/index'
    })
  }
})
