import type {
  DailyPlanSnapshot,
  MainQuest,
  QuestStatusMap,
} from '../types/quest'
import { getQuestStatus } from './progress'

/** 『白銀のワンダラー』デフォルト発売日（YYYY-MM-DD） */
export const DEFAULT_RELEASE_DATE = '2027-02-19'

/** 発売日設定の LocalStorage キー */
const RELEASE_DATE_STORAGE_KEY = 'ff14-msq-tracker:release-date:v1'

/** 日次プランスナップショットの LocalStorage キー */
const DAILY_PLAN_STORAGE_KEY = 'ff14-msq-tracker:daily-plan:v1'

/** YYYY-MM-DD 形式の厳密チェック用正規表現 */
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/** 1日あたりのミリ秒数 */
const MS_PER_DAY = 24 * 60 * 60 * 1000

/**
 * Date オブジェクトからローカルタイムゾーン基準の YYYY-MM-DD 文字列を返す
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * YYYY-MM-DD 文字列が実在する日付かを検証する
 */
export function isValidIsoDate(dateStr: string): boolean {
  if (!ISO_DATE_PATTERN.test(dateStr)) return false
  const [y, m, d] = dateStr.split('-').map(Number)
  const check = new Date(Date.UTC(y, m - 1, d))
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  )
}

/**
 * YYYY-MM-DD 文字列を UTC 基準の日数番号へ変換する（夏時間やタイムゾーン差による誤差を防止）
 */
function toDayNumber(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number)
  return Math.floor(Date.UTC(y, m - 1, d) / MS_PER_DAY)
}

/**
 * 指定日（YYYY-MM-DD）の前日を YYYY-MM-DD で返す（発売日前日の完了期限表示用）
 */
export function getPreviousDateString(dateStr: string): string {
  if (!isValidIsoDate(dateStr)) return dateStr
  const [y, m, d] = dateStr.split('-').map(Number)
  const prev = new Date(Date.UTC(y, m - 1, d - 1))
  const py = prev.getUTCFullYear()
  const pm = String(prev.getUTCMonth() + 1).padStart(2, '0')
  const pd = String(prev.getUTCDate()).padStart(2, '0')
  return `${py}-${pm}-${pd}`
}

/**
 * YYYY-MM-DD を日本語表記（例: "2027年2月19日"）へ整形する
 */
export function formatJapaneseDate(dateStr: string): string {
  if (!isValidIsoDate(dateStr)) return dateStr
  const [y, m, d] = dateStr.split('-').map(Number)
  return `${y}年${m}月${d}日`
}

/**
 * 今日から「発売日の前日」までに残されている日数（今日を含む）を算出する
 * 例: 発売日が 2/19（期限 2/18）のとき、2/18 は残り 1 日、2/17 は残り 2 日、2/19 当日以降は 0 以下
 */
export function calculateRemainingDays(
  todayStr: string,
  releaseDateStr: string,
): number {
  if (!isValidIsoDate(todayStr) || !isValidIsoDate(releaseDateStr)) {
    return 0
  }
  return toDayNumber(releaseDateStr) - toDayNumber(todayStr)
}

/**
 * 受注中＋未完了（完了以外）の残りクエストを進行順で抽出する
 * 受注中クエストが存在する場合は、ストーリー上で最初の受注中クエスト以降を優先して並べる
 */
export function getRemainingQuestsInOrder(
  allQuests: readonly MainQuest[],
  statuses: QuestStatusMap,
): MainQuest[] {
  const uncompleted = allQuests.filter(
    (quest) => getQuestStatus(statuses, quest.id) !== 'completed',
  )
  const firstInProgressIdx = uncompleted.findIndex(
    (quest) => getQuestStatus(statuses, quest.id) === 'in_progress',
  )

  if (firstInProgressIdx <= 0) {
    return uncompleted
  }

  // 受注中クエストがある場合、それを先頭に置きつつ取りこぼした未完了も後ろに保持する
  return [
    ...uncompleted.slice(firstInProgressIdx),
    ...uncompleted.slice(0, firstInProgressIdx),
  ]
}

/**
 * 現在の残りクエストと残り日数から「今日の目標スナップショット」を新規作成する
 */
export function buildDailyPlanSnapshot(
  allQuests: readonly MainQuest[],
  statuses: QuestStatusMap,
  todayStr: string,
  releaseDateStr: string,
): DailyPlanSnapshot {
  const remainingQuests = getRemainingQuestsInOrder(allQuests, statuses)
  const remainingDays = calculateRemainingDays(todayStr, releaseDateStr)
  const remainingCount = remainingQuests.length

  let targetCount = 0
  if (remainingCount > 0) {
    if (remainingDays <= 0) {
      // 発売日当日以降になった場合は残りすべてを対象とする
      targetCount = remainingCount
    } else {
      targetCount = Math.min(
        remainingCount,
        Math.ceil(remainingCount / remainingDays),
      )
    }
  }

  return {
    date: todayStr,
    releaseDate: releaseDateStr,
    targetQuestIds: remainingQuests.slice(0, targetCount).map((q) => q.id),
    initialRemainingCount: remainingCount,
    initialRemainingDays: remainingDays,
  }
}

/**
 * 保存済みの発売日設定を LocalStorage から安全に読み込む
 */
export function loadReleaseDate(): string {
  try {
    const raw = window.localStorage.getItem(RELEASE_DATE_STORAGE_KEY)
    if (raw && isValidIsoDate(raw)) {
      return raw
    }
    return DEFAULT_RELEASE_DATE
  } catch {
    return DEFAULT_RELEASE_DATE
  }
}

/**
 * 発売日設定を LocalStorage へ保存する
 */
export function saveReleaseDate(releaseDate: string): boolean {
  try {
    window.localStorage.setItem(RELEASE_DATE_STORAGE_KEY, releaseDate)
    return true
  } catch {
    return false
  }
}

/**
 * 保存済みの日次プランスナップショットを LocalStorage から安全に読み込む
 */
export function loadDailyPlanSnapshot(): DailyPlanSnapshot | null {
  try {
    const raw = window.localStorage.getItem(DAILY_PLAN_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null
    }

    const candidate = parsed as Partial<DailyPlanSnapshot>
    if (
      typeof candidate.date !== 'string' ||
      !isValidIsoDate(candidate.date) ||
      typeof candidate.releaseDate !== 'string' ||
      !isValidIsoDate(candidate.releaseDate) ||
      !Array.isArray(candidate.targetQuestIds) ||
      !candidate.targetQuestIds.every((id) => typeof id === 'string') ||
      typeof candidate.initialRemainingCount !== 'number' ||
      typeof candidate.initialRemainingDays !== 'number'
    ) {
      return null
    }

    return {
      date: candidate.date,
      releaseDate: candidate.releaseDate,
      targetQuestIds: candidate.targetQuestIds,
      initialRemainingCount: candidate.initialRemainingCount,
      initialRemainingDays: candidate.initialRemainingDays,
    }
  } catch {
    return null
  }
}

/**
 * 日次プランスナップショットを LocalStorage へ保存する
 */
export function saveDailyPlanSnapshot(snapshot: DailyPlanSnapshot): boolean {
  try {
    window.localStorage.setItem(
      DAILY_PLAN_STORAGE_KEY,
      JSON.stringify(snapshot),
    )
    return true
  } catch {
    return false
  }
}
