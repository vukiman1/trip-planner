import type { ReactElement } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ROUTE_PATHS } from '@/config/route-paths'
import { useSignOut } from '@/queries/session-mutations'

export function SignOutButton(): ReactElement {
  const navigate = useNavigate()
  const signOut = useSignOut()

  async function leave(): Promise<void> {
    try {
      await signOut.mutateAsync()
      await navigate(ROUTE_PATHS.login, { replace: true })
    } catch (error) {
      console.error(error)
      toast.error('Chưa đăng xuất được, bạn thử lại nhé.')
    }
  }

  return (
    <button
      type="button"
      disabled={signOut.isPending}
      onClick={() => void leave()}
      className="pressable-button mt-6 min-h-11 self-center px-4 text-sm font-semibold text-ink-soft"
    >
      Đăng xuất
    </button>
  )
}
