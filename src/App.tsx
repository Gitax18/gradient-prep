import { BookOpen, CalendarDays, GraduationCap, Settings as SettingsIcon, Sun } from 'lucide-react'
import { useEffect } from 'react'
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Logo, Toaster } from './components/ui'
import { MILESTONES } from './data/plan'
import { daysBetween, todayISO } from './lib/date'
import Books from './pages/Books'
import Settings from './pages/Settings'
import SubjectPage from './pages/SubjectPage'
import Learn from './pages/Subjects'
import RoadmapPage from './pages/RoadmapPage'
import StagePage from './pages/StagePage'
import TopicPage from './pages/TopicPage'
import Today from './pages/Today'
import Week from './pages/Week'
import { useCurrentStage } from './lib/progress'
import { useStore } from './store'

const NAV = [
  { to: '/', label: 'Today', icon: Sun, end: true },
  { to: '/learn', label: 'Learn', icon: GraduationCap, end: false },
  { to: '/week', label: 'Week', icon: CalendarDays, end: false },
  { to: '/books', label: 'Books', icon: BookOpen, end: false },
  { to: '/settings', label: 'Settings', icon: SettingsIcon, end: false },
]

function useTheme() {
  const theme = useStore((s) => s.settings.theme)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0f131a' : '#edefe8')
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Shell() {
  useTheme()
  const today = todayISO()
  const next = MILESTONES.find((m) => m.date >= today)
  const track = useStore((s) => s.settings.track)
  const stage = useCurrentStage()
  const path = useLocation().pathname
  const isSubject = /^\/(s|r|t)\//.test(path)

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <Logo /> Gradient
        </Link>
        <nav aria-label="Main">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive || (to === '/learn' && isSubject) ? 'active' : '')}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        {track === 'general' && stage && (
          <div className="sidebar-foot">
            <strong>AI engineering, stage {stage.index + 1}</strong>
            {stage.stage.title}, {stage.done} of {stage.total} done
          </div>
        )}
        {track === 'safety' && today <= '2026-12-28' && (
          <div className="sidebar-foot">
            <strong>{daysBetween(today, '2026-12-28') === 0 ? 'Today' : `${daysBetween(today, '2026-12-28')} days`}</strong>
            until the AI safety interview
          </div>
        )}
        {track === 'eval' && next && (
          <div className="sidebar-foot">
            <strong>{daysBetween(today, next.date) === 0 ? 'Today' : `${daysBetween(today, next.date)} days`}</strong>
            until {next.title}
          </div>
        )}
      </aside>

      <main className="main">
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:id" element={<RoadmapPage />} />
          <Route path="/subjects" element={<Navigate to="/learn" replace />} />
          <Route path="/s/:id" element={<SubjectPage />} />
          <Route path="/r/:id" element={<StagePage />} />
          <Route path="/t/:id" element={<TopicPage />} />
          <Route path="/books" element={<Books />} />
          <Route path="/week" element={<Week />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Today />} />
        </Routes>
        <footer className="site-footer">
          Made by{' '}
          <a href="https://gitanshu.me" target="_blank" rel="noreferrer">
            Gitanshu Sankhla
          </a>
        </footer>
      </main>

      <nav className="tabbar" aria-label="Main">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive || (to === '/learn' && isSubject) ? 'active' : '')}>
            <Icon size={21} />
            {label}
          </NavLink>
        ))}
      </nav>
      <Toaster />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Shell />
    </BrowserRouter>
  )
}
