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

export function usernameToEmail(username: string): string {
  return `${username.trim().toLowerCase()}@users.menzone.app`
}
