import ErrorAlert from '../../components/ErrorAlert'
import FilterSelect, { type FilterOption } from '../../components/FilterSelect'
import { useExerciseFilters } from './hooks/useExerciseFilters'

function SearchForm() {
  const {
    series,
    subjects,
    topics,
    selectedSeriesId,
    selectedSubjectId,
    selectedTopicId,
    loadingSeries,
    loadingSubjects,
    loadingTopics,
    error,
    canSearch,
    retry,
    handleSeriesChange,
    handleSubjectChange,
    handleTopicChange,
    submit,
  } = useExerciseFilters()

  const seriesOptions: FilterOption[] = series.map((item) => ({
    value: item.id,
    label: item.name,
  }))
  const subjectOptions: FilterOption[] = subjects.map((item) => ({
    value: item.id,
    label: item.name,
  }))
  const topicOptions: FilterOption[] = topics.map((item) => ({
    value: item.id,
    label: item.name,
  }))

  return (
    <form
      className="mt-8 text-white"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
        <FilterSelect
          id="series"
          label="Série"
          placeholder={
            !loadingSeries && series.length === 0
              ? 'Aucune série disponible'
              : 'Choisir votre série'
          }
          value={selectedSeriesId}
          options={seriesOptions}
          disabled={!loadingSeries && series.length === 0}
          loading={loadingSeries}
          onChange={handleSeriesChange}
        />

        <FilterSelect
          id="subject"
          label="Matière"
          placeholder={
            selectedSeriesId === null
              ? "Choisissez d'abord votre série"
              : !loadingSubjects && subjects.length === 0
                ? 'Aucune matière disponible'
                : 'Choisir une matière'
          }
          value={selectedSubjectId}
          options={subjectOptions}
          disabled={
            selectedSeriesId === null ||
            (!loadingSubjects && subjects.length === 0)
          }
          loading={loadingSubjects}
          onChange={handleSubjectChange}
        />

        <FilterSelect
          id="topic"
          label="Notion"
          placeholder={
            selectedSubjectId === null
              ? "Choisissez d'abord une matière"
              : !loadingTopics && topics.length === 0
                ? 'Aucune notion disponible'
                : 'Choisir une notion'
          }
          value={selectedTopicId}
          options={topicOptions}
          disabled={
            selectedSubjectId === null ||
            (!loadingTopics && topics.length === 0)
          }
          loading={loadingTopics}
          onChange={handleTopicChange}
        />

        <button
          type="submit"
          disabled={!canSearch}
          className="mt-4 cursor-pointer min-h-12 w-full rounded-xl border border-transparent bg-white px-6 py-3 text-base font-semibold text-blue-800 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:border-white/20 disabled:bg-white/10 disabled:text-blue-200 disabled:shadow-none sm:col-span-3 lg:col-span-1 lg:w-auto"
        >
          Rechercher
        </button>
      </div>

      {error && (
        <ErrorAlert message={error} onRetry={retry} className="mt-4" />
      )}
    </form>
  )
}

export default SearchForm
