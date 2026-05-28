import { useNavigate } from 'react-router-dom'
import { InboxIcon } from 'lucide-react'
import TicketCard from '../../components/TicketCard'
import { MOCK_TICKETS } from '../../data/mock'

const STUDENT_ID = 100

export default function MyTickets() {
  const navigate = useNavigate()
  const tickets = MOCK_TICKETS.filter(t => t.studentId === STUDENT_ID)
  const open = tickets.filter(t => t.status !== 'closed')
  const closed = tickets.filter(t => t.status === 'closed')

  return (
    <div className="p-4 space-y-6">
      {tickets.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-muted">
          <InboxIcon size={48} className="mb-3 opacity-30" />
          <p>У вас пока нет обращений</p>
          <button
            onClick={() => navigate('/student/create')}
            className="mt-4 px-4 py-2 bg-primary rounded-lg text-white text-sm hover:bg-blue-600 transition-colors"
          >
            Создать первое
          </button>
        </div>
      )}

      {open.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
            Активные · {open.length}
          </h2>
          <div className="space-y-3">
            {open.map(t => (
              <TicketCard key={t.id} ticket={t} onClick={() => navigate(`/student/ticket/${t.id}`)} />
            ))}
          </div>
        </div>
      )}

      {closed.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
            Закрытые · {closed.length}
          </h2>
          <div className="space-y-3">
            {closed.map(t => (
              <TicketCard key={t.id} ticket={t} onClick={() => navigate(`/student/ticket/${t.id}`)} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
