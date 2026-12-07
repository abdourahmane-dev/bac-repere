export const parseId = (value: string | null | undefined) => {
  if (value === null || value === undefined) {
    return null
  }

  const id = Number(value)

  return Number.isInteger(id) && id > 0 ? id : null
}
