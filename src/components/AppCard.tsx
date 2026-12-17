import { ArrowUpRight } from 'lucide-react'
import type { AppEntry } from '../data/apps'

export function AppCard({ app }: { app: AppEntry }) {
  return (
    <a className="card" data-category={app.category} href={app.url} target="_blank" rel="noopener noreferrer" data-nav>
      <span className="card-media" aria-hidden="true">
        {app.logos.map((src) => <img key={src} src={src} alt="" draggable={false} />)}
      </span>
      <ArrowUpRight className="card-go" size={20} aria-hidden="true" />
      <span className="card-body">
        <span className="card-name">{app.name}</span>
        <span className="card-desc">{app.description}</span>
      </span>
    </a>
  )
}
