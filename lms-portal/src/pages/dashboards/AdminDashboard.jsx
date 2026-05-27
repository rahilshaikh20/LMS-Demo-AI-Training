import { useCallback, useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Reveal from '../../components/ui/Reveal'
import { useAuth } from '../../context/AuthContext'
import { courseApi, userApi } from '../../services/api'
import { subscribeDataChanged } from '../../utils/lmsEvents'
import UserManagementPanel from '../../components/users/UserManagementPanel'
import CourseEnrollmentChart from '../../components/admin/CourseEnrollmentChart'
import CourseCrudPanel from '../../components/admin/CourseCrudPanel'

export default function AdminDashboard() {
  const { user } = useAuth()
  const userName = user?.name || 'Admin'
  const [chartRefreshKey, setChartRefreshKey] = useState(0)
  const [courseCount, setCourseCount] = useState(0)
  const [userCount, setUserCount] = useState(0)

  const refreshChart = useCallback(() => {
    setChartRefreshKey((key) => key + 1)
  }, [])

  useEffect(() => {
    courseApi.getAll().then(({ data }) => setCourseCount(data.length))
    userApi.list('admin').then(({ data }) => setUserCount(data.length))
  }, [chartRefreshKey])

  useEffect(() => {
    return subscribeDataChanged(refreshChart)
  }, [refreshChart])

  return (
    <section className="bg-zinc-900/40 px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1400px]">
        <PageHeader
          label="Admin Console"
          title={`Welcome, ${userName}`}
          description="Full CRUD over courses, users, and system configuration."
        />

        <Row className="g-4 mb-5">
          <Col xs={6} md={3}>
            <Reveal>
              <Card className="!bg-zinc-950/40 text-center">
                <p className="label-upper text-zinc-500">Managed Users</p>
                <p className="font-display text-4xl uppercase text-white">{userCount}</p>
              </Card>
            </Reveal>
          </Col>
          <Col xs={6} md={3}>
            <Reveal delay={80}>
              <Card className="!bg-zinc-900/40 text-center">
                <p className="label-upper text-zinc-500">Courses</p>
                <p className="font-display text-4xl uppercase text-white">{courseCount}</p>
              </Card>
            </Reveal>
          </Col>
          <Col xs={6} md={3}>
            <Reveal delay={160}>
              <Card className="!bg-zinc-950/40 text-center">
                <p className="label-upper text-zinc-500">Revenue</p>
                <p className="font-display text-4xl uppercase text-white">$84K</p>
              </Card>
            </Reveal>
          </Col>
          <Col xs={6} md={3}>
            <Reveal delay={240}>
              <Card className="!bg-zinc-900/40 text-center">
                <p className="label-upper text-zinc-500">API Integrations</p>
                <p className="font-display text-4xl uppercase text-white">3</p>
              </Card>
            </Reveal>
          </Col>
        </Row>

        <Row className="g-4">
          <Col xs={12}>
            <CourseEnrollmentChart refreshKey={chartRefreshKey} />
          </Col>
          <Col xs={12}>
            <UserManagementPanel refreshKey={chartRefreshKey} onDataChange={refreshChart} />
          </Col>
          <Col xs={12}>
            <CourseCrudPanel onDataChange={refreshChart} />
          </Col>
        </Row>
      </Container>
    </section>
  )
}
