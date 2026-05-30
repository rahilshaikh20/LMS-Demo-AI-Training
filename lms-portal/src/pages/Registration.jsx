import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { registrationApi } from '../services/api'
import { validatePassword, formatPasswordErrors } from '../utils/passwordPolicy'
import tracks from '../data/tracks.json'

const ROLE_OPTIONS = [
  { value: 'student', label: 'Student' },
  { value: 'faculty', label: 'Faculty' },
]

const PASSWORD_HINT =
  'Min 8 characters with uppercase, lowercase, number, and special character.'

export default function Registration() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    role: 'student',
    userId: '',
    name: '',
    phone: '',
    email: '',
    track: 'MERN',
    password: '',
    confirmPassword: '',
  })
  const [registeredUser, setRegisteredUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const passwordErrors = validatePassword(form.password)
    if (passwordErrors.length) {
      setError(formatPasswordErrors(passwordErrors))
      return
    }

    setLoading(true)
    try {
      const { data } = await registrationApi.register(form)
      setRegisteredUser(data)
      setSuccess(true)
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const roleLabel = registeredUser?.role === 'faculty' ? 'Faculty' : 'Student'

  return (
    <section className="bg-black px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[900px]">
        <PageHeader
          label="Onboarding"
          title="Register"
          description="Create your account as a Student or Faculty member. Your User ID and password will be used to sign in."
        />

        <Reveal>
          <Card className="!bg-black/60">
            {success && registeredUser ? (
              <div className="py-8 text-center">
                <p className="font-display text-5xl text-white">&#10003;</p>
                <h3 className="mt-4 font-display text-3xl uppercase">Welcome Aboard</h3>
                <p className="mt-2 font-body text-sm text-zinc-400">
                  Your {roleLabel} account <strong>{registeredUser.userId}</strong> has been created
                  {registeredUser.track ? ` for the ${registeredUser.track} track` : ''}.
                  Sign in with your User ID and password to continue.
                  {registeredUser.role === 'student'
                    ? ' You may also choose a subscription plan after signing in.'
                    : ''}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  {registeredUser.role === 'student' && (
                    <Button variant="secondary" onClick={() => navigate('/subscription')}>
                      Choose Plan
                    </Button>
                  )}
                  <Button onClick={() => navigate('/sign-in')}>Sign In</Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <Row className="g-0">
                  <Col xs={12} sm={6}>
                    <div className="mb-4">
                      <label htmlFor="role" className="label-upper mb-2 block text-zinc-400">
                        Role
                      </label>
                      <select
                        id="role"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="input-forest"
                        required
                      >
                        {ROLE_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Input
                      label="User ID"
                      name="userId"
                      value={form.userId}
                      onChange={handleChange}
                      required
                      placeholder="e.g. jsmith"
                      autoComplete="username"
                    />
                  </Col>
                </Row>

                <Row className="g-0">
                  <Col xs={12} sm={6}>
                    <Input
                      label="Full Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </Col>
                  <Col xs={12} sm={6}>
                    <Input
                      label="Phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </Col>
                </Row>

                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <div className="mb-4">
                  <label htmlFor="track" className="label-upper mb-2 block text-zinc-400">
                    Preferred Track
                  </label>
                  <select
                    id="track"
                    name="track"
                    value={form.track}
                    onChange={handleChange}
                    className="input-forest"
                    required
                  >
                    {tracks.map((track) => (
                      <option key={track.value} value={track.value}>
                        {track.label}
                      </option>
                    ))}
                  </select>
                </div>

                <Row className="g-0">
                  <Col xs={12} sm={6}>
                    <Input
                      label="Password"
                      name="password"
                      type="password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      autoComplete="new-password"
                    />
                  </Col>
                  <Col xs={12} sm={6}>
                    <Input
                      label="Confirm Password"
                      name="confirmPassword"
                      type="password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      required
                      autoComplete="new-password"
                    />
                  </Col>
                </Row>

                <p className="mb-4 font-body text-xs text-zinc-500">{PASSWORD_HINT}</p>

                {error && (
                  <p className="mb-4 font-body text-sm text-red-400" role="alert">
                    {error}
                  </p>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={loading}>
                  {loading ? 'Registering...' : 'Create Account'}
                </Button>

                <p className="mt-4 text-center font-body text-sm text-zinc-400">
                  Already registered?{' '}
                  <Link to="/sign-in" className="font-bold text-white no-underline hover:text-accent">
                    Sign In
                  </Link>
                </p>
              </form>
            )}
          </Card>
        </Reveal>
      </Container>
    </section>
  )
}
