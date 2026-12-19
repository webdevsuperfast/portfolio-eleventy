const form = document.querySelector('#contact form')
const status = document.querySelector('#form-status')
const success = document.querySelector('#form-success')
const button = form?.querySelector('button[type="submit"]')

if (form && status && button) {
  const originalLabel = button.textContent
  const mailtoFallback = document.querySelector('#form-mailto')
  const fallbackEmail = () => {
    if (form.dataset.contactEmail) return form.dataset.contactEmail
    const link = document.querySelector('a[href^="mailto:"]')
    return link ? link.getAttribute('href').replace('mailto:', '') : null
  }

  const infoClasses = ['text-graphite-500', 'dark:text-vellum-300']
  const errorClasses = ['text-stamp-500', 'dark:text-stamp-300']
  const setStatusKind = (kind) => {
    status.dataset.state = kind
    status.setAttribute('role', kind === 'error' ? 'alert' : 'status')
    status.classList.remove(...(kind === 'info' ? errorClasses : infoClasses))
    status.classList.add(...(kind === 'info' ? infoClasses : errorClasses))
  }
  const setInfo = (message) => {
    setStatusKind('info')
    status.textContent = message
  }
  const showError = (message) => {
    setStatusKind('error')
    const email = fallbackEmail()
    status.textContent = email
      ? `${message} You can also email me at ${email}.`
      : message
  }
  const mailtoFallbackPanel = document.querySelector('#mailto-fallback')
  const copyEmailButton = document.querySelector('#copy-email')
  const copyStatus = document.querySelector('#copy-status')
  const revealMailtoFallback = () => mailtoFallbackPanel?.classList.remove('hidden')
  const turnstileWidget = form.querySelector('.cf-turnstile')
  if (turnstileWidget) {
    // If Turnstile never renders (blocked/slow script), surface the email
    // fallback up front instead of only after a failed submit (F3).
    setTimeout(() => {
      if (!window.turnstile || !turnstileWidget.querySelector('iframe')) {
        mailtoFallback?.classList.remove('hidden')
        setInfo('Online verification is taking long to load. You can send this request by email instead — use the email button below.')
      }
    }, 4000)
  }

  const DRAFT_KEY = 'rotsen-contact-draft-v1';
  const DRAFT_FIELDS = ['name', 'email', 'website', 'services', 'budget', 'timeline', 'message'];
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

  const validateField = (name) => {
    const field = form.elements.namedItem(name);
    if (!field || !field.id) return null;
    let message = '';
    if (name === 'website') {
      const raw = field.value.trim();
      if (raw && !/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) {
        // type=url requires a scheme; the field still accepts bare domains.
        field.value = `https://${raw}`;
      }
    }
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
      return field;
    }
    clearFieldError(field);
    return null;
  };

  const validateForm = () => {
    let firstInvalid = null;
    for (const name of DRAFT_FIELDS) {
      firstInvalid ||= validateField(name);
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

  // A field counts as visited once it has had focus this session. Restored
  // draft values arrive without focus, so they stay silent until visited —
  // but tabbing through an empty required field and leaving it errors on
  // blur, not only at submit (F15).
  const visitedFields = new Set();

  const onFieldInput = (event) => {
    const field = event.target;
    if (!field || !DRAFT_FIELDS.includes(field.name)) return;
    visitedFields.add(field.name);
    clearFieldError(field);
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 300);
  };

  form.addEventListener('input', onFieldInput);
  form.addEventListener('change', onFieldInput);
  form.addEventListener('focusin', (event) => {
    const field = event.target;
    if (field && DRAFT_FIELDS.includes(field.name)) visitedFields.add(field.name);
  });

  form.addEventListener('focusout', (event) => {
    const field = event.target;
    if (!field || !DRAFT_FIELDS.includes(field.name)) return;
    if (visitedFields.has(field.name) || field.value?.trim()) {
      validateField(field.name);
    }
  });

  // F8: discarding a restored draft is irreversible — confirm inline
  // (in-form, no modal) before clearing anything.
  const draftConfirm = document.querySelector('#draft-confirm');
  const draftConfirmYes = document.querySelector('#draft-confirm-yes');
  const draftConfirmNo = document.querySelector('#draft-confirm-no');
  const hideDraftConfirm = () => draftConfirm?.classList.add('hidden');
  const resetForm = () => {
    clearDraft();
    form.reset();
    visitedFields.clear();
    for (const name of DRAFT_FIELDS) {
      const field = form.elements.namedItem(name);
      if (field) clearFieldError(field);
    }
    hideDraftConfirm();
    form.elements.namedItem('name')?.focus();
    // Programmatic focus for the restart shouldn't count as a visit:
    // leaving Name empty right after discard stays silent until refocused.
    visitedFields.delete('name');
  };
  draftClear?.addEventListener('click', () => {
    if (draftConfirm) {
      draftConfirm.classList.remove('hidden');
      draftConfirmYes?.focus();
    } else {
      resetForm();
    }
  });
  draftConfirmYes?.addEventListener('click', resetForm);
  draftConfirmNo?.addEventListener('click', () => {
    hideDraftConfirm();
    draftClear?.focus();
  });

  document.querySelector('#send-another')?.addEventListener('click', () => {
    clearDraft();
    form.reset();
    visitedFields.clear();
    for (const name of DRAFT_FIELDS) {
      const field = form.elements.namedItem(name);
      if (field) clearFieldError(field);
    }
    status.textContent = '';
    if (copyStatus) copyStatus.textContent = '';
    mailtoFallback?.classList.add('hidden');
    mailtoFallbackPanel?.classList.add('hidden');
    success?.classList.add('hidden');
    form.classList.remove('hidden');
    form.elements.namedItem('name')?.focus();
    visitedFields.delete('name');
  });

  const normalizeWebsite = (value) => {
    const v = (value ?? '').trim()
    if (!v) return ''
    return /^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`
  }

  const buildMailto = () => {
    const email = fallbackEmail()
    if (!email || !mailtoFallback) return null
    const value = (name) => (form.elements.namedItem(name)?.value ?? '').trim()
    const service = value('services') || 'Project inquiry'
    const lines = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      value('website') && `Website: ${normalizeWebsite(value('website'))}`,
      `Service: ${service}`,
      value('budget') && `Budget: ${value('budget')}`,
      value('timeline') && `Timeline: ${value('timeline')}`,
      '',
      value('message'),
    ].filter(Boolean)
    mailtoFallback.href = `mailto:${email}?subject=${encodeURIComponent(
      `Project inquiry - ${service}`
    )}&body=${encodeURIComponent(lines.join('\n'))}`
    return mailtoFallback.href
  }

  copyEmailButton?.addEventListener('click', async () => {
    const email = fallbackEmail()
    if (!email || !copyStatus) return
    try {
      await navigator.clipboard.writeText(email)
      copyStatus.textContent = 'Email address copied.'
    } catch (error) {
      copyStatus.textContent = `Copy unavailable — the address is ${email}.`
    }
  })

  mailtoFallback?.addEventListener('click', (event) => {
    if (!form.querySelector('.cf-turnstile')) {
      const firstInvalid = validateForm();
      if (firstInvalid) {
        event.preventDefault();
        showError('Please complete the highlighted fields, then email your request.');
        firstInvalid.focus();
        return;
      }
      setInfo('Your mail app should have opened with your request filled in and ready to send. If it did not, copy my email address below and send your details from your own inbox.');
      revealMailtoFallback();
    }
    buildMailto();
  })

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    status.textContent = ''
    const mailtoPrimary = !form.querySelector('.cf-turnstile')
    if (!mailtoPrimary) mailtoFallback?.classList.add('hidden')

    const firstInvalid = validateForm();
    if (firstInvalid) {
      showError('Please correct the highlighted fields and try again.');
      firstInvalid.focus();
      return;
    }

    if (mailtoPrimary) {
      const href = buildMailto()
      setInfo('Your mail app should have opened with your request filled in and ready to send. If it did not, copy my email address below and send your details from your own inbox.');
      revealMailtoFallback();
      if (href) window.location.href = href
      return
    }

    const turnstileToken =
      form.elements.namedItem('cf-turnstile-response')?.value ?? '';
    if (!turnstileToken) {
      const widget = form.querySelector('.cf-turnstile')
      if (!widget || !window.turnstile) {
        const href = buildMailto()
        if (href) {
          showError("Online verification isn't available right now.")
          mailtoFallback.classList.remove('hidden')
          mailtoFallback.focus()
          return
        }
      }
      if (widget && widget.querySelector('iframe')) {
        // The widget is the only actionable element here — bring it into
        // view and focus, instead of leaving a text-only error (F16).
        showError("Verification hasn't finished yet. Please complete the check below, then send again.");
        widget.setAttribute('tabindex', '-1');
        widget.scrollIntoView({ block: 'center' });
        widget.focus({ preventScroll: true });
      } else {
        // Widget never rendered (script blocked/slow): focusing the empty
        // container would strand keyboard users, so surface the email
        // fallback and focus that instead (F3).
        showError("Online verification isn't available right now. Use the email button below to send this request, or wait a moment and try again.");
        if (mailtoFallback) {
          mailtoFallback.classList.remove('hidden')
          mailtoFallback.focus()
        }
      }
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
      const budgetVal = form.elements.namedItem('budget')?.value ?? ''
      if (budgetVal) fields.append('fbudget', budgetVal)
      const timelineVal = form.elements.namedItem('timeline')?.value ?? ''
      if (timelineVal) fields.append('ftimeline', timelineVal)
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
        // F12: name the failure + recovery instead of one generic line.
        // CF7 status/invalid_fields vary by install; never echo raw
        // server text into the page.
        const st = data.status || ''
        const invalid = Array.isArray(data.invalid_fields) ? data.invalid_fields : []
        if (response.status === 429) {
          showError('Too many requests — please wait a minute and try again.')
        } else if (response.status === 400 || st === 'validation_failed' || invalid.length > 0) {
          const CF7_TO_FORM = { fname: 'name', fmail: 'email', fwebsite: 'website', fservice: 'services', fbudget: 'budget', ftimeline: 'timeline', fmessage: 'message' }
          for (const name of DRAFT_FIELDS) {
            const field = form.elements.namedItem(name)
            if (field) clearFieldError(field)
          }
          const rejected = []
          for (const entry of invalid) {
            const raw = String(entry?.field || entry?.into || '')
            const match = raw.match(/\[name="([^"]+)"\]/) || raw.match(/\[name=([^\s\]]+)\]/)
            const cf7Name = match ? match[1] : raw
            const field = form.elements.namedItem(CF7_TO_FORM[cf7Name] || cf7Name)
            if (field && !rejected.includes(field)) rejected.push(field)
          }
          if (rejected.length > 0) {
            for (const field of rejected) {
              showFieldError(field, 'The server rejected this field. Please review it and try again.')
            }
            showError(`Some fields were rejected by the server. I highlighted ${rejected.length} field${rejected.length === 1 ? '' : 's'} above — review ${rejected.length === 1 ? 'it' : 'them'}, then resend.`)
            rejected[0].focus()
          } else {
            showError('The server rejected your request without naming a field. Your details are still here — please review the form, or email me directly.')
          }
        } else if (response.status >= 500 || st === 'aborted' || st === 'spam') {
          showError('The server could not send your request right now. Your details are still here — try again, or email me directly.')
        } else if (!response.ok) {
          showError(`The request failed (${response.status}). Your details are still here — try again, or email me directly.`)
        } else {
          showError('Your request was not sent. Please try again, or email me directly.')
        }
        return
      }

      form.reset();
      clearDraft();
      if (success) {
        form.classList.add('hidden')
        success.classList.remove('hidden')
        success.focus({ preventScroll: true })
      } else {
          setInfo('Project inquiry sent. I will reply by email within 1-2 business days.')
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
