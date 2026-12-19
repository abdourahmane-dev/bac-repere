import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getSeries } from '../../../api/seriesApi'
import { getSubjectsBySeries } from '../../../api/subjectsApi'
import { getTopicsBySubject } from '../../../api/topicsApi'
import { useApiList } from './useApiList'
import { parseId } from '../../../utils/parseId'

const loadSeries = () => getSeries()

const loadSubjects = (key: string) => getSubjectsBySeries(Number(key))

const loadTopics = (key: string) => {
  const [seriesId, subjectId] = key.split(':').map(Number)

  return getTopicsBySubject(seriesId, subjectId)
}

const resolveSelectedId = <T extends { id: number }>(
  selectedId: number | null,
  items: T[],
  loading: boolean,
) => {
  if (selectedId === null || loading) {
    return selectedId
  }

  return items.some((item) => item.id === selectedId) ? selectedId : null
}

export function useExerciseFilters() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const [selectedSeriesId, setSelectedSeriesId] = useState<number | null>(() =>
    parseId(searchParams.get('serie')),
  )
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(
    () => parseId(searchParams.get('matiere')),
  )
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(() =>
    parseId(searchParams.get('notion')),
  )

  const series = useApiList('series', loadSeries)
  const validSeriesId = resolveSelectedId(
    selectedSeriesId,
    series.items,
    series.loading,
  )

  const subjects = useApiList(
    validSeriesId === null ? null : String(validSeriesId),
    loadSubjects,
  )
  const validSubjectId = resolveSelectedId(
    selectedSubjectId,
    subjects.items,
    subjects.loading,
  )

  const topics = useApiList(
    validSeriesId !== null && validSubjectId !== null
      ? `${validSeriesId}:${validSubjectId}`
      : null,
    loadTopics,
  )
  const validTopicId = resolveSelectedId(
    selectedTopicId,
    topics.items,
    topics.loading,
  )

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search)

      setSelectedSeriesId(parseId(params.get('serie')))
      setSelectedSubjectId(parseId(params.get('matiere')))
      setSelectedTopicId(parseId(params.get('notion')))
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  const clearSubmittedSearch = () => {
    if (searchParams.toString() !== '') {
      setSearchParams({}, { replace: true })
    }
  }

  const handleSeriesChange = (seriesId: number | null) => {
    setSelectedSeriesId(seriesId)
    setSelectedSubjectId(null)
    setSelectedTopicId(null)
    clearSubmittedSearch()
  }

  const handleSubjectChange = (subjectId: number | null) => {
    setSelectedSubjectId(subjectId)
    setSelectedTopicId(null)
    clearSubmittedSearch()
  }

  const handleTopicChange = (topicId: number | null) => {
    setSelectedTopicId(topicId)
    clearSubmittedSearch()
  }

  const canSearch =
    validSeriesId !== null &&
    validSubjectId !== null &&
    validTopicId !== null

  const submit = () => {
    if (
      validSeriesId === null ||
      validSubjectId === null ||
      validTopicId === null
    ) {
      return
    }

    const params = new URLSearchParams({
      serie: String(validSeriesId),
      matiere: String(validSubjectId),
      notion: String(validTopicId),
    })

    navigate(`/exercices?${params.toString()}`)
  }

  const retry = () => {
    if (series.error) {
      series.retry()
    }

    if (subjects.error) {
      subjects.retry()
    }

    if (topics.error) {
      topics.retry()
    }
  }

  return {
    series: series.items,
    subjects: subjects.items,
    topics: topics.items,
    selectedSeriesId: validSeriesId,
    selectedSubjectId: validSubjectId,
    selectedTopicId: validTopicId,
    loadingSeries: series.loading,
    loadingSubjects: subjects.loading,
    loadingTopics: topics.loading,
    error: series.error ?? subjects.error ?? topics.error,
    canSearch,
    retry,
    handleSeriesChange,
    handleSubjectChange,
    handleTopicChange,
    submit,
  }
}
