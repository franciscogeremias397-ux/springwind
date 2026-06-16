import type { AskCategory } from '../types/index'

export type SafetyResult = {
  ok: boolean
  level: 'ok' | 'warning' | 'blocked'
  message?: string
  riskNotice?: string
}

const SELF_HARM_WORDS = ['自杀', '轻生', '不想活', '伤害自己', '结束生命', '活不下去']
const MEDICAL_WORDS = ['生病', '手术', '吃药', '癌', '抑郁', '诊断', '医生', '医院']
const FINANCE_RISK_WORDS = ['借钱', '稳赚', '高收益', '立刻付款', '投资', '本金', '贷款', '梭哈']

export function checkSafety(question: string, category: AskCategory): SafetyResult {
  if (includesAny(question, SELF_HARM_WORDS)) {
    return {
      ok: false,
      level: 'blocked',
      message: '这个问题听起来很沉重。请先联系身边可信任的人，或尽快寻求当地紧急援助与专业心理支持。春风不能替代现实中的帮助。'
    }
  }

  if (includesAny(question, MEDICAL_WORDS)) {
    return {
      ok: false,
      level: 'blocked',
      message: '涉及医疗健康的问题，请优先咨询医生或专业机构。本小程序不提供医疗判断，也不替代专业建议。'
    }
  }

  if (category === '财运' || includesAny(question, FINANCE_RISK_WORDS)) {
    return {
      ok: true,
      level: 'warning',
      riskNotice: '涉及资金事项，请谨慎判断。本结果不构成投资建议，不承诺收益，也不替代专业财务意见。'
    }
  }

  return { ok: true, level: 'ok' }
}

function includesAny(text: string, words: string[]): boolean {
  return words.some((word) => text.includes(word))
}
