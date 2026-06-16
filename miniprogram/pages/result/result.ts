import { getLatestRecord, getRecordById, saveRecord } from '../../services/storage'
import type { AskRecord } from '../../types/index'
import { formatDateTime } from '../../utils/date'

type Row = {
  label: string
  value: string
}

Page({
  data: {
    record: null as AskRecord | null,
    divinationRows: [] as Row[],
    hasZodiac: false
  },

  onLoad(options: any) {
    const record = options && options.id ? getRecordById(options.id) : getLatestRecord()
    if (!record) {
      wx.showToast({ title: '未找到报告', icon: 'none' })
      setTimeout(() => wx.switchTab({ url: '/pages/home/home' }), 700)
      return
    }
    this.bindRecord(record)
  },

  bindRecord(record: AskRecord) {
    const d = record.divination
    this.setData({
      record,
      hasZodiac: Boolean(record.report.zodiacAnalysis),
      divinationRows: [
        { label: '起风方式', value: d.method },
        { label: '提问时间', value: formatDateTime(record.askTime) },
        { label: '本风', value: d.mainHexagram },
        { label: '变风', value: d.changedHexagram },
        { label: '动爻', value: `${d.movingLine}爻动` },
        { label: '体风', value: `${d.tiTrigram}${d.tiElement}` },
        { label: '用风', value: `${d.yongTrigram}${d.yongElement}` },
        { label: '体用关系', value: d.tiYongRelation },
        { label: '旺衰判断', value: d.seasonAnalysis }
      ]
    })
  },

  handleSave() {
    if (!this.data.record) return
    const nextRecord = saveRecord(this.data.record)
    this.bindRecord(nextRecord)
    wx.showToast({ title: '已保存', icon: 'success' })
  },

  onShareAppMessage() {
    const record = this.data.record
    return {
      title: record ? `可问春风：${record.report.oneSentence}` : '遇事不决，可问春风。',
      path: '/pages/home/home',
      imageUrl: '/assets/share-card.png'
    }
  }
})
