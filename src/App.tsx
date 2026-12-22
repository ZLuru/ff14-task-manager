import { useEffect, useMemo, useRef, useState } from 'react'
import { DailyGoalSidebar } from './components/DailyGoalSidebar'
import { ProgressOverview } from './components/ProgressOverview'
import { QuestTable } from './components/QuestTable'
import { EXPANSIONS, MAIN_QUESTS } from './data/quests'
import type {
  DailyPlanSnapshot,
  ExpansionId,
  MainQuest,
  ProgressStats,
  QuestStatus,
  QuestStatusMap,
} from './types/quest'
import {
  buildDailyPlanSnapshot,
  getLocalDateString,
  loadDailyPlanSnapshot,
  loadReleaseDate,
  saveDailyPlanSnapshot,
  saveReleaseDate,
} from './utils/dailyPlan'
import { calculateProgress } from './utils/progress'
import { loadQuestStatuses, saveQuestStatuses } from './utils/storage'
import './App.css'

/** 一括操作の取り消し（Undo）用スナップショット */
interface UndoState {
  /** トーストに表示する操作メッセージ */
  message: string
  /** 操作前のステータスマップ */
  previousStatuses: QuestStatusMap
}

/**
 * 起動時に有効な日次プランを復元または新規生成する
 * 日付または発売日が異なれば自動で再計算して保存する
 */
function initializeDailyPlan(
  statuses: QuestStatusMap,
  todayStr: string,
  releaseDate: string,
): DailyPlanSnapshot {
  const saved = loadDailyPlanSnapshot()
  if (
    saved &&
    saved.date === todayStr &&
    saved.releaseDate === releaseDate
  ) {
    return saved
  }
  const fresh = buildDailyPlanSnapshot(
    MAIN_QUESTS,
    statuses,
    todayStr,
    releaseDate,
  )
  saveDailyPlanSnapshot(fresh)
  return fresh
}

/**
 * FF14 メインストーリー進捗管理アプリのルートコンポーネント
 */
