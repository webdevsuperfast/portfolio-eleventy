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
