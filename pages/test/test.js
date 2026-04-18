const questions = require('../../data/questions.js')

Page({
  data: {
    questions: questions,
    answers: {},
    canSubmit: false,
    showHint: false
  },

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
  },

  selectOption: function (e) {
    console.log('原始 event:', e)
    console.log('dataset:', e.currentTarget.dataset)
    
    const qIndex = e.currentTarget.dataset.q
    const oIndex = e.currentTarget.dataset.o
    
    console.log('从 dataset 获取的值:', {
      qIndex: qIndex,
      oIndex: oIndex,
      qType: typeof qIndex,
      oType: typeof oIndex
    })
    
    const questionIndex = parseInt(qIndex)
    const optionIndex = parseInt(oIndex)
    
    console.log('转换后的值:', {
      questionIndex: questionIndex,
      optionIndex: optionIndex,
      type: typeof questionIndex
    })
    
    if (isNaN(questionIndex) || isNaN(optionIndex)) {
      console.error('无效的索引值！')
      return
    }
    
    const app = getApp()
    
    const newAnswers = Object.assign({}, this.data.answers)
    newAnswers[questionIndex] = optionIndex
    
    console.log('新答案对象:', newAnswers)
    
    this.setData({
      answers: newAnswers
    }, () => {
      console.log('setData 完成后的 answers:', this.data.answers)
      console.log('第', questionIndex, '题的答案值:', this.data.answers[questionIndex])
    })
    
    app.globalData.answers = newAnswers
    wx.setStorageSync('answers', newAnswers)
    
    this.checkCompletion()
    
    wx.vibrateShort({
      type: 'light'
    })
  },

  checkCompletion: function () {
    const allAnswered = Object.keys(this.data.answers).length === questions.length
    this.setData({
      canSubmit: allAnswered
    })
  },

  submitAll: function () {
    if (!this.data.canSubmit) {
      this.setData({ showHint: true })
      setTimeout(() => {
        this.setData({ showHint: false })
      }, 2000)
      return
    }
    
    wx.showLoading({
      title: '计算结果中',
      mask: true
    })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.navigateTo({
        url: '/pages/result/result'
      })
    }, 1000)
  }
})
