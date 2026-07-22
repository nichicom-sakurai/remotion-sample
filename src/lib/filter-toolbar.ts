export type FilterToolbarValues = Record<string, string | null>;

export function getActiveFilterToolbarCount(values: FilterToolbarValues) {
  return Object.values(values).filter((value) => value !== null && value !== "")
    .length;
}

export function clearFilterToolbarValues(
  values: FilterToolbarValues,
  filterIds: readonly string[],
): FilterToolbarValues {
  return Object.fromEntries(
    Object.entries(values).map(([id, value]) => [
      id,
      filterIds.includes(id) ? null : value,
    ]),
  );
}
