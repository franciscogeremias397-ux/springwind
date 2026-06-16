import { generateAskRecord } from '../../services/reportGenerator'
import { clearPendingAsk, setLatestRecord, STORAGE_KEYS } from '../../services/storage'
import type { PendingAsk } from '../../types/index'

Page({
  data: {
    hasError: false,
    errorText: ''
  },

  onLoad() {
    this.startDivination()
  },

  startDivination() {
    this.setData({ hasError: false, errorText: '' })
    try {
      const pendingAsk = wx.getStorageSync(STORAGE_KEYS.pending) as PendingAsk
      if (!pendingAsk || !pendingAsk.question) {
        throw new Error('missing pending ask')
      }

      const record = generateAskRecord(pendingAsk)
      setLatestRecord(record)
      clearPendingAsk()

      setTimeout(() => {
        wx.redirectTo({ url: '/pages/result/result' })
      }, 1500)
    } catch (error) {
      this.setData({
        hasError: true,
        errorText: '春风暂未回应，请稍后再试'
      })
    }
  },

  handleRetry() {
    wx.switchTab({ url: '/pages/home/home' })
  }
})
