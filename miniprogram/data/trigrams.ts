import type { TrigramName } from '../types/index'

export type TrigramInfo = {
  name: TrigramName
  element: '金' | '木' | '水' | '火' | '土'
  image: string
  lines: Array<0 | 1>
}

export const TRIGRAM_BY_REMAINDER: Record<number, TrigramName> = {
  1: '乾',
  2: '兑',
  3: '离',
  4: '震',
  5: '巽',
  6: '坎',
  7: '艮',
  0: '坤'
}

export const TRIGRAMS: Record<TrigramName, TrigramInfo> = {
  乾: { name: '乾', element: '金', image: '天', lines: [1, 1, 1] },
  兑: { name: '兑', element: '金', image: '泽', lines: [1, 1, 0] },
  离: { name: '离', element: '火', image: '火', lines: [1, 0, 1] },
  震: { name: '震', element: '木', image: '雷', lines: [1, 0, 0] },
  巽: { name: '巽', element: '木', image: '风', lines: [0, 1, 1] },
  坎: { name: '坎', element: '水', image: '水', lines: [0, 1, 0] },
  艮: { name: '艮', element: '土', image: '山', lines: [0, 0, 1] },
  坤: { name: '坤', element: '土', image: '地', lines: [0, 0, 0] }
}

export const LINE_TO_TRIGRAM = Object.keys(TRIGRAMS).reduce((map, key) => {
  const trigram = TRIGRAMS[key as TrigramName]
  map[trigram.lines.join('')] = trigram.name
  return map
}, {} as Record<string, TrigramName>)

export const GENERATING: Record<string, string> = {
  木: '火',
  火: '土',
  土: '金',
  金: '水',
  水: '木'
}

export const OVERCOMING: Record<string, string> = {
  木: '土',
  土: '水',
  水: '火',
  火: '金',
  金: '木'
}
