import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend,
} from 'recharts'
import { MOCK_TICKETS } from '../../data/mock'
import { CATEGORY_LABELS } from '../../data/config'

const COLORS = ['#3B82F6','#EF4444','#22C55E','#F59E0B','#A855F7','#06B6D4']
const TEACHER_ID = 1

export default function Statistics() {
  const tickets = MOCK_TICKETS.filter(t => t.teacherId === TEACHER_ID)
  const closed = tickets.filter(t => t.status === 'closed')
  const active = tickets.filter(t => t.status !== 'closed')

  const catData = Object.entries(
    tickets.reduce((acc, t) => {
      const k = CATEGORY_LABELS[t.category] ?? t.category
      acc[k] = (acc[k] ?? 0) + 1
      return acc
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }))

  const statusData = Object.entries(
    tickets.reduce((acc, t) => {
      acc[t.status] = (acc[t.status] ?? 0) + 1
      return acc
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({
    name: { new:'Новый', in_progress:'В работе', closed:'Закрыт', pending_confirmation:'Ожид.', awaiting_clarification:'Уточнение', scheduled:'Консультация' }[name] ?? name,
    value,
  }))

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (13 - i))
    const key = d.toLocaleDateString('ru', { day:'2-digit', month:'2-digit' })
    const count = tickets.filter(t => {
      const td = new Date(t.createdAt)
      return td.toLocaleDateString('ru', { day:'2-digit', month:'2-digit' }) === key
    }).length
    return { name: key, count }
  })

  const kpis = [
    { label: 'Всего тикетов', value: tickets.length, color: 'text-primary' },
    { label: 'Активных', value: active.length, color: 'text-yellow-400' },
    { label: 'Закрыто', value: closed.length, color: 'text-green-400' },
    { label: 'Новых', value: tickets.filter(t => t.status === 'new').length, color: 'text-blue-400' },
    { label: 'Ожид. подтверждения', value: tickets.filter(t => t.status === 'pending_confirmation').length, color: 'text-orange-400' },
    { label: 'Полезных ответов', value: '80%', color: 'text-purple-400' },
  ]

  const tooltipStyle = { backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: 8 }

  return (
    <div className="p-4 space-y-6 pb-8">
      <h2 className="font-bold text-white text-lg">Статистика</h2>

      <div className="grid grid-cols-3 gap-3">
        {kpis.map(k => (
          <div key={k.label} className="bg-surface border border-border rounded-xl p-3 text-center">
            <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
            <p className="text-xs text-muted mt-1 leading-tight">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-sm font-semibold text-white mb-4">По категориям</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={catData} layout="vertical">
            <XAxis type="number" tick={{ fill: '#64748B', fontSize: 11 }} />
            <YAxis type="category" dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} width={130} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#334155' }} />
            <Bar dataKey="value" fill="#3B82F6" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-sm font-semibold text-white mb-4">По статусам</p>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
              {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend iconSize={10} wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-sm font-semibold text-white mb-4">Активность за 14 дней</p>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={days}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 10 }} interval={2} />
            <YAxis tick={{ fill: '#64748B', fontSize: 10 }} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="count" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6', r: 3 }} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
