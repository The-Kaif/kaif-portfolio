import { PROFILE } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="no-print mt-auto border-t border-line/70">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row gap-3 sm:items-center justify-between text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-ink transition-colors">
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  )
}
