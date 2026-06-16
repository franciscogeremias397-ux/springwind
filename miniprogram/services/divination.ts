import { getHexagramInfo } from '../data/hexagrams'
import { GENERATING, LINE_TO_TRIGRAM, OVERCOMING, TRIGRAM_BY_REMAINDER, TRIGRAMS } from '../data/trigrams'
import type { DivinationResult, FortuneLevel, PendingAsk, TrigramName } from '../types/index'

const MOVING_LINE_TEXT: Record<number, string> = {
  1: '初爻：事情刚开始，信息不足，不宜急动。',
  2: '二爻：问题关键在内部条件、实际能力与执行基础。',
  3: '三爻：处在过渡与压力位置，容易进退两难。',
  4: '四爻：外部环境开始变化，机会与阻力并存。',
  5: '五爻：事情接近核心位置，关键人物或主导权明显。',
  6: '上爻：事情进入尾声，需防过度、反转或收束。'
}

const FORTUNE_BASE: Record<FortuneLevel, number> = {
  大吉: 30,
  中吉: 25,
  小吉: 21,
  中平: 17,
  小凶: 12,
  中凶: 8,
  大凶: 4
}

const TREND_BASE: Record<FortuneLevel, number> = {
  大吉: 20,
  中吉: 17,
  小吉: 14,
  中平: 11,
  小凶: 8,
  中凶: 5,
  大凶: 2
}

export function generateMeihuaDivination(input: PendingAsk): DivinationResult {
  const askTime = new Date(input.askTime)
  const year = askTime.getFullYear()
  const month = askTime.getMonth() + 1
  const day = askTime.getDate()
  const hour = askTime.getHours()

  const upperTrigram = TRIGRAM_BY_REMAINDER[(year + month + day) % 8]
  const lowerTrigram = TRIGRAM_BY_REMAINDER[(year + month + day + hour) % 8]
  const movingLine = ((year + month + day + hour) % 6) || 6

  const mainLines = [
    ...TRIGRAMS[lowerTrigram].lines,
    ...TRIGRAMS[upperTrigram].lines
  ] as Array<0 | 1>
  const changedLines = mainLines.slice() as Array<0 | 1>
  changedLines[movingLine - 1] = changedLines[movingLine - 1] === 1 ? 0 : 1

  const changedLower = LINE_TO_TRIGRAM[changedLines.slice(0, 3).join('')]
  const changedUpper = LINE_TO_TRIGRAM[changedLines.slice(3, 6).join('')]
  const mainInfo = getHexagramInfo(upperTrigram, lowerTrigram)
  const changedInfo = getHexagramInfo(changedUpper, changedLower)

  const tiTrigram = upperTrigram
  const yongTrigram = lowerTrigram
  const tiElement = TRIGRAMS[tiTrigram].element
  const yongElement = TRIGRAMS[yongTrigram].element
  const relation = getTiYongRelation(tiElement, yongElement)
  const seasonAnalysis = getSeasonAnalysis(month, tiElement)
  const fortuneScore = getFortuneScore(mainInfo.fortuneLevel, changedInfo.fortuneLevel, relation, movingLine, seasonAnalysis)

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
  }
}

export function getTiYongRelation(tiElement: string, yongElement: string): string {
  if (tiElement === yongElement) return '体用比和'
  if (GENERATING[yongElement] === tiElement) return '用生体'
  if (GENERATING[tiElement] === yongElement) return '体生用'
  if (OVERCOMING[tiElement] === yongElement) return '体克用'
  if (OVERCOMING[yongElement] === tiElement) return '用克体'
  return '体用平衡'
}

function getSeasonAnalysis(month: number, tiElement: string): string {
  const seasonElement = month >= 3 && month <= 5 ? '木'
    : month >= 6 && month <= 8 ? '火'
      : month >= 9 && month <= 11 ? '金'
        : '水'

  if (seasonElement === tiElement) return '体得令'
  if (GENERATING[seasonElement] === tiElement) return '体得生'
  if (OVERCOMING[seasonElement] === tiElement) return '体受克'
  if (GENERATING[tiElement] === seasonElement) return '体有耗'
  return '平'
}

function getFortuneScore(
  mainLevel: FortuneLevel,
  changedLevel: FortuneLevel,
  relation: string,
  movingLine: number,
  seasonAnalysis: string
): number {
  const relationScore: Record<string, number> = {
    用生体: 25,
    体克用: 21,
    体用比和: 18,
    体生用: 14,
    用克体: 8,
    体用平衡: 15
  }
  const movingScore = movingLine === 2 || movingLine === 5 ? 10 : movingLine === 1 || movingLine === 4 ? 8 : 6
  const seasonScore: Record<string, number> = {
    体得令: 15,
    体得生: 14,
    平: 10,
    体有耗: 8,
    体受克: 5
  }
  return Math.min(100, Math.max(0,
    FORTUNE_BASE[mainLevel]
    + TREND_BASE[changedLevel]
    + (relationScore[relation] || 15)
    + movingScore
    + (seasonScore[seasonAnalysis] || 10)
  ))
}

function scoreToLevel(score: number): FortuneLevel {
  if (score >= 80) return '大吉'
  if (score >= 65) return '中吉'
  if (score >= 50) return '小吉'
  if (score >= 40) return '中平'
  if (score >= 30) return '小凶'
  if (score >= 20) return '中凶'
  return '大凶'
}
