import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Search, CheckCircle } from 'lucide-react'
import { TEACHERS, CURRICULUM, CATEGORY_LABELS } from '../../data/config'
import type { Teacher } from '../../types'

type Step = 'method' | 'semester' | 'discipline' | 'search' | 'teacher' | 'category' | 'text' | 'confirm' | 'done'

export default function CreateTicket() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('method')
  const [semester, setSemester] = useState<number | null>(null)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Teacher[]>([])
  const [category, setCategory] = useState('')
  const [text, setText] = useState('')

  const handleSearch = () => {
    const q = searchQuery.toLowerCase()
    setSearchResults(TEACHERS.filter(t => t.name.toLowerCase().includes(q)))
    setStep('search')
  }

  if (step === 'done') return (
    <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
        <CheckCircle size={32} className="text-green-400" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">Обращение создано!</h2>
      <p className="text-muted text-sm mb-2">Преподаватель: {selectedTeacher?.name}</p>
      <p className="text-muted text-sm mb-6">Категория: {CATEGORY_LABELS[category]}</p>
      <button onClick={() => navigate('/student')} className="px-6 py-2.5 bg-primary rounded-xl text-white font-medium hover:bg-blue-600 transition-colors">
        Мои обращения
      </button>
    </div>
  )

  return (
    <div className="p-4 max-w-lg mx-auto">
      <button onClick={() => step === 'method' ? navigate('/student') : setStep('method')}
        className="flex items-center gap-1 text-muted hover:text-white mb-6 transition-colors text-sm">
        <ChevronLeft size={16} /> Назад
      </button>

      {step === 'method' && (
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Создать обращение</h2>
          <p className="text-muted text-sm mb-4">Как найти преподавателя?</p>
          <div className="space-y-3">
            <button onClick={() => setStep('semester')}
              className="w-full bg-surface border border-border rounded-xl p-4 text-left hover:border-primary transition-colors">
              <p className="font-semibold text-white">📅 По семестру</p>
              <p className="text-sm text-muted mt-1">Выберите семестр → дисциплину → преподавателя</p>
            </button>
            <button onClick={() => setStep('teacher')}
              className="w-full bg-surface border border-border rounded-xl p-4 text-left hover:border-primary transition-colors">
              <p className="font-semibold text-white">👤 По имени</p>
              <p className="text-sm text-muted mt-1">Введите фамилию преподавателя</p>
            </button>
          </div>
        </div>
      )}

      {step === 'semester' && (
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Выберите семестр</h2>
          <div className="grid grid-cols-4 gap-3">
            {[1,2,3,4,5,6,7,8].map(s => (
              <button key={s} onClick={() => { setSemester(s); setStep('discipline') }}
                className="bg-surface border border-border rounded-xl p-4 text-center text-xl font-bold text-white hover:border-primary hover:bg-primary/10 transition-all">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'discipline' && semester && (
        <div>
          <h2 className="text-xl font-bold text-white mb-2">Семестр {semester}</h2>
          <p className="text-muted text-sm mb-4">Выберите дисциплину:</p>
          <div className="space-y-2">
            {CURRICULUM[semester].map((d, i) => (
              <button key={i}
                onClick={() => {
                  const teachers = TEACHERS.filter(t => d.teacherIds.includes(t.id))
                  if (teachers.length === 1) { setSelectedTeacher(teachers[0]); setStep('category') }
                  else { setSearchResults(teachers); setStep('search') }
                }}
                className="w-full bg-surface border border-border rounded-xl p-3.5 text-left hover:border-primary transition-colors">
                <p className="text-sm font-medium text-white">{d.name}</p>
                <p className="text-xs text-muted mt-0.5">
                  {d.teacherIds.map(id => TEACHERS.find(t => t.id === id)?.name.split(' ')[0]).join(', ')}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'teacher' && (
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Поиск преподавателя</h2>
          <div className="flex gap-2">
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Введите фамилию..."
              className="flex-1 bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary transition-colors"
            />
            <button onClick={handleSearch}
              className="bg-primary rounded-xl px-4 py-3 hover:bg-blue-600 transition-colors">
              <Search size={18} className="text-white" />
            </button>
          </div>
        </div>
      )}

      {step === 'search' && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">
            {searchResults.length > 0 ? `Найдено: ${searchResults.length}` : 'Не найдено'}
          </h2>
          {searchResults.length === 0 ? (
            <div>
              <p className="text-muted mb-4">Попробуйте другой запрос</p>
              <button onClick={() => setStep('teacher')} className="px-4 py-2 bg-surface border border-border rounded-xl text-white hover:border-primary transition-colors text-sm">
                Попробовать снова
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {searchResults.map(t => (
                <button key={t.id} onClick={() => { setSelectedTeacher(t); setStep('category') }}
                  className="w-full bg-surface border border-border rounded-xl p-4 text-left hover:border-primary transition-colors">
                  <p className="font-medium text-white">{t.name}</p>
                  <p className="text-xs text-muted mt-0.5">{t.subject}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {step === 'category' && selectedTeacher && (
        <div>
          <h2 className="text-xl font-bold text-white mb-2">Категория обращения</h2>
          <p className="text-muted text-sm mb-4">Преподаватель: {selectedTeacher.name}</p>
          <div className="space-y-2">
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <button key={key} onClick={() => { setCategory(key); setStep('text') }}
                className="w-full bg-surface border border-border rounded-xl p-3.5 text-left hover:border-primary transition-colors">
                <p className="text-sm font-medium text-white">{label}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'text' && (
        <div>
          <h2 className="text-xl font-bold text-white mb-2">Опишите вопрос</h2>
          <p className="text-xs text-yellow-400/80 bg-yellow-400/10 border border-yellow-400/20 rounded-lg p-3 mb-4">
            ⚠️ Не указывайте персональные данные, не нужные для решения вопроса.
          </p>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Опишите ваш вопрос кратко..."
            rows={5}
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary transition-colors resize-none"
          />
          <button
            onClick={() => text.trim() && setStep('confirm')}
            disabled={!text.trim()}
            className="w-full mt-4 py-3 bg-primary rounded-xl text-white font-medium hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Далее
          </button>
        </div>
      )}

      {step === 'confirm' && selectedTeacher && (
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Подтвердите обращение</h2>
          <div className="bg-surface border border-border rounded-xl p-4 space-y-3 mb-6">
            <div>
              <p className="text-xs text-muted mb-0.5">Преподаватель</p>
              <p className="text-sm font-medium text-white">{selectedTeacher.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-0.5">Категория</p>
              <p className="text-sm font-medium text-white">{CATEGORY_LABELS[category]}</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-0.5">Текст</p>
              <p className="text-sm text-slate-300">{text}</p>
            </div>
          </div>
          <div className="space-y-3">
            <button onClick={() => setStep('done')}
              className="w-full py-3 bg-primary rounded-xl text-white font-medium hover:bg-blue-600 transition-colors">
              Отправить
            </button>
            <button onClick={() => setStep('text')}
              className="w-full py-3 bg-surface border border-border rounded-xl text-white hover:border-primary transition-colors">
              Изменить
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
