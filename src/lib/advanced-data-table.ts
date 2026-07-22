export interface DataTableSelectionState {
  anchorId: string | null;
  selectedRowIds: Set<string>;
}

export function selectDataTableRow(rowId: string): DataTableSelectionState {
  return {
    anchorId: rowId,
    selectedRowIds: new Set([rowId]),
  };
}

export function extendDataTableSelectionRange(
  visibleRowIds: readonly string[],
  selection: DataTableSelectionState,
  targetRowId: string,
): DataTableSelectionState {
  const anchorId = selection.anchorId ?? targetRowId;
  const anchorIndex = visibleRowIds.indexOf(anchorId);
  const targetIndex = visibleRowIds.indexOf(targetRowId);

  if (anchorIndex === -1 || targetIndex === -1) {
    return selectDataTableRow(targetRowId);
  }

  const startIndex = Math.min(anchorIndex, targetIndex);
  const endIndex = Math.max(anchorIndex, targetIndex);

  return {
    anchorId,
    selectedRowIds: new Set(visibleRowIds.slice(startIndex, endIndex + 1)),
  };
}

export function resolveDataTableContextSelection(
  selection: DataTableSelectionState,
  rowId: string,
): DataTableSelectionState {
  return selection.selectedRowIds.has(rowId)
    ? selection
    : selectDataTableRow(rowId);
}

export function pruneDataTableSelection(
  selection: DataTableSelectionState,
  visibleRowIds: readonly string[],
): DataTableSelectionState {
  const visibleRowIdSet = new Set(visibleRowIds);

  return {
    anchorId:
      selection.anchorId && visibleRowIdSet.has(selection.anchorId)
        ? selection.anchorId
        : null,
    selectedRowIds: new Set(
      visibleRowIds.filter((rowId) => selection.selectedRowIds.has(rowId)),
    ),
  };
}

export function getSelectedDataTableRows<T>(
  rows: readonly T[],
  getRowId: (row: T) => string,
  selectedRowIds: ReadonlySet<string>,
) {
  return rows.filter((row) => selectedRowIds.has(getRowId(row)));
}
