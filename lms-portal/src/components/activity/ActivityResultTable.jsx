import { Table } from 'react-bootstrap'
import Card from '../ui/Card'

function formatValue(value) {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

export default function ActivityResultTable({ activity, activityId }) {
  if (!activity) return null

  const entries = Object.entries(activity)

  return (
    <Card className="!bg-zinc-900/40">
      <p className="label-upper mb-4 text-zinc-500">
        Activity ID {activityId} — Fake REST API response
      </p>
      <Table responsive className="table-dark-noir mb-0 font-body text-sm text-white">
        <thead>
          <tr>
            <th>Field</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([key, value]) => (
            <tr key={key}>
              <td className="font-semibold capitalize text-zinc-400">{key}</td>
              <td>{formatValue(value)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  )
}
