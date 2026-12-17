import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(Flip, ScrollTrigger)

const items = gsap.utils.toArray('.portfolio'),
  emptyState = document.querySelector('#portfolio-empty'),
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

let expanded = false
let currentFilter = 'all'

function applyFilter(filter, immediate = false) {
  if (!items.length) return
  currentFilter = filter

  const state = immediate ? null : Flip.getState(items)
  let visible = 0

  items.forEach((item) => {
    const groups = (item.dataset.groups || '').split(',').filter(Boolean)
    const baseMatch = filter === 'all' || groups.includes(filter)
    const matches =
      baseMatch &&
      (expanded || filter !== 'all' || item.dataset.featured === 'true')
    item.style.display = matches ? 'inline-block' : 'none'
    const link = item.querySelector('.portfolio-link')
    if (link) link.classList.toggle('vbox-item', matches)
    if (matches) visible++
  })

  if (!immediate && !reducedMotion.matches && state) {
    Flip.from(state, {
      duration: 0.5,
      scale: true,
      absolute: window.innerWidth >= 1024,
      ease: 'power1.inOut',
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.96,
          duration: 0.25,
          ease: 'power1.in',
        }),
    })
  }

  if (emptyState) emptyState.classList.toggle('hidden', visible !== 0)
}

window.addEventListener('portfolio:filter', (event) => {
  applyFilter(event.detail?.filter || 'all')
})

window.addEventListener('portfolio:expand', (event) => {
  expanded = Boolean(event.detail?.all)
  applyFilter(currentFilter)
})

// Establish the collapsed proof set before any interaction, without
// animating on load.
applyFilter('all', true)

// Work history: each sheet settles into the stack as the next scrolls over it.
const timeline = document.querySelector('[data-timeline]')

if (timeline && !reducedMotion.matches) {
  const stackQuery = gsap.matchMedia()
  stackQuery.add('(min-width: 1024px)', () => {
    const sheets = gsap
      .utils.toArray('[data-timeline-entry]', timeline)
      .filter((sheet) => sheet.offsetHeight <= window.innerHeight * 0.8)

    sheets.forEach((sheet, index) => {
      const next = sheets[index + 1]
      if (!next) return

      // Scale only the content column as sheets stack: the date column
      // stays full-size so earlier appointments stay scannable (F11).
      const content = sheet.querySelector('[data-timeline-content]')
      if (!content) return

      gsap.set(content, { transformOrigin: 'top left' })

      gsap.to(content, {
        scale: Math.max(0.9, 1 - (sheets.length - index - 1) * 0.02),
        ease: 'none',
        scrollTrigger: {
          trigger: next,
          start: 'top 70%',
          end: 'top 10%',
          scrub: true,
        },
      })
    })
  })
}
