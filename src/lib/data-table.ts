export type DataTableSortDirection = "asc" | "desc";

export interface DataTableSort {
  columnId: string;
  direction: DataTableSortDirection;
}

export type DataTableSortValue = Date | number | string | null | undefined;

export interface DataTablePage<T> {
  items: T[];
  page: number;
  pageCount: number;
  range: {
    end: number;
    start: number;
  };
}

export function filterDataTableRows<T>(
  rows: readonly T[],
  {
    filters = [],
    matchesQuery,
    query,
  }: {
    filters?: Array<(row: T) => boolean>;
    matchesQuery?: (row: T, normalizedQuery: string) => boolean;
    query: string;
  },
) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return rows.filter(
    (row) =>
      filters.every((filter) => filter(row)) &&
      (normalizedQuery.length === 0 ||
        matchesQuery?.(row, normalizedQuery) === true),
  );
}

export function getNextDataTableSort(
  sort: DataTableSort | null,
  columnId: string,
): DataTableSort | null {
  if (sort?.columnId !== columnId) {
    return { columnId, direction: "asc" };
  }

  if (sort.direction === "asc") {
    return { columnId, direction: "desc" };
  }

  return null;
}

export function paginateDataTableRows<T>(
  rows: readonly T[],
  { page, pageSize }: { page: number; pageSize: number },
): DataTablePage<T> {
  const safePageSize = Math.max(1, Math.floor(pageSize));
  const pageCount = Math.max(1, Math.ceil(rows.length / safePageSize));
  const safePage = Math.min(Math.max(1, Math.floor(page)), pageCount);
  const startIndex = (safePage - 1) * safePageSize;
  const items = rows.slice(startIndex, startIndex + safePageSize);

  return {
    items,
    page: safePage,
    pageCount,
    range:
      items.length === 0
        ? { end: 0, start: 0 }
        : { end: startIndex + items.length, start: startIndex + 1 },
  };
}

export function setDataTablePageSelection(
  selectedRowIds: ReadonlySet<string>,
  pageRowIds: readonly string[],
  selected: boolean,
) {
  const next = new Set(selectedRowIds);

  for (const rowId of pageRowIds) {
    if (selected) {
      next.add(rowId);
    } else {
      next.delete(rowId);
    }
  }

  return next;
}

export function sortDataTableRows<T>(
  rows: readonly T[],
  sort: DataTableSort | null,
  valueByColumn: Record<string, (row: T) => DataTableSortValue>,
) {
  if (!sort) {
    return [...rows];
  }

  const getValue = valueByColumn[sort.columnId];
  if (!getValue) {
    return [...rows];
  }

  return rows
    .map((row, index) => ({ index, row }))
    .sort((left, right) => {
      const leftValue = getValue(left.row);
      const rightValue = getValue(right.row);

      if (leftValue == null) {
        return rightValue == null ? left.index - right.index : 1;
      }

      if (rightValue == null) {
        return -1;
      }

      const comparison = compareDataTableSortValues(leftValue, rightValue);

      if (comparison === 0) {
        return left.index - right.index;
      }

      return sort.direction === "asc" ? comparison : -comparison;
    })
    .map(({ row }) => row);
}

export function toggleDataTableRowSelection(
  selectedRowIds: ReadonlySet<string>,
  rowId: string,
) {
  const next = new Set(selectedRowIds);

  if (next.has(rowId)) {
    next.delete(rowId);
  } else {
    next.add(rowId);
  }

  return next;
}

function compareDataTableSortValues(
  left: DataTableSortValue,
  right: DataTableSortValue,
) {
  if (left == null) {
    return right == null ? 0 : 1;
  }

  if (right == null) {
    return -1;
  }

  const leftValue = left instanceof Date ? left.getTime() : left;
  const rightValue = right instanceof Date ? right.getTime() : right;

  if (typeof leftValue === "number" && typeof rightValue === "number") {
    return leftValue - rightValue;
  }

  return String(leftValue).localeCompare(String(rightValue), "ja");
}
