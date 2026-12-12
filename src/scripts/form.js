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

  const DRAFT_KEY = 'rotsen-contact-draft-v1';
  const DRAFT_FIELDS = ['name', 'email', 'website', 'services', 'message'];
  const draftNote = document.querySelector('#draft-note');
  const draftClear = document.querySelector('#draft-clear');
  let draftTimer = null;

  const showFieldError = (field, message) => {
    const error = document.getElementById(`${field.id}-error`);
    if (!error) return;
    error.textContent = message;
    error.classList.remove('hidden');
    field.setAttribute('aria-invalid', 'true');
  };

  const clearFieldError = (field) => {
    const error = document.getElementById(`${field.id}-error`);
    if (error) {
      error.textContent = '';
      error.classList.add('hidden');
    }
    field.removeAttribute('aria-invalid');
  };

  const clearDraft = () => {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch (error) {}
    draftNote?.classList.add('hidden');
  };

  const saveDraft = () => {
    try {
      const draft = {};
      for (const name of DRAFT_FIELDS) {
        draft[name] = form.elements.namedItem(name)?.value ?? '';
      }
      if (Object.values(draft).some((value) => value.trim())) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } else {
        localStorage.removeItem(DRAFT_KEY);
      }
    } catch (error) {}
  };

  const FIELD_MESSAGES = {
    name: { valueMissing: 'Please enter your name.' },
    email: {
      valueMissing: 'Please enter your email address.',
      typeMismatch: 'Please enter a valid email address, like name@example.com.',
    },
    services: { valueMissing: 'Choose the closest service — "Not sure yet" is fine.' },
    message: { valueMissing: 'Tell me a little about the project.' },
    website: { typeMismatch: 'Enter a website like example.com, or leave this blank.' },
  };

  const fieldMessage = (name, field) => {
    for (const state of ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooLong', 'tooShort']) {
      if (field.validity[state]) return FIELD_MESSAGES[name]?.[state] || field.validationMessage;
    }
    return field.validationMessage;
  };

  const validateForm = () => {
    let firstInvalid = null;
    for (const name of DRAFT_FIELDS) {
      const field = form.elements.namedItem(name);
      if (!field || !field.id) continue;
      let message = '';
      if (!field.checkValidity()) {
        message = fieldMessage(name, field);
      } else if (name === 'website' && field.value.trim()) {
        const bare = field.value
          .trim()
          .replace(/^[a-z][a-z0-9+.-]*:\/\//i, '')
          .replace(/\/.*$/, '');
        if (!/^[^\s]+\.[^\s]+$/.test(bare)) {
          message = 'Enter a website like example.com, or leave this blank.';
        }
      }
      if (message) {
        showFieldError(field, message);
        firstInvalid ||= field;
      } else {
        clearFieldError(field);
      }
    }
    return firstInvalid;
  };

  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (saved) {
      let restored = false;
      for (const name of DRAFT_FIELDS) {
        const field = form.elements.namedItem(name);
        if (field && typeof saved[name] === 'string' && saved[name]) {
          field.value = saved[name];
          restored = true;
        }
      }
      if (restored) {
        draftNote?.classList.remove('hidden');
        validateForm();
      }
    }
  } catch (error) {}

  const messageCount = document.querySelector('#message-count');
  const messageField = form.elements.namedItem('message');
  const updateMessageCount = () => {
    if (messageCount && messageField) {
      messageCount.textContent = `${messageField.value.length} / ${messageField.maxLength || 2000}`;
    }
  };
  messageField?.addEventListener('input', updateMessageCount);
  updateMessageCount();

  const onFieldInput = (event) => {
    const field = event.target;
    if (!field || !DRAFT_FIELDS.includes(field.name)) return;
    clearFieldError(field);
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 300);
  };

  form.addEventListener('input', onFieldInput);
  form.addEventListener('change', onFieldInput);

  draftClear?.addEventListener('click', () => {
    clearDraft();
    form.reset();
    for (const name of DRAFT_FIELDS) {
      const field = form.elements.namedItem(name);
      if (field) clearFieldError(field);
    }
    form.elements.namedItem('name')?.focus();
  });

  document.querySelector('#send-another')?.addEventListener('click', () => {
    clearDraft();
    form.reset();
    for (const name of DRAFT_FIELDS) {
      const field = form.elements.namedItem(name);
      if (field) clearFieldError(field);
    }
    status.textContent = '';
    success?.classList.add('hidden');
    form.classList.remove('hidden');
    form.elements.namedItem('name')?.focus();
  });

  const normalizeWebsite = (value) => {
    const v = (value ?? '').trim()
    if (!v) return ''
    return /^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    status.textContent = ''

    const firstInvalid = validateForm();
    if (firstInvalid) {
      status.textContent =
        'Please correct the highlighted fields and try again.';
      firstInvalid.focus();
      return;
    }

    const turnstileToken =
      form.elements.namedItem('cf-turnstile-response')?.value ?? '';
    if (!turnstileToken) {
      showError(
        form.querySelector('.cf-turnstile')
          ? "Verification hasn't finished yet. Please complete the check above, then send again."
          : "Online verification isn't available right now."
      );
      return;
    }

    button.disabled = true
    button.setAttribute('aria-busy', 'true')
    button.textContent = 'Sending…'

    try {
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
      fields.append('_wpcf7_turnstile_response', turnstileToken);

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok || data.status !== 'mail_sent') {
        showError('Message could not be sent. Please try again.')
        return
      }

      form.reset();
      clearDraft();
      if (success) {
        form.classList.add('hidden')
        success.classList.remove('hidden')
        success.focus({ preventScroll: true })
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
      if (window.turnstile && form.querySelector('.cf-turnstile')) {
        try {
          window.turnstile.reset()?.catch?.(() => {});
        } catch (error) {}
      }
    }
  })
}
