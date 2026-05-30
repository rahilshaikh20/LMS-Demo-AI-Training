import { useEffect, useState } from 'react'
import { Row, Col, Table } from 'react-bootstrap'
import { useAuth } from '../../context/AuthContext'
import { userApi } from '../../services/api'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const TRACK_OPTIONS = ['MEAN', 'MERN', 'DevOps']

export default function UserManagementPanel({ refreshKey = 0, onDataChange }) {
  const { user } = useAuth()
  const allowedRoles = userApi.getAllowedRoles(user?.role)
  const isAdmin = user?.role === 'admin'

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    userId: '',
    name: '',
    email: '',
    phone: '',
    role: allowedRoles[0] || 'student',
    track: 'MERN',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const loadUsers = () => {
    if (!allowedRoles.length) return
    setLoading(true)
    userApi.list(user.role).then(({ data }) => {
      setUsers(data)
      setLoading(false)
    })
  }

  useEffect(() => {
    loadUsers()
  }, [user.role, allowedRoles.length, refreshKey])

  if (!allowedRoles.length) {
    return null
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const resetForm = () => {
    setForm({
      userId: '',
      name: '',
      email: '',
      phone: '',
      role: allowedRoles[0] || 'student',
      track: 'MERN',
    })
    setEditingId(null)
    setShowForm(false)
    setError('')
  }

  const handleEdit = (record) => {
    setForm({
      userId: record.userId,
      name: record.name,
      email: record.email,
      phone: record.phone || '',
      role: record.role,
      track: record.track || 'MERN',
    })
    setEditingId(record.userId)
    setShowForm(true)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      if (editingId) {
        const { data } = await userApi.update(user.role, editingId, form)
        setUsers((prev) => prev.map((u) => (u.userId === data.userId ? data : u)))
      } else {
        const { data } = await userApi.create(user.role, form)
        setUsers((prev) => [...prev, data])
      }
      resetForm()
      onDataChange?.()
    } catch (err) {
      setError(err.message || 'Unable to save user.')
    } finally {
      setSubmitting(false)
    }
  }

  const roleLabel = allowedRoles.map((r) => r.charAt(0).toUpperCase() + r.slice(1)).join(' & ')

  return (
    <Reveal>
      <Card className="!bg-zinc-900/40">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-2xl uppercase text-white">User Management</h3>
            <p className="label-upper mt-1 text-zinc-500">Can manage: {roleLabel}</p>
          </div>
          {!showForm && (
            <Button onClick={() => setShowForm(true)}>Add {allowedRoles.length === 1 ? 'Student' : 'User'}</Button>
          )}
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 rounded-card border border-white/10 bg-zinc-900/40/30 p-4 sm:p-6">
            <h4 className="mb-4 font-display text-lg uppercase text-white">
              {editingId ? 'Edit User' : 'Add User'}
            </h4>
            <Row>
              <Col sm={6}>
                <Input
                  label="User ID"
                  name="userId"
                  value={form.userId}
                  onChange={handleChange}
                  required
                  disabled={!!editingId}
                />
              </Col>
              <Col sm={6}>
                <Input label="Full Name" name="name" value={form.name} onChange={handleChange} required />
              </Col>
            </Row>
            <Row>
              <Col sm={6}>
                <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
              </Col>
              <Col sm={6}>
                <Input label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
              </Col>
            </Row>
            <Row>
              <Col sm={6}>
                <div className="mb-4">
                  <label htmlFor="userRole" className="label-upper mb-2 block text-zinc-400">Role</label>
                  <select
                    id="userRole"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="input-forest"
                    required
                  >
                    {allowedRoles.map((role) => (
                      <option key={role} value={role}>
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </Col>
              {isAdmin && (
                <Col sm={6}>
                  <div className="mb-4">
                    <label htmlFor="userTrack" className="label-upper mb-2 block text-zinc-400">Track</label>
                    <select
                      id="userTrack"
                      name="track"
                      value={form.track}
                      onChange={handleChange}
                      className="input-forest"
                    >
                      {TRACK_OPTIONS.map((track) => (
                        <option key={track} value={track}>{track}</option>
                      ))}
                    </select>
                  </div>
                </Col>
              )}
            </Row>
            {error && <p className="mb-4 font-body text-sm text-red-400" role="alert">{error}</p>}
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Saving...' : editingId ? 'Update User' : 'Add User'}
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </form>
        )}

        {loading ? (
          <p className="label-upper text-zinc-500">Loading users...</p>
        ) : (
          <Table responsive className="table-dark-noir font-body text-sm text-white">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Role</th>
                {isAdmin && <th>Track</th>}
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((record) => (
                <tr key={record.userId}>
                  <td>{record.userId}</td>
                  <td>{record.name}</td>
                  <td>{record.role.charAt(0).toUpperCase() + record.role.slice(1)}</td>
                  {isAdmin && <td>{record.track || '—'}</td>}
                  <td>{record.email}</td>
                  <td>{record.status}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(record)}
                      className="font-body text-xs font-bold uppercase text-white hover:text-accent"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </Reveal>
  )
}
