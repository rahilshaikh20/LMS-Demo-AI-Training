import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import { courseApi } from '../../services/api'
import Reveal from '../ui/Reveal'

export default function PopularCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    courseApi.getFeatured().then(({ data }) => {
      setCourses(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="py-12 text-center">
        <p className="label-upper text-zinc-500">Loading featured tracks...</p>
      </div>
    )
  }

  return (
    <Row className="g-4">
      {courses.map((course, i) => (
        <Col key={course.id} xs={12} md={4}>
          <Reveal delay={i * 100}>
            <Link to="/courses" className="no-underline">
              <article className="product-card">
                <div className="product-card-image">
                  <div className="product-card-image-inner flex h-full flex-col justify-between bg-gradient-to-br from-accent to-zinc-900 p-6">
                    <span className="label-upper text-zinc-300/60">{course.code}</span>
                    <div>
                      <h3 className="font-display text-2xl uppercase text-zinc-300">{course.title}</h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {course.stack.slice(0, 3).map((tech) => (
                          <span key={tech} className="rounded-full bg-zinc-950/30/20 px-3 py-1 text-xs text-zinc-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="product-card-overlay">
                  <span className="quick-add-btn">Quick Add</span>
                </div>
                <div className="mt-4 px-2">
                  <p className="label-upper text-zinc-500">{course.category}</p>
                  <p className="font-display text-xl uppercase text-white">${course.price}</p>
                </div>
              </article>
            </Link>
          </Reveal>
        </Col>
      ))}
    </Row>
  )
}
