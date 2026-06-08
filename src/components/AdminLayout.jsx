import { useState, useEffect } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useMessages } from '../hooks/useMessages'

const adminLinks = [
  { to: '/admin/messages', label: 'Messages', icon: 'inbox' },
  { to: '/admin/projects', label: 'Projects', icon: 'folder' },
]

export function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { messages } = useMessages()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSidebarOpen(false), 0)
    return () => clearTimeout(timer)
  }, [location.pathname])

  const unreadCount = messages.filter((m) => !m.is_read).length

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="bg-surface-container-lowest border-b border-outline-variant/50">
        <div className="flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded hover:bg-surface-container transition-colors"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              <span className="material-symbols-outlined text-on-surface">menu</span>
            </button>
            <Link to="/" className="text-headline-md text-primary">Ghazi</Link>
            <span className="text-caption text-on-surface-variant hidden sm:inline">Admin</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-label-mono text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-30 w-56 bg-surface-container-lowest border-r border-outline-variant/50 pt-14 lg:pt-0
          transform transition-transform duration-200
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <nav className="p-3 space-y-1 mt-3">
            {adminLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded text-label-mono transition-colors ${
                  isActive(link.to)
                    ? 'text-primary bg-primary/5'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
                {link.label}
                {link.to === '/admin/messages' && unreadCount > 0 && (
                  <span className="ml-auto flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-primary text-white text-caption">
                    {unreadCount}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
