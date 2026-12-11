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
        if (e.target && e.target.hash) {
          this.value = e.target.hash
          window.dispatchEvent(
            new CustomEvent('sheet:change', { detail: { hash: e.target.hash } })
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
        if (toggle) toggle.checked = isDark
        document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
          meta.setAttribute('content', isDark ? '#141413' : '#f4f0e6')
        })
      },
    }))
    Alpine.data('filterPortfolio', () => ({
      value: 'all',
      open: false,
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
      },
      page(direction) {
        const rail = this.$refs.rail
        if (!rail) return
        rail.scrollBy({
          left: direction * rail.clientWidth * 0.9,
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
