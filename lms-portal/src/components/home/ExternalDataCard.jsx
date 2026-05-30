import { Link } from 'react-router-dom'
import { Table } from 'react-bootstrap'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import useExternalUsers from '../../hooks/useExternalUsers'

export default function ExternalDataCard() {
  const { users, loading, error, source } = useExternalUsers()
  const preview = users.slice(0, 3)

  if (loading) {
    return (
      <div className="py-12 text-center">
        <p className="label-upper text-zinc-500">Fetching external data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <p className="py-8 text-center font-body text-sm text-red-400" role="alert">
        {error}
      </p>
    )
  }

  return (
    <div>
      <Reveal>
        <p className="label-upper mb-6 text-center text-zinc-500">
          Data source:{' '}
          {source === 'live' ? 'JSONPlaceholder API (Live)' : 'Fallback Cache'}
        </p>
      </Reveal>
      <Reveal delay={100}>
        <Card className="!bg-black/60">
          <Table responsive className="table-dark-noir mb-0 font-body text-sm text-white">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {preview.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.company?.name}</td>
                  <td>{user.address?.city}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div className="mt-6 text-center">
            <Link to="/external-data">
              <Button variant="secondary">View Full Data Table</Button>
            </Link>
          </div>
        </Card>
      </Reveal>
    </div>
  )
}
