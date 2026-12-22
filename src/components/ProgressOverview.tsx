import type { CSSProperties } from 'react'
import type { ExpansionMeta, ProgressStats } from '../types/quest'
import { DonutChart } from './DonutChart'

interface ProgressOverviewProps {
  /** 3拡張合計の全体進捗 */
  totalProgress: ProgressStats
  /** 現在一覧表で開いている拡張のメタ情報 */
  currentExpansion: ExpansionMeta
  /** 現在開いている拡張の進捗統計 */
  currentExpansionProgress: ProgressStats
}

/**
 * 画面左側に常時固定表示する進捗円グラフサイドバー
 * 「全体進捗（3ストーリー合計）」と「現在開いているメインストーリー」の 2 つのみを表示する
 */
export function ProgressOverview({
  totalProgress,
  currentExpansion,
  currentExpansionProgress,
}: ProgressOverviewProps) {
  return (
    <aside
      className="progress-sidebar"
      aria-label="メインストーリー進捗サマリ"
    >
      {/* 3ストーリー合計の全体進捗カード */}
      <section className="progress-card progress-card-total">
        <div className="progress-card-header">
          <div>
            <span className="progress-eyebrow">ALL EXPANSIONS</span>
            <h2 className="progress-card-title">全体進捗（3作品合計）</h2>
          </div>
        </div>

        <div className="sidebar-chart-wrap">
          <DonutChart
            percentage={totalProgress.completionRate}
            size={144}
            strokeWidth={13}
            color="#34d399"
            subText={`${totalProgress.completed} / ${totalProgress.total}`}
            ariaLabel="3ストーリー合計の完了率"
          />
        </div>

        <div className="progress-stats-list">
          <div className="stat-row">
            <span className="stat-dot stat-dot-completed" />
            <span className="stat-label">完了</span>
            <span className="stat-value">{totalProgress.completed} 件</span>
          </div>
          <div className="stat-row">
            <span className="stat-dot stat-dot-not-started" />
            <span className="stat-label">未完了</span>
            <span className="stat-value">
              {totalProgress.total - totalProgress.completed} 件
            </span>
          </div>
        </div>
      </section>

      {/* 現在開いているメインストーリーの進捗カード */}
      <section
        className="progress-card progress-card-current"
        style={
          {
            '--expansion-accent': currentExpansion.accentColor,
          } as CSSProperties
        }
      >
        <div className="progress-card-header">
          <div>
            <span className="progress-eyebrow progress-eyebrow-current">
              CURRENT STORY
            </span>
            <h2 className="progress-card-title">{currentExpansion.name}</h2>
            <p className="progress-card-subtitle">
              {currentExpansion.patchRange}
            </p>
          </div>
        </div>

        <div className="sidebar-chart-wrap">
          <DonutChart
            percentage={currentExpansionProgress.completionRate}
            size={144}
            strokeWidth={13}
            color={currentExpansion.accentColor}
            subText={`${currentExpansionProgress.completed} / ${currentExpansionProgress.total}`}
            ariaLabel={`${currentExpansion.name}の完了率`}
          />
        </div>

        <div className="progress-stats-list">
          <div className="stat-row">
            <span
              className="stat-dot"
              style={{ background: currentExpansion.accentColor }}
            />
            <span className="stat-label">完了</span>
            <span className="stat-value">
              {currentExpansionProgress.completed} 件
            </span>
          </div>
          <div className="stat-row">
            <span className="stat-dot stat-dot-not-started" />
            <span className="stat-label">未完了</span>
            <span className="stat-value">
              {currentExpansionProgress.total -
                currentExpansionProgress.completed}{' '}
              件
            </span>
          </div>
        </div>
      </section>
    </aside>
  )
}
