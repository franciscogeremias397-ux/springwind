export type AskCategory = '感情' | '事业' | '学业' | '财运' | '人际' | '其他'

export type TrigramName = '乾' | '兑' | '离' | '震' | '巽' | '坎' | '艮' | '坤'

export type FortuneLevel = '大吉' | '中吉' | '小吉' | '中平' | '小凶' | '中凶' | '大凶'

export type HexagramInfo = {
  name: string
  upper: TrigramName
  lower: TrigramName
  fullName: string
  generalMeaning: string
  fortuneLevel: FortuneLevel
  keywords: string[]
  categoryMeanings: Record<AskCategory, string>
  advice: string
}

export type DivinationResult = {
  method: '梅花·时间起风'
  upperTrigram: TrigramName
  lowerTrigram: TrigramName
  mainHexagram: string
  changedHexagram: string
  movingLine: number
  movingLineName: string
  tiTrigram: TrigramName
  tiElement: string
  yongTrigram: TrigramName
  yongElement: string
  tiYongRelation: string
  seasonAnalysis: string
  fortuneScore: number
  fortuneLevel: FortuneLevel
  mainLines: Array<0 | 1>
  changedLines: Array<0 | 1>
}

export type Report = {
  oneSentence: string
  hexagramAnalysis: string
  zodiacAnalysis?: string
  realityAnalysis: string
  finalAdvice: string
  finalAdviceItems: string[]
  riskNotice?: string
  endingBrandSentence: string
}

export type AskRecord = {
  id: string
  question: string
  category: AskCategory
  birthDate?: string
  zodiacSign?: string
  askTime: string
  divination: DivinationResult
  report: Report
  isSaved: boolean
  isFavorite: boolean
  createdAt: string
  updatedAt: string
}

export type PendingAsk = {
  id: string
  question: string
  category: AskCategory
  birthDate?: string
  askTime: string
}
