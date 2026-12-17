export interface Searchable {
  name: string
  description: string
  category: string
  keywords?: string[]
}

export type CategoryFilter = string | 'all'

const normalize = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function filterApps<T extends Searchable>(apps: T[], query: string, category: CategoryFilter): T[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean)
  const inCategory = apps.filter((app) => category === 'all' || app.category === category)
  if (tokens.length === 0) return inCategory

  const ranked = inCategory.flatMap((app) => {
    const name = normalize(app.name)
    const haystack = `${name} ${normalize(app.description)} ${normalize((app.keywords ?? []).join(' '))}`
    if (!tokens.every((token) => haystack.includes(token))) return []
    return [{ app, rank: tokens.every((token) => name.includes(token)) ? 0 : 1 }]
  })
  return ranked.sort((a, b) => a.rank - b.rank).map(({ app }) => app)
}
