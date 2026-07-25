import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function GoogleCallbackBridge() {
  const router = useRouter()

  useEffect(() => {
    if (!router.isReady) return
    const query = new URLSearchParams(router.query).toString()
    router.replace(`/api/auth/callback/google${query ? `?${query}` : ''}`)
  }, [router])

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-rose-500" />
        <p className="mt-4 text-sm text-slate-500">Finishing sign in...</p>
      </div>
    </div>
  )
}
