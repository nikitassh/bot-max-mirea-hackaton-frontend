import { Routes, Route, Navigate } from 'react-router-dom'
import RoleSelect from './pages/RoleSelect'
import StudentLayout from './pages/student/StudentLayout'
import MyTickets from './pages/student/MyTickets'
import CreateTicket from './pages/student/CreateTicket'
import TicketDetailStudent from './pages/student/TicketDetail'
import TeacherLayout from './pages/teacher/TeacherLayout'
import Queue from './pages/teacher/Queue'
import ActiveTickets from './pages/teacher/ActiveTickets'
import ClosedTickets from './pages/teacher/ClosedTickets'
import KnowledgeBase from './pages/teacher/KnowledgeBase'
import Statistics from './pages/teacher/Statistics'
import Digest from './pages/teacher/Digest'
import TicketDetailTeacher from './pages/teacher/TicketDetail'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RoleSelect />} />

      <Route path="/student" element={<StudentLayout />}>
        <Route index element={<MyTickets />} />
        <Route path="create" element={<CreateTicket />} />
        <Route path="ticket/:id" element={<TicketDetailStudent />} />
      </Route>

      <Route path="/teacher" element={<TeacherLayout />}>
        <Route index element={<Queue />} />
        <Route path="active" element={<ActiveTickets />} />
        <Route path="closed" element={<ClosedTickets />} />
        <Route path="kb" element={<KnowledgeBase />} />
        <Route path="stats" element={<Statistics />} />
        <Route path="digest" element={<Digest />} />
        <Route path="ticket/:id" element={<TicketDetailTeacher />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
