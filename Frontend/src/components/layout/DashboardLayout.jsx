import { Container } from 'react-bootstrap'
import Sidebar from './Sidebar.jsx'
import '../../styles/layout.css'

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="dashboard__main">
        <Container fluid="xxl" className="px-3 px-md-5 py-4 py-md-5">
          {children}
        </Container>
      </main>
    </div>
  )
}
