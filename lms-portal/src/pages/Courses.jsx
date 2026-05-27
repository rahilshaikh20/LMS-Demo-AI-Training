import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Nav } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { courseApi } from '../services/api'

const categories = ['All', 'MEAN', 'MERN', 'DevOps']

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    courseApi.getAll().then(({ data }) => {
      setCourses(data)
      setLoading(false)
    })
  }, [])

  const filtered =
    activeCategory === 'All'
      ? courses
      : courses.filter((c) => c.category === activeCategory)

  return (
    <section className="bg-zinc-950/30 px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1400px]">
        <PageHeader
          label="Catalog"
          title="Course Tracks"
          description="Browse MEAN, MERN, and DevOps offerings with full stack competencies highlighted."
        />

        <Reveal>
          <Nav className="mb-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`btn-forest ${activeCategory === cat ? 'btn-forest-primary' : 'btn-forest-secondary'} px-5 py-2 text-xs`}
              >
                {cat}
              </button>
            ))}
          </Nav>
        </Reveal>

        {loading ? (
          <p className="text-center label-upper text-zinc-500">Loading catalog...</p>
        ) : (
          <Row className="g-4">
            {filtered.map((course, i) => (
              <Col key={course.id} xs={12} md={6} lg={4}>
                <Reveal delay={i * 80}>
                  <Card interactive className="h-full !bg-zinc-950/40">
                    <span className="label-upper text-zinc-500">{course.code} · {course.category}</span>
                    <h3 className="mt-2 font-display text-2xl uppercase text-white">{course.title}</h3>
                    <p className="mt-3 font-body text-sm text-zinc-400">{course.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {course.stack.map((tech) => (
                        <span key={tech} className="rounded-full bg-zinc-950/10 px-3 py-1 text-xs font-medium text-white">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-display text-2xl uppercase text-white">
                        ${course.offer ? course.offer.price : course.price}
                      </span>
                      <Link to="/registration">
                        <Button>Enroll</Button>
                      </Link>
                    </div>
                  </Card>
                </Reveal>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  )
}
