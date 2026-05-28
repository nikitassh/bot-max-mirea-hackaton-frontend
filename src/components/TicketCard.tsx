import { Clock, User } from 'lucide-react'
import type { Ticket } from '../types'
import { CATEGORY_LABELS, TEACHERS } from '../data/config'
import StatusBadge from './StatusBadge'

interface Props {
  ticket: Ticket
  showStudent?: boolean
  onClick: () => void
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const h = Math.floor(diff / 3600000)
  if (h < 1) return 'только что'
  if (h < 24) return `${h} ч назад`
  return `${Math.floor(h / 24)} дн назад`
}

export default function TicketCard({ ticket, showStudent = false, onClick }: Props) {
  const teacher = TEACHERS.find(t => t.id === ticket.teacherId)
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-surface border border-border rounded-xl p-4 hover:border-primary/50 hover:bg-slate-800 transition-all group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="font-mono text-sm font-bold text-primary">{ticket.number}</span>
            <StatusBadge status={ticket.status} />
            <span className="text-xs text-muted bg-slate-700/50 px-2 py-0.5 rounded-full">
              {CATEGORY_LABELS[ticket.category] ?? ticket.category}
            </span>
          </div>
          <p className="text-sm text-slate-300 line-clamp-2 mb-3">{ticket.text}</p>
          {ticket.aiSummary && (
            <p className="text-xs text-slate-500 italic mb-2">ИИ: {ticket.aiSummary}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-muted">
            {showStudent ? (
              <span className="flex items-center gap-1">
                <User size={12} /> {ticket.studentName}
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <User size={12} /> {teacher?.name ?? `Преп. #${ticket.teacherId}`}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock size={12} /> {timeAgo(ticket.createdAt)}
            </span>
          </div>
        </div>
        <span className="text-muted group-hover:text-primary transition-colors text-lg">›</span>
      </div>
    </button>
  )
}
