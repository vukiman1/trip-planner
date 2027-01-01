import type { ReactElement } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { useNavigationDirection } from '@/hooks/useNavigationDirection'

export function RootLayout(): ReactElement {
  const { pathname } = useLocation()
  const direction = useNavigationDirection(pathname)

  return (
    <div
      data-navigation-direction={direction}
      className="mx-auto flex min-h-dvh max-w-md flex-col overflow-x-clip pt-safe-top"
    >
      <div key={pathname} className="page-slide-in flex flex-1 flex-col">
        <Outlet />
      </div>
      <ScrollRestoration />
    </div>
  )
}
