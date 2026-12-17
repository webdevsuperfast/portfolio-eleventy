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
      // Only the inline nav is exposed. The compact index is the sole
      // small-screen route list; this flag keeps the hidden nav inert.
      wideNav: window.matchMedia('(min-width: 1024px)').matches,
      init() {
        const mq = window.matchMedia('(min-width: 1024px)')
        const sync = () => {
          this.wideNav = mq.matches
        }
        sync()
        mq.addEventListener?.('change', sync)
      },
    }))
    Alpine.data('socialFooter', () => ({ open: false }))
    // One reactive value for both sheet indices: app.js dispatches
    // sheet:change on scroll, clicks call set(). Class and aria-current
    // bindings on both navs read the same store, so they never disagree.
    Alpine.store('sheet', {
      value: '#about',
      init() {
        window.addEventListener('sheet:change', (event) => {
          this.value = event.detail.hash
        })
      },
      set(hash) {
        if (!hash) {
          console.error('Invalid target for navigation.')
          return
        }
        this.value = hash
        window.dispatchEvent(
          new CustomEvent('sheet:change', { detail: { hash } })
        )
      },
    })
    Alpine.data('filterPortfolio', () => ({
      value: 'all',
      label: 'All projects',
      shown: 0,
      total: 0,
      active: 0,
      featuredTotal: 0,
      featuredTitles: [],
      featuredProgress: 0,
      featuredAnnounced: '',
      featuredAnnounceTimer: null,
      atStart: true,
      atEnd: false,
      touchStartX: null,
      showAll: false,
      applyFilter(filter, label) {
        if (!filter) return
        this.value = filter
        if (label) this.label = label
        const plates = Array.from(
          document.querySelectorAll('#portfolio .plate')
        )
        this.total = plates.length
        this.shown =
          filter === 'all'
            ? this.total
            : plates.filter((plate) =>
                (plate.dataset.groups || '')
                  .split(',')
                  .filter(Boolean)
                  .includes(filter)
              ).length

        // The archive is the only place filters live, so opening it is
        // part of applying a filter, including a deep-linked one.
        window.dispatchEvent(
          new CustomEvent('portfolio:filter', { detail: { filter } })
        )
        window.dispatchEvent(
          new CustomEvent('portfolio:expand', { detail: { all: this.showAll } })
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
        const slides = Array.from(
          document.querySelectorAll('#portfolio [data-featured-slide]')
        )
        this.featuredTotal = slides.length
        this.featuredTitles = slides.map((slide) => slide.dataset.title || '')
        this.syncFeatured()

        const plates = Array.from(
          document.querySelectorAll('#portfolio .plate')
        )
        this.total = plates.length
        this.shown = this.total

        // Deep link (F6): ?filter=design on load opens the index and
        // applies that tab. An unknown slug stays on All.
        const wanted = new URLSearchParams(window.location.search).get('filter')
        if (wanted && wanted !== 'all') {
          const btn = document.querySelector(
            `#portfolio [data-filter="${CSS.escape(wanted)}"]`
          )
          if (btn) {
            this.$nextTick(() => {
              this.showAll = true
              this.applyFilter(wanted, btn.dataset.label || wanted)
            })
            return
          }
        }

        window.addEventListener('popstate', () => {
          const f = new URLSearchParams(window.location.search).get('filter')
          // Fragment navigation does not change the filter state; avoid a redundant Flip.
          if (f === this.value || (!f && this.value === 'all')) return
          const btn =
            f && f !== 'all'
              ? document.querySelector(
                  `#portfolio [data-filter="${CSS.escape(f)}"]`
                )
              : null
          if (f && f !== 'all' && !btn) return
          this.showAll = true
          this.applyFilter(
            f && f !== 'all' ? f : 'all',
            btn?.dataset.label || 'All projects'
          )
        })
      },
      // The featured sheet uses the same progress line, counter and
      // bounded arrow controls as the project and testimonial rails.
      syncFeatured() {
        this.featuredProgress =
          this.featuredTotal > 0 ? (this.active + 1) / this.featuredTotal : 0
        this.atStart = this.active === 0
        this.atEnd = this.active === this.featuredTotal - 1
        this.announceFeatured()
      },
      announceFeatured() {
        const title = this.featuredTitles[this.active]
        const message = title
          ? `Featured project ${this.active + 1} of ${this.featuredTotal}: ${title}`
          : ''
        if (!message || message === this.featuredAnnounced) return
        clearTimeout(this.featuredAnnounceTimer)
        this.featuredAnnounceTimer = setTimeout(() => {
          this.featuredAnnounced = message
        }, 600)
      },
      goTo(index) {
        if (!this.featuredTotal) return
        this.active = Math.max(0, Math.min(this.featuredTotal - 1, index))
        this.syncFeatured()
      },
      prev() {
        this.goTo(this.active - 1)
      },
      next() {
        this.goTo(this.active + 1)
      },
      swipe(e) {
        if (this.touchStartX == null || !e.changedTouches?.length) return
        const distance = e.changedTouches[0].clientX - this.touchStartX
        if (Math.abs(distance) > 40)
          this.goTo(this.active + (distance < 0 ? 1 : -1))
        this.touchStartX = null
      },
      toggleArchive() {
        if (this.showAll) {
          this.showAll = false
          this.applyFilter('all', 'All projects')
          return
        }
        this.showAll = true
        window.dispatchEvent(
          new CustomEvent('portfolio:expand', { detail: { all: true } })
        )
      },
      closeArchive() {
        if (!this.showAll) return
        this.showAll = false
        this.applyFilter('all', 'All projects')
        this.$refs.archiveButton?.focus()
      },

      clicked(e) {
        const filter = e.currentTarget?.dataset?.filter
        if (!filter) {
          console.error('Invalid target for portfolio filter.')
          return
        }
        this.applyFilter(filter, e.currentTarget?.dataset?.label || filter)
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
            ? Math.min(
                count,
                Math.max(1, Math.round(rail.scrollLeft / step) + 1)
              )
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
    Alpine.data('testimonialRail', () => ({
      progress: 0,
      atStart: true,
      atEnd: false,
      counter: '',
      announced: '',
      announceTimer: null,
      init() {
        this.$nextTick(() => this.sync())
      },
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
        const max = rail.scrollWidth - rail.clientWidth
        this.progress =
          max > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / max)) : 1
        this.atStart = rail.scrollLeft <= 1
        this.atEnd = max <= 0 || rail.scrollLeft >= max - 1
        const total = rail.children.length
        if (!total) {
          this.counter = ''
          return
        }
        const perView = window.matchMedia('(min-width: 1024px)').matches ? 2 : 1
        const pages = Math.max(1, Math.ceil(total / perView))
        const width = rail.clientWidth
        const page =
          width > 0
            ? Math.min(pages, Math.round(rail.scrollLeft / width) + 1)
            : 1
        this.counter =
          String(page).padStart(2, '0') + ' / ' + String(pages).padStart(2, '0')
        this.announce()
      },
      page(direction) {
        const rail = this.$refs.rail
        if (!rail || !rail.children.length) return
        const max = rail.scrollWidth - rail.clientWidth
        const target = rail.scrollLeft + direction * rail.clientWidth
        rail.scrollTo({
          left: Math.max(0, Math.min(max, target)),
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
