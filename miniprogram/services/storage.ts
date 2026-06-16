import type { AskRecord } from '../types/index'

const RECORDS_KEY = 'kwcf_records'
const LATEST_KEY = 'kwcf_latest_record'
const PENDING_KEY = 'kwcf_pending_ask'

export function getRecords(): AskRecord[] {
  return wx.getStorageSync(RECORDS_KEY) || []
}

export function getRecordById(id: string): AskRecord | undefined {
  return getRecords().find((record) => record.id === id)
}

export function saveRecord(record: AskRecord): AskRecord {
  const records = getRecords()
  const nextRecord = {
    ...record,
    isSaved: true,
    updatedAt: new Date().toISOString()
  }
  const index = records.findIndex((item) => item.id === nextRecord.id)
  if (index >= 0) {
    records[index] = nextRecord
  } else {
    records.unshift(nextRecord)
  }
  wx.setStorageSync(RECORDS_KEY, records)
  wx.setStorageSync(LATEST_KEY, nextRecord)
  return nextRecord
}

export function setLatestRecord(record: AskRecord): void {
  wx.setStorageSync(LATEST_KEY, record)
}

export function getLatestRecord(): AskRecord | undefined {
  return wx.getStorageSync(LATEST_KEY)
}

export function clearPendingAsk(): void {
  wx.removeStorageSync(PENDING_KEY)
}

export function toggleFavorite(id: string): AskRecord | undefined {
  const records = getRecords()
  const index = records.findIndex((item) => item.id === id)
  if (index < 0) return undefined
  records[index] = {
    ...records[index],
    isFavorite: !records[index].isFavorite,
    updatedAt: new Date().toISOString()
  }
  wx.setStorageSync(RECORDS_KEY, records)
  return records[index]
}

export const STORAGE_KEYS = {
  pending: PENDING_KEY,
  latest: LATEST_KEY,
  records: RECORDS_KEY
}
