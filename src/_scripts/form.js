const form = document.querySelector('#contact form')
const status = document.querySelector('#form-status')
const success = document.querySelector('#form-success')
const button = form?.querySelector('button[type="submit"]')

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

  const normalizeWebsite = (value) => {
    const v = (value ?? '').trim()
    if (!v) return ''
    return /^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`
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
      const verify = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
      })
      const verifyData = await verify.json().catch(() => ({}))

      if (!verify.ok) {
        showError(verifyData.error || 'Message could not be sent.')
        return
      }

      const endpoint = form.dataset.cf7Endpoint
      if (!endpoint) {
        showError('Message could not be sent.')
        return
      }

      const fields = new FormData()
      fields.append('fname', form.elements.namedItem('name')?.value ?? '')
      fields.append('fmail', form.elements.namedItem('email')?.value ?? '')
      fields.append(
        'fwebsite',
        normalizeWebsite(form.elements.namedItem('website')?.value)
      )
      fields.append(
        'fservice',
        form.elements.namedItem('services')?.value ?? ''
      )
      fields.append('fmessage', form.elements.namedItem('message')?.value ?? '')
      fields.append('_wpcf7_unit_tag', '1d3501d')

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok || data.status !== 'mail_sent') {
        showError(data.message || 'Message could not be sent.')
        return
      }

      form.reset()
      if (success) {
        form.classList.add('hidden')
        success.classList.remove('hidden')
        success.focus()
      } else {
        status.textContent =
          'Message sent. I will reply within 1-2 business days.'
      }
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
      window.turnstile?.reset()
    }
  })
}
