import { useMemo, useState } from 'react'
import { Container } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import ExternalDataSearch from '../components/external/ExternalDataSearch'
import ExternalDataTable from '../components/external/ExternalDataTable'
import Reveal from '../components/ui/Reveal'
import useExternalUsers from '../hooks/useExternalUsers'
import { filterExternalUsers } from '../utils/filterExternalUsers'

export default function ExternalData() {
  const { users, loading, error, source, retry } = useExternalUsers()
  const [search, setSearch] = useState('')

  const filteredUsers = useMemo(
    () => filterExternalUsers(users, search),
    [users, search]
  )

  return (
    <section className="bg-black px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[1400px]">
        <PageHeader
          label="Integration"
          title="External Data"
          description="Live REST API consumer — JSONPlaceholder users with search by name, email, or phone."
        />

        <Reveal>
          {loading && (
            <p className="py-12 text-center label-upper text-zinc-500">Fetching external data...</p>
          )}
          {error && (
            <p className="mb-4 font-body text-sm text-red-400" role="alert">
              {error}
            </p>
          )}
          {!loading && !error && (
            <>
              <ExternalDataSearch
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                resultCount={filteredUsers.length}
                totalCount={users.length}
              />
              <ExternalDataTable
                users={filteredUsers}
                source={source}
                searchQuery={search}
                onRetry={retry}
              />
            </>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
