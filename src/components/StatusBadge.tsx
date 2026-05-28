import type { TicketStatus } from '../types'
import { STATUS_LABELS } from '../data/config'

const colors: Record<TicketStatus, string> = {
  new:                    'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  in_progress:            'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  awaiting_clarification: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  scheduled:              'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
  pending_confirmation:   'bg-orange-500/20 text-orange-400 border border-orange-500/30',
  closed:                 'bg-green-500/20 text-green-400 border border-green-500/30',
}

export default function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status]}`}>
      {STATUS_LABELS[status] ?? status}
    </span>
  )
}
