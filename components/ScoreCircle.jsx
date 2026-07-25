import { useMemo } from 'react'
import clsx from 'clsx'

const ScoreCircle = ({ score = 0, size = 160 }) => {
  const radius = size / 2 - 12
  const circumference = 2 * Math.PI * radius
  const progress = useMemo(() => Math.min(Math.max(score, 0), 100), [score])
  const dashOffset = circumference - (progress / 100) * circumference

  const colorClass =
    progress >= 80 ? 'text-emerald-500' : progress >= 60 ? 'text-amber-500' : 'text-rose-500'
  const glowClass =
    progress >= 80 ? 'shadow-emerald-200' : progress >= 60 ? 'shadow-amber-200' : 'shadow-rose-200'

  return (
    <div
      className={clsx(
        'relative inline-flex items-center justify-center rounded-full bg-white shadow-xl transition-all duration-700',
        glowClass
      )}
      style={{ width: size, height: size }}
    >
      <svg className="absolute inset-0 -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={12}
          fill="transparent"
          className="text-slate-100"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={12}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className={clsx('transition-all duration-1000 ease-out', colorClass)}
        />
      </svg>
      <div className="z-10 flex flex-col items-center animate-fade-in">
        <span className={clsx('text-4xl font-bold tabular-nums', colorClass)}>{progress}</span>
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">Score</span>
      </div>
    </div>
  )
}

export default ScoreCircle
