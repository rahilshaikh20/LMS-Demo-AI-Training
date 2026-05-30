import { useEffect, useState } from 'react'
import { Row, Col, Table } from 'react-bootstrap'
import { courseApi } from '../../services/api'
import Card from '../ui/Card'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const CATEGORIES = ['MEAN', 'MERN', 'DevOps']
const STATUSES = ['Published', 'Draft']

const emptyForm = {
  code: '',
  title: '',
  category: 'MERN',
  price: '',
  status: 'Draft',
  enrollments: '',
}

export default function CourseCrudPanel({ onDataChange }) {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingCode, setEditingCode] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const loadCourses = () => {
    setLoading(true)
    courseApi.getAll().then(({ data }) => {
      setCourses(data)
      setLoading(false)
    })
  }

  useEffect(() => {
    loadCourses()
  }, [])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingCode(null)
    setShowForm(false)
    setError('')
  }

  const handleEdit = (course) => {
    setForm({
      code: course.code,
      title: course.title,
      category: course.category,
      price: String(course.price ?? ''),
      status: course.status || 'Draft',
      enrollments: String(course.enrollments ?? 0),
    })
    setEditingCode(course.code)
    setShowForm(true)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      if (editingCode) {
        await courseApi.update(editingCode, form)
      } else {
        await courseApi.create(form)
      }
      resetForm()
      loadCourses()
      onDataChange?.()
    } catch (err) {
      setError(err.message || 'Unable to save course.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Reveal delay={100}>
      <Card className="!bg-zinc-900/40">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-2xl uppercase text-white">Course CRUD</h3>
          {!showForm && <Button onClick={() => setShowForm(true)}>Add Course</Button>}
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 rounded-card border border-white/10 bg-zinc-900/40/30 p-4 sm:p-6">
            <h4 className="mb-4 font-display text-lg uppercase text-white">
              {editingCode ? 'Edit Course' : 'Add Course'}
            </h4>
            <Row>
              <Col sm={6}>
                <Input
                  label="Course Code"
                  name="code"
                  value={form.code}
                  onChange={handleChange}
                  required
                  placeholder="C7"
                  disabled={!!editingCode}
                />
              </Col>
              <Col sm={6}>
                <Input label="Title" name="title" value={form.title} onChange={handleChange} required />
              </Col>
            </Row>
            <Row>
              <Col sm={4}>
                <div className="mb-4">
                  <label htmlFor="category" className="label-upper mb-2 block text-zinc-400">Category</label>
                  <select id="category" name="category" value={form.category} onChange={handleChange} className="input-forest" required>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </Col>
              <Col sm={4}>
                <Input label="Price ($)" name="price" type="number" value={form.price} onChange={handleChange} required />
              </Col>
              <Col sm={4}>
                <div className="mb-4">
                  <label htmlFor="status" className="label-upper mb-2 block text-zinc-400">Status</label>
                  <select id="status" name="status" value={form.status} onChange={handleChange} className="input-forest" required>
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </Col>
            </Row>
            {editingCode && (
              <Row>
                <Col sm={4}>
                  <Input
                    label="Enrollments"
                    name="enrollments"
                    type="number"
                    min="0"
                    value={form.enrollments}
                    onChange={handleChange}
                  />
                </Col>
              </Row>
            )}
            {error && <p className="mb-4 font-body text-sm text-red-400" role="alert">{error}</p>}
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Saving...' : editingCode ? 'Update Course' : 'Add Course'}
              </Button>
              <Button type="button" variant="secondary" onClick={resetForm}>Cancel</Button>
            </div>
          </form>
        )}

        {loading ? (
          <p className="label-upper text-zinc-500">Loading courses...</p>
        ) : (
          <Table responsive className="table-dark-noir font-body text-sm text-white">
            <thead>
              <tr>
                <th>Code</th>
                <th>Title</th>
                <th>Category</th>
                <th>Enrolled</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.code}>
                  <td>{course.code}</td>
                  <td>{course.title}</td>
                  <td>{course.category}</td>
                  <td>{course.enrollments ?? 0}</td>
                  <td>{course.status || 'Draft'}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(course)}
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
