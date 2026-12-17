import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { Search, X } from 'lucide-react'
import { APPS, CATEGORIES, SITE } from './data/apps'
import { filterApps, type CategoryFilter } from './lib/apps'
import { AppCard } from './components/AppCard'
import { Logo } from './components/Logo'
import { ThemeToggle } from './components/ThemeToggle'

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const searchRef = useRef<HTMLInputElement>(null)
  const mainRef = useRef<HTMLElement>(null)

  const results = useMemo(() => filterApps(APPS, query, category), [query, category])

  useEffect(() => {
    const focusSearch = (event: globalThis.KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && /^(INPUT|TEXTAREA)$/.test(event.target.tagName)
      if ((event.key === '/' && !typing) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.select()
      }
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const onSearchKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') setQuery('')
    if (event.key === 'Enter' && results[0]) {
      window.open(results[0].url, '_blank', 'noopener,noreferrer')
    }
  }

  const onArrowNav = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const items = [...(mainRef.current?.querySelectorAll<HTMLElement>('[data-nav]') ?? [])]
    const next = items[items.indexOf(document.activeElement as HTMLElement) + (event.key === 'ArrowDown' ? 1 : -1)]
    if (!next) return
    event.preventDefault()
    next.focus()
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <Logo />
            <div>
              <h1>{SITE.title}</h1>
              <p>{SITE.subtitle}</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main ref={mainRef} onKeyDown={onArrowNav}>
        <div className="toolbar reveal" style={{ '--d': '70ms' } as React.CSSProperties}>
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <input
              ref={searchRef}
              data-nav
              type="text"
              role="searchbox"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onSearchKey}
              placeholder="Buscar aplicación"
              aria-label="Buscar aplicación"
              autoComplete="off"
              spellCheck={false}
            />
            {query ? (
              <button type="button" className="clear" onClick={() => { setQuery(''); searchRef.current?.focus() }} aria-label="Borrar búsqueda">
                <X size={16} />
              </button>
            ) : (
              <kbd aria-hidden="true">/</kbd>
            )}
          </label>
          <div className="chips" role="group" aria-label="Filtrar por categoría">
            {[{ id: 'all', label: 'Todas' }, ...CATEGORIES].map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="content reveal" style={{ '--d': '140ms' } as React.CSSProperties}>
          <div className="grid">
            {results.map((app) => <AppCard key={app.id} app={app} />)}
          </div>

          {results.length === 0 && (
            <div className="empty">
              <p className="empty-title">No se encontraron resultados para «{query.trim()}»</p>
              <p>Pruebe con otro término o consulte todas las categorías.</p>
              <button type="button" className="chip" onClick={() => { setQuery(''); setCategory('all') }}>Ver todas las aplicaciones</button>
            </div>
          )}
        </div>
        <p className="sr-only" aria-live="polite">{results.length} {results.length === 1 ? 'aplicación' : 'aplicaciones'}</p>
      </main>
    </>
  )
}
