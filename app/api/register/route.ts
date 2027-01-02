import { createClient } from '@supabase/supabase-js'

/**
 * Server-side registration. Uses the Auth admin API so accounts are created
 * fully confirmed with no confirmation email ever sent (the hosted signup
 * endpoint rate-limits once "Confirm email" mail is queued). Requires the
 * service-role key, which must stay server-only.
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

const EMAIL_RE = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}$/i

export async function POST(request: Request) {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    return Response.json(
      { error: 'Registration is not configured. Set SUPABASE_SERVICE_ROLE_KEY on the server.' },
      { status: 500 }
    )
  }

  let body: { email?: unknown; password?: unknown }
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''

  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: 'Invalid registration identity.' }, { status: 400 })
  }
  if (password.length < 6) {
    return Response.json({ error: 'Access code is too short.' }, { status: 400 })
  }

  const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })

  if (error) {
    const duplicate =
      error.message.includes('already been registered') ||
      error.message.includes('already exists')
    return Response.json(
      {
        error: duplicate
          ? 'That username was just taken — a new one is ready.'
          : 'Could not create your account. Try again.',
      },
      { status: duplicate ? 409 : 500 }
    )
  }

  return Response.json({ id: data.user?.id ?? null })
}
