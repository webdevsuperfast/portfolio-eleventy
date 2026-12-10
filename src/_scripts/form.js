const form = document.querySelector('#contact form')
const status = document.querySelector('#form-status')
const success = document.querySelector('#form-success')
const button = form?.querySelector('button[type="submit"]')

const turnstileContainer = document.querySelector('[data-turnstile]')
let turnstileWidgetId = null

if (turnstileContainer) {
  const isSupportedProtocol =
    window.location.protocol === 'http:' ||
    window.location.protocol === 'https:'

  if (!isSupportedProtocol) {
    // Turnstile only supports http(s); loading it over file:// throws a security error.
    turnstileContainer.hidden = true
    if (status) {
      status.textContent =
        'Form verification requires the deployed site. Use the email link instead.'
    }
  } else {
    let turnstileRequested = false
    const loadTurnstile = () => {
      if (turnstileRequested) return
      turnstileRequested = true
      const script = document.createElement('script')
      script.src =
        'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.addEventListener(
        'load',
        () => {
          turnstileWidgetId = window.turnstile.render(turnstileContainer, {
            sitekey: turnstileContainer.dataset.sitekey,
            'error-callback': (errorCode) => {
              console.error('Turnstile error:', errorCode)
              if (status) {
                status.textContent =
                  'Verification could not load. Please refresh the page or use the email link instead.'
              }
            },
            'expired-callback': () => {
              if (turnstileWidgetId !== null) {
                window.turnstile.reset(turnstileWidgetId)
              }
            },
          })
        },
        { once: true }
      )
      script.addEventListener(
        'error',
        () => {
          if (status) {
            status.textContent =
              'Verification could not load. Please refresh the page or use the email link instead.'
          }
        },
        { once: true }
      )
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
      observer.observe(turnstileContainer)
    } else {
      loadTurnstile()
    }

    form?.addEventListener('focusin', loadTurnstile, { once: true })
  }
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
        if (turnstileWidgetId !== null)
          window.turnstile.reset(turnstileWidgetId)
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
