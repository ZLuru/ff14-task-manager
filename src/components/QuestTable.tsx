import { Fragment, useEffect, useMemo, useState } from 'react'
import type {
  ExpansionId,
  ExpansionMeta,
  MainQuest,
  ProgressStats,
  QuestStatus,
  QuestStatusMap,
} from '../types/quest'
import { formatPercent, getQuestStatus } from '../utils/progress'

/** 絞り込み用のステータス種別 */
type StatusFilter = 'all' | 'incomplete' | 'completed'

/** ステータス選択ボタンの定義 */
const STATUS_OPTIONS: readonly { value: QuestStatus; label: string }[] = [
  { value: 'not_started', label: '未完了' },
  { value: 'in_progress', label: '受注中' },
  { value: 'completed', label: '完了' },
]

/** 絞り込みピルの定義 */
const FILTER_OPTIONS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'incomplete', label: '未完了/受注中' },
  { value: 'completed', label: '完了' },
]

interface QuestTableProps {
  /** 全拡張のメタ情報 */
  expansions: readonly ExpansionMeta[]
  /** 現在選択中の拡張ID */
  selectedExpansion: ExpansionId
  /** 選択中拡張のクエスト一覧 */
  quests: readonly MainQuest[]
  /** 拡張ごとの進捗マップ */
  expansionProgressMap: Record<ExpansionId, ProgressStats>
  /** クエストごとのステータス保存マップ */
  statuses: QuestStatusMap
  /** 本日のゴール地点となるクエストID（該当行に目印を表示） */
  todayGoalQuestId: string | null
  /** ジャンプ直後にハイライト表示するクエストID */
  highlightedQuestId: string | null
  /** 外部（右サイドバー等）から絞り込み解除を呼び出せるよう登録するコールバック */
  registerResetFilters?: (resetFn: () => void) => void
  /** 拡張タブ切り替えハンドラ */
  onSelectExpansion: (expansionId: ExpansionId) => void
  /** 単一クエストのステータス変更ハンドラ */
  onChangeStatus: (questId: string, status: QuestStatus) => void
  /** 指定クエストまで（同拡張内）を一括完了にするハンドラ */
  onCompleteUpTo: (quest: MainQuest) => void
  /** 選択中拡張の全クエストを一括変更するハンドラ */
  onBulkUpdateExpansion: (
    expansionId: ExpansionId,
    status: QuestStatus,
  ) => void
  /** 指定クエストの行へジャンプするハンドラ */
  onJumpToQuest: (quest: MainQuest) => void
}

/**
 * クエストの進行ステータスに応じた解放要素テキストを返す
 * 完了時のみ伏字解除後のテキストを表示し、未完了・受注中は伏字を維持する
 */
function getDisplayUnlock(quest: MainQuest, status: QuestStatus): string {
  if (status === 'completed' && quest.unlockRevealed) {
    return quest.unlockRevealed
  }
  return quest.unlock
}

/**
 * 拡張タブ・絞り込み・検索・3ステータス切り替え・ここまで一括完了を備えたクエスト一覧表
 */
