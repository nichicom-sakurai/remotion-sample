import { type LucideIcon, XIcon } from "lucide-react";
import {
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  type DataTableSelectionState,
  extendDataTableSelectionRange,
  getSelectedDataTableRows,
  pruneDataTableSelection,
  resolveDataTableContextSelection,
  selectDataTableRow,
} from "@/lib/advanced-data-table";
import {
  DataTable,
  type DataTableProps,
  type DataTableRowInteractionContext,
} from "./data-table";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuTrigger,
} from "./ui/context-menu";

export interface AdvancedDataTableAction<T> {
  icon: LucideIcon;
  id: string;
  label: string;
  onSelect: (rows: readonly T[]) => void;
  variant?: "default" | "destructive";
}

export interface AdvancedDataTableProps<T>
  extends Omit<
    DataTableProps<T>,
    | "onSelectedRowIdsChange"
    | "rowInteractions"
    | "selectedRowIds"
    | "showSelectionCount"
  > {
  actions: ReadonlyArray<AdvancedDataTableAction<T>>;
}

const EMPTY_SELECTION: DataTableSelectionState = {
  anchorId: null,
  selectedRowIds: new Set(),
};

export function AdvancedDataTable<T>({
  actions,
  getRowId,
  rows,
  ...dataTableProps
}: AdvancedDataTableProps<T>) {
  const [selection, setSelection] =
    useState<DataTableSelectionState>(EMPTY_SELECTION);
  const dragSelectionAnchorId = useRef<string | null>(null);
  const isMobile = useIsMobile();
  const rowIds = useMemo(() => rows.map(getRowId), [getRowId, rows]);
  const rowIdSignature = rowIds.join("\u0000");
  const previousRowIdSignature = useRef(rowIdSignature);
  const selectedRows = useMemo(
    () => getSelectedDataTableRows(rows, getRowId, selection.selectedRowIds),
    [getRowId, rows, selection.selectedRowIds],
  );

  useEffect(() => {
    function clearDragSelection() {
      dragSelectionAnchorId.current = null;
    }

    window.addEventListener("pointerup", clearDragSelection);
    return () => window.removeEventListener("pointerup", clearDragSelection);
  }, []);

  useEffect(() => {
    if (previousRowIdSignature.current === rowIdSignature) {
      return;
    }

    previousRowIdSignature.current = rowIdSignature;
    setSelection((current) => {
      const next = pruneDataTableSelection(current, rowIds);
      const hasSameSelection =
        current.anchorId === next.anchorId &&
        current.selectedRowIds.size === next.selectedRowIds.size &&
        [...current.selectedRowIds].every((rowId) =>
          next.selectedRowIds.has(rowId),
        );

      return hasSameSelection ? current : next;
    });
  }, [rowIdSignature, rowIds]);

  function updateSelectionFromCheckboxes(selectedRowIds: Set<string>) {
    setSelection((current) => ({
      anchorId:
        current.anchorId && selectedRowIds.has(current.anchorId)
          ? current.anchorId
          : ([...selectedRowIds].pop() ?? null),
      selectedRowIds: new Set(selectedRowIds),
    }));
  }

  function isInteractiveTarget(target: EventTarget | null) {
    return (
      target instanceof Element &&
      target.closest(
        "a, button, input, select, textarea, [data-slot=checkbox]",
      ) !== null
    );
  }

  function selectRange(context: DataTableRowInteractionContext, rowId: string) {
    setSelection((current) =>
      extendDataTableSelectionRange(context.pageRowIds, current, rowId),
    );
  }

  const rowInteractions = {
    onContextMenu: (event: MouseEvent<HTMLTableRowElement>, row: T) => {
      if (isInteractiveTarget(event.target)) {
        return;
      }

      dragSelectionAnchorId.current = null;
      setSelection((current) =>
        resolveDataTableContextSelection(current, getRowId(row)),
      );
    },
    onPointerDown: (
      event: PointerEvent<HTMLTableRowElement>,
      row: T,
      context: DataTableRowInteractionContext,
    ) => {
      if (event.button !== 0 || isInteractiveTarget(event.target)) {
        return;
      }

      const rowId = getRowId(row);
      if (event.shiftKey) {
        dragSelectionAnchorId.current = null;
        selectRange(context, rowId);
        return;
      }

      dragSelectionAnchorId.current = rowId;
      setSelection(selectDataTableRow(rowId));
    },
    onPointerEnter: (
      event: PointerEvent<HTMLTableRowElement>,
      row: T,
      context: DataTableRowInteractionContext,
    ) => {
      if (
        dragSelectionAnchorId.current === null ||
        (event.buttons & 1) === 0 ||
        isInteractiveTarget(event.target)
      ) {
        return;
      }

      selectRange(context, getRowId(row));
    },
  };

  const table = (
    <DataTable
      {...dataTableProps}
      getRowId={getRowId}
      onSelectedRowIdsChange={updateSelectionFromCheckboxes}
      rowInteractions={rowInteractions}
      rows={rows}
      selectedRowIds={selection.selectedRowIds}
      showSelectionCount={false}
    />
  );

  function runAction(action: AdvancedDataTableAction<T>) {
    action.onSelect(selectedRows);
  }

  return (
    <div className="flex flex-col gap-4">
      {selectedRows.length > 0 && (
        <div className="flex flex-col gap-3 rounded-lg border bg-muted/50 p-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-medium">
            {selectedRows.length}件を選択中
          </span>
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <Button
                  key={action.id}
                  onClick={() => runAction(action)}
                  size="sm"
                  variant={
                    action.variant === "destructive" ? "destructive" : "outline"
                  }
                >
                  <Icon data-icon="inline-start" />
                  {action.label}
                </Button>
              );
            })}
            <Button
              onClick={() => setSelection(EMPTY_SELECTION)}
              size="sm"
              variant="ghost"
            >
              <XIcon data-icon="inline-start" />
              選択を解除
            </Button>
          </div>
        </div>
      )}

      {isMobile || actions.length === 0 ? (
        table
      ) : (
        <ContextMenu>
          <ContextMenuTrigger>{table}</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuGroup>
              <ContextMenuLabel>
                {selectedRows.length}件を選択中
              </ContextMenuLabel>
              {actions.map((action) => {
                const Icon = action.icon;

                return (
                  <ContextMenuItem
                    disabled={selectedRows.length === 0}
                    key={action.id}
                    onClick={() => runAction(action)}
                    variant={action.variant}
                  >
                    <Icon />
                    {action.label}
                  </ContextMenuItem>
                );
              })}
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
      )}
    </div>
  );
}
