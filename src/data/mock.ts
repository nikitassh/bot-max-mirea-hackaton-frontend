import type { Ticket, KnowledgeArticle } from '../types'

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 1, number: '#1', studentId: 100, studentName: 'Сошнин Никита',
    teacherId: 1, category: 'lab_work',
    text: 'Не могу запустить лабораторную работу №3, выдаёт ошибку компиляции на строке 42.',
    status: 'in_progress', aiSummary: 'Ошибка компиляции в лаб. работе №3',
    createdAt: '2026-05-27T10:00:00', updatedAt: '2026-05-27T11:00:00',
  },
  {
    id: 2, number: '#2', studentId: 100, studentName: 'Сошнин Никита',
    teacherId: 2, category: 'grading',
    text: 'Прошу пересмотреть оценку за проект, я исправил все замечания из рецензии.',
    status: 'new', aiSummary: 'Запрос на пересмотр оценки за проект',
    createdAt: '2026-05-28T09:00:00', updatedAt: '2026-05-28T09:00:00',
  },
  {
    id: 3, number: '#3', studentId: 101, studentName: 'Иванова Мария',
    teacherId: 1, category: 'access',
    text: 'Нет доступа к репозиторию курса, как его получить?',
    status: 'pending_confirmation', aiSummary: 'Запрос доступа к репозиторию',
    answer: 'Для получения доступа напишите свой GitHub username в форме по ссылке: github.com/course/access',
    createdAt: '2026-05-26T14:00:00', updatedAt: '2026-05-28T08:00:00',
  },
  {
    id: 4, number: '#4', studentId: 102, studentName: 'Петров Андрей',
    teacherId: 1, category: 'retake',
    text: 'Хочу записаться на пересдачу экзамена по алгоритмам.',
    status: 'awaiting_clarification', aiSummary: 'Запись на пересдачу',
    createdAt: '2026-05-27T15:00:00', updatedAt: '2026-05-28T07:00:00',
  },
  {
    id: 5, number: '#5', studentId: 103, studentName: 'Козлова Алина',
    teacherId: 1, category: 'lab_work',
    text: 'Какие требования к оформлению отчёта по лаб. работе №5?',
    status: 'closed', aiSummary: 'Требования к оформлению отчёта',
    answer: 'Отчёт сдаётся в формате PDF, шрифт Times New Roman 12pt, поля 2 см.',
    createdAt: '2026-05-25T12:00:00', updatedAt: '2026-05-26T10:00:00',
  },
  {
    id: 6, number: '#6', studentId: 104, studentName: 'Смирнов Дмитрий',
    teacherId: 1, category: 'project',
    text: 'Можно ли использовать TypeScript вместо JavaScript для финального проекта?',
    status: 'new', aiSummary: 'Вопрос о технологии для проекта',
    createdAt: '2026-05-28T08:30:00', updatedAt: '2026-05-28T08:30:00',
  },
  {
    id: 7, number: '#7', studentId: 105, studentName: 'Фёдорова Полина',
    teacherId: 1, category: 'grading',
    text: 'Когда будут выставлены оценки за лабораторные работы за этот семестр?',
    status: 'scheduled', aiSummary: 'Запрос о сроках выставления оценок',
    createdAt: '2026-05-27T16:00:00', updatedAt: '2026-05-28T06:00:00',
  },
]

export const MOCK_ARTICLES: KnowledgeArticle[] = [
  {
    id: 1, teacherId: 1, title: 'Требования к лабораторным работам',
    content: 'Все лабораторные работы сдаются в формате PDF через систему. Дедлайн — пятница 23:59. Опоздание на 1 день — минус 1 балл.',
    createdAt: '2026-05-20T10:00:00',
  },
  {
    id: 2, teacherId: 1, title: 'Пересдача экзамена',
    content: 'Пересдача проводится по записи. Форма записи открывается за неделю до пересдачи. Максимальная оценка при пересдаче — 4.',
    createdAt: '2026-05-21T11:00:00',
  },
  {
    id: 3, teacherId: 1, title: 'Доступ к репозиторию',
    content: 'Для получения доступа к репозиторию курса необходимо отправить свой GitHub username на почту преподавателя. Доступ предоставляется в течение суток.',
    createdAt: '2026-05-22T09:00:00',
  },
]

export function getTicketsForTeacher(teacherId: number) {
  return MOCK_TICKETS.filter(t => t.teacherId === teacherId)
}

export function getTicketsForStudent(studentId: number) {
  return MOCK_TICKETS.filter(t => t.studentId === studentId)
}
