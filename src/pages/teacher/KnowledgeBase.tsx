import { useState } from 'react'
import { Plus, BookOpen, Pencil, Trash2, ChevronRight, X, Check } from 'lucide-react'
import { MOCK_ARTICLES } from '../../data/mock'
import type { KnowledgeArticle } from '../../types'

export default function KnowledgeBase() {
  const [articles, setArticles] = useState<KnowledgeArticle[]>(MOCK_ARTICLES)
  const [selected, setSelected] = useState<KnowledgeArticle | null>(null)
  const [adding, setAdding] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newContent, setNewContent] = useState('')
  const [editing, setEditing] = useState(false)
  const [editContent, setEditContent] = useState('')

  const handleAdd = () => {
    if (!newTitle.trim() || !newContent.trim()) return
    const a: KnowledgeArticle = {
      id: Date.now(), teacherId: 1, title: newTitle.trim(),
      content: newContent.trim(), createdAt: new Date().toISOString(),
    }
    setArticles(prev => [...prev, a])
    setNewTitle(''); setNewContent(''); setAdding(false)
  }

  const handleDelete = (id: number) => {
    setArticles(prev => prev.filter(a => a.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  const handleSaveEdit = () => {
    if (!selected) return
    setArticles(prev => prev.map(a => a.id === selected.id ? { ...a, content: editContent } : a))
    setSelected(prev => prev ? { ...prev, content: editContent } : null)
    setEditing(false)
  }

  if (selected) return (
    <div className="p-4 max-w-lg mx-auto">
      <button onClick={() => { setSelected(null); setEditing(false) }}
        className="flex items-center gap-1 text-muted hover:text-white mb-4 transition-colors text-sm">
        ‹ База знаний
      </button>
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex-1 pr-4">{selected.title}</h2>
        <div className="flex gap-2">
          <button onClick={() => { setEditing(true); setEditContent(selected.content) }}
            className="p-2 text-muted hover:text-primary transition-colors"><Pencil size={16} /></button>
          <button onClick={() => handleDelete(selected.id)}
            className="p-2 text-muted hover:text-danger transition-colors"><Trash2 size={16} /></button>
        </div>
      </div>
      {editing ? (
        <div>
          <textarea value={editContent} onChange={e => setEditContent(e.target.value)}
            rows={8} className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary resize-none mb-3" />
          <div className="flex gap-2">
            <button onClick={handleSaveEdit}
              className="flex items-center gap-2 px-4 py-2 bg-primary rounded-lg text-white text-sm hover:bg-blue-600 transition-colors">
              <Check size={14} /> Сохранить
            </button>
            <button onClick={() => setEditing(false)}
              className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-white text-sm hover:border-primary transition-colors">
              <X size={14} /> Отмена
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-xl p-4">
          <p className="text-sm text-slate-300 whitespace-pre-wrap">{selected.content}</p>
        </div>
      )}
    </div>
  )

  if (adding) return (
    <div className="p-4 max-w-lg mx-auto">
      <button onClick={() => setAdding(false)} className="flex items-center gap-1 text-muted hover:text-white mb-4 transition-colors text-sm">
        ‹ База знаний
      </button>
      <h2 className="text-xl font-bold text-white mb-6">Новая статья</h2>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-muted mb-1.5 block">Название</label>
          <input value={newTitle} onChange={e => setNewTitle(e.target.value)}
            placeholder="Например: Требования к сдаче лаб. работ"
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary transition-colors" />
        </div>
        <div>
          <label className="text-xs text-muted mb-1.5 block">Содержание</label>
          <textarea value={newContent} onChange={e => setNewContent(e.target.value)}
            placeholder="Опишите содержание статьи..."
            rows={6} className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary resize-none transition-colors" />
        </div>
        <button onClick={handleAdd} disabled={!newTitle.trim() || !newContent.trim()}
          className="w-full py-3 bg-primary rounded-xl text-white font-medium hover:bg-blue-600 disabled:opacity-40 transition-colors">
          Добавить статью
        </button>
      </div>
    </div>
  )

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-bold text-white text-lg">База знаний</h2>
          <p className="text-xs text-muted">{articles.length} статей</p>
        </div>
        <button onClick={() => setAdding(true)}
          className="flex items-center gap-1.5 px-3 py-2 bg-primary rounded-lg text-white text-sm hover:bg-blue-600 transition-colors">
          <Plus size={16} /> Добавить
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted">
          <BookOpen size={48} className="mb-3 opacity-30" />
          <p className="mb-4">Статей пока нет</p>
          <button onClick={() => setAdding(true)}
            className="px-4 py-2 bg-primary rounded-lg text-white text-sm hover:bg-blue-600 transition-colors">
            Добавить первую
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {articles.map(a => (
            <div key={a.id}
              className="bg-surface border border-border rounded-xl p-4 flex items-center gap-3 hover:border-primary/50 transition-colors">
              <button onClick={() => setSelected(a)} className="flex-1 text-left">
                <p className="text-sm font-medium text-white">{a.title}</p>
                <p className="text-xs text-muted mt-0.5 line-clamp-1">{a.content}</p>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => handleDelete(a.id)} className="p-1.5 text-muted hover:text-danger transition-colors">
                  <Trash2 size={14} />
                </button>
                <button onClick={() => setSelected(a)} className="p-1.5 text-muted hover:text-primary transition-colors">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
