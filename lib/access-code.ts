/**
 * Sign-in identity: generated username + secret access code, shown once at
 * registration. The code is the Supabase Auth password (behind a synthetic
 * email derived from the username), so no real email is ever collected.
 */

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no ambiguous 0/O/1/I/L

export function generateAccessCode(): string {
  const bytes = new Uint8Array(12)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join('')
}

/** Display form: ABCD-EFGH-JKLM */
export function formatAccessCode(code: string): string {
  return code.replace(/(.{4})(?=.)/g, '$1-')
}

/** Sign-in accepts the code with or without dashes/spaces, any case. */
export function normalizeAccessCode(input: string): string {
  return input.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
}

/**
 * Synthetic auth emails need a domain that resolves in DNS: Supabase Auth
 * validates the address before signup and rejects known-unreachable domains
 * (email_address_invalid). Deriving the domain from the project URL keeps it
 * synthetic while staying resolvable.
 */
function authEmailDomain(): string {
  try {
    const host = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').hostname
    const ref = host.split('.')[0]
    if (ref) return `${ref}.supabase.co`
  } catch {
    // fall through to the resolvable default
  }
  return 'supabase.co'
}

export function usernameToEmail(username: string): string {
  const localPart = username
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '-')
  return `${localPart}@${authEmailDomain()}`
}
