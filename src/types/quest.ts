/**
 * FF14 メインクエスト進捗管理の型定義
 */

/** 対象となる拡張パッケージの識別子 */
export type ExpansionId = 'shadowbringers' | 'endwalker' | 'dawntrail'

/** クエストごとの進行ステータス */
export type QuestStatus = 'not_started' | 'in_progress' | 'completed'

/** メインクエスト 1 件分のマスターデータ */
export interface MainQuest {
  /** クエストの一意識別子（例: "shb-001"） */
  id: string
  /** 所属する拡張パッケージ */
  expansionId: ExpansionId
  /** パッチ番号（例: "5.0", "7.56"） */
  patch: string
  /** パッチの表示名（例: "パッチ5.0：漆黒のヴィランズ"） */
  patchTitle: string
  /** 拡張内での進行順（1始まり） */
  order: number
  /** 受注可能レベル */
  level: number
  /** クエスト名 */
  name: string
  /** 解放要素（該当なしの場合は空文字。ネタバレ配慮の伏字を含む場合あり） */
  unlock: string
  /** クエスト完了時に伏字を解除して表示する解放要素（該当する場合のみ設定） */
  unlockRevealed?: string
}

/** 拡張パッケージの表示用メタ情報 */
export interface ExpansionMeta {
  /** 拡張識別子 */
  id: ExpansionId
  /** 短縮名（例: "漆黒"） */
  shortName: string
  /** 正式名称（例: "漆黒のヴィランズ"） */
  name: string
  /** 対象パッチ範囲の表示文字列 */
  patchRange: string
  /** テーマアクセントカラー */
  accentColor: string
  /** 参照元の攻略一覧URL */
  sourceUrl: string
}

/** クエストIDごとのステータス保存マップ（未登録キーは未完了として扱う） */
export type QuestStatusMap = Record<string, QuestStatus>

/** 集計された進捗サマリ */
export interface ProgressStats {
  /** 総クエスト数 */
  total: number
  /** 完了数 */
  completed: number
  /** 受注中数 */
  inProgress: number
  /** 未完了数 */
  notStarted: number
  /** 完了率（0〜100 の数値） */
  completionRate: number
}

/** 1日単位の目標プラン（その日の初回起動時または再計算時のスナップショット） */
export interface DailyPlanSnapshot {
  /** プランを作成した日付（ローカル YYYY-MM-DD） */
  date: string
  /** 対象とした発売日（YYYY-MM-DD。実際の完了期限はこの前日） */
  releaseDate: string
  /** 今日完了を目指す対象クエストID一覧（ストーリー順） */
  targetQuestIds: string[]
  /** 計算時点での残りクエスト総数（受注中＋未完了） */
  initialRemainingCount: number
  /** 計算時点での残り日数（今日〜発売日前日まで） */
  initialRemainingDays: number
}

