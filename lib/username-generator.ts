const ADJECTIVES = [
  'Quiet',
  'Steady',
  'Open',
  'Silent',
  'North',
  'Calm',
  'Slow',
  'Grounded',
  'Clear',
  'True',
  'Still',
  'Kind',
  'Broad',
  'Deep',
  'Firm',
  'Plain',
  'Bright',
  'Mild',
  'Fair',
  'Level',
  'Easy',
  'Warm',
]

const NOUNS = [
  'Oak',
  'North',
  'Mind',
  'Pioneer',
  'Star',
  'Harbor',
  'River',
  'Pine',
  'Trail',
  'Compass',
  'Waters',
  'Ledger',
  'Field',
  'Bridge',
  'Ridge',
  'Lantern',
  'Meadow',
  'Summit',
  'Anchor',
  'Grove',
  'Path',
  'Hills',
]

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick<T>(list: readonly T[]): T {
  return list[randomInt(0, list.length - 1)]
}

/**
 * Builds a readable, neutral handle such as "QuietOak_284".
 * Word lists stay deliberately plain: no physical descriptions, no stereotypes.
 */
export function generateUsername(taken: Iterable<string> = []): string {
  const takenSet = new Set([...taken].map((name) => name.toLowerCase()))

  for (let attempt = 0; attempt < 50; attempt += 1) {
    const handle = `${pick(ADJECTIVES)}${pick(NOUNS)}_${randomInt(100, 999)}`
    if (!takenSet.has(handle.toLowerCase())) {
      return handle
    }
  }

  return `${pick(ADJECTIVES)}${pick(NOUNS)}_${randomInt(1000, 9999)}`
}
