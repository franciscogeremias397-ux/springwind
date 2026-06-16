"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTiYongRelation = exports.generateMeihuaDivination = void 0;
const hexagrams_1 = require("../data/hexagrams");
const trigrams_1 = require("../data/trigrams");
const MOVING_LINE_TEXT = {
    1: '初爻：事情刚开始，信息不足，不宜急动。',
    2: '二爻：问题关键在内部条件、实际能力与执行基础。',
    3: '三爻：处在过渡与压力位置，容易进退两难。',
    4: '四爻：外部环境开始变化，机会与阻力并存。',
    5: '五爻：事情接近核心位置，关键人物或主导权明显。',
    6: '上爻：事情进入尾声，需防过度、反转或收束。'
};
const FORTUNE_BASE = {
    大吉: 30,
    中吉: 25,
    小吉: 21,
    中平: 17,
    小凶: 12,
    中凶: 8,
    大凶: 4
};
const TREND_BASE = {
    大吉: 20,
    中吉: 17,
    小吉: 14,
    中平: 11,
    小凶: 8,
    中凶: 5,
    大凶: 2
};
function generateMeihuaDivination(input) {
    const askTime = new Date(input.askTime);
    const year = askTime.getFullYear();
    const month = askTime.getMonth() + 1;
    const day = askTime.getDate();
    const hour = askTime.getHours();
    const upperTrigram = trigrams_1.TRIGRAM_BY_REMAINDER[(year + month + day) % 8];
    const lowerTrigram = trigrams_1.TRIGRAM_BY_REMAINDER[(year + month + day + hour) % 8];
    const movingLine = ((year + month + day + hour) % 6) || 6;
    const mainLines = [
        ...trigrams_1.TRIGRAMS[lowerTrigram].lines,
        ...trigrams_1.TRIGRAMS[upperTrigram].lines
    ];
    const changedLines = mainLines.slice();
    changedLines[movingLine - 1] = changedLines[movingLine - 1] === 1 ? 0 : 1;
    const changedLower = trigrams_1.LINE_TO_TRIGRAM[changedLines.slice(0, 3).join('')];
    const changedUpper = trigrams_1.LINE_TO_TRIGRAM[changedLines.slice(3, 6).join('')];
    const mainInfo = hexagrams_1.getHexagramInfo(upperTrigram, lowerTrigram);
    const changedInfo = hexagrams_1.getHexagramInfo(changedUpper, changedLower);
    const tiTrigram = upperTrigram;
    const yongTrigram = lowerTrigram;
    const tiElement = trigrams_1.TRIGRAMS[tiTrigram].element;
    const yongElement = trigrams_1.TRIGRAMS[yongTrigram].element;
    const relation = getTiYongRelation(tiElement, yongElement);
    const seasonAnalysis = getSeasonAnalysis(month, tiElement);
    const fortuneScore = getFortuneScore(mainInfo.fortuneLevel, changedInfo.fortuneLevel, relation, movingLine, seasonAnalysis);
    return {
        method: '梅花·时间起风',
        upperTrigram,
        lowerTrigram,
        mainHexagram: mainInfo.fullName,
        changedHexagram: changedInfo.fullName,
        movingLine,
        movingLineName: MOVING_LINE_TEXT[movingLine],
        tiTrigram,
        tiElement,
        yongTrigram,
        yongElement,
        tiYongRelation: relation,
        seasonAnalysis,
        fortuneScore,
        fortuneLevel: scoreToLevel(fortuneScore),
        mainLines,
        changedLines
    };
}
exports.generateMeihuaDivination = generateMeihuaDivination;
function getTiYongRelation(tiElement, yongElement) {
    if (tiElement === yongElement)
        return '体用比和';
    if (trigrams_1.GENERATING[yongElement] === tiElement)
        return '用生体';
    if (trigrams_1.GENERATING[tiElement] === yongElement)
        return '体生用';
    if (trigrams_1.OVERCOMING[tiElement] === yongElement)
        return '体克用';
    if (trigrams_1.OVERCOMING[yongElement] === tiElement)
        return '用克体';
    return '体用平衡';
}
exports.getTiYongRelation = getTiYongRelation;
function getSeasonAnalysis(month, tiElement) {
    const seasonElement = month >= 3 && month <= 5 ? '木'
        : month >= 6 && month <= 8 ? '火'
            : month >= 9 && month <= 11 ? '金'
                : '水';
    if (seasonElement === tiElement)
        return '体得令';
    if (trigrams_1.GENERATING[seasonElement] === tiElement)
        return '体得生';
    if (trigrams_1.OVERCOMING[seasonElement] === tiElement)
        return '体受克';
    if (trigrams_1.GENERATING[tiElement] === seasonElement)
        return '体有耗';
    return '平';
}
function getFortuneScore(mainLevel, changedLevel, relation, movingLine, seasonAnalysis) {
    const relationScore = {
        用生体: 25,
        体克用: 21,
        体用比和: 18,
        体生用: 14,
        用克体: 8,
        体用平衡: 15
    };
    const movingScore = movingLine === 2 || movingLine === 5 ? 10 : movingLine === 1 || movingLine === 4 ? 8 : 6;
    const seasonScore = {
        体得令: 15,
        体得生: 14,
        平: 10,
        体有耗: 8,
        体受克: 5
    };
    return Math.min(100, Math.max(0, FORTUNE_BASE[mainLevel]
        + TREND_BASE[changedLevel]
        + (relationScore[relation] || 15)
        + movingScore
        + (seasonScore[seasonAnalysis] || 10)));
}
function scoreToLevel(score) {
    if (score >= 80)
        return '大吉';
    if (score >= 65)
        return '中吉';
    if (score >= 50)
        return '小吉';
    if (score >= 40)
        return '中平';
    if (score >= 30)
        return '小凶';
    if (score >= 20)
        return '中凶';
    return '大凶';
}
