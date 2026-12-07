import { useEffect, useState } from 'react'
import { getErrorMessage } from '../utils/getErrorMessage'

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
  }, [key, load])

  const isCurrent = key !== null && result?.key === key

  return {
    items: isCurrent ? result.items : [],
    loading: key !== null && !isCurrent,
    error: isCurrent ? result.error : null,
  }
}