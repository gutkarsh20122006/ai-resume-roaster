import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useSession, signIn } from 'next-auth/react'
import { Loader2, ArrowLeft, RefreshCw } from 'lucide-react'
import Header from '../../components/Header'
import ScoreCircle from '../../components/ScoreCircle'
import FeedbackCard from '../../components/FeedbackCard'

const FeedbackPage = () => {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { id } = router.query
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id || status !== 'authenticated') return

    const fetchFeedback = async () => {
      try {
        const res = await fetch(`/api/feedback/${id}`)
        const json = await res.json()
        if (!res.ok) throw new Error(json.error || 'Failed to load feedback')
        setData(json)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchFeedback()
  }, [id, status])

  if (status === 'loading' || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="mx-auto max-w-md animate-slide-up px-4 pt-24 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Sign in to view feedback</h1>
          <button
            onClick={() => signIn('google')}
            className="mt-6 w-full rounded-xl bg-slate-900 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800 hover:shadow-lg active:translate-y-0"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="mx-auto max-w-2xl animate-slide-up px-4 pt-24 text-center">
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
            <p className="font-semibold">{error}</p>
            <button
              onClick={() => router.push('/upload')}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-700 hover:shadow-md active:translate-y-0"
            >
              <RefreshCw className="h-4 w-4" />
              Try another upload
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-4xl animate-slide-up px-4 py-10 sm:py-16">
        <a
          href="/upload"
          className="mb-6 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Back to upload
        </a>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-md sm:p-12">
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-center sm:text-left">
              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">Resume Roast Result</p>
              <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{data?.originalFilename}</h1>
              <p className="mt-1 text-sm text-slate-500">
                Roasted on {data?.createdAt ? new Date(data.createdAt).toLocaleDateString() : ''}
              </p>
            </div>
            <ScoreCircle score={data?.score ?? 0} />
          </div>

          <div className="mt-12">
            <h2 className="mb-6 text-xl font-bold text-slate-900">Feedback breakdown</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {data?.feedback?.map((item, index) => (
                <FeedbackCard key={item.id} feedback={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default FeedbackPage
