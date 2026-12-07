const SCROLL_POSITION_KEY = 'exercises:scroll-y'

export function saveExercisesScroll() {
  sessionStorage.setItem(SCROLL_POSITION_KEY, String(window.scrollY))
}

export function takeExercisesScroll() {
  const value = sessionStorage.getItem(SCROLL_POSITION_KEY)
  sessionStorage.removeItem(SCROLL_POSITION_KEY)

  if (value === null) {
    return null
  }

  const scrollY = Number(value)
  return Number.isFinite(scrollY) ? scrollY : null
}