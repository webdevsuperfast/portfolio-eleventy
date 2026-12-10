export async function onRequestPost(context) {
  const wantsJson = (context.request.headers.get('accept') || '').includes(
    'application/json'
  )
  const respondError = (message, status) =>
    wantsJson
      ? Response.json({ ok: false, error: message }, { status })
      : new Response(message, { status })

  try {
    const formData = await context.request.formData()
    const userAgent = context.request.headers.get('user-agent')
    const fields = extractFormData(formData, context.env)

    if (
      !fields.get('fname')?.trim() ||
      !fields.get('fmail')?.trim() ||
      !fields.get('fmessage')?.trim()
    ) {
      return respondError(
        'Enter your name, email address, and project details.',
        400
      )
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.get('fmail'))) {
      return respondError('Please enter a valid email address.', 400)
    }

    const submission = await submitHandler(fields, context.env, userAgent)
    if (!submission.ok) {
      return respondError(submission.message, submission.status)
    }

    if (wantsJson) {
      return Response.json({ ok: true })
    }
    return Response.redirect(
      context.env.SITE_URL || new URL('/', context.request.url).toString()
    )
  } catch (e) {
    console.error(e)
    return respondError('Something went wrong while sending your message.', 500)
  }
}

function extractFormData(formData, env) {
  const data = new FormData()
  const value = (name) => {
    const entry = formData.get(name)
    return typeof entry === 'string' ? entry.trim() : ''
  }

  data.append('fname', value('name'))
  data.append('fmail', value('email'))
  data.append('fwebsite', value('website'))
  data.append('fservice', value('services'))
  data.append('fmessage', value('message'))
  if (!env.WPCF7_UNIT_TAG) {
    throw new Error('WPCF7_UNIT_TAG is not configured')
  }
  data.append('_wpcf7_unit_tag', env.WPCF7_UNIT_TAG)

  return data
}

async function submitHandler(formData, env, userAgent) {
  const fallback = {
    ok: false,
    status: 502,
    message: "Your message couldn't be sent right now.",
  }

  try {
    if (!env.WP_SITE_URL) {
      throw new Error('WP_SITE_URL is not configured')
    }
    const response = await fetch(
      `${env.WP_SITE_URL}/wp-json/contact-form-7/v1/contact-forms/3/feedback?_wpcf7_unit_tag=${encodeURIComponent(
        formData.get('_wpcf7_unit_tag')
      )}`,
      {
        method: 'POST',
        headers: {
          ...(userAgent ? { 'User-Agent': userAgent } : {}),
        },
        body: formData,
        signal: AbortSignal.timeout(30000),
      }
    )
    const result = await response.json().catch(() => null)

    if (!response.ok) {
      console.error(
        'Contact Form 7 request failed:',
        response.status,
        result?.code,
        result?.message
      )
      return fallback
    }

    if (result?.status === 'mail_sent') {
      return { ok: true }
    }

    if (result?.status === 'validation_failed') {
      const labels = {
        fname: 'Name',
        fmail: 'Email',
        fwebsite: 'Website',
        fservice: 'Service',
        fmessage: 'Project details',
      }
      const invalidFields = result.invalid_fields || []
      const message = invalidFields
        .map(({ field, message }) => `${labels[field] || field}: ${message}`)
        .join(' ')

      console.error('Contact Form 7 validation failed:', invalidFields)
      return {
        ok: false,
        status: 400,
        message: message || 'Check the form fields and try again.',
      }
    }

    console.error(
      'Contact Form 7 submission failed:',
      result?.status,
      result?.message
    )
    return fallback
  } catch (e) {
    console.error(e)
    return fallback
  }
}
