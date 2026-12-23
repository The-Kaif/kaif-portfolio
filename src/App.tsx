import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { ResumePage } from './pages/ResumePage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { PROFILE, PROJECTS } from './data/portfolio'

function getCurrentPath(): string {
  return window.location.pathname || '/'
}

export default function App() {
  const [path, setPath] = useState<string>(getCurrentPath)

  useEffect(() => {
    const onPopState = () => {
      setPath(getCurrentPath())
      const hash = window.location.hash.replace('#', '')
      if (hash) {
        window.requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
        })
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (path === '/resume') {
      document.title = `Resume · ${PROFILE.name}`
    } else if (path.startsWith('/work/')) {
      const slug = path.slice('/work/'.length)
      const project = PROJECTS.find((p) => p.slug === slug)
      document.title = project
        ? `${project.title} · ${PROFILE.name}`
        : `Case Study · ${PROFILE.name}`
    } else {
      document.title = `${PROFILE.name} — Full Stack Engineer · React, Node.js, AWS, Python & TypeScript`
    }
  }, [path])

  const handleNavigate = useCallback((to: string) => {
    const [rawPathname, rawHash] = to.split('#')
    const targetPath = rawPathname || '/'

    if (window.location.pathname !== targetPath || (rawHash ? `#${rawHash}` : '') !== window.location.hash) {
      window.history.pushState(null, '', to)
    }

    setPath(targetPath)

    if (rawHash) {
      window.setTimeout(() => {
        const el = document.getElementById(rawHash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 20)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  let content = <HomePage onNavigate={handleNavigate} />

  if (path === '/resume') {
    content = <ResumePage onNavigate={handleNavigate} />
  } else if (path.startsWith('/work/')) {
    const slug = path.slice('/work/'.length).replace(/\/+$/, '')
    content = <CaseStudyPage slug={slug} onNavigate={handleNavigate} />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPath={path} onNavigate={handleNavigate} />
      {content}
      <Footer />
    </div>
  )
}
