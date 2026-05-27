import { useCallback, useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts'
import { courseApi } from '../../services/api'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const STATUS_COLORS = {
  Published: '#ef233c',
  Draft: '#71717a',
  Archived: '#52525b',
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const item = payload[0].payload
  return (
    <div className="rounded-card bg-zinc-950/30 px-4 py-3 shadow-forest">
      <p className="font-display text-sm uppercase text-white">{label}</p>
      <p className="font-body text-xs text-zinc-400">{item.title}</p>
      <p className="mt-2 font-body text-sm text-white">
        Enrollments: <strong>{item.enrollments}</strong>
      </p>
      <p className="font-body text-sm text-white">
        Status: <strong>{item.status}</strong>
      </p>
    </div>
  )
}

export default function CourseEnrollmentChart({ refreshKey = 0 }) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  const loadChart = useCallback(() => {
    setLoading(true)
    courseApi.getEnrollmentStats().then(({ data: stats }) => {
      setData(
        stats.map((course) => ({
          name: course.code,
          title: course.title,
          enrollments: course.enrollments,
          status: course.status,
        }))
      )
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    loadChart()
  }, [refreshKey, loadChart])

  if (loading && !data.length) {
    return (
      <Reveal>
        <Card className="!bg-zinc-900/40 py-12 text-center">
          <p className="label-upper text-zinc-500">Loading enrollment data...</p>
        </Card>
      </Reveal>
    )
  }

  if (!data.length) {
    return (
      <Reveal>
        <Card className="!bg-zinc-900/40 py-12 text-center">
          <p className="label-upper text-zinc-500">No enrollment data available.</p>
        </Card>
      </Reveal>
    )
  }

  return (
    <Reveal>
      <Card className="!bg-zinc-900/40">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-display text-2xl uppercase text-white">Course Enrollment Comparison</h3>
            <p className="label-upper mt-2 text-zinc-500">Courses vs total users enrolled</p>
          </div>
          <Button variant="secondary" onClick={loadChart} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </Button>
        </div>

        <div className="h-72 w-full min-w-0 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#a1a1aa', fontSize: 12, fontFamily: 'Inter, sans-serif' }}
                axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#a1a1aa', fontSize: 12, fontFamily: 'Inter, sans-serif' }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(239, 35, 60, 0.15)' }} />
              <Legend
                formatter={(value) => (
                  <span className="font-body text-xs uppercase text-zinc-400">{value}</span>
                )}
              />
              <Bar dataKey="enrollments" name="Enrollments" radius={[8, 8, 0, 0]}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.status] || STATUS_COLORS.Published} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex flex-wrap gap-4">
          {Object.entries(STATUS_COLORS).slice(0, 2).map(([status, color]) => (
            <div key={status} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="font-body text-xs text-zinc-400">{status}</span>
            </div>
          ))}
        </div>
      </Card>
    </Reveal>
  )
}
