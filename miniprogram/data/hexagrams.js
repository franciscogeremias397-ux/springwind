"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHexagramInfo = void 0;
const trigrams_1 = require("./trigrams");
const DEFAULT_CATEGORY_MEANINGS = {
    感情: '关系中仍有可观察之处，宜看长期互动，不宜只凭一时情绪定论。',
    事业: '此事需要把现实条件、替代方案和试错成本一起看清。',
    学业: '关键在基础复盘与节奏管理，不宜临时扩大焦虑。',
    财运: '涉及收益与本金承受能力，宜先审风险、合同与退出机制。',
    人际: '先减少情绪对抗，增加事实沟通，观察对方真实意图。',
    其他: '此事宜先看目标、代价、风险与可逆性，再决定推进节奏。'
};
const SEEDS = [
    { name: '乾', upper: '乾', lower: '乾', fortuneLevel: '中吉', keywords: ['主动', '开端', '自强'] },
    { name: '坤', upper: '坤', lower: '坤', fortuneLevel: '中吉', keywords: ['承载', '顺势', '安稳'] },
    { name: '屯', upper: '坎', lower: '震', fortuneLevel: '小凶', keywords: ['初难', '筹备', '耐心'] },
    { name: '蒙', upper: '艮', lower: '坎', fortuneLevel: '中平', keywords: ['启蒙', '求明', '谨慎'] },
    { name: '需', upper: '坎', lower: '乾', fortuneLevel: '小吉', keywords: ['等待', '蓄势', '时机'] },
    { name: '讼', upper: '乾', lower: '坎', fortuneLevel: '小凶', keywords: ['争执', '边界', '证据'] },
    { name: '师', upper: '坤', lower: '坎', fortuneLevel: '中平', keywords: ['组织', '纪律', '稳住'] },
    { name: '比', upper: '坎', lower: '坤', fortuneLevel: '小吉', keywords: ['亲近', '合作', '选择'] },
    { name: '小畜', upper: '巽', lower: '乾', fortuneLevel: '小吉', keywords: ['积累', '小成', '蓄养'] },
    { name: '履', upper: '乾', lower: '兑', fortuneLevel: '中平', keywords: ['分寸', '礼节', '谨行'] },
    { name: '泰', upper: '坤', lower: '乾', fortuneLevel: '大吉', keywords: ['通达', '和顺', '推进'] },
    { name: '否', upper: '乾', lower: '坤', fortuneLevel: '小凶', keywords: ['闭塞', '不通', '守正'] },
    { name: '同人', upper: '乾', lower: '离', fortuneLevel: '中吉', keywords: ['同心', '连接', '公开'] },
    { name: '大有', upper: '离', lower: '乾', fortuneLevel: '大吉', keywords: ['丰盛', '资源', '光明'] },
    { name: '谦', upper: '坤', lower: '艮', fortuneLevel: '中吉', keywords: ['谦和', '低调', '积德'] },
    { name: '豫', upper: '震', lower: '坤', fortuneLevel: '小吉', keywords: ['喜悦', '预备', '动机'] },
    { name: '随', upper: '兑', lower: '震', fortuneLevel: '中吉', keywords: ['跟随', '顺应', '调整'] },
    { name: '蛊', upper: '艮', lower: '巽', fortuneLevel: '小凶', keywords: ['修弊', '清理', '根源'] },
    { name: '临', upper: '坤', lower: '兑', fortuneLevel: '中吉', keywords: ['靠近', '监督', '机会'] },
    { name: '观', upper: '巽', lower: '坤', fortuneLevel: '中平', keywords: ['观察', '审视', '取象'] },
    { name: '噬嗑', upper: '离', lower: '震', fortuneLevel: '中平', keywords: ['规则', '决断', '阻隔'] },
    { name: '贲', upper: '艮', lower: '离', fortuneLevel: '小吉', keywords: ['修饰', '呈现', '文采'] },
    { name: '剥', upper: '艮', lower: '坤', fortuneLevel: '中凶', keywords: ['剥落', '暂缓', '守底'] },
    { name: '复', upper: '坤', lower: '震', fortuneLevel: '中吉', keywords: ['回返', '新生', '修复'] },
    { name: '无妄', upper: '乾', lower: '震', fortuneLevel: '中平', keywords: ['真实', '不妄', '顺理'] },
    { name: '大畜', upper: '艮', lower: '乾', fortuneLevel: '中吉', keywords: ['蓄力', '资源', '克制'] },
    { name: '颐', upper: '艮', lower: '震', fortuneLevel: '中平', keywords: ['养', '积累', '补给'] },
    { name: '大过', upper: '兑', lower: '巽', fortuneLevel: '小凶', keywords: ['过载', '承担', '调整'] },
    { name: '坎', upper: '坎', lower: '坎', fortuneLevel: '中凶', keywords: ['险中', '谨慎', '过坎'] },
    { name: '离', upper: '离', lower: '离', fortuneLevel: '小吉', keywords: ['清明', '依附', '看见'] },
    { name: '咸', upper: '兑', lower: '艮', fortuneLevel: '中吉', keywords: ['感应', '吸引', '互动'] },
    { name: '恒', upper: '震', lower: '巽', fortuneLevel: '小吉', keywords: ['持久', '稳定', '长期'] },
    { name: '遁', upper: '乾', lower: '艮', fortuneLevel: '中平', keywords: ['退避', '保全', '时机'] },
    { name: '大壮', upper: '震', lower: '乾', fortuneLevel: '中吉', keywords: ['强势', '行动', '节制'] },
    { name: '晋', upper: '离', lower: '坤', fortuneLevel: '中吉', keywords: ['上升', '显明', '进展'] },
    { name: '明夷', upper: '坤', lower: '离', fortuneLevel: '小凶', keywords: ['藏光', '受阻', '护心'] },
    { name: '家人', upper: '巽', lower: '离', fortuneLevel: '小吉', keywords: ['内在', '关系', '秩序'] },
    { name: '睽', upper: '离', lower: '兑', fortuneLevel: '中平', keywords: ['分歧', '差异', '求同'] },
    { name: '蹇', upper: '坎', lower: '艮', fortuneLevel: '小凶', keywords: ['阻滞', '绕行', '求助'] },
    { name: '解', upper: '震', lower: '坎', fortuneLevel: '小吉', keywords: ['缓解', '释放', '转机'] },
    { name: '损', upper: '艮', lower: '兑', fortuneLevel: '中平', keywords: ['取舍', '减负', '节制'] },
    { name: '益', upper: '巽', lower: '震', fortuneLevel: '中吉', keywords: ['增益', '助力', '成长'] },
    { name: '夬', upper: '兑', lower: '乾', fortuneLevel: '中平', keywords: ['决断', '公开', '清楚'] },
    { name: '姤', upper: '乾', lower: '巽', fortuneLevel: '中平', keywords: ['相遇', '诱因', '谨防'] },
    { name: '萃', upper: '兑', lower: '坤', fortuneLevel: '小吉', keywords: ['聚合', '资源', '人气'] },
    { name: '升', upper: '坤', lower: '巽', fortuneLevel: '中吉', keywords: ['上升', '积累', '进阶'] },
    { name: '困', upper: '兑', lower: '坎', fortuneLevel: '中凶', keywords: ['困住', '节省', '待援'] },
    { name: '井', upper: '坎', lower: '巽', fortuneLevel: '中平', keywords: ['资源', '更新', '供养'] },
    { name: '革', upper: '兑', lower: '离', fortuneLevel: '中吉', keywords: ['改变', '更新', '定时'] },
    { name: '鼎', upper: '离', lower: '巽', fortuneLevel: '中吉', keywords: ['承载', '新局', '转化'] },
    { name: '震', upper: '震', lower: '震', fortuneLevel: '小吉', keywords: ['震动', '惊醒', '行动'] },
    { name: '艮', upper: '艮', lower: '艮', fortuneLevel: '中平', keywords: ['止', '边界', '静守'] },
    { name: '渐', upper: '巽', lower: '艮', fortuneLevel: '小吉', keywords: ['渐进', '次第', '稳定'] },
    { name: '归妹', upper: '震', lower: '兑', fortuneLevel: '中平', keywords: ['错位', '情动', '慎合'] },
    { name: '丰', upper: '震', lower: '离', fortuneLevel: '中吉', keywords: ['丰盛', '显现', '盛极'] },
    { name: '旅', upper: '离', lower: '艮', fortuneLevel: '中平', keywords: ['漂泊', '暂居', '轻装'] },
    { name: '巽', upper: '巽', lower: '巽', fortuneLevel: '小吉', keywords: ['入微', '顺风', '渗透'] },
    { name: '兑', upper: '兑', lower: '兑', fortuneLevel: '小吉', keywords: ['悦', '沟通', '表达'] },
    { name: '涣', upper: '巽', lower: '坎', fortuneLevel: '小吉', keywords: ['散结', '流动', '打开'] },
    { name: '节', upper: '坎', lower: '兑', fortuneLevel: '中平', keywords: ['节制', '边界', '度量'] },
    { name: '中孚', upper: '巽', lower: '兑', fortuneLevel: '中吉', keywords: ['诚信', '内信', '感通'] },
    { name: '小过', upper: '震', lower: '艮', fortuneLevel: '中平', keywords: ['小事', '谨慎', '过度'] },
    { name: '既济', upper: '坎', lower: '离', fortuneLevel: '小吉', keywords: ['已成', '防变', '收束'] },
    { name: '未济', upper: '离', lower: '坎', fortuneLevel: '中平', keywords: ['未成', '调整', '续力'] }
];
const HEXAGRAMS = SEEDS.reduce((map, seed) => {
    const upperImage = trigrams_1.TRIGRAMS[seed.upper].image;
    const lowerImage = trigrams_1.TRIGRAMS[seed.lower].image;
    map[`${seed.upper}-${seed.lower}`] = {
        ...seed,
        fullName: `${upperImage}${lowerImage}${seed.name}`,
        generalMeaning: `${seed.name}风主${seed.keywords.join('、')}，提示此事需要在感受之外，看清现实条件与推进节奏。`,
        categoryMeanings: DEFAULT_CATEGORY_MEANINGS,
        advice: '先稳住自身节奏，补足关键条件，再决定是否推进。'
    };
    return map;
}, {});
function getHexagramInfo(upper, lower) {
    const info = HEXAGRAMS[`${upper}-${lower}`];
    if (info)
        return info;
    return {
        name: `${upper}${lower}`,
        upper,
        lower,
        fullName: `${trigrams_1.TRIGRAMS[upper].image}${trigrams_1.TRIGRAMS[lower].image}${upper}${lower}`,
        generalMeaning: '此风提示事情仍需结合现实条件观察，不宜匆忙定论。',
        fortuneLevel: '中平',
        keywords: ['观察', '节制', '稳住'],
        categoryMeanings: DEFAULT_CATEGORY_MEANINGS,
        advice: '先小步验证，再决定是否投入更多。'
    };
}
exports.getHexagramInfo = getHexagramInfo;
