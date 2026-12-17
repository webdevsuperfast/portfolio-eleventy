import { initTheme } from './theme.js'

// Theme state is owned by theme.js (F29); app.js only wires page behavior.
initTheme()

// Contact CTAs land focus on the Name field once the smooth scroll settles.
document
  .querySelectorAll('a[href="#contact"], a[href="#contact-form"]')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const nameField = document.getElementById('name')
      if (!nameField) return
      const focusName = () => nameField.focus({ preventScroll: true })
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setTimeout(focusName, 350)
      } else {
        setTimeout(focusName, 900)
      }
    })
  })

const portfolioSection = document.querySelector('#portfolio')
const projectsSection = document.querySelector('#projects')
const testimonialsSection = document.querySelector('#testimonials')
const socialFooter = document.querySelector('footer')

// Over proof sections (Portfolio/Projects/Testimonials) the Socials exit
// shrinks to icon-only instead of disappearing, so email/résumé stay
// reachable. (Earlier behaviour hid it entirely there — F12.)
if (
  (portfolioSection || projectsSection || testimonialsSection) &&
  socialFooter &&
  'IntersectionObserver' in window
) {
  const obscured = new Set()
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) obscured.add(entry.target)
        else obscured.delete(entry.target)
      })
      socialFooter.classList.toggle('socials-compact', obscured.size > 0)
    },
    { threshold: 0.1 }
  )

  if (portfolioSection) observer.observe(portfolioSection)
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
      window.dispatchEvent(
        new CustomEvent('sheet:change', { detail: { hash } })
      )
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

// Back to top (F30): reveal once the reader is well past the first sheet;
// return focus to the brand/title link after the smooth scroll settles.
const backToTop = document.getElementById('back-to-top')
if (backToTop) {
  const toggleBackToTop = () => {
    const show = window.scrollY > window.innerHeight * 1.5
    backToTop.classList.toggle('opacity-0', !show)
    backToTop.classList.toggle('pointer-events-none', !show)
    backToTop.classList.toggle('invisible', !show)
    backToTop.tabIndex = show ? 0 : -1
  }
  toggleBackToTop()
  window.addEventListener('scroll', toggleBackToTop, { passive: true })
  backToTop.addEventListener('click', (event) => {
    event.preventDefault()
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    const brand = document.querySelector('header a[href="#about"]')
    setTimeout(() => brand?.focus({ preventScroll: true }), reduced ? 80 : 900)
  })
}
