import { useState } from 'react'
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from '../components/Icons'

interface HomePageProps {
  onNavigate: (to: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 sm:px-6 flex-1">
      {/* Hero / Intro */}
      <section className="pt-12 sm:pt-20 fade-up" aria-labelledby="intro">
        <div className="flex items-center gap-4">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            width={72}
            height={72}
            fetchPriority="high"
            decoding="async"
            className="w-[72px] h-[72px] rounded-full object-cover object-top border border-line shrink-0"
          />
          <div className="min-w-0">
            <p className="font-medium text-ink">{PROFILE.name}</p>
            <p className="text-sm text-muted leading-snug">{PROFILE.tagline}</p>
          </div>
        </div>

        <h1
          id="intro"
          className="font-display text-4xl sm:text-[3.25rem] leading-[1.08] tracking-[-0.01em] mt-8 text-ink"
        >
          {PROFILE.headline}
        </h1>

        <p className="text-muted text-[1.05rem] leading-relaxed mt-5 max-w-2xl">
          {PROFILE.summary}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-7">
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/#contact')
            }}
            className="btn btn-primary"
          >
            Get in touch
          </a>
          <a
            href="/resume"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/resume')
            }}
            className="btn btn-ghost"
          >
            Resume
          </a>
          <span className="flex items-center gap-1 ml-1">
            <a
              href={PROFILE.linkedin}
              className="p-2 rounded-full text-muted hover:text-ink hover:bg-surface transition-colors"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon />
            </a>
            <a
              href={PROFILE.github}
              className="p-2 rounded-full text-muted hover:text-ink hover:bg-surface transition-colors"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="p-2 rounded-full text-muted hover:text-ink hover:bg-surface transition-colors"
              aria-label="Email"
            >
              <MailIcon />
            </a>
            <a
              href={PROFILE.phoneHref}
              className="p-2 rounded-full text-muted hover:text-ink hover:bg-surface transition-colors"
              aria-label="Phone"
            >
              <PhoneIcon />
            </a>
          </span>
        </div>
      </section>

      {/* Highlights */}
      <section
        className="mt-14 grid sm:grid-cols-3 gap-3 fade-up fade-up-delay-1"
        aria-label="Highlights"
      >
        {HIGHLIGHTS.map((item) => (
          <div key={item.metric} className="card p-4">
            <p className="font-display text-3xl leading-none text-ink">{item.metric}</p>
            <p className="text-sm text-muted mt-2 leading-snug">{item.label}</p>
          </div>
        ))}
      </section>

      {/* Selected work */}
      <section id="projects" className="mt-20 fade-up fade-up-delay-2" aria-labelledby="projects-h">
        <h2
          id="projects-h"
          className="text-sm font-medium uppercase tracking-wider text-muted"
        >
          Selected work
        </h2>

        <ul className="grid sm:grid-cols-2 gap-4 mt-5">
          {PROJECTS.map((project) => (
            <li
              key={project.title}
              className="card project-card p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-lg leading-snug text-ink">
                  {project.title}
                </h3>
                {project.badge && (
                  <span
                    className={`shrink-0 text-xs rounded-full px-2.5 py-0.5 border ${
                      project.badgeTone === 'live'
                        ? 'bg-accent-soft text-accent border-transparent font-medium'
                        : 'bg-paper border-line text-muted'
                    }`}
                  >
                    {project.badge}
                  </span>
                )}
              </div>

              <p className="text-sm text-muted leading-relaxed">{project.description}</p>

              <p className="flex flex-wrap gap-1.5 mt-auto pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs rounded-full bg-paper border border-line px-2 py-0.5 text-ink/85"
                  >
                    {tech}
                  </span>
                ))}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5">
                {project.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4 w-fit"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
                    </a>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate(link.href)
                      }}
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4 w-fit"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
                    </a>
                  )
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience */}
      <section id="experience" className="mt-20" aria-labelledby="experience-h">
        <h2
          id="experience-h"
          className="text-sm font-medium uppercase tracking-wider text-muted"
        >
          Experience
        </h2>

        <ol className="mt-5 border-l border-line">
          {EXPERIENCE.map((job) => {
            const primaryBullets = job.bullets.slice(0, 6)
            const extraBullets = job.bullets.slice(6)

            return (
              <li key={job.company} className="relative pl-6 pb-9 last:pb-2">
                <span
                  className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-accent"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="font-semibold text-lg text-ink">{job.company}</h3>
                  <span className="text-xs text-muted">{job.location}</span>
                </div>

                <div className="mt-1.5">
                  <p className="text-sm">
                    <span className="font-medium text-ink">{job.role}</span>{' '}
                    <span className="text-muted">· {job.period}</span>
                  </p>

                  <ul className="mt-2.5 space-y-1.5 text-sm text-muted leading-relaxed list-disc pl-4 marker:text-line">
                    {primaryBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  {extraBullets.length > 0 && (
                    <details className="mt-2.5 group">
                      <summary className="text-sm font-medium text-accent cursor-pointer hover:underline underline-offset-4 w-fit list-none inline-flex items-center gap-1 select-none">
                        <span className="group-open:hidden">
                          Show {extraBullets.length} more highlights
                        </span>
                        <span className="hidden group-open:inline">Show fewer highlights</span>
                      </summary>
                      <ul className="mt-2 space-y-1.5 text-sm text-muted leading-relaxed list-disc pl-4 marker:text-line">
                        {extraBullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        <p className="text-sm text-muted mt-4">
          <span className="font-medium text-ink">{EDUCATION.university}</span> · {EDUCATION.degree}{' '}
          · {EDUCATION.period} · CGPA: {EDUCATION.cgpa}
        </p>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="mt-16" aria-labelledby="skills-h">
        <h2
          id="skills-h"
          className="text-sm font-medium uppercase tracking-wider text-muted"
        >
          Tools I use
        </h2>

        <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="py-3 flex flex-col sm:flex-row sm:gap-6">
              <dt className="sm:w-40 shrink-0 font-medium text-ink">{group.label}</dt>
              <dd className="text-muted leading-relaxed mt-0.5 sm:mt-0">{group.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Certifications */}
      <section id="certifications" className="mt-14" aria-labelledby="certs-h">
        <h2
          id="certs-h"
          className="text-sm font-medium uppercase tracking-wider text-muted"
        >
          Certifications
        </h2>
        <ul className="mt-4 grid sm:grid-cols-3 gap-3">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.name} className="card px-4 py-3">
              <p className="text-sm font-medium text-ink">{cert.name}</p>
              <p className="text-xs text-muted mt-0.5">{cert.issuer}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact CTA card */}
      <section
        id="contact"
        className="my-20 card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6"
        aria-labelledby="cta-h"
      >
        <div className="flex-1 min-w-0">
          <h2 id="cta-h" className="font-display text-3xl leading-tight text-ink">
            Let&apos;s build something fast and reliable.
          </h2>
          <p className="text-muted mt-2 leading-relaxed">
            Open to full-stack and frontend engineering roles, architecture collaboration, and
            product builds. Reach out directly at{' '}
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-ink underline underline-offset-4 hover:text-accent transition-colors"
            >
              {PROFILE.email}
            </a>{' '}
            or{' '}
            <a
              href={PROFILE.phoneHref}
              className="text-ink underline underline-offset-4 hover:text-accent transition-colors whitespace-nowrap"
            >
              {PROFILE.phoneDisplay}
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-col gap-2.5 shrink-0">
          <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
            <MailIcon className="w-4 h-4" />
            Email me
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn btn-ghost btn-sm"
          >
            {copied ? (
              <>
                <CheckIcon className="w-3.5 h-3.5 text-accent" />
                Email copied
              </>
            ) : (
              <>
                <CopyIcon className="w-3.5 h-3.5" />
                Copy email
              </>
            )}
          </button>
        </div>
      </section>
    </main>
  )
}
