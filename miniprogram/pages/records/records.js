"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const storage_1 = require("../../services/storage");
const date_1 = require("../../utils/date");
const TABS = [
    { label: '全部', value: 'all' },
    { label: '已收藏', value: 'favorite' },
    { label: '草稿', value: 'draft' }
];
const CATEGORY_ICON = {
    感情: '心',
    事业: '事',
    学业: '书',
    财运: '财',
    人际: '人',
    其他: '问'
};
const POSTER_COPIES = [
    { lines: ['放下执念，顺其自然。', '真心自会相见。'] },
    { lines: ['风来有信，花开有时。', '答案自会靠近。'] },
    { lines: ['若问前路，先安此心。', '心定，事便有光。'] },
    { lines: ['不急于一时，', '不困于一念。'] },
    { lines: ['听风问心，', '顺势而行。'] },
    { lines: ['山水有程，春风有信。', '愿你心中有定。'] },
    { lines: ['暂把心事交给风，', '也把答案留给自己。'] },
    { lines: ['一念放下，', '万般从容。'] },
    { lines: ['世事有回响，', '真心有归处。'] },
    { lines: ['春风不语，', '自有本心。'] },
    { lines: ['我若本心坚定，', '怎会遇事不决？'] },
    { lines: ['春风亦有春风愁，', '不劳春风为我忧'] },
    { lines: ['春风若有怜花意，', '可否许我再少年？'] }
];
const POSTER_MINI_PROGRAM_CODE = '/assets/mini-program-code.png';
Page({
    data: {
        tabs: TABS,
        activeTab: 'all',
        records: [],
        totalCount: 0,
        posterVisible: false,
        posterPath: '',
        posterBuilding: false,
        posterCopyIndex: -1
    },
    onShow() {
        this.loadRecords();
    },
    handleTab(event) {
        this.setData({ activeTab: event.currentTarget.dataset.value });
        this.loadRecords();
    },
    loadRecords() {
        const allRecords = storage_1.getRecords();
        const activeTab = this.data.activeTab;
        const filtered = activeTab === 'favorite'
            ? allRecords.filter((record) => record.isFavorite)
            : activeTab === 'draft'
                ? []
                : allRecords;
        this.setData({
            totalCount: allRecords.length,
            records: filtered.map(toRecordView)
        });
    },
    handleOpenRecord(event) {
        const id = event.currentTarget.dataset.id;
        wx.navigateTo({ url: `/pages/result/result?id=${id}` });
    },
    handleFavorite(event) {
        const id = event.currentTarget.dataset.id;
        storage_1.toggleFavorite(id);
        this.loadRecords();
    },
    handleAsk() {
        wx.switchTab({ url: '/pages/home/home' });
    },
    handlePoster() {
        const picked = pickPosterCopy(this.data.posterCopyIndex);
        this.setData({ posterCopyIndex: picked.index });
        this.createPoster(picked.copy);
    },
    createPoster(copy) {
        if (this.data.posterBuilding)
            return;
        this.setData({ posterBuilding: true });
        wx.showLoading({ title: '生成海报中' });
        const ctx = wx.createCanvasContext('posterCanvas', this);
        drawPoster(ctx, copy);
        ctx.draw(false, () => {
            setTimeout(() => {
                wx.canvasToTempFilePath({
                    canvasId: 'posterCanvas',
                    x: 0,
                    y: 0,
                    width: 640,
                    height: 900,
                    destWidth: 1280,
                    destHeight: 1800,
                    success: (res) => {
                        wx.hideLoading();
                        this.setData({
                            posterPath: res.tempFilePath,
                            posterVisible: true,
                            posterBuilding: false
                        });
                    },
                    fail: () => {
                        wx.hideLoading();
                        this.setData({ posterBuilding: false });
                        wx.showToast({ title: '生成失败，请重试', icon: 'none' });
                    }
                }, this);
            }, 240);
        });
    },
    closePoster() {
        this.setData({ posterVisible: false });
    },
    noop() { },
    previewPoster() {
        if (!this.data.posterPath)
            return;
        wx.previewImage({
            current: this.data.posterPath,
            urls: [this.data.posterPath]
        });
    },
    savePoster() {
        if (!this.data.posterPath)
            return;
        wx.saveImageToPhotosAlbum({
            filePath: this.data.posterPath,
            success: () => wx.showToast({ title: '已保存到相册', icon: 'success' }),
            fail: (error) => {
                const message = String(error && error.errMsg ? error.errMsg : '');
                if (message.includes('auth deny') || message.includes('authorize')) {
                    wx.showModal({
                        title: '需要相册权限',
                        content: '请允许保存到相册，才能保存分享海报。',
                        confirmText: '去设置',
                        success: (res) => {
                            if (res.confirm)
                                wx.openSetting({});
                        }
                    });
                    return;
                }
                wx.showToast({ title: '保存失败，请重试', icon: 'none' });
            }
        });
    },
    onShareAppMessage() {
        return {
            title: '遇事不决，可问春风。',
            path: '/pages/home/home',
            imageUrl: '/assets/share-card.png'
        };
    }
});
function toRecordView(record) {
    const fortune = record.divination.fortuneLevel;
    const levelClass = fortune.includes('吉') ? 'good' : fortune.includes('凶') ? 'warn' : 'neutral';
    return {
        ...record,
        formattedTime: date_1.formatDateTime(record.createdAt),
        icon: CATEGORY_ICON[record.category] || '问',
        levelClass
    };
}
function pickPosterCopy(previousIndex) {
    let index = Math.floor(Math.random() * POSTER_COPIES.length);
    if (POSTER_COPIES.length > 1 && index === previousIndex) {
        const offset = 1 + Math.floor(Math.random() * (POSTER_COPIES.length - 1));
        index = (index + offset) % POSTER_COPIES.length;
    }
    return { copy: POSTER_COPIES[index], index };
}
function drawPoster(ctx, copy) {
    const width = 640;
    const height = 900;
    ctx.setFillStyle('#FFF9EF');
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage('/assets/paper-texture.png', 0, 0, width, height);
    ctx.setFillStyle('rgba(248,227,221,0.28)');
    ctx.fillRect(0, 0, width, 230);
    roundRect(ctx, 42, 54, 556, 792, 30, 'rgba(79,104,74,0.06)');
    roundRect(ctx, 44, 48, 552, 792, 30, '#FFFCF6');
    ctx.setStrokeStyle('rgba(127,147,110,0.16)');
    ctx.stroke();
    ctx.drawImage('/assets/blossom-branch-transparent.png', -18, -6, 676, 192);
    ctx.setFillStyle('#4F684A');
    ctx.setFontSize(54);
    ctx.fillText('遇事不决，', 112, 310);
    ctx.fillText('可问春风。', 112, 386);
    ctx.setFillStyle('#8A8A80');
    ctx.setFontSize(27);
    copy.lines.forEach((line, index) => {
        ctx.fillText(line, 112, 498 + index * 44);
    });
    drawDivider(ctx, 112, 626, 246);
    ctx.setFillStyle('#7F936E');
    ctx.setFontSize(24);
    ctx.fillText('可问春风', 112, 750);
    ctx.setFillStyle('#B6A377');
    ctx.setFontSize(20);
    ctx.fillText('春风不语，即随本心。', 112, 786);
    drawMiniProgramCode(ctx, 454, 690);
}
function drawDivider(ctx, x, y, width) {
    ctx.setStrokeStyle('rgba(127,147,110,0.18)');
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + width, y);
    ctx.stroke();
}
function roundRect(ctx, x, y, w, h, r, color) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arc(x + w - r, y + r, r, 1.5 * Math.PI, 0);
    ctx.lineTo(x + w, y + h - r);
    ctx.arc(x + w - r, y + h - r, r, 0, 0.5 * Math.PI);
    ctx.lineTo(x + r, y + h);
    ctx.arc(x + r, y + h - r, r, 0.5 * Math.PI, Math.PI);
    ctx.lineTo(x, y + r);
    ctx.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI);
    ctx.closePath();
    ctx.setFillStyle(color);
    ctx.fill();
}
function drawMiniProgramCode(ctx, x, y) {
    roundRect(ctx, x + 8, y + 10, 104, 104, 18, 'rgba(79,104,74,0.08)');
    roundRect(ctx, x, y, 104, 104, 18, '#FFFCF6');
    ctx.drawImage(POSTER_MINI_PROGRAM_CODE, x + 10, y + 10, 84, 84);
    ctx.setStrokeStyle('rgba(127,147,110,0.16)');
    ctx.stroke();
}
