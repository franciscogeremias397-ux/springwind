"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const storage_1 = require("../../services/storage");
const date_1 = require("../../utils/date");
Page({
    data: {
        record: null,
        divinationRows: [],
        hasZodiac: false
    },
    onLoad(options) {
        const record = options && options.id ? storage_1.getRecordById(options.id) : storage_1.getLatestRecord();
        if (!record) {
            wx.showToast({ title: '未找到报告', icon: 'none' });
            setTimeout(() => wx.switchTab({ url: '/pages/home/home' }), 700);
            return;
        }
        this.bindRecord(record);
    },
    bindRecord(record) {
        const d = record.divination;
        this.setData({
            record,
            hasZodiac: Boolean(record.report.zodiacAnalysis),
            divinationRows: [
                { label: '起风方式', value: d.method },
                { label: '提问时间', value: date_1.formatDateTime(record.askTime) },
                { label: '本风', value: d.mainHexagram },
                { label: '变风', value: d.changedHexagram },
                { label: '动爻', value: `${d.movingLine}爻动` },
                { label: '体风', value: `${d.tiTrigram}${d.tiElement}` },
                { label: '用风', value: `${d.yongTrigram}${d.yongElement}` },
                { label: '体用关系', value: d.tiYongRelation },
                { label: '旺衰判断', value: d.seasonAnalysis }
            ]
        });
    },
    handleSave() {
        if (!this.data.record)
            return;
        const nextRecord = storage_1.saveRecord(this.data.record);
        this.bindRecord(nextRecord);
        wx.showToast({ title: '已保存', icon: 'success' });
    },
    onShareAppMessage() {
        const record = this.data.record;
        return {
            title: record ? `可问春风：${record.report.oneSentence}` : '遇事不决，可问春风。',
            path: '/pages/home/home',
            imageUrl: '/assets/share-card.png'
        };
    }
});
