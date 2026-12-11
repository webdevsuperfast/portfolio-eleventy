export async function onRequestPost(context) {
  try {
    const { request, env } = context
    const ip = request.headers.get('CF-Connecting-IP')
    const formData = await request.formData()
    const token = formData.get('cf-turnstile-response')

    if (!token) {
      return respond(request, 'Missing Turnstile token.', 400)
    }

    const tokenValidated = await validateToken(ip, token, env.TURNSTILE_SECRET)

    if (!tokenValidated) {
      return respond(request, 'Token validation failed.', 403)
    }

    await submitHandler(extractFormData(formData), env)

    if (wantsJson(request)) {
      return Response.json({ ok: true })
    }

    if (!env.SITE_URL) {
      return new Response('Message sent.', { status: 200 })
    }

    return Response.redirect(env.SITE_URL)
  } catch (e) {
    console.error(e)
    const status = e?.status ?? 500
    const message =
      status === 422
        ? 'Please check the form and try again.'
        : 'Error sending message.'
    return respond(context.request, message, status)
  }
}

function wantsJson(request) {
  return request.headers.get('accept')?.includes('application/json') ?? false
}

function respond(request, message, status) {
  return wantsJson(request)
    ? Response.json({ error: message }, { status })
    : new Response(message, { status })
}

async function validateToken(ip, token, TURNSTILE_SECRET) {
  if (!TURNSTILE_SECRET) {
    throw new Error('TURNSTILE_SECRET is not configured')
  }

  const formData = new FormData()
  formData.append('secret', TURNSTILE_SECRET)
  formData.append('response', token)
  if (ip) {
    formData.append('remoteip', ip)
  }

  const url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

  const response = await fetch(url, {
    body: formData,
    method: 'POST',
  })

  if (!response.ok) {
    throw new Error('Failed to validate token')
  }

  const data = await response.json()
  return data.success
}

function normalizeWebsite(value) {
  const v = (value ?? '').trim()
  if (!v) return ''
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`
}

function extractFormData(formData) {
  const data = new FormData()

  data.append('fname', formData.get('name') ?? '')
  data.append('fmail', formData.get('email') ?? '')
  data.append('fwebsite', normalizeWebsite(formData.get('website')))
  data.append('fservice', formData.get('services') ?? '')
  data.append('fmessage', formData.get('message') ?? '')
  data.append('_wpcf7_unit_tag', '1d3501d')

  return data
}

async function submitHandler(formData, env) {
  if (!env.WP_SITE_URL) {
    throw new Error('WP_SITE_URL is not configured')
  }

  const base = env.WP_SITE_URL.replace(/\/+$/, '')
  const headers = {
    'User-Agent': 'rotsenacob-portfolio-contact/1.0',
  }
  if (env.CF7_SHARED_SECRET) {
    headers['X-Portfolio-Origin'] = env.CF7_SHARED_SECRET
  }

  const response = await fetch(
    `${base}/wp-json/contact-form-7/v1/contact-forms/3/feedback`,
    {
      method: 'POST',
      headers,
      body: formData,
      signal: AbortSignal.timeout?.(10000),
    }
  )

  const text = await response.text().catch(() => '')

  if (!response.ok) {
    const body = text.replace(/\s+/g, ' ').slice(0, 240)
    const meta = ['content-type', 'server', 'x-provided-by', 'cf-ray']
      .map((k) => `${k}=${response.headers.get(k) ?? ''}`)
      .join(' ')
    console.error(`CF7 submit failed (${response.status}) ${meta} body=${body}`)
    throw new Error(
      `Failed to submit form data to Contact Form 7 (${response.status})`
    )
  }

  let data = null
  try {
    data = JSON.parse(text)
  } catch {}

  if (data && data.status && data.status !== 'mail_sent') {
    console.error(
      `CF7 rejected submission (${data.status}): ${text.slice(0, 300)}`
    )
    const error = new Error('Form validation failed.')
    error.status = 422
    throw error
  }
}
