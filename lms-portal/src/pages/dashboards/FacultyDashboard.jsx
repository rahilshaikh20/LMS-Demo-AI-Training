import { Container, Row, Col, Table } from 'react-bootstrap'
import UserManagementPanel from '../../components/users/UserManagementPanel'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import { useAuth } from '../../context/AuthContext'

const reviewQueue = [
  { student: 'Alex Johnson', assignment: 'REST API Project', submitted: 'May 20, 2026' },
  { student: 'Maria Chen', assignment: 'React Component Library', submitted: 'May 21, 2026' },
  { student: 'James Wilson', assignment: 'Database Schema', submitted: 'May 22, 2026' },
]

const cohortProgress = [
  { name: 'Alex Johnson', progress: 85, status: 'On Track' },
  { name: 'Maria Chen', progress: 72, status: 'On Track' },
  { name: 'James Wilson', progress: 45, status: 'At Risk' },
  { name: 'Sarah Kim', progress: 91, status: 'Excellent' },
]

export default function FacultyDashboard() {
  const { user } = useAuth()
  const userName = user?.name || 'Faculty'

  return (
    <section className="bg-black px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1400px]">
        <PageHeader
          label="Faculty Portal"
          title={`Welcome, ${userName}`}
          description="Review assignments, monitor student progress, and manage assigned course modules."
        />

        <Row className="g-4 mb-5">
          <Col xs={12} md={4}>
            <Reveal>
              <Card className="!bg-black/60 text-center">
                <p className="label-upper text-zinc-500">Pending Reviews</p>
                <p className="font-display text-5xl uppercase text-white">12</p>
              </Card>
            </Reveal>
          </Col>
          <Col xs={12} md={4}>
            <Reveal delay={100}>
              <Card className="!bg-zinc-900/40 text-center">
                <p className="label-upper text-zinc-500">Active Cohorts</p>
                <p className="font-display text-5xl uppercase text-white">4</p>
              </Card>
            </Reveal>
          </Col>
          <Col xs={12} md={4}>
            <Reveal delay={200}>
              <Card className="!bg-black/60 text-center">
                <p className="label-upper text-zinc-500">Modules Assigned</p>
                <p className="font-display text-5xl uppercase text-white">6</p>
              </Card>
            </Reveal>
          </Col>
        </Row>

        <Row className="g-4">
          <Col xs={12}>
            <UserManagementPanel />
          </Col>
          <Col lg={6}>
            <Reveal>
              <Card className="!bg-zinc-900/40">
                <h3 className="mb-4 font-display text-2xl uppercase text-white">Review Queue</h3>
                {reviewQueue.map((item) => (
                  <div key={item.student} className="mb-4 flex items-center justify-between border-b border-white/10 pb-4 last:mb-0 last:border-0">
                    <div>
                      <p className="font-body font-medium text-white">{item.student}</p>
                      <p className="font-body text-xs text-zinc-500">{item.assignment} · {item.submitted}</p>
                    </div>
                    <Button>Review</Button>
                  </div>
                ))}
              </Card>
            </Reveal>
          </Col>
          <Col lg={6}>
            <Reveal delay={100}>
              <Card className="!bg-zinc-900/40">
                <h3 className="mb-4 font-display text-2xl uppercase text-white">Cohort Progress</h3>
                <Table responsive className="table-dark-noir font-body text-sm text-white">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Progress</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cohortProgress.map((s) => (
                      <tr key={s.name}>
                        <td>{s.name}</td>
                        <td>{s.progress}%</td>
                        <td>{s.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </Reveal>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
