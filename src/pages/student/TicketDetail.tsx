import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Clock, CheckCircle, XCircle } from 'lucide-react'
import { MOCK_TICKETS } from '../../data/mock'
import { TEACHERS, CATEGORY_LABELS } from '../../data/config'
import StatusBadge from '../../components/StatusBadge'

const ACTION_LABELS: Record<string, string> = {
  created: 'Создано',
  accepted: 'Принято в работу',
  clarification_requested: 'Запрошено уточнение',
  clarification_provided: 'Уточнение предоставлено',
  closed: 'Закрыто',
  confirmed_closed: 'Подтверждено студентом',
  reopened: 'Возвращено в работу',
}

export default function TicketDetailStudent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const ticket = MOCK_TICKETS.find(t => t.id === Number(id))

  if (!ticket) return (
    <div className="p-6 text-center text-muted">
      <p>Тикет не найден</p>
      <button onClick={() => navigate('/student')} className="mt-4 text-primary text-sm">Назад</button>
    </div>
  )

  const teacher = TEACHERS.find(t => t.id === ticket.teacherId)
  const mockHistory = [
    { action: 'created', comment: ticket.studentName, createdAt: ticket.createdAt },
    ...(ticket.status !== 'new' ? [{ action: 'accepted', comment: null, createdAt: ticket.updatedAt }] : []),
    ...(ticket.answer ? [{ action: 'closed', comment: ticket.answer, createdAt: ticket.updatedAt }] : []),
  ]

  return (
    <div className="p-4 max-w-lg mx-auto">
      <button onClick={() => navigate('/student')} className="flex items-center gap-1 text-muted hover:text-white mb-4 transition-colors text-sm">
        <ChevronLeft size={16} /> Назад
      </button>

      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-2xl font-bold text-primary">{ticket.number}</span>
        <StatusBadge status={ticket.status} />
      </div>

      <div className="bg-surface border border-border rounded-xl p-4 space-y-3 mb-4">
        <div><p className="text-xs text-muted">Преподаватель</p><p className="text-sm font-medium text-white mt-0.5">{teacher?.name}</p></div>
        <div><p className="text-xs text-muted">Категория</p><p className="text-sm font-medium text-white mt-0.5">{CATEGORY_LABELS[ticket.category]}</p></div>
        <div><p className="text-xs text-muted">Обращение</p><p className="text-sm text-slate-300 mt-0.5">{ticket.text}</p></div>
      </div>

      {ticket.answer && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4">
          <p className="text-xs text-green-400 font-semibold mb-1">💬 Ответ преподавателя</p>
          <p className="text-sm text-slate-300">{ticket.answer}</p>
        </div>
      )}

      {ticket.status === 'pending_confirmation' && (
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 mb-4">
          <p className="text-sm text-orange-300 font-medium mb-3">Вопрос решён?</p>
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-green-500 rounded-lg text-white text-sm font-medium hover:bg-green-600 transition-colors">
              <CheckCircle size={16} /> Подтвердить
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-surface border border-border rounded-lg text-white text-sm hover:border-danger transition-colors">
              <XCircle size={16} /> Не решено
            </button>
          </div>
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
