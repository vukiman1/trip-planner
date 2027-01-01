import clsx from 'clsx'
import type { ReactElement } from 'react'
import { generatePath, Link, matchPath, useLocation } from 'react-router-dom'
import { ICON_SIZES } from '@/config/icon-sizes'
import { TRIP_TABS } from '@/config/trip-tabs'

export function TripNavbar(): ReactElement | null {
  const { pathname } = useLocation()
  const tabMatches = TRIP_TABS.map(({ path }) => matchPath(path, pathname))
  const activeIndex = tabMatches.findIndex((match) => match !== null)
  const activeMatch = tabMatches[activeIndex]

  if (!activeMatch) return null

  return (
    <nav
      data-navbar
      aria-label="Điều hướng chuyến đi"
      className="glass-pill sticky bottom-navbar-bottom z-10 mx-5 mb-navbar-bottom h-navbar-height p-1"
    >
      <div className="relative flex h-full">
        <span
          aria-hidden
          style={{
            width: `${100 / TRIP_TABS.length}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
          className="absolute inset-y-0 left-0 rounded-full border border-white/25 bg-glass-active transition-transform duration-(--duration-navigation) ease-smooth motion-reduce:transition-none"
        />
        {TRIP_TABS.map(({ path, label, icon: Icon }, index) => {
          const isActive = index === activeIndex
          return (
            <Link
              key={path}
              to={generatePath(path, activeMatch.params)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={clsx(
                'group relative flex flex-1 items-center justify-center rounded-full',
                isActive ? 'text-brand' : 'text-ink',
              )}
            >
              <Icon
                aria-hidden
                size={ICON_SIZES.navigation}
                className={clsx(
                  'transition-transform duration-150 group-active:scale-85 motion-reduce:transition-none',
                  isActive && 'animate-tab-pop motion-reduce:animate-none',
                )}
              />
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
