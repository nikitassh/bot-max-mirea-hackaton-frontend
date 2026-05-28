import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Send, HelpCircle, Calendar, X, Sparkles, Clock } from 'lucide-react'
import { MOCK_TICKETS } from '../../data/mock'
import { CATEGORY_LABELS } from '../../data/config'
import StatusBadge from '../../components/StatusBadge'

const ACTION_LABELS: Record<string, string> = {
  created: 'Создано', accepted: 'Принято в работу',
  clarification_requested: 'Запрошено уточнение',
  clarification_provided: 'Уточнение предоставлено',
  closed: 'Закрыто', confirmed_closed: 'Подтверждено',
  reopened: 'Возвращено в работу',
}

export default function TicketDetailTeacher() {
  const { id } = useParams()
  const navigate = useNavigate()
  const ticket = MOCK_TICKETS.find(t => t.id === Number(id))

  if (!ticket) return (
    <div className="p-6 text-center text-muted">
      <p>Тикет не найден</p>
      <button onClick={() => navigate('/teacher')} className="mt-4 text-primary text-sm">Назад</button>
    </div>
  )

  const mockHistory = [
    { action: 'created', comment: ticket.studentName, createdAt: ticket.createdAt },
    ...(ticket.status !== 'new' ? [{ action: 'accepted', comment: null, createdAt: ticket.updatedAt }] : []),
  ]

  const actions = [
    { label: 'Принять в работу', icon: <Send size={16} />, color: 'bg-primary hover:bg-blue-600', show: ticket.status === 'new' },
    { label: 'Ответить и закрыть', icon: <Send size={16} />, color: 'bg-green-500 hover:bg-green-600', show: ticket.status === 'in_progress' },
    { label: 'Запросить уточнение', icon: <HelpCircle size={16} />, color: 'bg-purple-500 hover:bg-purple-600', show: ['new','in_progress'].includes(ticket.status) },
    { label: 'Назначить консультацию', icon: <Calendar size={16} />, color: 'bg-cyan-500 hover:bg-cyan-600', show: ticket.status === 'in_progress' },
    { label: 'ИИ-ответ из базы знаний', icon: <Sparkles size={16} />, color: 'bg-yellow-500 hover:bg-yellow-600', show: ticket.status === 'in_progress' },
    { label: 'Закрыть', icon: <X size={16} />, color: 'bg-surface border border-border hover:border-danger', show: ['new','in_progress','awaiting_clarification'].includes(ticket.status) },
  ].filter(a => a.show)

  return (
    <div className="p-4 max-w-lg mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-muted hover:text-white mb-4 transition-colors text-sm">
        <ChevronLeft size={16} /> Назад
      </button>

      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-2xl font-bold text-primary">{ticket.number}</span>
        <StatusBadge status={ticket.status} />
      </div>

      <div className="bg-surface border border-border rounded-xl p-4 space-y-3 mb-4">
        <div><p className="text-xs text-muted">Студент</p><p className="text-sm font-medium text-white mt-0.5">{ticket.studentName}</p></div>
        <div><p className="text-xs text-muted">Категория</p><p className="text-sm font-medium text-white mt-0.5">{CATEGORY_LABELS[ticket.category]}</p></div>
        <div><p className="text-xs text-muted">Обращение</p><p className="text-sm text-slate-300 mt-0.5">{ticket.text}</p></div>
        {ticket.aiSummary && (
          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted">ИИ-саммари</p>
            <p className="text-xs text-slate-400 italic mt-0.5">{ticket.aiSummary}</p>
          </div>
        )}
      </div>

      {actions.length > 0 && (
        <div className="space-y-2 mb-4">
          {actions.map(a => (
            <button key={a.label}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm font-medium transition-colors ${a.color}`}>
              {a.icon} {a.label}
            </button>
          ))}
        </div>
      )}

      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">История</p>
        <div className="space-y-3">
          {mockHistory.map((log, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0" />
                {i < mockHistory.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
              </div>
              <div className="pb-3">
                <p className="text-sm text-white">{ACTION_LABELS[log.action] ?? log.action}</p>
                {log.comment && log.action !== 'created' && (
                  <p className="text-xs text-slate-400 mt-0.5">{log.comment}</p>
                )}
                <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
                  <Clock size={10} />
                  {new Date(log.createdAt).toLocaleDateString('ru', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
