import { useEffect, useRef } from 'react'
import { PROFILE } from '../data/portfolio'

interface HeaderProps {
  currentPath: string
  onNavigate: (to: string) => void
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let lastY = window.scrollY
    const bar = headerRef.current
    if (!bar) return

    const onScroll = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const y = Math.max(0, Math.min(window.scrollY, maxScroll))
      if (y === lastY) return
      bar.classList.toggle('is-hidden', y > lastY && y > bar.offsetHeight + 16)
      lastY = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault()
    onNavigate(to)
  }

  return (
    <header
      ref={headerRef}
      className="site-header no-print sticky top-0 z-20 bg-paper/90 backdrop-blur border-b border-line/70"
    >
      <nav
        className="mx-auto max-w-3xl px-4 sm:px-6 h-14 flex items-center gap-4 sm:gap-6 text-sm"
        aria-label="Main"
      >
        <a
          href="/"
          onClick={(e) => linkClick(e, '/')}
          className="font-display text-[1.4rem] leading-none mr-auto tracking-[-0.01em] hover:opacity-80 transition-opacity"
        >
          {PROFILE.name}
        </a>
        <a
          href="/#projects"
          onClick={(e) => linkClick(e, '/#projects')}
          className="hidden sm:inline text-muted hover:text-ink transition-colors"
        >
          Projects
        </a>
        <a
          href="/#experience"
          onClick={(e) => linkClick(e, '/#experience')}
          className="hidden sm:inline text-muted hover:text-ink transition-colors"
        >
          Experience
        </a>
        <a
          href="/resume"
          onClick={(e) => linkClick(e, '/resume')}
          className={`transition-colors ${
            currentPath === '/resume' ? 'text-ink font-medium' : 'text-muted hover:text-ink'
          }`}
        >
          Resume
        </a>
        <a
          href="/#contact"
          onClick={(e) => linkClick(e, '/#contact')}
          className="btn btn-primary btn-sm"
        >
          Get in touch
        </a>
      </nav>
    </header>
  )
}
