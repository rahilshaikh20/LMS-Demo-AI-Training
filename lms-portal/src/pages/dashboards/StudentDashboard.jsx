import { Container, Row, Col, ProgressBar } from 'react-bootstrap'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Reveal from '../../components/ui/Reveal'
import { useAuth } from '../../context/AuthContext'

const modules = [
  { name: 'React Fundamentals', progress: 85 },
  { name: 'Node.js APIs', progress: 60 },
  { name: 'MongoDB Data Modeling', progress: 40 },
]

const assignments = [
  { title: 'Build a REST API', due: 'May 30, 2026', status: 'Pending' },
  { title: 'React Component Library', due: 'Jun 5, 2026', status: 'Submitted' },
  { title: 'Database Schema Design', due: 'Jun 12, 2026', status: 'Not Started' },
]

export default function StudentDashboard() {
  const { user } = useAuth()
  const userName = user?.name || 'Student'

  return (
    <section className="bg-zinc-950/30 px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1400px]">
        <PageHeader
          label="Student Portal"
          title={`Welcome, ${userName}`}
          description="Track your enrolled modules, assignments, and learning progress."
        />

        <Row className="g-4 mb-5">
          <Col xs={12} md={4}>
            <Reveal>
              <Card className="!bg-zinc-950/40 text-center">
                <p className="label-upper text-zinc-500">Overall Progress</p>
                <p className="font-display text-5xl uppercase text-white">62%</p>
              </Card>
            </Reveal>
          </Col>
          <Col xs={12} md={4}>
            <Reveal delay={100}>
              <Card className="!bg-black/60 text-center">
                <p className="label-upper text-zinc-500">Modules Enrolled</p>
                <p className="font-display text-5xl uppercase text-white">3</p>
              </Card>
            </Reveal>
          </Col>
          <Col xs={12} md={4}>
            <Reveal delay={200}>
              <Card className="!bg-zinc-950/40 text-center">
                <p className="label-upper text-zinc-500">Assignments Due</p>
                <p className="font-display text-5xl uppercase text-white">2</p>
              </Card>
            </Reveal>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={6}>
            <Reveal>
              <Card className="!bg-black/60">
                <h3 className="mb-4 font-display text-2xl uppercase text-white">Enrolled Modules</h3>
                {modules.map((mod) => (
                  <div key={mod.name} className="mb-4">
                    <div className="mb-1 flex justify-between">
                      <span className="font-body text-sm text-white">{mod.name}</span>
                      <span className="font-body text-sm text-zinc-500">{mod.progress}%</span>
                    </div>
                    <ProgressBar now={mod.progress} className="rounded-full" style={{ height: '8px' }} />
                  </div>
                ))}
              </Card>
            </Reveal>
          </Col>
          <Col lg={6}>
            <Reveal delay={100}>
              <Card className="!bg-zinc-950/40">
                <h3 className="mb-4 font-display text-2xl uppercase text-white">Assignments</h3>
                {assignments.map((a) => (
                  <div key={a.title} className="mb-4 border-b border-white/10 pb-4 last:mb-0 last:border-0">
                    <p className="font-body font-medium text-white">{a.title}</p>
                    <p className="font-body text-xs text-zinc-500">Due: {a.due}</p>
                    <span className="mt-1 inline-block rounded-full bg-zinc-950/10 px-3 py-1 text-xs text-white">{a.status}</span>
                  </div>
                ))}
              </Card>
            </Reveal>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
