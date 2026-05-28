import { Newspaper, Clock, AlertCircle, CheckCircle, Activity } from 'lucide-react'
import { MOCK_TICKETS } from '../../data/mock'
import { CATEGORY_LABELS } from '../../data/config'

const TEACHER_ID = 1

export default function Digest() {
  const tickets = MOCK_TICKETS.filter(t => t.teacherId === TEACHER_ID)
  const now = new Date()
  const since24h = new Date(now.getTime() - 86400000)

  const new24h = tickets.filter(t => t.status === 'new' && new Date(t.createdAt) >= since24h)
  const waiting24h = tickets.filter(t =>
    ['new','in_progress'].includes(t.status) && new Date(t.createdAt) < since24h
  )
  const pending = tickets.filter(t => t.status === 'pending_confirmation')
  const active = tickets.filter(t => ['in_progress','awaiting_clarification','scheduled'].includes(t.status))

  const catCounts = tickets.reduce((acc, t) => {
    const k = CATEGORY_LABELS[t.category] ?? t.category
    acc[k] = (acc[k] ?? 0) + 1
    return acc
  }, {} as Record<string, number>)
  const topCats = Object.entries(catCounts).sort((a, b) => b[1] - a[1]).slice(0, 3)

  const sections = [
    { icon: <AlertCircle size={18} className="text-blue-400" />, label: 'Новых за 24 ч', value: new24h.length, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { icon: <Clock size={18} className="text-yellow-400" />, label: 'Ждут ответа >24 ч', value: waiting24h.length, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    { icon: <Activity size={18} className="text-purple-400" />, label: 'В работе', value: active.length, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
    { icon: <CheckCircle size={18} className="text-orange-400" />, label: 'Ожидают подтверждения', value: pending.length, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
  ]

  return (
    <div className="p-4 space-y-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
          <Newspaper size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="font-bold text-white">Дайджест</h2>
          <p className="text-xs text-muted">
            {now.toLocaleDateString('ru', { day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {sections.map(s => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.bg}`}>
            <div className="flex items-center gap-2 mb-2">{s.icon}<span className="text-xs text-muted">{s.label}</span></div>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-sm font-semibold text-white mb-3">Топ категорий</p>
        <div className="space-y-2">
          {topCats.map(([name, count], i) => (
            <div key={name} className="flex items-center gap-3">
              <span className="text-xs text-muted w-4">{i + 1}.</span>
              <div className="flex-1 bg-border rounded-full h-2 overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${(count / tickets.length) * 100}%` }} />
              </div>
              <span className="text-xs text-slate-300 min-w-[80px]">{name}</span>
              <span className="text-xs font-bold text-primary">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {waiting24h.length > 0 && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
          <p className="text-sm font-semibold text-yellow-400 mb-3">⚠️ Ждут ответа более 24 ч</p>
          <div className="space-y-2">
            {waiting24h.map(t => (
              <div key={t.id} className="flex items-center justify-between">
                <span className="font-mono text-sm text-primary">{t.number}</span>
                <span className="text-xs text-muted">{t.studentName}</span>
                <span className="text-xs text-yellow-400">{CATEGORY_LABELS[t.category]}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
