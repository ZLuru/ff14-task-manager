import { useMemo, useState } from 'react'
import type {
  DailyPlanSnapshot,
  ExpansionId,
  ExpansionMeta,
  MainQuest,
  QuestStatusMap,
} from '../types/quest'
import {
  DEFAULT_RELEASE_DATE,
  calculateRemainingDays,
  formatJapaneseDate,
  getPreviousDateString,
  isValidIsoDate,
} from '../utils/dailyPlan'
import { getQuestStatus } from '../utils/progress'

/** サイドバー内に一覧表示する今日クエストの上限（期限直前で大量になった際の負荷防止） */
const MAX_VISIBLE_TODAY_ITEMS = 25

interface DailyGoalSidebarProps {
  /** 本日のローカル日付（YYYY-MM-DD） */
  todayStr: string
  /** 設定中の発売日（YYYY-MM-DD） */
  releaseDate: string
  /** 現在の目標スナップショット */
  dailyPlan: DailyPlanSnapshot
  /** 全メインクエスト一覧 */
  allQuests: readonly MainQuest[]
  /** 拡張メタ情報一覧 */
  expansions: readonly ExpansionMeta[]
  /** 現在のクエストステータスマップ */
  statuses: QuestStatusMap
  /** 発売日変更ハンドラ */
  onChangeReleaseDate: (nextReleaseDate: string) => void
  /** 現在の残りクエスト数から今日の目標を手動再計算するハンドラ */
  onRecalculatePlan: () => void
  /** クエストクリック時に中央テーブルの該当行へジャンプするハンドラ */
  onJumpToQuest: (quest: MainQuest) => void
}

/**
 * 画面右側に常時固定表示する『白銀のワンダラー』完走プランサイドバー
 */
