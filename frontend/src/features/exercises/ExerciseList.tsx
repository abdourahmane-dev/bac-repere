import type { ExerciseSummary } from '../../api/exercisesApi'
import ExerciseCard from './ExerciseCard'

type ExerciseListProps = {
  exercises: ExerciseSummary[]
}

function ExerciseList({ exercises }: ExerciseListProps) {
  return (
    <ul className="mt-3 flex flex-col gap-3">
      {exercises.map((exercise) => (
        <li key={exercise.id}>
          <ExerciseCard exercise={exercise} />
        </li>
      ))}
    </ul>
  )
}

export default ExerciseList;