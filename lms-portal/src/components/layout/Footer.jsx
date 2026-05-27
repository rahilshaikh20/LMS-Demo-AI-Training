import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
  { to: '/subscription', label: 'Subscription' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-black py-16">
      <Container className="max-w-[1400px]">
        <Row className="g-4">
          <Col md={6}>
            <div className="mb-4 flex items-center gap-2">
              <div className="h-5 w-5 rotate-45 rounded-sm bg-accent" />
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">AI Skills 4 You</h3>
            </div>
            <p className="max-w-md font-body text-sm leading-relaxed text-zinc-500">
              Comprehensive training tracks across MEAN, MERN, and DevOps — your end-to-end learning management platform.
            </p>
          </Col>
          <Col md={3}>
            <p className="label-upper mb-4 text-accent">Quick Links</p>
            <ul className="list-unstyled space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="font-body text-sm text-zinc-400 no-underline hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>
          <Col md={3}>
            <p className="label-upper mb-4 text-accent">Contact</p>
            <p className="font-body text-sm text-zinc-400">support@aiskills4you.com</p>
            <p className="font-body text-sm text-zinc-400">+1 (555) 123-4567</p>
          </Col>
        </Row>
        <div className="mt-10 border-t border-white/5 pt-6 text-center">
          <p className="label-upper text-zinc-600">&copy; {new Date().getFullYear()} AI Skills 4 You. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}
