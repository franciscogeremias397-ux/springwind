"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STORAGE_KEYS = exports.toggleFavorite = exports.clearPendingAsk = exports.getLatestRecord = exports.setLatestRecord = exports.saveRecord = exports.getRecordById = exports.getRecords = void 0;
const RECORDS_KEY = 'kwcf_records';
const LATEST_KEY = 'kwcf_latest_record';
const PENDING_KEY = 'kwcf_pending_ask';
function getRecords() {
    return wx.getStorageSync(RECORDS_KEY) || [];
}
exports.getRecords = getRecords;
function getRecordById(id) {
    return getRecords().find((record) => record.id === id);
}
exports.getRecordById = getRecordById;
function saveRecord(record) {
    const records = getRecords();
    const nextRecord = {
        ...record,
        isSaved: true,
        updatedAt: new Date().toISOString()
    };
    const index = records.findIndex((item) => item.id === nextRecord.id);
    if (index >= 0) {
        records[index] = nextRecord;
    }
    else {
        records.unshift(nextRecord);
    }
    wx.setStorageSync(RECORDS_KEY, records);
    wx.setStorageSync(LATEST_KEY, nextRecord);
    return nextRecord;
}
exports.saveRecord = saveRecord;
function setLatestRecord(record) {
    wx.setStorageSync(LATEST_KEY, record);
}
exports.setLatestRecord = setLatestRecord;
function getLatestRecord() {
    return wx.getStorageSync(LATEST_KEY);
}
exports.getLatestRecord = getLatestRecord;
function clearPendingAsk() {
    wx.removeStorageSync(PENDING_KEY);
}
exports.clearPendingAsk = clearPendingAsk;
function toggleFavorite(id) {
    const records = getRecords();
    const index = records.findIndex((item) => item.id === id);
    if (index < 0)
        return undefined;
    records[index] = {
        ...records[index],
        isFavorite: !records[index].isFavorite,
        updatedAt: new Date().toISOString()
    };
    wx.setStorageSync(RECORDS_KEY, records);
    return records[index];
}
exports.toggleFavorite = toggleFavorite;
exports.STORAGE_KEYS = {
    pending: PENDING_KEY,
    latest: LATEST_KEY,
    records: RECORDS_KEY
};