export function DailyGoalSidebar({
  todayStr,
  releaseDate,
  dailyPlan,
  allQuests,
  expansions,
  statuses,
  onChangeReleaseDate,
  onRecalculatePlan,
  onJumpToQuest,
}: DailyGoalSidebarProps) {
  const [isEditingDate, setIsEditingDate] = useState(false)
  const [draftDate, setDraftDate] = useState(releaseDate)

  const questMap = useMemo(() => {
    const map = new Map<string, MainQuest>()
    for (const quest of allQuests) {
      map.set(quest.id, quest)
    }
    return map
  }, [allQuests])

  const expansionMap = useMemo(() => {
    const map = new Map<ExpansionId, ExpansionMeta>()
    for (const exp of expansions) {
      map.set(exp.id, exp)
    }
    return map
  }, [expansions])

  // 発売日前日（完了期限）と残り日数
  const deadlineDate = getPreviousDateString(releaseDate)
  const remainingDays = calculateRemainingDays(todayStr, releaseDate)

  // 全体の残りクエスト総数（受注中＋未完了）
  const totalRemainingCount = useMemo(
    () =>
      allQuests.filter((q) => getQuestStatus(statuses, q.id) !== 'completed')
        .length,
    [allQuests, statuses],
  )

  // 本日の目標クエスト一覧と達成状況
  const targetQuests = useMemo(
    () =>
      dailyPlan.targetQuestIds
        .map((id) => questMap.get(id))
        .filter((q): q is MainQuest => Boolean(q)),
    [dailyPlan.targetQuestIds, questMap],
  )

  const completedInTarget = useMemo(
    () =>
      targetQuests.filter(
        (q) => getQuestStatus(statuses, q.id) === 'completed',
      ).length,
    [targetQuests, statuses],
  )

  const targetTotal = targetQuests.length
  const remainingToday = Math.max(0, targetTotal - completedInTarget)
  const todayProgressRate =
    targetTotal === 0 ? 100 : (completedInTarget / targetTotal) * 100

  // 今日のゴール地点（目標リストの最後のクエスト）
  const goalQuest =
    targetQuests.length > 0 ? targetQuests[targetQuests.length - 1] : null
  const goalExpansion = goalQuest
    ? expansionMap.get(goalQuest.expansionId)
    : undefined

  // 明日以降のペース目安（現在の残り件数 ÷ 残り日数）
  const pacePerDay =
    remainingDays > 0 ? totalRemainingCount / remainingDays : totalRemainingCount

  const handleToggleDateEdit = () => {
    setDraftDate(releaseDate)
    setIsEditingDate((prev) => !prev)
  }

  const handleApplyDate = () => {
    if (!isValidIsoDate(draftDate)) return
    onChangeReleaseDate(draftDate)
    setIsEditingDate(false)
  }

  const handleResetDefaultDate = () => {
    setDraftDate(DEFAULT_RELEASE_DATE)
    onChangeReleaseDate(DEFAULT_RELEASE_DATE)
    setIsEditingDate(false)
  }

  const isAllCompleted = totalRemainingCount === 0
  const isTodayCompleted = !isAllCompleted && targetTotal > 0 && remainingToday === 0
  const visibleTodayQuests = targetQuests.slice(0, MAX_VISIBLE_TODAY_ITEMS)
  const hiddenCount = Math.max(0, targetQuests.length - visibleTodayQuests.length)

  return (
    <aside
      className="daily-sidebar"
      aria-label="白銀のワンダラー 完走プラン"
    >
      {/* カウントダウン＆目標日カード */}
      <section className="progress-card daily-countdown-card">
        <div className="daily-card-top">
          <span className="daily-eyebrow">ROAD TO LAUNCH</span>
          <h2 className="progress-card-title">白銀のワンダラー 完走プラン</h2>
          <p className="daily-today-label">
            本日：{formatJapaneseDate(todayStr)}
          </p>
        </div>

        <div className="countdown-box">
          {remainingDays > 0 ? (
            <>
              <span className="countdown-caption">完了期限まで あと</span>
              <div className="countdown-number-row">
                <strong className="countdown-number">{remainingDays}</strong>
                <span className="countdown-unit">日</span>
              </div>
              <span className="countdown-sub">
                期限：{formatJapaneseDate(deadlineDate)} まで（発売：
                {formatJapaneseDate(releaseDate)}）
              </span>
            </>
          ) : (
            <>
              <span className="countdown-caption countdown-overdue">
                {remainingDays === 0 ? '本日が目標発売日です' : '目標日を経過しました'}
              </span>
              <span className="countdown-sub">
                設定発売日：{formatJapaneseDate(releaseDate)}
              </span>
            </>
          )}
        </div>

        <div className="release-date-controls">
          <button
            type="button"
            className="btn-text-subtle"
            onClick={handleToggleDateEdit}
          >
            {isEditingDate ? '目標日の変更を閉じる' : '目標日を変更'}
          </button>
        </div>

        {isEditingDate && (
          <div className="date-editor">
            <label className="date-editor-label" htmlFor="release-date-input">
              発売予定日（前日までを期限として計算）
            </label>
            <input
              id="release-date-input"
              type="date"
              className="date-input"
              value={draftDate}
              onChange={(e) => setDraftDate(e.target.value)}
            />
            <div className="date-editor-actions">
              <button
                type="button"
                className="btn-date-apply"
                disabled={!isValidIsoDate(draftDate)}
                onClick={handleApplyDate}
              >
                変更して再計算
              </button>
              {releaseDate !== DEFAULT_RELEASE_DATE && (
                <button
                  type="button"
                  className="btn-date-reset"
                  onClick={handleResetDefaultDate}
                >
                  2027/2/19 に戻す
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 本日のゴール＆ノルマ進捗カード */}
      <section className="progress-card daily-goal-card">
        <div className="daily-goal-header">
          <div>
            <span className="daily-eyebrow daily-eyebrow-goal">TODAY&apos;S GOAL</span>
            <h2 className="progress-card-title">今日の目標</h2>
          </div>
          {!isAllCompleted && targetTotal > 0 && (
            <span
              className={`daily-count-badge ${
                isTodayCompleted ? 'is-done' : ''
              }`}
            >
              {isTodayCompleted ? '達成！' : `あと ${remainingToday} 件`}
            </span>
          )}
        </div>

        {isAllCompleted ? (
          <div className="daily-complete-banner is-grand">
            <strong>全メインクエスト完了！</strong>
            <p>
              漆黒・暁月・黄金の全ストーリーを制覇しました。『白銀のワンダラー』を迎える準備は万端です！
            </p>
          </div>
        ) : targetTotal === 0 ? (
          <div className="daily-complete-banner">
            <strong>今日の目標がありません</strong>
            <p>
              残り {totalRemainingCount} 件のクエストがあります。下のボタンから目標を再計算できます。
            </p>
          </div>
        ) : (
          <>
            {/* 今日のノルマ進捗バー */}
            <div className="daily-progress-block">
              <div className="daily-progress-labels">
                <span>本日の達成度</span>
                <strong>
                  {completedInTarget} / {targetTotal} 件
                </strong>
              </div>
              <div className="daily-progress-track" aria-hidden="true">
                <div
                  className={`daily-progress-fill ${
                    isTodayCompleted ? 'is-done' : ''
                  }`}
                  style={{ width: `${Math.min(100, todayProgressRate)}%` }}
                />
              </div>
            </div>

            {isTodayCompleted ? (
              <div className="daily-complete-banner">
                <strong>本日のノルマ達成！</strong>
                <p>
                  今日の目標（{targetTotal} 件）をすべてクリアしました。日付が変わると残り {totalRemainingCount} 件から次の目標を自動計算します。
                </p>
              </div>
            ) : (
              goalQuest && (
                <button
                  type="button"
                  className="goal-highlight-btn"
                  style={
                    {
                      '--goal-accent':
                        goalExpansion?.accentColor ?? 'var(--accent-gold)',
                    } as React.CSSProperties
                  }
                  onClick={() => onJumpToQuest(goalQuest)}
                  title="クリックして一覧表の該当クエストへ移動"
                >
                  <span className="goal-highlight-label">
                    今日はここまで進めよう ↗
                  </span>
                  <span className="goal-highlight-meta">
                    {goalExpansion?.shortName} [{goalQuest.patch}] #
                    {goalQuest.order}
                  </span>
                  <strong className="goal-highlight-name">
                    {goalQuest.name}
                  </strong>
                </button>
              )
            )}

            {/* 今日の対象クエスト一覧 */}
            <div className="today-quest-list-wrap">
              <span className="today-list-heading">今日の対象クエスト</span>
              <ul className="today-quest-list">
                {visibleTodayQuests.map((quest) => {
                  const status = getQuestStatus(statuses, quest.id)
                  const exp = expansionMap.get(quest.expansionId)
                  const isGoal = goalQuest?.id === quest.id
                  return (
                    <li key={quest.id}>
                      <button
                        type="button"
                        className={`today-quest-item status-${status} ${
                          isGoal ? 'is-goal' : ''
                        }`}
                        onClick={() => onJumpToQuest(quest)}
                      >
                        <span
                          className={`today-status-mark mark-${status}`}
                          aria-hidden="true"
                        >
                          {status === 'completed'
                            ? '✓'
                            : status === 'in_progress'
                              ? '●'
                              : ''}
                        </span>
                        <span className="today-quest-meta">
                          {exp?.shortName} #{quest.order}
                        </span>
                        <span className="today-quest-name">{quest.name}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              {hiddenCount > 0 && (
                <p className="today-list-more">ほか {hiddenCount} 件</p>
              )}
            </div>
          </>
        )}

        {/* フッター：ペース目安と手動再計算 */}
        <div className="daily-footer">
          {!isAllCompleted && (
            <div className="daily-pace-info">
              <span>全残り {totalRemainingCount} 件</span>
              {remainingDays > 0 && (
                <span>目安 約 {pacePerDay.toFixed(1)} 件/日</span>
              )}
            </div>
          )}
          <button
            type="button"
            className="btn-recalculate"
            onClick={onRecalculatePlan}
            title="現在の未完了クエスト数と残り日数から今日の目標を引き直します"
          >
            今の残数で再計算
          </button>
        </div>
      </section>
    </aside>
  )
}
