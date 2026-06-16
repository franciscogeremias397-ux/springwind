"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getZodiacAnalysis = exports.getZodiacSign = void 0;
const zodiac_1 = require("../data/zodiac");
function getZodiacSign(birthDate) {
    if (!birthDate)
        return undefined;
    const parts = birthDate.split('-').map(Number);
    if (parts.length < 3)
        return undefined;
    const month = parts[1];
    const day = parts[2];
    const md = month * 100 + day;
    if (md >= 321 && md <= 419)
        return '白羊座';
    if (md >= 420 && md <= 520)
        return '金牛座';
    if (md >= 521 && md <= 621)
        return '双子座';
    if (md >= 622 && md <= 722)
        return '巨蟹座';
    if (md >= 723 && md <= 822)
        return '狮子座';
    if (md >= 823 && md <= 922)
        return '处女座';
    if (md >= 923 && md <= 1023)
        return '天秤座';
    if (md >= 1024 && md <= 1122)
        return '天蝎座';
    if (md >= 1123 && md <= 1221)
        return '射手座';
    if (md >= 1222 || md <= 119)
        return '摩羯座';
    if (md >= 120 && md <= 218)
        return '水瓶座';
    return '双鱼座';
}
exports.getZodiacSign = getZodiacSign;
function getZodiacAnalysis(sign, category) {
    if (!sign)
        return undefined;
    const info = zodiac_1.ZODIAC_INFOS[sign];
    if (!info)
        return undefined;
    return `你的太阳星座为${info.sign}，关键词是${info.keywords.join('、')}。${info.general}${info.categoryMeanings[category]}`;
}
exports.getZodiacAnalysis = getZodiacAnalysis;
