import { useEffect, useState } from 'react'
import {
  getExerciseById,
  type ExerciseDetail,
} from '../../../api/exercisesApi'
import { ApiError } from '../../../config/apiClient'
import { getErrorMessage } from '../../../utils/getErrorMessage'

type ExerciseQueryResult = {
  id: number
  exercise: ExerciseDetail | null
  error: string | null
  notFound: boolean
}

export function useExercise(id: number | null) {
  const [result, setResult] = useState<ExerciseQueryResult | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (id === null) {
      return
    }

    let cancelled = false

    getExerciseById(id)
      .then((exercise) => {
        if (cancelled) {
          return
        }

        setResult({ id, exercise, error: null, notFound: false })
      })
      .catch((error: unknown) => {
        if (cancelled) {
          return
        }

        setResult({
          id,
          exercise: null,
          error: getErrorMessage(error),
          notFound: error instanceof ApiError && error.status === 404,
        })
      })

    return () => {
      cancelled = true
    }
  }, [id, retryCount])

  const isCurrent = id !== null && result !== null && result.id === id

  const retry = () => {
    setResult(null)
    setRetryCount((count) => count + 1)
  }

  return {
    exercise: isCurrent ? result.exercise : null,
    loading: id !== null && !isCurrent,
    error: isCurrent ? result.error : null,
    notFound: id === null || (isCurrent && result.notFound),
    retry,
  }
}
