import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { authApi } from '../services/api'
import { useAuth, DASHBOARD_ROUTES } from '../context/AuthContext'

export default function SignIn() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ userId: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await authApi.login(form.userId, form.password)
      login(data)
      navigate(DASHBOARD_ROUTES[data.role])
    } catch (err) {
      setError(err.message || 'Sign in failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-black px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[500px]">
        <PageHeader
          label="Authentication"
          title="Sign In"
          description="Enter your credentials to access your role-based dashboard."
        />

        <Reveal>
          <Card className="!bg-black/60">
            <form onSubmit={handleSubmit}>
              <Input
                label="User ID"
                name="userId"
                value={form.userId}
                onChange={handleChange}
                required
                placeholder="student, faculty, or admin"
                autoComplete="username"
              />
              <Input
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
              {error && (
                <p className="mb-4 font-body text-sm text-red-400" role="alert">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
              <p className="mt-4 text-center font-body text-sm text-zinc-400">
                New user?{' '}
                <Link to="/registration" className="font-bold text-white no-underline hover:text-accent">
                  Sign Here
                </Link>
              </p>
              <p className="mt-2 text-center font-body text-xs text-zinc-500">
                Demo accounts: student / faculty / admin — password: password
              </p>
            </form>
          </Card>
        </Reveal>
      </Container>
    </section>
  )
}
