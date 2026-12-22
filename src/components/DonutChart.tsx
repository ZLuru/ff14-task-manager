import { formatPercent } from '../utils/progress'

interface DonutChartProps {
  /** 完了率（0〜100） */
  percentage: number
  /** 円グラフの外径（px） */
  size?: number
  /** 円弧の太さ（px） */
  strokeWidth?: number
  /** 完了部分のカラー */
  color: string
  /** それ以外（未完了・受注中）のベースカラー */
  trackColor?: string
  /** 中央のパーセント下に表示する補助テキスト（例: "12 / 157"） */
  subText?: string
  /** スクリーンリーダー向けの説明ラベル */
  ariaLabel: string
}

/**
 * 完了 / それ以外の 2 色で進捗率を表示する自作 SVG ドーナツ円グラフ
 */
export function DonutChart({
  percentage,
  size = 136,
  strokeWidth = 12,
  color,
  trackColor = 'rgba(148, 163, 184, 0.16)',
  subText,
  ariaLabel,
}: DonutChartProps) {
  // 0〜100 の範囲へ丸めて描画破綻を防ぐ
  const clamped = Math.max(0, Math.min(100, percentage))
  const center = size / 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - clamped / 100)

  return (
    <div
      className="donut-chart"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${ariaLabel}: ${formatPercent(clamped)}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="donut-chart-svg"
        aria-hidden="true"
      >
        {/* 未完了・それ以外を示すベース円弧 */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />

        {/* 完了割合を示す円弧（12時方向から時計回りに描画） */}
        {clamped > 0 && (
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform={`rotate(-90 ${center} ${center})`}
            className="donut-chart-progress"
          />
        )}
      </svg>

      {/* 円中央の数値表示 */}
      <div className="donut-chart-center">
        <span className="donut-chart-percent">{formatPercent(clamped)}</span>
        {subText && <span className="donut-chart-subtext">{subText}</span>}
      </div>
    </div>
  )
}
