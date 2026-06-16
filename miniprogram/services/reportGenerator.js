"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAskRecord = void 0;
const hexagrams_1 = require("../data/hexagrams");
const realityTemplates_1 = require("../data/realityTemplates");
const divination_1 = require("./divination");
const safety_1 = require("./safety");
const zodiac_1 = require("./zodiac");
function generateAskRecord(input) {
    const divination = divination_1.generateMeihuaDivination(input);
    const mainInfo = hexagrams_1.getHexagramInfo(divination.upperTrigram, divination.lowerTrigram);
    const zodiacSign = zodiac_1.getZodiacSign(input.birthDate);
    const safety = safety_1.checkSafety(input.question, input.category);
    const report = {
        oneSentence: buildOneSentence(divination.tiYongRelation, divination.fortuneLevel),
        hexagramAnalysis: `${mainInfo.name}风提示${mainInfo.keywords.join('、')}。放在「${input.category}」问题中，${mainInfo.categoryMeanings[input.category]}本次${divination.movingLineName}变风为${divination.changedHexagram}，说明后续会有新的取舍与调整空间。`,
        zodiacAnalysis: zodiac_1.getZodiacAnalysis(zodiacSign, input.category),
        realityAnalysis: realityTemplates_1.REALITY_TEMPLATES[input.category],
        finalAdvice: '',
        finalAdviceItems: buildAdviceItems(input.category, divination.tiYongRelation),
        riskNotice: safety.riskNotice,
        endingBrandSentence: '遇事不决，可问春风。春风不语，即随本心。'
    };
    report.finalAdvice = report.finalAdviceItems.join('；');
    return {
        id: input.id,
        question: input.question,
        category: input.category,
        birthDate: input.birthDate,
        zodiacSign,
        askTime: input.askTime,
        divination,
        report,
        isSaved: false,
        isFavorite: false,
        createdAt: input.askTime,
        updatedAt: new Date().toISOString()
    };
}
exports.generateAskRecord = generateAskRecord;
function buildOneSentence(relation, level) {
    if (level.includes('吉')) {
        return relation === '体生用'
            ? '此事有机会，但你会付出较多，宜先稳住节奏。'
            : '风势尚可，宜顺势而行，但仍需保留现实判断。';
    }
    if (level.includes('凶')) {
        return '此事风险偏高，宜暂缓急动，先看清退路与代价。';
    }
    return '答案不在急处，先放下执念，顺着现实慢慢看清。';
}
function buildAdviceItems(category, relation) {
    const base = [
        '先把最担心的风险写下来，逐条确认是否可控。',
        '给自己留一个观察期，不用在情绪最高处做最终决定。'
    ];
    const categoryAdvice = {
        感情: '可以有一次真诚沟通，但不要反复试探对方回应。',
        事业: '先准备简历、现金流和替代方案，再决定是否转换方向。',
        学业: '优先复盘错题和高频知识点，不盲目扩大复习范围。',
        财运: '不投入影响生活的钱，也不因人情或焦虑仓促付款。',
        人际: '减少情绪争辩，增加事实沟通，并守住自己的边界。',
        其他: '先用小步试探验证可行性，再投入更多资源。'
    };
    const relationAdvice = relation === '用克体'
        ? '外部压力较强时，先收缩战线，避免硬碰硬。'
        : '若条件逐渐清晰，可以小步推进，不必一次押上全部。';
    return [categoryAdvice[category] || categoryAdvice.其他, relationAdvice, ...base];
}
