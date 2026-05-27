import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { subscriptionApi } from '../services/api'

const plans = [
  { id: 'basic', name: 'Basic', price: 29, features: ['1 Track Access', 'Community Support', 'Progress Tracking'] },
  { id: 'pro', name: 'Professional', price: 59, features: ['All Tracks', 'Priority Support', 'Certificates', 'Assignments'] },
  { id: 'enterprise', name: 'Enterprise', price: 99, features: ['Unlimited Seats', 'Dedicated Mentor', 'Custom Integrations', 'Admin Console'] },
]

export default function Subscription() {
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [form, setForm] = useState({ cardNumber: '', expiry: '', cvv: '', name: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await subscriptionApi.processPayment({ ...form, plan: selectedPlan })
      setSuccess(true)
    } catch (err) {
      setError(err.message || 'Payment failed. Please check your details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-zinc-950/30 px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1100px]">
        <PageHeader
          label="Billing"
          title="Subscription"
          description="Choose a plan and complete payment via our secure gateway integration."
        />

        {success ? (
          <Reveal>
            <Card className="!bg-zinc-950/40 text-center">
              <p className="font-display text-5xl text-white">&#10003;</p>
              <h3 className="mt-4 font-display text-3xl uppercase">Payment Approved</h3>
              <p className="mt-2 font-body text-sm text-zinc-400">
                Your {selectedPlan} subscription is active. Welcome to AI Skills 4 You!
              </p>
            </Card>
          </Reveal>
        ) : (
          <>
            <Row className="g-4 mb-8">
              {plans.map((plan, i) => (
                <Col key={plan.id} xs={12} md={4}>
                  <Reveal delay={i * 100}>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedPlan(plan.id)}
                      onKeyDown={(e) => e.key === 'Enter' && setSelectedPlan(plan.id)}
                      className="cursor-pointer"
                    >
                    <Card
                      interactive
                      className={`h-full ${selectedPlan === plan.id ? '!bg-zinc-950 text-zinc-300' : '!bg-zinc-950/40'}`}
                    >
                      <h3 className={`font-display text-2xl uppercase ${selectedPlan === plan.id ? 'text-zinc-300' : 'text-white'}`}>
                        {plan.name}
                      </h3>
                      <p className={`mt-2 font-display text-4xl uppercase ${selectedPlan === plan.id ? 'text-zinc-300' : 'text-white'}`}>
                        ${plan.price}<span className="text-base">/mo</span>
                      </p>
                      <ul className={`mt-4 list-none space-y-2 p-0 font-body text-sm ${selectedPlan === plan.id ? 'text-zinc-300' : 'text-zinc-400'}`}>
                        {plan.features.map((f) => (
                          <li key={f}>✓ {f}</li>
                        ))}
                      </ul>
                    </Card>
                    </div>
                  </Reveal>
                </Col>
              ))}
            </Row>

            <Reveal>
              <Card className="!bg-black/60">
                <h3 className="mb-6 font-display text-2xl uppercase text-white">Payment Details</h3>
                <form onSubmit={handleSubmit}>
                  <Input label="Cardholder Name" name="name" value={form.name} onChange={handleChange} required />
                  <Input label="Card Number" name="cardNumber" value={form.cardNumber} onChange={handleChange} required placeholder="4111 1111 1111 1111" />
                  <Row>
                    <Col sm={6}>
                      <Input label="Expiry" name="expiry" value={form.expiry} onChange={handleChange} required placeholder="MM/YY" />
                    </Col>
                    <Col sm={6}>
                      <Input label="CVV" name="cvv" value={form.cvv} onChange={handleChange} required placeholder="123" />
                    </Col>
                  </Row>
                  {error && <p className="mb-4 font-body text-sm text-red-700">{error}</p>}
                  <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading ? 'Processing...' : `Subscribe — $${plans.find((p) => p.id === selectedPlan)?.price}/mo`}
                  </Button>
                  <p className="mt-4 text-center font-body text-xs text-zinc-500">
                    Supports PayPal and RBI-compliant corporate payment channels (demo mode).
                  </p>
                </form>
              </Card>
            </Reveal>
          </>
        )}
      </Container>
    </section>
  )
}
