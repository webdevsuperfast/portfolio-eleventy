export async function onRequestPost(context) {
  try {
    const { request, env } = context
    const ip = request.headers.get('CF-Connecting-IP')
    const formData = await request.formData()
    const userAgent = request.headers.get('user-agent')
    const token = formData.get('cf-turnstile-response')

    if (!token) {
      return respond(request, 'Missing Turnstile token.', 400)
    }

    const tokenValidated = await validateToken(ip, token, env.TURNSTILE_SECRET)

    if (!tokenValidated) {
      return respond(request, 'Token validation failed.', 403)
    }

    await submitHandler(extractFormData(formData), env, userAgent)

    if (wantsJson(request)) {
      return Response.json({ ok: true })
    }

    if (!env.SITE_URL) {
      return new Response('Message sent.', { status: 200 })
    }

    return Response.redirect(env.SITE_URL)
  } catch (e) {
    console.error(e)
    return respond(context.request, 'Error sending message.', 500)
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

function extractFormData(formData) {
  const data = new FormData()

  data.append('fname', formData.get('name') ?? '')
  data.append('fmail', formData.get('email') ?? '')
  data.append('fwebsite', formData.get('website') ?? '')
  data.append('fservice', formData.get('services') ?? '')
  data.append('fmessage', formData.get('message') ?? '')
  data.append('_wpcf7_unit_tag', '1d3501d')

  return data
}

async function submitHandler(formData, env, userAgent) {
  const response = await fetch(
    `${env.WP_SITE_URL}/wp-json/contact-form-7/v1/contact-forms/3/feedback`,
    {
      method: 'POST',
      headers: {
        'User-Agent': userAgent ?? '',
      },
      body: formData,
    }
  )

  if (!response.ok) {
    throw new Error(
      `Failed to submit form data to Contact Form 7 (${response.status})`
    )
  }
}
