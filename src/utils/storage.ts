import type { QuestStatus, QuestStatusMap } from '../types/quest'

/** LocalStorage に保存する際のキー名 */
const STORAGE_KEY = 'ff14-msq-tracker:statuses:v1'

/** 有効なステータス値の一覧（破損データ検出用） */
const VALID_STATUSES: ReadonlySet<string> = new Set<QuestStatus>([
  'not_started',
  'in_progress',
  'completed',
])

/**
 * LocalStorage からクエスト進捗マップを安全に読み込む
 * データが存在しない場合や破損している場合は空オブジェクトを返す
 */
export function loadQuestStatuses(): QuestStatusMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {}
    }

    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {}
    }

    const sanitized: QuestStatusMap = {}
    for (const [questId, status] of Object.entries(parsed)) {
      if (
        typeof status === 'string' &&
        VALID_STATUSES.has(status) &&
        status !== 'not_started'
      ) {
        sanitized[questId] = status as QuestStatus
      }
    }
    return sanitized
  } catch {
    // JSON パース失敗やストレージアクセス制限時は初期状態へフォールバックする
    return {}
  }
}

/**
 * クエスト進捗マップを LocalStorage へ保存する
 * 未完了（デフォルト状態）のエントリは省いてコンパクトに保持する
 */
export function saveQuestStatuses(statuses: QuestStatusMap): boolean {
  try {
    const compact: QuestStatusMap = {}
    for (const [questId, status] of Object.entries(statuses)) {
      if (status !== 'not_started') {
        compact[questId] = status
      }
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact))
    return true
  } catch {
    // 容量超過やプライベートブラウズ制限等で保存に失敗してもアプリを落とさない
    return false
  }
}
