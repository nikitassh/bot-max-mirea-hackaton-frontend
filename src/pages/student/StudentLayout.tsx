import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { TicketPlus, List, LogOut } from 'lucide-react'

export default function StudentLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="bg-surface border-b border-border px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="font-bold text-white">Мои обращения</h1>
          <p className="text-xs text-muted">Сошнин Никита · Студент</p>
        </div>
        <button onClick={() => navigate('/')} className="text-muted hover:text-white transition-colors">
          <LogOut size={18} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border px-4 py-2 flex gap-2">
        <button
          onClick={() => navigate('/student')}
          className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-colors text-xs ${isActive('/student') ? 'text-primary bg-primary/10' : 'text-muted hover:text-white'}`}
        >
          <List size={20} />
          Обращения
        </button>
        <button
          onClick={() => navigate('/student/create')}
          className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-colors text-xs ${isActive('/student/create') ? 'text-primary bg-primary/10' : 'text-muted hover:text-white'}`}
        >
          <TicketPlus size={20} />
          Создать
        </button>
      </nav>
    </div>
  )
}
