import { Table } from 'react-bootstrap'
import Card from '../ui/Card'
import Button from '../ui/Button'

export default function ExternalDataTable({ users, source, searchQuery = '', onRetry }) {
  return (
    <Card className="!bg-zinc-900/40">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="label-upper text-zinc-500">
          Data source:{' '}
          {source === 'live' ? 'JSONPlaceholder API (Live)' : 'Fallback Cache'}
        </p>
        {source === 'fallback' && onRetry && (
          <Button variant="secondary" onClick={onRetry}>
            Retry Live Connection
          </Button>
        )}
      </div>
      {users.length === 0 && searchQuery.trim() ? (
        <p className="py-6 text-center font-body text-sm text-zinc-400">
          No users match your search.
        </p>
      ) : (
        <Table responsive className="table-dark-noir mb-0 font-body text-sm text-white">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.company?.name}</td>
                <td>{user.address?.city}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Card>
  )
}
