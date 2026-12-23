import { PROJECTS } from '../data/portfolio'
import { ArrowLeftIcon, ArrowUpRightIcon } from '../components/Icons'

interface CaseStudyPageProps {
  slug: string
  onNavigate: (to: string) => void
}

export function CaseStudyPage({ slug, onNavigate }: CaseStudyPageProps) {
  const project = PROJECTS.find((p) => p.slug === slug && p.caseStudy)

  if (!project || !project.caseStudy) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 sm:px-6 pt-12 sm:pt-16 pb-20 flex-1">
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/#projects')
          }}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to selected work
        </a>
        <h1 className="font-display text-4xl mt-6 text-ink">Case study not found</h1>
        <p className="text-muted mt-3">
          Return to the home page to explore all featured projects and engineering work.
        </p>
      </main>
    )
  }

  const related = PROJECTS.filter((p) => p.slug && p.slug !== slug && p.caseStudy)

  return (
    <main className="mx-auto w-full max-w-3xl px-4 sm:px-6 pt-10 sm:pt-14 pb-20 flex-1 fade-up">
      <p className="text-sm text-muted">
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/#projects')
          }}
          className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-ink transition-colors"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          Selected work
        </a>
      </p>

      <div className="flex flex-wrap items-center gap-2.5 mt-5">
        {project.badge && (
          <span
            className={`text-xs rounded-full px-2.5 py-0.5 border ${
              project.badgeTone === 'live'
                ? 'bg-accent-soft text-accent border-transparent font-medium'
                : 'bg-surface border-line text-muted'
            }`}
          >
            {project.badge}
          </span>
        )}
        <span className="text-xs text-muted">EPIC GLOBAL · Full Stack Engineer</span>
      </div>

      <h1 className="font-display text-4xl sm:text-5xl leading-[1.08] mt-3 text-ink">
        {project.title}
      </h1>

      <p className="text-muted text-[1.05rem] leading-relaxed mt-4 max-w-2xl">
        {project.caseStudy.subtitle}
      </p>

      <div className="flex flex-wrap gap-1.5 mt-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-xs rounded-full bg-surface border border-line px-2.5 py-0.5 text-ink/85"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.caseStudy.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted">
            {section.heading}
          </h2>
          <ul className="mt-3 space-y-2.5 leading-relaxed list-disc pl-5 marker:text-line text-ink/90">
            {section.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>
      ))}

      {related.length > 0 && (
        <section className="mt-16 pt-10 border-t border-line/70">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted">
            More case studies
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3 mt-4">
            {related.map((item) => (
              <li key={item.slug} className="card project-card p-4">
                <a
                  href={`/work/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(`/work/${item.slug}`)
                  }}
                  className="flex items-start justify-between gap-2 group"
                >
                  <div>
                    <p className="font-medium text-ink group-hover:text-accent transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted mt-1">{item.stack.slice(0, 3).join(' · ')}</p>
                  </div>
                  <ArrowUpRightIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
