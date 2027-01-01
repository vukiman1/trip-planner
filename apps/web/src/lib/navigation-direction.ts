export enum NavigationDirection {
  Forward = 'forward',
  Back = 'back',
}

function getPageDepth(pathname: string): number {
  return pathname.split('/').filter(Boolean).length
}

export function getNavigationDirection(
  fromPathname: string,
  toPathname: string,
): NavigationDirection {
  const isMovingBack = getPageDepth(toPathname) < getPageDepth(fromPathname)
  return isMovingBack ? NavigationDirection.Back : NavigationDirection.Forward
}
