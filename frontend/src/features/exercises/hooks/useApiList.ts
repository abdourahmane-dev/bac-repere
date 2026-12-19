import { useEffect, useState } from 'react'
import { getErrorMessage } from '../../../utils/getErrorMessage'

type ApiListResult<T> = {
  key: string
  items: T[]
  error: string | null
}

export function useApiList<T>(
  key: string | null,
  load: (key: string) => Promise<T[]>,
) {
  const [result, setResult] = useState<ApiListResult<T> | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (key === null) {
      return
    }

    let cancelled = false

    load(key)
      .then((items) => {
        if (!cancelled) {
          setResult({ key, items, error: null })
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setResult({ key, items: [], error: getErrorMessage(error) })
        }
      })

    return () => {
      cancelled = true
    }
  }, [key, load, retryCount])

  const isCurrent = key !== null && result?.key === key

  const retry = () => {
    if (key === null) {
      return
    }

    setResult(null)
    setRetryCount((count) => count + 1)
  }

  return {
    items: isCurrent ? result.items : [],
    loading: key !== null && !isCurrent,
    error: isCurrent ? result.error : null,
    retry,
  }
}