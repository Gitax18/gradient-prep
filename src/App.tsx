import { BookOpen, CalendarDays, LayoutGrid, Settings as SettingsIcon, Sun } from 'lucide-react'
import { useEffect } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Logo, Toaster } from './components/ui'
import { MILESTONES } from './data/plan'
import { daysBetween, todayISO } from './lib/date'
import Books from './pages/Books'
import Settings from './pages/Settings'
import SubjectPage from './pages/SubjectPage'
import Subjects from './pages/Subjects'
import Today from './pages/Today'
import Week from './pages/Week'
import { useStore } from './store'

const NAV = [
  { to: '/', label: 'Today', icon: Sun, end: true },
  { to: '/subjects', label: 'Subjects', icon: LayoutGrid, end: false },
  { to: '/books', label: 'Books', icon: BookOpen, end: false },
  { to: '/week', label: 'Week', icon: CalendarDays, end: false },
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
  const isSubject = useLocation().pathname.startsWith('/s/')

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <Logo /> Gradient
        </Link>
        <nav aria-label="Main">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive || (to === '/subjects' && isSubject) ? 'active' : '')}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        {next && (
          <div className="sidebar-foot">
            <strong>{daysBetween(today, next.date) === 0 ? 'Today' : `${daysBetween(today, next.date)} days`}</strong>
            until {next.title}
          </div>
        )}
      </aside>

      <main className="main">
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/s/:id" element={<SubjectPage />} />
          <Route path="/books" element={<Books />} />
          <Route path="/week" element={<Week />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Today />} />
        </Routes>
      </main>

      <nav className="tabbar" aria-label="Main">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive || (to === '/subjects' && isSubject) ? 'active' : '')}>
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