function App() {
  const [statuses, setStatuses] = useState<QuestStatusMap>(() =>
    loadQuestStatuses(),
  )
  const [todayStr, setTodayStr] = useState<string>(() => getLocalDateString())
  const [releaseDate, setReleaseDate] = useState<string>(() =>
    loadReleaseDate(),
  )
  const [dailyPlan, setDailyPlan] = useState<DailyPlanSnapshot>(() =>
    initializeDailyPlan(loadQuestStatuses(), getLocalDateString(), loadReleaseDate()),
  )
  const [selectedExpansion, setSelectedExpansion] =
    useState<ExpansionId>('shadowbringers')
  const [highlightedQuestId, setHighlightedQuestId] = useState<string | null>(
    null,
  )
  const [storageWarning, setStorageWarning] = useState<boolean>(false)
  const [undoState, setUndoState] = useState<UndoState | null>(null)

  // 最新状態を参照するための Ref（日付変更時のタイマー／フォーカス検知で使用）
  const latestStateRef = useRef({ statuses, todayStr, releaseDate })
  useEffect(() => {
    latestStateRef.current = { statuses, todayStr, releaseDate }
  }, [statuses, todayStr, releaseDate])

  // クエストテーブルの絞り込み解除を呼び出すための Ref
  const resetTableFiltersRef = useRef<(() => void) | null>(null)
  const highlightTimerRef = useRef<number | null>(null)

  // アプリを開いたまま日付が変わった場合やタブ復帰時に自動で再計算する
  useEffect(() => {
    const syncDateIfChanged = () => {
      const currentDate = getLocalDateString()
      const { statuses: curStatuses, todayStr: prevDate, releaseDate: curRelease } =
        latestStateRef.current
      if (currentDate !== prevDate) {
        setTodayStr(currentDate)
        const nextPlan = buildDailyPlanSnapshot(
          MAIN_QUESTS,
          curStatuses,
          currentDate,
          curRelease,
        )
        setDailyPlan(nextPlan)
        const saved = saveDailyPlanSnapshot(nextPlan)
        if (!saved) setStorageWarning(true)
      }
    }

    const intervalId = window.setInterval(syncDateIfChanged, 60_000)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncDateIfChanged()
      }
    }

    window.addEventListener('focus', syncDateIfChanged)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.clearInterval(intervalId)
      window.removeEventListener('focus', syncDateIfChanged)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  // アンマウント時にハイライト用タイマーを掃除する
  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current)
      }
    }
  }, [])

  /** ステータスを更新し、LocalStorage への永続化と Undo 状態を反映する */
  const applyStatuses = (
    nextStatuses: QuestStatusMap,
    undoMessage?: string,
  ) => {
    const previousStatuses = statuses
    setStatuses(nextStatuses)
    const saved = saveQuestStatuses(nextStatuses)
    setStorageWarning(!saved)
    setUndoState(
      undoMessage ? { message: undoMessage, previousStatuses } : null,
    )
  }

  // 拡張IDごとにクエスト配列を事前にグルーピング
  const questsByExpansion = useMemo(() => {
    const grouped: Record<ExpansionId, MainQuest[]> = {
      shadowbringers: [],
      endwalker: [],
      dawntrail: [],
    }
    for (const quest of MAIN_QUESTS) {
      grouped[quest.expansionId].push(quest)
    }
    return grouped
  }, [])

  // 全体進捗（3ストーリー合計）の計算
  const totalProgress = useMemo(
    () => calculateProgress(MAIN_QUESTS, statuses),
    [statuses],
  )

  // 各拡張（漆黒・暁月・黄金）ごとの進捗計算
  const expansionProgressMap = useMemo<Record<ExpansionId, ProgressStats>>(
    () => ({
      shadowbringers: calculateProgress(
        questsByExpansion.shadowbringers,
        statuses,
      ),
      endwalker: calculateProgress(questsByExpansion.endwalker, statuses),
      dawntrail: calculateProgress(questsByExpansion.dawntrail, statuses),
    }),
    [questsByExpansion, statuses],
  )

  /** 単一クエストのステータスを更新する */
  const handleChangeStatus = (questId: string, status: QuestStatus) => {
    const next = { ...statuses }
    if (status === 'not_started') {
      delete next[questId]
    } else {
      next[questId] = status
    }
    applyStatuses(next)
  }

  /** 同拡張の 1 番目から対象クエストまでを一括で完了にする */
  const handleCompleteUpTo = (targetQuest: MainQuest) => {
    const expansion = EXPANSIONS.find((e) => e.id === targetQuest.expansionId)!
    const targetList = questsByExpansion[targetQuest.expansionId]
    const next = { ...statuses }

    for (const quest of targetList) {
      if (quest.order <= targetQuest.order) {
        next[quest.id] = 'completed'
      }
    }

    applyStatuses(
      next,
      `${expansion.shortName} #1〜#${targetQuest.order}「${targetQuest.name}」までを完了にしました`,
    )
  }

  /** 指定拡張の全クエストを一括で完了または未完了にする */
  const handleBulkUpdateExpansion = (
    expansionId: ExpansionId,
    status: QuestStatus,
  ) => {
    const expansion = EXPANSIONS.find((e) => e.id === expansionId)!
    const targetList = questsByExpansion[expansionId]
    const next = { ...statuses }

    for (const quest of targetList) {
      if (status === 'not_started') {
        delete next[quest.id]
      } else {
        next[quest.id] = status
      }
    }

    const message =
      status === 'completed'
        ? `${expansion.name}の全クエストを完了にしました`
        : `${expansion.name}の進行状況を未完了に戻しました`
    applyStatuses(next, message)
  }

  /** 直前の一括操作を取り消す */
  const handleUndo = () => {
    if (!undoState) return
    const previous = undoState.previousStatuses
    setStatuses(previous)
    const saved = saveQuestStatuses(previous)
    setStorageWarning(!saved)
    setUndoState(null)
  }

  /** 目標発売日を変更し、新しい期限で今日のプランを即座に再計算する */
  const handleChangeReleaseDate = (nextReleaseDate: string) => {
    const currentDate = getLocalDateString()
    setTodayStr(currentDate)
    setReleaseDate(nextReleaseDate)
    const savedDate = saveReleaseDate(nextReleaseDate)
    const nextPlan = buildDailyPlanSnapshot(
      MAIN_QUESTS,
      statuses,
      currentDate,
      nextReleaseDate,
    )
    setDailyPlan(nextPlan)
    const savedPlan = saveDailyPlanSnapshot(nextPlan)
    if (!savedDate || !savedPlan) {
      setStorageWarning(true)
    }
  }

  /** 現在の残りクエスト数と本日の日付から今日の目標を手動再計算する */
  const handleRecalculatePlan = () => {
    const currentDate = getLocalDateString()
    setTodayStr(currentDate)
    const nextPlan = buildDailyPlanSnapshot(
      MAIN_QUESTS,
      statuses,
      currentDate,
      releaseDate,
    )
    setDailyPlan(nextPlan)
    const saved = saveDailyPlanSnapshot(nextPlan)
    if (!saved) {
      setStorageWarning(true)
    }
  }

  /** サイドバーや受注中バナーのクエスト選択時に該当行へスムーズ移動する */
  const handleJumpToQuest = (quest: MainQuest) => {
    const isSameExpansion = quest.expansionId === selectedExpansion
    const existingRow = isSameExpansion
      ? document.getElementById(`quest-row-${quest.id}`)
      : null

    if (!isSameExpansion) {
      setSelectedExpansion(quest.expansionId)
    }
    // すでに現在の絞り込み内に表示されている行なら絞り込みを維持し、隠れている場合のみ解除する
    if (!existingRow) {
      resetTableFiltersRef.current?.()
    }

    setHighlightedQuestId(quest.id)

    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current)
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedQuestId(null)
    }, 2200)

    if (existingRow) {
      existingRow.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    // タブ切り替え・絞り込み解除の再描画完了を待ってから該当行へスクロールする
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`quest-row-${quest.id}`)
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      })
    })
  }

  // 現在開いている拡張のメタ情報
  const currentExpansion = EXPANSIONS.find(
    (exp) => exp.id === selectedExpansion,
  )!

  // 本日のゴール地点となるクエストID
  const todayGoalQuestId =
    dailyPlan.targetQuestIds.length > 0
      ? dailyPlan.targetQuestIds[dailyPlan.targetQuestIds.length - 1]
      : null

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <div>
            <p className="app-kicker">FINAL FANTASY XIV</p>
            <h1 className="app-title">メインストーリー進捗管理</h1>
            <p className="app-subtitle">
              漆黒のヴィランズ・暁月のフィナーレ・黄金のレガシーの全メインクエスト進行状況を管理
            </p>
          </div>
          <div
            className="storage-pill"
            title="変更はブラウザの LocalStorage に自動保存されます"
          >
            <span className="storage-dot" />
            自動保存オン
          </div>
        </div>
      </header>

      <main className="app-main">
        {storageWarning && (
          <div className="warning-banner" role="alert">
            ブラウザの保存領域（LocalStorage）への書き込みに失敗しました。ページを再読み込みすると変更が保持されない場合があります。
          </div>
        )}

        <div className="app-workspace">
          {/* 左側固定サイドバー：全体進捗＋現在開いているメインストーリーの円グラフ */}
          <ProgressOverview
            totalProgress={totalProgress}
            currentExpansion={currentExpansion}
            currentExpansionProgress={expansionProgressMap[selectedExpansion]}
          />

          {/* 中央メイン領域：メインクエスト一覧テーブル */}
          <QuestTable
            expansions={EXPANSIONS}
            selectedExpansion={selectedExpansion}
            quests={questsByExpansion[selectedExpansion]}
            expansionProgressMap={expansionProgressMap}
            statuses={statuses}
            todayGoalQuestId={todayGoalQuestId}
            highlightedQuestId={highlightedQuestId}
            registerResetFilters={(fn) => {
              resetTableFiltersRef.current = fn
            }}
            onSelectExpansion={setSelectedExpansion}
            onChangeStatus={handleChangeStatus}
            onCompleteUpTo={handleCompleteUpTo}
            onBulkUpdateExpansion={handleBulkUpdateExpansion}
            onJumpToQuest={handleJumpToQuest}
          />

          {/* 右側固定サイドバー：白銀のワンダラー完走プラン */}
          <DailyGoalSidebar
            todayStr={todayStr}
            releaseDate={releaseDate}
            dailyPlan={dailyPlan}
            allQuests={MAIN_QUESTS}
            expansions={EXPANSIONS}
            statuses={statuses}
            onChangeReleaseDate={handleChangeReleaseDate}
            onRecalculatePlan={handleRecalculatePlan}
            onJumpToQuest={handleJumpToQuest}
          />
        </div>
      </main>

      {/* 公式著作物利用条件に基づく権利表記フッター */}
      <footer className="app-footer">
        <p className="footer-copyright">© SQUARE ENIX</p>
        <p className="footer-notice">
          記載されている会社名・製品名・システム名などは、各社の商標、または登録商標です。本サイトは非営利の個人制作ファンツールです。
        </p>
      </footer>

      {/* 一括操作時の取り消し（Undo）バー */}
      {undoState && (
        <div className="undo-toast" role="status" aria-live="polite">
          <span className="undo-toast-text">{undoState.message}</span>
          <div className="undo-toast-actions">
            <button type="button" className="btn-undo" onClick={handleUndo}>
              元に戻す
            </button>
            <button
              type="button"
              className="btn-undo-close"
              aria-label="通知を閉じる"
              onClick={() => setUndoState(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
