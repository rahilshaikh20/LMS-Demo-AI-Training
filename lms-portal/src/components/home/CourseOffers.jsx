import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import { courseApi } from '../../services/api'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

export default function CourseOffers() {
  const [offers, setOffers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    courseApi.getOffers().then(({ data }) => {
      setOffers(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="py-12 text-center">
        <p className="label-upper text-zinc-500">Loading offers...</p>
      </div>
    )
  }

  return (
    <Row className="g-4">
      {offers.map((course, i) => (
        <Col key={course.id} xs={12} sm={6} lg={4}>
          <Reveal delay={i * 100}>
            <Card interactive className="!bg-zinc-950/40 h-full">
              <span className="label-upper text-zinc-500">{course.offer.label}</span>
              <h3 className="mt-2 font-display text-2xl uppercase text-white">{course.title}</h3>
              <p className="mt-2 font-body text-sm text-zinc-400">{course.description}</p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl uppercase text-white">${course.offer.price}</span>
                <span className="font-body text-sm text-zinc-600 line-through">${course.price}</span>
                <span className="rounded-full bg-zinc-950 px-3 py-1 text-xs font-bold text-zinc-300">
                  {course.offer.discount}
                </span>
              </div>
              <Link to="/registration" className="mt-6 inline-block">
                <Button size="lg">Enroll Now</Button>
              </Link>
            </Card>
          </Reveal>
        </Col>
      ))}
    </Row>
  )
}
