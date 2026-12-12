// Single owner for theme state. The inline script in Layout.astro sets the
// initial .dark class before first paint; every later change (user toggle,
// system-preference follow) goes through applyTheme here so the class,
// switch, meta theme-color, and localStorage can never disagree (F29).
const themeSwitch = document.getElementById('toggle-dark-mode')
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)')

function hasStoredPreference() {
  try {
    return Boolean(localStorage.getItem('theme'))
  } catch (error) {
    return false
  }
}

function applyTheme(isDark, { persist = false } = {}) {
  document.documentElement.classList.toggle('dark', isDark)
  if (themeSwitch) {
    themeSwitch.checked = isDark
    themeSwitch.setAttribute('aria-checked', String(isDark))
  }
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    const media = meta.getAttribute('media') || ''
    const matches =
      media.includes('prefers-color-scheme: dark') === isDark || !media
    if (matches) meta.setAttribute('content', isDark ? '#141413' : '#f4f0e6')
  })
  if (persist) {
    try {
      localStorage.theme = isDark ? 'dark' : 'light'
    } catch (error) {}
  }
}

function toggleTheme() {
  applyTheme(!document.documentElement.classList.contains('dark'), { persist: true })
}

function followSystemTheme(event) {
  if (hasStoredPreference()) return
  applyTheme(event.matches)
}

export function initTheme() {
  // Align switch/meta with the class the head script already set.
  applyTheme(document.documentElement.classList.contains('dark'))
  darkModeQuery.addEventListener('change', followSystemTheme)
  if (themeSwitch) themeSwitch.addEventListener('click', toggleTheme)
}

export { applyTheme, toggleTheme }
