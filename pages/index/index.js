Page({
  onLoad: function () {
    console.log('首页加载')
  },

  /**
   * 页面转发配置 - 转发给好友
   */
  onShareAppMessage: function () {
    return {
      title: 'SBTI 人格测试 - 探索真实自我，发现你的人格魅力',
      path: '/pages/index/index',
      imageUrl: '/image/share-card.png' // 自定义分享图片，如果没有会使用默认
    }
  },

  /**
   * 分享到朋友圈配置
   */
  onShareTimeline: function () {
    return {
      title: 'SBTI 人格测试 - 探索真实自我',
      query: 'from=share_timeline',
      imageUrl: '/image/share-card.png'
    }
  },

  startTest: function () {
    const app = getApp()
    
    // 检查是否有未完成的测试
    const savedAnswers = wx.getStorageSync('answers')
    const hasUnfinishedTest = savedAnswers && Object.keys(savedAnswers).length > 0 && Object.keys(savedAnswers).length < 32
    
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
  },

  viewHistory: function () {
    wx.navigateTo({
      url: '/pages/history/history'
    })
  }
})
