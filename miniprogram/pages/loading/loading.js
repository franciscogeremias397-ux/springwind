"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const reportGenerator_1 = require("../../services/reportGenerator");
const storage_1 = require("../../services/storage");
Page({
    data: {
        hasError: false,
        errorText: ''
    },
    onLoad() {
        this.startDivination();
    },
    startDivination() {
        this.setData({ hasError: false, errorText: '' });
        try {
            const pendingAsk = wx.getStorageSync(storage_1.STORAGE_KEYS.pending);
            if (!pendingAsk || !pendingAsk.question) {
                throw new Error('missing pending ask');
            }
            const record = reportGenerator_1.generateAskRecord(pendingAsk);
            storage_1.setLatestRecord(record);
            storage_1.clearPendingAsk();
            setTimeout(() => {
                wx.redirectTo({ url: '/pages/result/result' });
            }, 1500);
        }
        catch (error) {
            this.setData({
                hasError: true,
                errorText: '春风暂未回应，请稍后再试'
            });
        }
    },
    handleRetry() {
        wx.switchTab({ url: '/pages/home/home' });
    }
});
