import { Lightbulb, FileText, LayoutTemplate, Target, Hash, PenTool } from 'lucide-react'
import clsx from 'clsx'

const categoryIcons = {
  Content: FileText,
  Formatting: LayoutTemplate,
  Impact: Target,
  Keywords: Hash,
  Structure: LayoutTemplate,
  'Grammar/Tone': PenTool,
}

const categoryColors = {
  Content: 'bg-blue-50 text-blue-600 ring-blue-100',
  Formatting: 'bg-purple-50 text-purple-600 ring-purple-100',
  Impact: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  Keywords: 'bg-amber-50 text-amber-600 ring-amber-100',
  Structure: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
  'Grammar/Tone': 'bg-rose-50 text-rose-600 ring-rose-100',
}

const FeedbackCard = ({ feedback, index = 0 }) => {
  const Icon = categoryIcons[feedback.category] || Lightbulb
  const colorClass = categoryColors[feedback.category] || 'bg-slate-50 text-slate-600 ring-slate-100'

  return (
    <div
      className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg animate-slide-up"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
    >
      <div className="mb-4 flex items-start gap-4">
        <div
          className={clsx(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110',
            colorClass
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <span className="inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {feedback.category}
          </span>
          <h3 className="mt-1 text-lg font-bold text-slate-900 transition-colors group-hover:text-slate-800">
            {feedback.title}
          </h3>
        </div>
      </div>
      <p className="pl-16 leading-relaxed text-slate-600">{feedback.body}</p>
    </div>
  )
}

export default FeedbackCard
