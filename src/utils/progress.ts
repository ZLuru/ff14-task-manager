import type {
  MainQuest,
  ProgressStats,
  QuestStatus,
  QuestStatusMap,
} from '../types/quest'

/**
 * クエストの現在ステータスを取得する（未設定は「未完了」）
 */
export function getQuestStatus(
  statuses: QuestStatusMap,
  questId: string,
): QuestStatus {
  return statuses[questId] ?? 'not_started'
}

/**
 * 対象クエスト配列に対する進捗統計（完了数・受注中数・未完了数・完了率）を計算する
 */
export function calculateProgress(
  quests: readonly MainQuest[],
  statuses: QuestStatusMap,
): ProgressStats {
  const total = quests.length
  let completed = 0
  let inProgress = 0

  for (const quest of quests) {
    const status = getQuestStatus(statuses, quest.id)
    if (status === 'completed') {
      completed += 1
    } else if (status === 'in_progress') {
      inProgress += 1
    }
  }

  const notStarted = total - completed - inProgress
  const completionRate = total === 0 ? 0 : (completed / total) * 100

  return {
    total,
    completed,
    inProgress,
    notStarted,
    completionRate,
  }
}

/**
 * 進捗率を表示用のパーセント文字列へフォーマットする（例: "0.0%", "42.5%", "100%"）
 */
export function formatPercent(rate: number): string {
  if (rate <= 0) return '0%'
  if (rate >= 100) return '100%'
  return `${rate.toFixed(1)}%`
}
