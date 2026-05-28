import { useNavigate } from 'react-router-dom'
import { Inbox } from 'lucide-react'
import TicketCard from '../../components/TicketCard'
import { MOCK_TICKETS } from '../../data/mock'

const TEACHER_ID = 1

export default function Queue() {
  const navigate = useNavigate()
  const tickets = MOCK_TICKETS.filter(t => t.teacherId === TEACHER_ID && t.status === 'new')

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-white text-lg">Очередь</h2>
        <span className="text-xs text-muted bg-surface border border-border px-2 py-1 rounded-full">
          {tickets.length} новых
        </span>
      </div>

      {tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted">
          <Inbox size={48} className="mb-3 opacity-30" />
          <p>Новых обращений нет</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tickets.map(t => (
            <TicketCard key={t.id} ticket={t} showStudent onClick={() => navigate(`/teacher/ticket/${t.id}`)} />
          ))}
        </div>
      )}
    </div>
  )
}
