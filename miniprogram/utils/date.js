"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDate = exports.formatDateTime = void 0;
function formatDateTime(value) {
    const date = typeof value === 'string' ? new Date(value) : value;
    const y = date.getFullYear();
    const m = pad(date.getMonth() + 1);
    const d = pad(date.getDate());
    const h = pad(date.getHours());
    const min = pad(date.getMinutes());
    return `${y}-${m}-${d} ${h}:${min}`;
}
exports.formatDateTime = formatDateTime;
function formatDate(value) {
    const date = typeof value === 'string' ? new Date(value) : value;
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
exports.formatDate = formatDate;
function pad(value) {
    return value < 10 ? `0${value}` : `${value}`;
}
