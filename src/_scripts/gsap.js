import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(Flip)

const items = gsap.utils.toArray('.portfolio'),
  emptyState = document.querySelector('#portfolio-empty'),
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function applyFilter(filter) {
  if (!items.length) return

  const state = Flip.getState(items)
  let visible = 0

  items.forEach((item) => {
    const groups = (item.dataset.groups || '').split(',').filter(Boolean)
    const matches = filter === 'all' || groups.includes(filter)
    item.style.display = matches ? 'inline-block' : 'none'
    const link = item.querySelector('.portfolio-link')
    if (link) link.classList.toggle('vbox-item', matches)
    if (matches) visible++
  })

  if (!reducedMotion.matches) {
    Flip.from(state, {
      duration: 0.5,
      scale: true,
      absolute: true,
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
