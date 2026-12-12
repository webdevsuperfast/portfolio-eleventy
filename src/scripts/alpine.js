import Alpine from 'alpinejs'

window.Alpine = Alpine

try {
  // Start Alpine when the page is ready.
  document.addEventListener('DOMContentLoaded', () => {
    Alpine.start()
  })

  // Basic Store Example in Alpine.
  document.addEventListener('alpine:init', () => {
    Alpine.data('siteHeader', () => ({
      navOpen: false,
      closeNav() {
        if (!this.navOpen) return
        this.navOpen = false
        document.getElementById('menu-toggle')?.focus()
      },
    }))
    Alpine.data('socialFooter', () => ({ open: false }))
    Alpine.store('nav', {
      isOpen: false,
      close() {
        this.isOpen = false
      },
      open() {
        this.isOpen = true
      },
      toggle() {
        this.isOpen = !this.isOpen
      },
    })
    Alpine.data('filterNav', () => ({
      value: '#about',
      init() {
        window.addEventListener('sheet:change', (event) => {
          this.value = event.detail.hash
        })
      },
      clicked: function (e) {
        if (e.currentTarget?.hash) {
          this.value = e.currentTarget.hash
          window.dispatchEvent(
            new CustomEvent('sheet:change', { detail: { hash: e.currentTarget.hash } })
          )
        } else {
          console.error('Invalid target for navigation.')
        }
      },
      setTheme() {
        const isDark = document.documentElement.classList.toggle('dark')
        try {
          localStorage.theme = isDark ? 'dark' : 'light'
        } catch (error) {}
        const toggle = document.getElementById('toggle-dark-mode')
        if (toggle) {
          toggle.checked = isDark
          toggle.setAttribute('aria-checked', String(isDark))
        }
        document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
          meta.setAttribute('content', isDark ? '#141413' : '#f4f0e6')
        })
      },
    }))
    Alpine.data('filterPortfolio', () => ({
      value: 'all',
      label: 'All projects',
      shown: 0,
      total: 0,
      open: false,
      init() {
        this.total = document.querySelectorAll('#portfolio .plate').length
        this.shown = this.total
      },
      closeFilters() {
        if (!this.open) return
        this.open = false
        this.$refs.filterButton?.focus()
      },
      clicked(e) {
        const filter = e.currentTarget?.dataset?.filter
        if (!filter) {
          console.error('Invalid target for portfolio filter.')
          return
        }
        this.value = filter
        this.label = e.currentTarget?.dataset?.label || filter
        const plates = Array.from(document.querySelectorAll('#portfolio .plate'))
        this.total = plates.length
        this.shown =
          filter === 'all'
            ? plates.length
            : plates.filter((plate) =>
                (plate.dataset.groups || '').split(',').filter(Boolean).includes(filter)
              ).length
        window.dispatchEvent(
          new CustomEvent('portfolio:filter', { detail: { filter } })
        )
        if (window.matchMedia('(max-width: 1023px)').matches) {
          this.open = false
          this.$nextTick(() => this.$refs.filterButton?.focus())
        }
      },
    }))
    Alpine.data('projectRail', () => ({
      progress: 0,
      atStart: true,
      atEnd: false,
      counter: '',
      init() {
        this.$nextTick(() => this.sync())
      },
      sync() {
        const rail = this.$refs.rail
        if (!rail) return
        const max = rail.scrollWidth - rail.clientWidth
        this.progress = max > 0 ? rail.scrollLeft / max : 1
        this.atStart = rail.scrollLeft <= 1
        this.atEnd = max <= 0 || rail.scrollLeft >= max - 1
        const count = rail.children.length
        const first = rail.children[0]
        const step = first ? first.offsetWidth + 24 : 0
        const current =
          count && step > 0
            ? Math.min(count, Math.max(1, Math.round(rail.scrollLeft / step) + 1))
            : 1
        this.counter = count ? current + ' / ' + count : ''
      },
      page(direction) {
        const rail = this.$refs.rail
        if (!rail || !rail.children[0]) return
        rail.scrollBy({
          left: direction * (rail.children[0].offsetWidth + 24),
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
            .matches
            ? 'auto'
            : 'smooth',
        })
      },
    }))
  })
} catch (error) {
  console.error('An error occurred while initializing Alpine:', error)
}
