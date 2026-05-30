import { useState } from 'react'
import { Container } from 'react-bootstrap'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import ActivitySearch from '../components/activity/ActivitySearch'
import ActivityResultTable from '../components/activity/ActivityResultTable'
import { activityApi, SWAGGER_FAKE_REST_URL } from '../services/api'

export default function Activity() {
  const [activityId, setActivityId] = useState('')
  const [activity, setActivity] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setActivityId(e.target.value)
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setActivity(null)

    try {
      const { data } = await activityApi.getById(activityId)
      setActivity(data)
    } catch (err) {
      setError(err.message || 'Unable to fetch activity.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-black px-4 pb-20 pt-28 sm:px-6">
      <Container className="max-w-[900px]">
        <PageHeader
          label="Integration"
          title="Activity"
          description={
            <>
              Search activities by ID via the{' '}
              <a
                href={SWAGGER_FAKE_REST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent no-underline hover:text-red-400"
              >
                Fake REST API Swagger
              </a>{' '}
              endpoint <code className="text-zinc-400">/api/v1/Activities/&#123;id&#125;</code>.
            </>
          }
        />

        <Reveal>
          <Card className="!bg-zinc-900/40">
            <ActivitySearch
              activityId={activityId}
              onChange={handleChange}
              onSubmit={handleSearch}
              loading={loading}
            />

            {error && (
              <p className="mb-4 font-body text-sm text-red-400" role="alert">
                {error}
              </p>
            )}

            {!loading && !error && !activity && (
              <p className="font-body text-sm text-zinc-500">
                Enter an activity ID and submit to load data from the API.
              </p>
            )}
          </Card>
        </Reveal>

        {activity && (
          <div className="mt-5">
            <ActivityResultTable activity={activity} activityId={activityId} />
          </div>
        )}
      </Container>
    </section>
  )
}
