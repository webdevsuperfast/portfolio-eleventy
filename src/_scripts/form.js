const form = document.querySelector('#contact form')
const status = document.querySelector('#form-status')
const success = document.querySelector('#form-success')
const button = form?.querySelector('button[type="submit"]')

const turnstileWidget = document.querySelector('.cf-turnstile')

if (turnstileWidget) {
  let turnstileRequested = false
  const loadTurnstile = () => {
    if (turnstileRequested) return
    turnstileRequested = true
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
    script.async = true
    script.defer = true
    document.head.append(script)
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadTurnstile()
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(turnstileWidget)
  } else {
    loadTurnstile()
  }

  form?.addEventListener('focusin', loadTurnstile, { once: true })
}
if (form && status && button) {
  const originalLabel = button.textContent
  const fallbackEmail = () => {
    if (form.dataset.contactEmail) return form.dataset.contactEmail
    const link = document.querySelector('a[href^="mailto:"]')
    return link ? link.getAttribute('href').replace('mailto:', '') : null
  }

  const showError = (message) => {
    const email = fallbackEmail()
    status.textContent = email
      ? `${message} You can also email me at ${email}.`
      : message
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    status.textContent = ''

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    button.disabled = true
    button.setAttribute('aria-busy', 'true')
    button.textContent = 'Sending…'

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
      })
      const data = await response.json().catch(() => ({}))

      if (response.ok) {
        form.reset()
        if (window.turnstile) window.turnstile.reset()
        if (success) {
          form.classList.add('hidden')
          success.classList.remove('hidden')
          success.focus()
        } else {
          status.textContent =
            'Message sent. I will reply within 1-2 business days.'
        }
        return
      }

      showError(data.error || 'Message could not be sent.')
    } catch (error) {
      showError(
        error?.name === 'TimeoutError'
          ? 'The request took too long and was cancelled. Please try again.'
          : "Your message wasn't sent - the connection dropped. Please check your connection and try again."
      )
    } finally {
      button.disabled = false
      button.removeAttribute('aria-busy')
      button.textContent = originalLabel
    }
  })
}
