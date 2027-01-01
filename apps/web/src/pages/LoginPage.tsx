import { GoogleLogoIcon, MapTrifoldIcon } from '@phosphor-icons/react'
import { API_PATHS } from '@trip-planner/shared/api-paths'
import { LOGIN_PROBLEM_PARAM, LoginProblem } from '@trip-planner/shared/login-page'
import type { ReactElement } from 'react'
import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { ICON_SIZES } from '@/config/icon-sizes'

const LOGIN_PROBLEM_MESSAGES: Readonly<Record<LoginProblem, string>> = {
  [LoginProblem.EmailNotAllowed]: 'Tài khoản này chưa được cấp quyền, bạn chọn tài khoản khác nhé.',
  [LoginProblem.SignInFailed]: 'Chưa đăng nhập được, bạn thử lại nhé.',
}

const loginProblemSchema = z.enum(LoginProblem)

export function LoginPage(): ReactElement {
  const [searchParams] = useSearchParams()
  const problem = loginProblemSchema.safeParse(searchParams.get(LOGIN_PROBLEM_PARAM))

  return (
    <main className="flex flex-1 flex-col justify-center px-5 py-10">
      <MapTrifoldIcon aria-hidden size={ICON_SIZES.illustration} className="text-brand" />
      <h1 className="mt-3.5 text-[1.625rem] leading-tight font-bold">Chuyến đi</h1>
      <p className="mt-1 mb-6 text-ink-soft">Đăng nhập để lên kế hoạch chuyến đi.</p>
      {problem.success && (
        <p role="alert" className="mb-4 text-sm text-danger">
          {LOGIN_PROBLEM_MESSAGES[problem.data]}
        </p>
      )}
      <a href={API_PATHS.googleSignIn} className="button-primary w-full">
        <GoogleLogoIcon aria-hidden size={ICON_SIZES.medium} weight="bold" />
        Đăng nhập với Google
      </a>
    </main>
  )
}
