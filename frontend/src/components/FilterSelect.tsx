export type FilterOption = {
  value: number
  label: string
}

type FilterSelectProps = {
  id: string
  label: string
  placeholder: string
  value: number | null
  options: FilterOption[]
  disabled?: boolean
  loading?: boolean
  onChange: (value: number | null) => void
}

function FilterSelect({
  id,
  label,
  placeholder,
  value,
  options,
  disabled = false,
  loading = false,
  onChange,
}: FilterSelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold tracking-wide uppercase">
        {label}
      </label>
      <select
        id={id}
        value={value ?? ''}
        disabled={disabled || loading}
        onChange={(event) => {
          const nextValue = event.target.value
          onChange(nextValue === '' ? null : Number(nextValue))
        }}
        className="min-h-12 w-full rounded-xl border border-white/20 bg-white px-3.5 py-3 text-base text-slate-900 shadow-sm transition-colors focus:border-white focus:ring-2 focus:ring-white/40 focus:outline-none disabled:cursor-not-allowed disabled:bg-white disabled:text-slate-500 disabled:opacity-60"
      >
        <option value="">{loading ? 'Chargement…' : placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FilterSelect
