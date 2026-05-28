import { useNavigate } from 'react-router-dom'
import { GraduationCap, BookOpen, Shield } from 'lucide-react'

export default function RoleSelect() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-4">
            <GraduationCap size={32} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Тикет-бот МАСК</h1>
          <p className="text-muted text-sm">
            Система обращений студентов к преподавателям
          </p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-5 mb-6 text-sm text-slate-400">
          <div className="flex gap-3">
            <Shield size={16} className="text-primary mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-slate-300 mb-1">Политика конфиденциальности</p>
              <p>Сервис разработан командой хакатона. Не является официальной функцией платформы МАСК. Для работы используется ваш идентификатор и отображаемое имя.</p>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-sm mb-4">Выберите вашу роль для входа:</p>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/student')}
            className="flex flex-col items-center gap-3 bg-surface border border-border rounded-2xl p-6 hover:border-primary hover:bg-primary/10 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <BookOpen size={24} className="text-primary" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-white">Студент</p>
              <p className="text-xs text-muted mt-1">Создать обращение</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/teacher')}
            className="flex flex-col items-center gap-3 bg-surface border border-border rounded-2xl p-6 hover:border-purple-500 hover:bg-purple-500/10 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
              <GraduationCap size={24} className="text-purple-400" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-white">Преподаватель</p>
              <p className="text-xs text-muted mt-1">Управление очередью</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
