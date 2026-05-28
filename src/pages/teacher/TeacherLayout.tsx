import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { List, Activity, CheckSquare, BookOpen, BarChart2, Newspaper, LogOut } from 'lucide-react'
import { MOCK_TICKETS } from '../../data/mock'

const TEACHER_ID = 1

const nav = [
  { path: '/teacher',        label: 'Очередь',   Icon: List        },
  { path: '/teacher/active', label: 'Активные',  Icon: Activity    },
  { path: '/teacher/closed', label: 'Закрытые',  Icon: CheckSquare },
  { path: '/teacher/kb',     label: 'База',      Icon: BookOpen    },
  { path: '/teacher/stats',  label: 'Статистика',Icon: BarChart2   },
  { path: '/teacher/digest', label: 'Дайджест',  Icon: Newspaper   },
]

export default function TeacherLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const isActive = (path: string) => path === '/teacher' ? location.pathname === '/teacher' : location.pathname.startsWith(path)

  const newCount = MOCK_TICKETS.filter(t => t.teacherId === TEACHER_ID && t.status === 'new').length
  const activeCount = MOCK_TICKETS.filter(t => t.teacherId === TEACHER_ID && ['in_progress','awaiting_clarification','scheduled','pending_confirmation'].includes(t.status)).length

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="bg-surface border-b border-border px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="font-bold text-white">Иванов Иван Иванович</h1>
          <p className="text-xs text-muted">Преподаватель · Алгоритмы и структуры данных</p>
        </div>
        <div className="flex items-center gap-3">
          {newCount > 0 && (
            <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {newCount} новых
            </span>
          )}
          <button onClick={() => navigate('/')} className="text-muted hover:text-white transition-colors">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border px-2 py-1 flex gap-1">
        {nav.map(({ path, label, Icon }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-lg transition-colors relative text-[10px] ${isActive(path) ? 'text-primary bg-primary/10' : 'text-muted hover:text-white'}`}
          >
            <Icon size={18} />
            {label}
            {path === '/teacher' && newCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            )}
            {path === '/teacher/active' && activeCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full" />
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}
