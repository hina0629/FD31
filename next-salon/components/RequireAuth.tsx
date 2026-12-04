// components/RequireAuth.tsx
"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      // ログイン後に元のページへ戻れるよう、現在のパスを渡す
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`)
    }
  }, [loading, user, router, pathname])

  if (loading || !user) {
    return <p className="text-sm text-slate-600">読み込み中...</p>
  }

  return <>{children}</>
}