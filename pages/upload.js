import { useState } from 'react'
import { useSession, signIn } from 'next-auth/react'
import { useRouter } from 'next/router'
import { Loader2, ArrowRight, FileCheck } from 'lucide-react'
import Header from '../components/Header'
import UploadDropzone from '../components/UploadDropzone'

export default function UploadPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [file, setFile] = useState(null)
  const [step, setStep] = useState('idle') // idle | uploading | roasting | error
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) return

    setStep('uploading')
    setError('')

    try {
      const formData = new FormData()
      formData.append('resume', file)

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      const uploadData = await uploadRes.json()

      if (!uploadRes.ok) {
        throw new Error(uploadData.error || 'Upload failed')
      }

      setStep('roasting')

      const roastRes = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ uploadId: uploadData.uploadId }),
      })
      const roastData = await roastRes.json()

      if (!roastRes.ok) {
        throw new Error(roastData.error || 'Roast generation failed')
      }

      router.push(`/feedback/${roastData.feedbackId}`)
    } catch (err) {
      setStep('error')
      setError(err.message)
    }
  }

  if (status === 'loading') {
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
          <h1 className="text-2xl font-bold text-slate-900">Sign in to roast your resume</h1>
          <p className="mt-2 text-slate-600">We use Google sign-in to keep your uploads safe and private.</p>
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

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-2xl animate-slide-up px-4 py-12 sm:py-20">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">Upload your resume</h1>
          <p className="mt-2 text-slate-600">PDF only. We&apos;ll extract the text and roast it with Claude.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <UploadDropzone onFileSelect={setFile} disabled={step !== 'idle' && step !== 'error'} file={file} />

          {error && (
            <div className="animate-slide-up rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={!file || step === 'uploading' || step === 'roasting'}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-rose-600 hover:shadow-lg disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {step === 'uploading' ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Reading PDF...
              </>
            ) : step === 'roasting' ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Claude is roasting...
              </>
            ) : (
              <>
                <FileCheck className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                Roast my resume
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>
      </main>
    </div>
  )
}
