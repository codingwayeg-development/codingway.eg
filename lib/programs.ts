export const programs = { cybersecurity: 'cyber', 'artificial-intelligence': 'ai' } as const

export function programPage(slug: string) {
  return Object.hasOwn(programs, slug) ? programs[slug as keyof typeof programs] : undefined
}
