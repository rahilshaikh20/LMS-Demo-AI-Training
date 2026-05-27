import { useCallback, useEffect, useState } from 'react'
import { logger } from '../lib/axiom/client'
import { externalApi } from '../services/api'

export default function useExternalUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [source, setSource] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const retry = useCallback(() => {
    setLoading(true)
    setError('')
    setRefreshKey((key) => key + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let cancelled = false

    logger.info('external-data:fetch-start', { endpoint: '/users' })

    externalApi
      .fetchUsers({ signal: controller.signal })
      .then(({ data, source: src }) => {
        if (cancelled) return
        setUsers(data)
        setSource(src)
        logger.info('external-data:fetch-success', { count: data.length, source: src })
      })
      .catch((err) => {
        if (cancelled || err?.name === 'AbortError') return
        const message = err.message || 'Unable to load external data.'
        setError(message)
        logger.error('external-data:fetch-error', { message })
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [refreshKey])

  return { users, loading, error, source, retry }
}
