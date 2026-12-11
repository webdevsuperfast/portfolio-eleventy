// Sync the theme switch with the class set by the inline head script.
const themeSwitch = document.getElementById('toggle-dark-mode')
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)')

function syncThemeSwitch() {
  if (themeSwitch) {
    themeSwitch.checked = document.documentElement.classList.contains('dark')
  }
}

function followSystemTheme(event) {
  let hasPreference = false
  try {
    hasPreference = Boolean(localStorage.getItem('theme'))
  } catch (error) {}
  if (hasPreference) return
  document.documentElement.classList.toggle('dark', event.matches)
  syncThemeSwitch()
}

syncThemeSwitch()
darkModeQuery.addEventListener('change', followSystemTheme)

const contactSection = document.querySelector('#contact')
const socialFooter = document.querySelector('footer.fixed')

if (contactSection && socialFooter && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      socialFooter.classList.toggle('opacity-0', entry.isIntersecting)
      socialFooter.classList.toggle('pointer-events-none', entry.isIntersecting)
    },
    { threshold: 0.1 }
  )

  observer.observe(contactSection)
}

// Sheet index: track which drawing sheet is in view.
const sheets = Array.from(document.querySelectorAll('[data-sheet]'))

if (sheets.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        window.dispatchEvent(
          new CustomEvent('sheet:change', {
            detail: { hash: '#' + entry.target.id },
          })
        )
      })
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
  )

  sheets.forEach((sheet) => observer.observe(sheet))
}