export function QuestTable({
  expansions,
  selectedExpansion,
  quests,
  expansionProgressMap,
  statuses,
  todayGoalQuestId,
  highlightedQuestId,
  registerResetFilters,
  onSelectExpansion,
  onChangeStatus,
  onCompleteUpTo,
  onBulkUpdateExpansion,
  onJumpToQuest,
}: QuestTableProps) {
  const [selectedPatch, setSelectedPatch] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')

  const currentExpansion = expansions.find(
    (exp) => exp.id === selectedExpansion,
  )!

  // 選択中拡張に存在するパッチ一覧を出現順に抽出
  const patchList = useMemo(() => {
    const seen = new Set<string>()
    const list: { patch: string; patchTitle: string }[] = []
    for (const q of quests) {
      if (!seen.has(q.patch)) {
        seen.add(q.patch)
        list.push({ patch: q.patch, patchTitle: q.patchTitle })
      }
    }
    return list
  }, [quests])

  // 拡張切り替え時にパッチ選択が対象外になっていたら "all" として扱う
  const activePatch =
    selectedPatch === 'all' || patchList.some((p) => p.patch === selectedPatch)
      ? selectedPatch
      : 'all'

  // 現在選択中拡張で「受注中」になっているクエスト一覧
  const inProgressQuests = useMemo(
    () =>
      quests.filter((q) => getQuestStatus(statuses, q.id) === 'in_progress'),
    [quests, statuses],
  )

  // 絞り込み・検索を適用した表示対象クエスト一覧
  const filteredQuests = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase()
    return quests.filter((quest) => {
      if (activePatch !== 'all' && quest.patch !== activePatch) {
        return false
      }
      if (statusFilter !== 'all') {
        const currentStatus = getQuestStatus(statuses, quest.id)
        if (statusFilter === 'incomplete' && currentStatus === 'completed') {
          return false
        }
        if (statusFilter === 'completed' && currentStatus !== 'completed') {
          return false
        }
      }
      if (keyword) {
        const currentStatus = getQuestStatus(statuses, quest.id)
        const displayUnlock = getDisplayUnlock(quest, currentStatus)
        const inName = quest.name.toLowerCase().includes(keyword)
        const inUnlock = displayUnlock.toLowerCase().includes(keyword)
        const inPatch = quest.patch.toLowerCase().includes(keyword)
        if (!inName && !inUnlock && !inPatch) {
          return false
        }
      }
      return true
    })
  }, [quests, activePatch, statusFilter, searchQuery, statuses])

  // 同拡張内で order 番目までがすべて完了済みかを判定するための最大連続完了位置
  const consecutiveCompletedOrder = useMemo(() => {
    let maxOrder = 0
    for (const quest of quests) {
      if (getQuestStatus(statuses, quest.id) === 'completed') {
        maxOrder = quest.order
      } else {
        break
      }
    }
    return maxOrder
  }, [quests, statuses])

  const handleExpansionTabClick = (expansionId: ExpansionId) => {
    onSelectExpansion(expansionId)
    setSelectedPatch('all')
  }

  const handleBulkCompleteAll = () => {
    if (
      window.confirm(
        `「${currentExpansion.name}」の全 ${quests.length} クエストをすべて完了にしますか？`,
      )
    ) {
      onBulkUpdateExpansion(currentExpansion.id, 'completed')
    }
  }

  const handleBulkResetAll = () => {
    if (
      window.confirm(
        `「${currentExpansion.name}」の進行状況をすべて未完了に戻しますか？`,
      )
    ) {
      onBulkUpdateExpansion(currentExpansion.id, 'not_started')
    }
  }

  const handleResetFilters = () => {
    setSelectedPatch('all')
    setStatusFilter('all')
    setSearchQuery('')
  }

  // 右サイドバーからのクエストジャンプ時に絞り込み解除を行えるよう登録
  useEffect(() => {
    registerResetFilters?.(() => {
      setSelectedPatch('all')
      setStatusFilter('all')
      setSearchQuery('')
    })
  }, [registerResetFilters])

  const isFiltered =
    activePatch !== 'all' || statusFilter !== 'all' || searchQuery.trim() !== ''

  return (
    <section
      className="quest-section"
      style={
        {
          '--expansion-accent': currentExpansion.accentColor,
        } as React.CSSProperties
      }
      aria-label="メインクエスト一覧"
    >
      {/* 拡張切り替えタブ */}
      <div className="expansion-tabs" role="tablist" aria-label="拡張パッケージ選択">
        {expansions.map((exp) => {
          const stats = expansionProgressMap[exp.id]
          const isActive = exp.id === selectedExpansion
          return (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`expansion-tab ${isActive ? 'is-active' : ''}`}
              style={
                {
                  '--tab-accent': exp.accentColor,
                } as React.CSSProperties
              }
              onClick={() => handleExpansionTabClick(exp.id)}
            >
              <span className="expansion-tab-name">{exp.name}</span>
              <span className="expansion-tab-rate">
                {formatPercent(stats.completionRate)}
              </span>
            </button>
          )
        })}
      </div>

      {/* 選択中拡張のヘッダーと一括操作 */}
      <div className="quest-panel-header">
        <div className="quest-panel-info">
          <h2 className="quest-panel-title">{currentExpansion.name}</h2>
          <a
            href={currentExpansion.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="source-link"
          >
            攻略一覧（Game8）を開く ↗
          </a>
        </div>

        <div className="bulk-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleBulkCompleteAll}
          >
            この拡張をすべて完了
          </button>
          <button
            type="button"
            className="btn-ghost-danger"
            onClick={handleBulkResetAll}
          >
            未完了に戻す
          </button>
        </div>
      </div>

      {/* 現在受注中のクエストがあればハイライト表示（クリックで該当行へジャンプ） */}
      {inProgressQuests.length > 0 && (
        <div className="in-progress-banner">
          <span className="in-progress-badge">受注中</span>
          <div className="in-progress-list">
            {inProgressQuests.map((quest) => (
              <button
                key={quest.id}
                type="button"
                className="in-progress-item-btn"
                title="クリックして一覧表のこのクエストへ移動"
                onClick={() => onJumpToQuest(quest)}
              >
                <span>
                  [{quest.patch}] #{quest.order} {quest.name}
                </span>
                <span className="in-progress-jump-hint" aria-hidden="true">
                  移動 ↗
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 絞り込み・検索ツールバー */}
      <div className="quest-toolbar">
        <div className="toolbar-group">
          <label className="toolbar-label" htmlFor="patch-filter">
            パッチ
          </label>
          <select
            id="patch-filter"
            className="patch-select"
            value={activePatch}
            onChange={(e) => setSelectedPatch(e.target.value)}
          >
            <option value="all">すべてのパッチ ({quests.length})</option>
            {patchList.map((p) => (
              <option key={p.patch} value={p.patch}>
                {p.patchTitle}
              </option>
            ))}
          </select>
        </div>

        <div className="status-filter-group" role="group" aria-label="ステータス絞り込み">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-pill ${
                statusFilter === option.value ? 'is-active' : ''
              }`}
              onClick={() => setStatusFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="search-box">
          <input
            type="search"
            className="search-input"
            placeholder="クエスト名・解放要素で検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="クエスト検索"
          />
        </div>
      </div>

      {/* 件数表示と絞り込みリセット */}
      <div className="table-meta-bar">
        <span>
          表示中: <strong>{filteredQuests.length}</strong> / {quests.length} 件
        </span>
        {isFiltered && (
          <button
            type="button"
            className="btn-link"
            onClick={handleResetFilters}
          >
            絞り込みを解除
          </button>
        )}
      </div>

      {/* メインクエスト一覧テーブル */}
      {filteredQuests.length === 0 ? (
        <div className="empty-state">
          <p>条件に一致するクエストが見つかりませんでした。</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleResetFilters}
          >
            絞り込み条件をリセット
          </button>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="quest-table">
            <thead>
              <tr>
                <th className="col-order">#</th>
                <th className="col-patch">パッチ</th>
                <th className="col-level">Lv</th>
                <th className="col-name">クエスト名</th>
                <th className="col-unlock">解放要素</th>
                <th className="col-status">ステータス</th>
                <th className="col-action">一括完了</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuests.map((quest, index) => {
                const status = getQuestStatus(statuses, quest.id)
                const prevQuest = index > 0 ? filteredQuests[index - 1] : null
                const showPatchDivider =
                  !prevQuest || prevQuest.patch !== quest.patch
                const isUpToCompleted =
                  quest.order <= consecutiveCompletedOrder
                const isTodayGoal = quest.id === todayGoalQuestId
                const isHighlighted = quest.id === highlightedQuestId

                return (
                  <Fragment key={quest.id}>
                    {showPatchDivider && (
                      <tr className="patch-divider-row">
                        <td colSpan={7}>{quest.patchTitle}</td>
                      </tr>
                    )}
                    <tr
                      id={`quest-row-${quest.id}`}
                      className={`quest-row status-${status} ${
                        isTodayGoal ? 'is-today-goal' : ''
                      } ${isHighlighted ? 'is-jump-highlight' : ''}`}
                    >
                      <td className="col-order">{quest.order}</td>
                      <td className="col-patch">
                        <span className="patch-chip">{quest.patch}</span>
                      </td>
                      <td className="col-level">Lv{quest.level}</td>
                      <td className="col-name">
                        <div className="quest-name-wrap">
                          <span className="quest-name-text">{quest.name}</span>
                          {isTodayGoal && (
                            <span className="today-goal-chip">今日の目標</span>
                          )}
                        </div>
                      </td>
                      <td className="col-unlock">
                        {(() => {
                          const displayUnlock = getDisplayUnlock(quest, status)
                          if (!displayUnlock) {
                            return <span className="unlock-empty">—</span>
                          }
                          const hasSpoiler = Boolean(quest.unlockRevealed)
                          const isRevealed =
                            hasSpoiler && status === 'completed'
                          return (
                            <span
                              className={`unlock-text ${
                                isRevealed
                                  ? 'unlock-revealed'
                                  : hasSpoiler
                                    ? 'unlock-spoiler'
                                    : ''
                              }`}
                              title={
                                hasSpoiler && !isRevealed
                                  ? 'このクエストを完了にすると討滅戦の伏字が解除されます'
                                  : undefined
                              }
                            >
                              {displayUnlock}
                            </span>
                          )
                        })()}
                      </td>
                      <td className="col-status">
                        <div
                          className="status-segmented"
                          role="group"
                          aria-label={`${quest.name}のステータス`}
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              className={`status-btn status-btn-${option.value} ${
                                status === option.value ? 'is-active' : ''
                              }`}
                              aria-pressed={status === option.value}
                              onClick={() =>
                                onChangeStatus(quest.id, option.value)
                              }
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="col-action">
                        <button
                          type="button"
                          className="btn-complete-upto"
                          disabled={isUpToCompleted}
                          title={
                            isUpToCompleted
                              ? 'このクエストまではすべて完了済みです'
                              : `${currentExpansion.shortName}の #1〜#${quest.order} をすべて完了にします`
                          }
                          onClick={() => onCompleteUpTo(quest)}
                        >
                          {isUpToCompleted ? '完了済' : 'ここまで完了'}
                        </button>
                      </td>
                    </tr>
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
