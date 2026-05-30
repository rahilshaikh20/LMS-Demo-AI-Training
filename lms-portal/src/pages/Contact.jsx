import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import ContactMap from '../components/contact/ContactMap'
import { contactApi } from '../services/api'
import { contactChannels } from '../data/contactInfo'
import { validateContactForm } from '../utils/contactValidation'

const initialForm = {
  name: '',
  designation: '',
  location: '',
  subject: '',
  message: '',
  email: '',
  phone: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [ticketId, setTicketId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const validationErrors = validateContactForm(form)
    if (validationErrors.length) {
      setError(validationErrors.join(' '))
      return
    }

    setLoading(true)
    try {
      const { data } = await contactApi.submit(form)
      setTicketId(data?.id ?? null)
      setSubmitted(true)
      setForm(initialForm)
    } catch (err) {
      setError(err.message || 'Unable to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-black px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1400px]">
        <PageHeader
          label="Support"
          title="Contact Us"
          description="Send us a message — your inquiry is saved to our MySQL Contact table. Visit our Thane office on the map below."
        />

        <Row className="g-5">
          <Col lg={7}>
            <Reveal delay={100}>
              <Card className="!bg-zinc-900/40">
                {submitted ? (
                  <div className="py-12 text-center" role="status">
                    <p className="font-display text-6xl text-accent">&#10003;</p>
                    <h3 className="mt-4 font-display text-3xl font-semibold text-white">Message Sent Successfully</h3>
                    <p className="mt-2 font-body text-sm text-zinc-400">
                      Your inquiry has been saved to our database
                      {ticketId ? ` (Reference ID: ${ticketId})` : ''}. We will respond within 24 business hours.
                    </p>
                    <Button
                      type="button"
                      variant="secondary"
                      className="mt-8"
                      onClick={() => {
                        setSubmitted(false)
                        setTicketId(null)
                        setError('')
                      }}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <Row>
                      <Col sm={6}>
                        <Input label="Name" name="name" value={form.name} onChange={handleChange} required />
                      </Col>
                      <Col sm={6}>
                        <Input
                          label="Designation"
                          name="designation"
                          value={form.designation}
                          onChange={handleChange}
                          required
                        />
                      </Col>
                    </Row>
                    <Input label="Location" name="location" value={form.location} onChange={handleChange} required />
                    <Row>
                      <Col sm={6}>
                        <Input
                          label="Email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          autoComplete="email"
                        />
                      </Col>
                      <Col sm={6}>
                        <Input
                          label="Phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                        />
                      </Col>
                    </Row>
                    <Input label="Subject" name="subject" value={form.subject} onChange={handleChange} required />
                    <Input
                      label="Message"
                      name="message"
                      type="textarea"
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                    {error && (
                      <p className="mb-4 font-body text-sm text-red-400" role="alert">
                        {error}
                      </p>
                    )}
                    <Button type="submit" size="lg" className="w-full" disabled={loading}>
                      {loading ? 'Sending...' : 'Send Message'}
                    </Button>
                    <p className="mt-6 text-center font-body text-sm text-zinc-400">
                      Check the{' '}
                      <Link to="/faq" className="font-bold text-accent no-underline hover:text-red-400">
                        FAQ
                      </Link>{' '}
                      or{' '}
                      <Link to="/registration" className="font-bold text-accent no-underline hover:text-red-400">
                        Register
                      </Link>{' '}
                      for faster answers.
                    </p>
                  </form>
                )}
              </Card>
            </Reveal>
          </Col>

          <Col lg={5}>
            <div className="flex flex-col gap-4">
              {contactChannels.map((item, i) => (
                <Reveal key={item.label} delay={i * 100}>
                  <Card interactive className="!bg-zinc-900/40">
                    <p className="label-upper mb-2 text-accent">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-base text-white no-underline hover:text-accent"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body text-sm leading-relaxed text-zinc-300">{item.value}</p>
                    )}
                  </Card>
                </Reveal>
              ))}
            </div>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col xs={12}>
            <ContactMap />
          </Col>
        </Row>
      </Container>
    </section>
  )
}
