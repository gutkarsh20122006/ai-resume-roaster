import { useSession, signIn, signOut } from 'next-auth/react'
import { Flame, LogOut, User } from 'lucide-react'

const Header = () => {
  const { data: session, status } = useSession()
  const isLoading = status === 'loading'

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <a
          href="/"
          className="group flex items-center gap-2 text-xl font-bold text-slate-900 transition-transform duration-200 hover:scale-[1.02]"
        >
          <Flame className="h-6 w-6 text-rose-500 transition-transform duration-300 group-hover:rotate-12" />
          ResumeRoast
        </a>

        <nav className="flex items-center gap-4">
          <a
            href="/upload"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 hover:shadow-sm sm:inline-block"
          >
            Upload
          </a>

          {isLoading ? (
            <div className="h-9 w-20 animate-pulse rounded-lg bg-slate-200" />
          ) : session ? (
            <div className="flex items-center gap-3">
              {session.user.image ? (
                <img
                  src={session.user.image}
                  alt={session.user.name || 'User'}
                  className="h-8 w-8 rounded-full border border-slate-200 transition-transform duration-200 hover:scale-105"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 transition-transform duration-200 hover:scale-105">
                  <User className="h-4 w-4 text-slate-500" />
                </div>
              )}
              <button
                onClick={() => signOut()}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 hover:shadow-sm"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn('google')}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md active:translate-y-0"
            >
              Sign in with Google
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
