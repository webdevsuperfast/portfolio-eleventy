import Alpine from 'alpinejs'

window.Alpine = Alpine

try {
  // Start Alpine when the page is ready.
  document.addEventListener('DOMContentLoaded', () => {
    Alpine.start()
  })

  // Basic Store Example in Alpine.
  document.addEventListener('alpine:init', () => {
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
  })
} catch (error) {
  console.error('An error occurred while initializing Alpine:', error)
}
