import { useSession, signIn } from 'next-auth/react'
import { Flame, Upload, Sparkles, Shield } from 'lucide-react'
import Header from '../components/Header'

export default function Home() {
  const { data: session, status } = useSession()
  const isLoading = status === 'loading'

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main>
        <section className="relative mx-auto max-w-5xl px-4 pt-20 pb-16 text-center sm:pt-28 sm:pb-24">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-40">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-rose-200 blur-3xl" />
          </div>

          <div className="mx-auto inline-flex animate-fade-in items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-sm font-medium text-rose-700 shadow-sm">
            <Sparkles className="h-4 w-4" />
            AI-powered resume feedback
          </div>

          <h1 className="mt-6 animate-slide-up text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Get your resume{' '}
            <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
              roasted
            </span>
            .
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-slide-up text-lg text-slate-600 [animation-delay:100ms]">
            Upload your PDF resume and let a brutally honest AI recruiter tear it apart — then tell you exactly how to fix it.
          </p>

          <div className="mt-10 flex animate-slide-up flex-col items-center justify-center gap-4 sm:flex-row [animation-delay:200ms]">
            {isLoading ? (
              <div className="h-12 w-40 animate-pulse rounded-xl bg-slate-200" />
            ) : session ? (
              <a
                href="/upload"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-8 py-3 text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800 hover:shadow-xl active:translate-y-0"
              >
                <Upload className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                Roast my resume
              </a>
            ) : (
              <button
                onClick={() => signIn('google')}
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-8 py-3 text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800 hover:shadow-xl active:translate-y-0"
              >
                <Flame className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                Sign in to roast
              </button>
            )}
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:shadow-md active:translate-y-0"
            >
              How it works
            </a>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-slate-200 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-center text-3xl font-bold text-slate-900">How it works</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              <Step
                number="1"
                title="Upload your PDF"
                description="Drag and drop your resume. We extract the text and keep it secure."
                delay={0}
              />
              <Step
                number="2"
                title="AI roasts it"
                description="Claude reads every line and gives you a no-fluff score plus specific feedback."
                delay={100}
              />
              <Step
                number="3"
                title="Fix & dominate"
                description="Use the categorized feedback to improve your resume and land more interviews."
                delay={200}
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
          <div className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-slate-500 shadow-sm">
            <Shield className="h-5 w-5" />
            <p className="text-sm">Your resume is only used for generating feedback and is tied to your account.</p>
          </div>
        </section>
      </main>
    </div>
  )
}

function Step({ number, title, description, delay }) {
  return (
    <div
      className="group rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-slate-300 hover:bg-white hover:shadow-lg animate-slide-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-lg font-bold text-white shadow-md transition-transform duration-300 group-hover:scale-110">
        {number}
      </div>
      <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-slate-600">{description}</p>
    </div>
  )
}
