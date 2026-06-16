"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const safety_1 = require("../../services/safety");
const storage_1 = require("../../services/storage");
const id_1 = require("../../utils/id");
const CATEGORIES = [
    { label: '感情', value: '感情', icon: '心' },
    { label: '事业', value: '事业', icon: '事' },
    { label: '学业', value: '学业', icon: '书' },
    { label: '财运', value: '财运', icon: '财' },
    { label: '人际', value: '人际', icon: '人' },
    { label: '其他', value: '其他', icon: '问' }
];
Page({
    data: {
        question: '',
        category: '其他',
        birthDate: '',
        categories: CATEGORIES
    },
    onQuestionInput(event) {
        this.setData({ question: event.detail.value });
    },
    onCategorySelect(event) {
        this.setData({ category: event.detail.value });
    },
    onBirthdayChange(event) {
        this.setData({ birthDate: event.detail.value });
    },
    handleAsk() {
        const question = this.data.question.trim();
        const category = this.data.category;
        if (question.length < 3) {
            wx.showToast({ title: '至少输入 3 个字', icon: 'none' });
            return;
        }
        if (question.length > 200) {
            wx.showToast({ title: '问题最多 200 字', icon: 'none' });
            return;
        }
        const safety = safety_1.checkSafety(question, category);
        if (!safety.ok) {
            wx.showModal({
                title: '请先照顾现实中的自己',
                content: safety.message,
                showCancel: false,
                confirmText: '我知道了'
            });
            return;
        }
        const pendingAsk = {
            id: id_1.createId('kwcf'),
            question,
            category,
            birthDate: this.data.birthDate || undefined,
            askTime: new Date().toISOString()
        };
        wx.setStorageSync(storage_1.STORAGE_KEYS.pending, pendingAsk);
        wx.navigateTo({ url: '/pages/loading/loading' });
    }
});
