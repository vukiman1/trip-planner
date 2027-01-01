import type { ReactElement } from 'react'

export function UnexpectedErrorPage(): ReactElement {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 text-center">
      <h1 className="text-2xl font-bold">Có lỗi xảy ra</h1>
      <p className="mt-2 text-ink-soft">Bạn tải lại trang giúp nhé.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="button-primary mt-6"
      >
        Tải lại
      </button>
    </main>
  )
}
