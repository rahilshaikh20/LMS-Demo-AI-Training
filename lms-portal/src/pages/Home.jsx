import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import StaggeredText from '../components/ui/StaggeredText'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import SectionDivider from '../components/ui/SectionDivider'
import PopularCourses from '../components/home/PopularCourses'
import CourseOffers from '../components/home/CourseOffers'
import ExternalDataCard from '../components/home/ExternalDataCard'

const stats = [
  { value: '12K+', label: 'Active Learners' },
  { value: '48', label: 'Expert Modules' },
  { value: '95%', label: 'Completion Rate' },
  { value: '3', label: 'Core Tracks' },
]

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-20 pt-32 sm:px-6">
        <Container className="max-w-5xl text-center">
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-display text-xs font-medium tracking-wide text-red-100/90">
                MEAN · MERN · DevOps tracks now enrolling
              </span>
            </div>
          </Reveal>

          <h1 className="heading-hero relative z-10 mb-8">
            <StaggeredText text="AI Skills" />
            <br />
            <StaggeredText text="4 You" />
          </h1>

          <Reveal delay={200}>
            <p className="mx-auto mb-12 max-w-2xl font-body text-lg leading-relaxed text-zinc-400 sm:text-xl">
              Master MEAN, MERN, and DevOps through a comprehensive learning management platform built for students, faculty, and administrators.
            </p>
          </Reveal>

          <Reveal delay={300} className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/courses">
              <Button size="lg">Explore Courses</Button>
            </Link>
            <Link to="/registration">
              <Button size="lg" variant="secondary">
                Get Started
              </Button>
            </Link>
          </Reveal>
        </Container>

        <div className="mt-24 w-full border-y border-white/5 bg-white/[0.02] py-10 backdrop-blur-sm">
          <Container className="max-w-[1400px]">
            <Row className="g-4">
              {stats.map((stat, i) => (
                <Col key={stat.label} xs={6} lg={3}>
                  <Reveal delay={i * 80}>
                    <div className="text-center">
                      <p className="font-display text-4xl font-semibold text-white sm:text-5xl">{stat.value}</p>
                      <p className="label-upper mt-2 text-zinc-500">{stat.label}</p>
                    </div>
                  </Reveal>
                </Col>
              ))}
            </Row>
          </Container>
        </div>
      </section>

      <SectionDivider title="Popular Courses" subtitle="Featured tracks C1, C2, C3 via Course API" />
      <section className="section-block px-4 pb-20 pt-4 sm:px-6 sm:pb-28">
        <Container className="max-w-[1400px]">
          <PopularCourses />
        </Container>
      </section>

      <SectionDivider title="Current Offers" subtitle="Promotional pricing on select tracks" />
      <section className="section-block bg-zinc-950/30 px-4 pb-20 pt-4 sm:px-6 sm:pb-28">
        <Container className="max-w-[1400px]">
          <CourseOffers />
        </Container>
      </section>

      <SectionDivider title="Industry Data" subtitle="External REST API consumer via JSONPlaceholder" />
      <section className="section-block px-4 pb-20 pt-4 sm:px-6 sm:pb-28">
        <Container className="max-w-[1400px]">
          <ExternalDataCard />
        </Container>
      </section>
    </>
  )
}
