const form = document.querySelector('#contact form')
const status = document.querySelector('#form-status')
const button = form?.querySelector('button[type="submit"]')

if (form && status && button) {
  const originalLabel = button.textContent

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
        body: new FormData(form),
      })

      if (response.ok && response.redirected) {
        window.location.assign(response.url)
        return
      }

      status.textContent =
        'Message could not be sent. Please try again or email us directly.'
    } catch {
      status.textContent =
        'Network error. Please check your connection and try again.'
    } finally {
      button.disabled = false
      button.removeAttribute('aria-busy')
      button.textContent = originalLabel
    }
  })
}
