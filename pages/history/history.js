const app = getApp()

Page({
  data: {
    history: []
  },

  onShow: function () {
    console.log('===== [历史页面] onShow =====')
    this.loadHistory()
  },

  loadHistory: function () {
    console.log('===== [历史页面] 开始加载历史记录 =====')
    try {
      const history = app.getHistory()
      console.log('[历史页面] 获取历史记录:', history)
      console.log('[历史页面] 历史记录数量:', history.length)
      
      // 调试每条历史记录的结构
      history.forEach((item, index) => {
        console.log(`[历史页面] 记录 ${index + 1}:`, {
          type: item.type,
          name: item.name,
          hasImage: !!item.image,
          hasDimensions: !!item.dimensions,
          dimensionsCount: item.dimensions ? item.dimensions.length : 0,
          isHidden: item.isHidden
        })
      })
      
      this.setData({
        history: history
      }, () => {
        console.log('[历史页面] setData 完成')
        console.log('[历史页面] 当前页面数据:', this.data)
      })
    } catch (error) {
      console.error('[历史页面] 加载历史记录失败:', error)
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      })
    }
  },

  viewDetail: function (e) {
    const index = e.currentTarget.dataset.index
    const item = this.data.history[index]
    
    console.log('===== [历史页面] 查看详情 =====')
    console.log('[历史页面] 点击索引:', index)
    console.log('[历史页面] 查看项目:', item)
    
    // 构建详情内容
    let content = `类型：${item.type} ${item.name}\n`
    content += `测试时间：${item.date}\n`
    
    if (!item.isHidden) {
      content += `匹配度：${item.matchPercentage}%\n`
    } else {
      content += `🎭 隐藏人格\n`
    }
    
    if (item.intro) {
      content += `\n${item.intro}\n`
    }
    
    if (item.dimensions && item.dimensions.length > 0) {
      content += `\n十五维度：\n`
      item.dimensions.forEach(dim => {
        content += `${dim.code} ${dim.name}: ${dim.level}\n`
      })
    }
    
    if (item.desc) {
      content += `\n人格解读：\n${item.desc}`
    }
    
    console.log('[历史页面] 显示详情内容:', content)
    
    wx.showModal({
      title: '测试结果详情',
      content: content,
      showCancel: false,
      confirmText: '知道了',
      success: (res) => {
        console.log('[历史页面] 详情弹窗关闭')
      }
    })
  },

  deleteItem: function (e) {
    const index = e.currentTarget.dataset.index
    const history = this.data.history
    
    console.log('===== [历史页面] 删除项目 =====')
    console.log('[历史页面] 删除索引:', index)
    console.log('[历史页面] 删除前数据:', history)
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条历史记录吗？',
      success: (res) => {
        if (res.confirm) {
          console.log('[历史页面] 确认删除')
          try {
            const deletedItem = history[index]
            console.log('[历史页面] 删除的项目:', deletedItem)
            
            history.splice(index, 1)
            console.log('[历史页面] 删除后数组:', history)
            
            wx.setStorageSync('testHistory', history)
            console.log('[历史页面] 保存到本地存储成功')
            
            this.setData({
              history: history
            }, () => {
              console.log('[历史页面] 页面更新完成')
              console.log('[历史页面] 剩余记录数:', history.length)
            })
            
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            })
          } catch (error) {
            console.error('[历史页面] 删除失败:', error)
            wx.showToast({
              title: '删除失败',
              icon: 'none'
            })
          }
        } else {
          console.log('[历史页面] 用户取消删除')
        }
      }
    })
  },

  clearAll: function () {
    console.log('===== [历史页面] 清空所有历史 =====')
    
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有历史记录吗？此操作不可恢复！',
      confirmColor: '#ff6b6b',
      success: (res) => {
        if (res.confirm) {
          console.log('[历史页面] 确认清空')
          try {
            app.clearHistory()
            console.log('[历史页面] 调用 clearHistory 成功')
            
            this.setData({
              history: []
            }, () => {
              console.log('[历史页面] 页面数据已清空')
              console.log('[历史页面] 当前数据:', this.data)
            })
            
            wx.showToast({
              title: '已清空',
              icon: 'success'
            })
          } catch (error) {
            console.error('[历史页面] 清空失败:', error)
            wx.showToast({
              title: '清空失败',
              icon: 'none'
            })
          }
        } else {
          console.log('[历史页面] 用户取消清空')
        }
      }
    })
  }
})
