"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const storage_1 = require("../../services/storage");
Page({
    data: {
        total: 0,
        favorite: 0
    },
    onShow() {
        const records = storage_1.getRecords();
        this.setData({
            total: records.length,
            favorite: records.filter((record) => record.isFavorite).length
        });
    },
    handleAbout() {
        wx.showModal({
            title: '关于可问春风',
            content: '可问春风是一款轻决策辅助小程序。玄学负责仪式感与启发，现实分析负责风险识别与行动建议。',
            showCancel: false
        });
    },
    handleDisclaimer() {
        wx.showModal({
            title: '免责声明',
            content: '本小程序内容仅供娱乐、情绪陪伴与决策参考，不构成医疗、法律、投资等专业建议。重要事项请结合现实情况并咨询专业人士。',
            showCancel: false
        });
    }
});
