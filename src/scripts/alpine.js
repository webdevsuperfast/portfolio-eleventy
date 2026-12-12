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
      // Which nav is exposed follows its CSS breakpoint (<lg hamburger,
      // >=lg inline). Reactive flag synced on resize so the hidden nav
      // carries inert instead of duplicate tab stops / aria-current (F9).
      wideNav: window.matchMedia('(min-width: 1024px)').matches,
      init() {
        const mq = window.matchMedia('(min-width: 1024px)')
        const sync = () => { this.wideNav = mq.matches }
        sync()
        mq.addEventListener?.('change', sync)
      },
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
    }))
    Alpine.data('filterPortfolio', () => ({
      value: 'all',
      label: 'All projects',
      shown: 0,
      total: 0,
      open: false,
      applyFilter(filter, label) {
        if (!filter) return
        this.value = filter
        if (label) this.label = label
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
        // Deep link (F6): keep ?filter= shareable without a page jump.
        if (filter === 'all') {
          const url = new URL(window.location.href)
          url.searchParams.delete('filter')
          window.history.replaceState(null, '', url)
        } else {
          const url = new URL(window.location.href)
          url.searchParams.set('filter', filter)
          window.history.replaceState(null, '', url)
        }
      },
      init() {
        this.total = document.querySelectorAll('#portfolio .plate').length
        this.shown = this.total
        // Deep link (F6): ?filter=design on load applies that tab.
        // Only a rendered tab button counts — unknown or placebo-tab
        // values (e.g. wordpress, dropped by the >=85% rule) stay on All
        // instead of landing on an unlabelled grid.
        const wanted = new URLSearchParams(window.location.search).get('filter')
        if (wanted && wanted !== 'all') {
          const btn = document.querySelector(`#portfolio [data-filter="${CSS.escape(wanted)}"]`)
          if (btn) {
            this.$nextTick(() => this.applyFilter(wanted, btn.dataset.label || wanted))
            return
          }
        }
        window.addEventListener('popstate', () => {
          const f = new URLSearchParams(window.location.search).get('filter')
          const plates = Array.from(document.querySelectorAll('#portfolio .plate'))
          const groups = new Set(plates.flatMap((p) => (p.dataset.groups || '').split(',').filter(Boolean)))
          if (!f || f === 'all' || !groups.has(f)) {
            this.applyFilter('all', 'All projects')
            return
          }
          const btn = document.querySelector(`#portfolio [data-filter="${CSS.escape(f)}"]`)
          this.applyFilter(f, btn?.dataset.label || f)
        })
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
        this.applyFilter(filter, e.currentTarget?.dataset?.label || filter)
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
      announced: '',
      announceTimer: null,
      showAll: false,
      total: 0,
      toggleLabel() {
        return this.showAll
          ? 'Hide project list'
          : 'View all ' + this.total + ' projects'
      },
      init() {
        this.$nextTick(() => this.sync())
      },
      // Screen readers only need the settled page, not every scroll tick:
      // counter text updates instantly, aria-live gets the last page alone.
      announce() {
        if (this.counter === this.announced) return
        clearTimeout(this.announceTimer)
        this.announceTimer = setTimeout(() => {
          this.announced = this.counter
        }, 600)
      },

      sync() {
        const rail = this.$refs.rail
        if (!rail) return
        this.total = rail.children.length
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
        this.announce()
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
