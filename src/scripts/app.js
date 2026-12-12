// Sync the theme switch with the class set by the inline head script.
const themeSwitch = document.getElementById('toggle-dark-mode')
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)')

function syncThemeSwitch() {
  if (themeSwitch) {
    const isDark = document.documentElement.classList.contains('dark')
    themeSwitch.checked = isDark
    themeSwitch.setAttribute('aria-checked', String(isDark))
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

const projectsSection = document.querySelector('#projects')
const testimonialsSection = document.querySelector('#testimonials')
const socialFooter = document.querySelector('footer.fixed')

// De-overlap only: Socials stay visible on the hero and contact sheets,
// where the decision (and the recruiter exit) actually happens.
if ((projectsSection || testimonialsSection) && socialFooter && 'IntersectionObserver' in window) {
  const obscured = new Set()
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) obscured.add(entry.target)
        else obscured.delete(entry.target)
      })
      const hidden = obscured.size > 0
      socialFooter.classList.toggle('opacity-0', hidden)
      socialFooter.classList.toggle('pointer-events-none', hidden)
      socialFooter.classList.toggle('invisible', hidden)
    },
    { threshold: 0.1 }
  )

  if (projectsSection) observer.observe(projectsSection)
  if (testimonialsSection) observer.observe(testimonialsSection)
}

// Sheet index: track which drawing sheet is in view (scroll-position based,
// so the active state follows smooth scrolling without observer lag).
const sheets = Array.from(document.querySelectorAll('[data-sheet]'))

if (sheets.length) {
  let activeSheet = ''
  let ticking = false

  const updateSheet = () => {
    ticking = false
    const line = window.scrollY + window.innerHeight * 0.4
    let current = sheets[0]
    for (const sheet of sheets) {
      const top = sheet.getBoundingClientRect().top + window.scrollY
      if (top <= line) current = sheet
      else break
    }
    const hash = '#' + current.id
    if (hash !== activeSheet) {
      activeSheet = hash
      window.dispatchEvent(new CustomEvent('sheet:change', { detail: { hash } }))
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(updateSheet)
      }
    },
    { passive: true }
  )
  updateSheet()
}
