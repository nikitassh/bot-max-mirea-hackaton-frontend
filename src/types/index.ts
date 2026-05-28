export type Role = 'student' | 'teacher'

export type TicketStatus =
  | 'new'
  | 'in_progress'
  | 'awaiting_clarification'
  | 'scheduled'
  | 'pending_confirmation'
  | 'closed'

export type TicketCategory =
  | 'lab_work'
  | 'project'
  | 'access'
  | 'grading'
  | 'retake'
  | 'other'

export interface Ticket {
  id: number
  number: string
  studentId: number
  studentName: string
  teacherId: number
  category: TicketCategory
  text: string
  status: TicketStatus
  aiSummary?: string
  answer?: string
  createdAt: string
  updatedAt: string
}

export interface TicketLog {
  id: number
  action: string
  actorId: number
  comment?: string
  createdAt: string
}

export interface Teacher {
  id: number
  name: string
  subject: string
}

export interface KnowledgeArticle {
  id: number
  teacherId: number
  title: string
  content: string
  createdAt: string
}
