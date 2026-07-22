import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  InboxIcon,
  TriangleAlertIcon,
} from "lucide-react";
import {
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useMemo,
  useState,
} from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  type DataTableSort,
  type DataTableSortValue,
  filterDataTableRows,
  getNextDataTableSort,
  paginateDataTableRows,
  setDataTablePageSelection,
  sortDataTableRows,
  toggleDataTableRowSelection,
} from "@/lib/data-table";
import { cn } from "@/lib/utils";
import { FilterToolbar } from "./filter-toolbar";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./ui/empty";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";
import { Skeleton } from "./ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const DEFAULT_PAGE_SIZE = 8;
const DEFAULT_PAGE_SIZE_OPTIONS = [8, 16, 32] as const;
const LOADING_ROW_IDS = [
  "data-table-loading-row-a",
  "data-table-loading-row-b",
  "data-table-loading-row-c",
  "data-table-loading-row-d",
  "data-table-loading-row-e",
] as const;

export interface DataTableColumn<T> {
  align?: "left" | "right";
  cell: (row: T) => ReactNode;
  hideInCard?: boolean;
  id: string;
  label: string;
  sortValue?: (row: T) => DataTableSortValue;
}

export interface DataTableFilter<T> {
  id: string;
  label: string;
  matches: (row: T, value: string) => boolean;
  options: ReadonlyArray<{
    label: string;
    value: string | null;
  }>;
}

export interface DataTableDetail<T> {
  content: (row: T) => ReactNode;
  description?: string | ((row: T) => string);
  title: (row: T) => string;
}

export interface DataTableRowInteractionContext {
  pageRowIds: readonly string[];
}

export interface DataTableRowInteractions<T> {
  onContextMenu?: (
    event: MouseEvent<HTMLTableRowElement>,
    row: T,
    context: DataTableRowInteractionContext,
  ) => void;
  onPointerDown?: (
    event: PointerEvent<HTMLTableRowElement>,
    row: T,
    context: DataTableRowInteractionContext,
  ) => void;
  onPointerEnter?: (
    event: PointerEvent<HTMLTableRowElement>,
    row: T,
    context: DataTableRowInteractionContext,
  ) => void;
}

export type DataTableState =
  | {
      description?: string;
      status: "error";
      title?: string;
    }
  | {
      status: "loading";
    }
  | {
      status?: "ready";
    };

export interface DataTableProps<T> {
  columns: ReadonlyArray<DataTableColumn<T>>;
  detail?: DataTableDetail<T>;
  emptyDescription?: string;
  emptyTitle?: string;
  filters?: ReadonlyArray<DataTableFilter<T>>;
  getRowId: (row: T) => string;
  getRowLabel: (row: T) => string;
  initialPageSize?: number;
  onSelectedRowIdsChange?: (selectedRowIds: Set<string>) => void;
  pageSizeOptions?: readonly number[];
  rowInteractions?: DataTableRowInteractions<T>;
  rows: readonly T[];
  search?: {
    matches: (row: T, normalizedQuery: string) => boolean;
    placeholder: string;
  };
  selectedRowIds?: ReadonlySet<string>;
  showSelectionCount?: boolean;
  state?: DataTableState;
}

export function DataTable<T>({
  columns,
  detail,
  emptyDescription = "検索条件を変更して、もう一度確認してください。",
  emptyTitle = "該当する項目はありません",
  filters = [],
  getRowId,
  getRowLabel,
  initialPageSize = DEFAULT_PAGE_SIZE,
  onSelectedRowIdsChange,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  rowInteractions,
  rows,
  search,
  selectedRowIds: selectedRowIdsProp,
  showSelectionCount = true,
  state = { status: "ready" },
}: DataTableProps<T>) {
  const [detailRow, setDetailRow] = useState<T | null>(null);
  const [filterValues, setFilterValues] = useState<
    Record<string, string | null>
  >({});
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [internalSelectedRowIds, setInternalSelectedRowIds] = useState<
    Set<string>
  >(new Set());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<DataTableSort | null>(null);
  const isMobile = useIsMobile();
  const selectedRowIds = selectedRowIdsProp ?? internalSelectedRowIds;
  const selectedRowCount = selectedRowIds.size;

  const filteredRows = useMemo(
    () =>
      filterDataTableRows(rows, {
        filters: filters.flatMap((filter) => {
          const value = filterValues[filter.id];
          return value === null || value === undefined
            ? []
            : [(row) => filter.matches(row, value)];
        }),
        matchesQuery: search?.matches,
        query,
      }),
    [filterValues, filters, query, rows, search?.matches],
  );
  const sortedRows = useMemo(
    () =>
      sortDataTableRows(
        filteredRows,
        sort,
        Object.fromEntries(
          columns.flatMap((column) =>
            column.sortValue ? [[column.id, column.sortValue]] : [],
          ),
        ),
      ),
    [columns, filteredRows, sort],
  );
  const pageData = paginateDataTableRows(sortedRows, { page, pageSize });
  const pageRowIds = pageData.items.map(getRowId);
  const isPageSelected =
    pageRowIds.length > 0 &&
    pageRowIds.every((rowId) => selectedRowIds.has(rowId));
  const isPagePartiallySelected =
    !isPageSelected && pageRowIds.some((rowId) => selectedRowIds.has(rowId));

  function commitSelection(next: Set<string>) {
    if (selectedRowIdsProp === undefined) {
      setInternalSelectedRowIds(next);
    }

    onSelectedRowIdsChange?.(next);
  }

  function handleFilterChange(filterId: string, value: string | null) {
    setFilterValues((current) => ({ ...current, [filterId]: value }));
    setPage(1);
  }

  function handleSort(columnId: string) {
    setSort((current) => getNextDataTableSort(current, columnId));
    setPage(1);
  }

  function openDetail(row: T) {
    setDetailRow(row);
    setIsDetailOpen(true);
  }

  return (
    <div className="flex flex-col gap-4">
      {(search || filters.length > 0) && (
        <FilterToolbar
          filters={filters.map((filter) => ({
            id: filter.id,
            label: filter.label,
            onValueChange: (value) => handleFilterChange(filter.id, value),
            options: filter.options,
            value: filterValues[filter.id] ?? null,
          }))}
          search={
            search
              ? {
                  label: search.placeholder,
                  onValueChange: (value) => {
                    setQuery(value);
                    setPage(1);
                  },
                  placeholder: search.placeholder,
                  value: query,
                }
              : undefined
          }
        />
      )}

      {showSelectionCount &&
        selectedRowCount > 0 &&
        state.status === "ready" && (
          <p className="text-sm text-muted-foreground">
            {selectedRowCount}件を選択中
          </p>
        )}

      {state.status === "loading" ? (
        <DataTableLoadingState
          columns={columns}
          hasDetail={detail !== undefined}
        />
      ) : state.status === "error" ? (
        <Alert variant="destructive">
          <TriangleAlertIcon />
          <AlertTitle>
            {state.title ?? "データを読み込めませんでした"}
          </AlertTitle>
          <AlertDescription>
            {state.description ?? "時間をおいて、もう一度お試しください。"}
          </AlertDescription>
        </Alert>
      ) : pageData.items.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>{emptyTitle}</EmptyTitle>
            <EmptyDescription>{emptyDescription}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : isMobile ? (
        <DataTableCards
          columns={columns}
          detail={detail}
          getRowId={getRowId}
          getRowLabel={getRowLabel}
          onOpenDetail={openDetail}
          onToggleSelection={(rowId) =>
            commitSelection(toggleDataTableRowSelection(selectedRowIds, rowId))
          }
          rows={pageData.items}
          selectedRowIds={selectedRowIds}
        />
      ) : (
        <DataTableTable
          columns={columns}
          detail={detail}
          getRowId={getRowId}
          getRowLabel={getRowLabel}
          isPagePartiallySelected={isPagePartiallySelected}
          isPageSelected={isPageSelected}
          onOpenDetail={openDetail}
          onSort={handleSort}
          onTogglePageSelection={(selected) =>
            commitSelection(
              setDataTablePageSelection(selectedRowIds, pageRowIds, selected),
            )
          }
          onToggleSelection={(rowId) =>
            commitSelection(toggleDataTableRowSelection(selectedRowIds, rowId))
          }
          pageRowIds={pageRowIds}
          rowInteractions={rowInteractions}
          rows={pageData.items}
          selectedRowIds={selectedRowIds}
          sort={sort}
        />
      )}

      {state.status === "ready" && pageData.items.length > 0 && (
        <DataTablePagination
          onPageChange={setPage}
          onPageSizeChange={(value) => {
            setPageSize(value);
            setPage(1);
          }}
          page={pageData.page}
          pageCount={pageData.pageCount}
          pageSize={pageSize}
          pageSizeOptions={pageSizeOptions}
          range={pageData.range}
          total={sortedRows.length}
        />
      )}

      {detail && (
        <DataTableDetailSheet
          detail={detail}
          onOpenChange={setIsDetailOpen}
          onOpenChangeComplete={(open) => {
            if (!open) {
              setDetailRow(null);
            }
          }}
          open={isDetailOpen}
          row={detailRow}
        />
      )}
    </div>
  );
}

function DataTableTable<T>({
  columns,
  detail,
  getRowId,
  getRowLabel,
  isPagePartiallySelected,
  isPageSelected,
  onOpenDetail,
  onSort,
  onTogglePageSelection,
  onToggleSelection,
  pageRowIds,
  rowInteractions,
  rows,
  selectedRowIds,
  sort,
}: {
  columns: ReadonlyArray<DataTableColumn<T>>;
  detail: DataTableDetail<T> | undefined;
  getRowId: (row: T) => string;
  getRowLabel: (row: T) => string;
  isPagePartiallySelected: boolean;
  isPageSelected: boolean;
  onOpenDetail: (row: T) => void;
  onSort: (columnId: string) => void;
  onTogglePageSelection: (selected: boolean) => void;
  onToggleSelection: (rowId: string) => void;
  pageRowIds: readonly string[];
  rowInteractions: DataTableRowInteractions<T> | undefined;
  rows: readonly T[];
  selectedRowIds: ReadonlySet<string>;
  sort: DataTableSort | null;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">
            <Checkbox
              aria-label="このページのすべての行を選択"
              checked={isPageSelected}
              indeterminate={isPagePartiallySelected}
              onCheckedChange={(checked) =>
                onTogglePageSelection(checked === true)
              }
            />
          </TableHead>
          {columns.map((column) => {
            const isSortable = column.sortValue !== undefined;
            const sortDirection =
              sort?.columnId === column.id ? sort.direction : undefined;

            return (
              <TableHead
                aria-sort={
                  sortDirection === "asc"
                    ? "ascending"
                    : sortDirection === "desc"
                      ? "descending"
                      : isSortable
                        ? "none"
                        : undefined
                }
                className={cn(column.align === "right" && "text-right")}
                key={column.id}
              >
                {isSortable ? (
                  <Button
                    aria-label={`${column.label}で並べ替え`}
                    onClick={() => onSort(column.id)}
                    size="sm"
                    variant="ghost"
                  >
                    {column.label}
                    {sortDirection === "asc" ? (
                      <ArrowUpIcon data-icon="inline-end" />
                    ) : sortDirection === "desc" ? (
                      <ArrowDownIcon data-icon="inline-end" />
                    ) : (
                      <ArrowUpDownIcon data-icon="inline-end" />
                    )}
                  </Button>
                ) : (
                  column.label
                )}
              </TableHead>
            );
          })}
          {detail && <TableHead className="w-20 text-right">詳細</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => {
          const rowId = getRowId(row);
          const rowLabel = getRowLabel(row);

          return (
            <TableRow
              data-state={selectedRowIds.has(rowId) ? "selected" : undefined}
              key={rowId}
              onContextMenu={(event) =>
                rowInteractions?.onContextMenu?.(event, row, { pageRowIds })
              }
              onPointerDown={(event) =>
                rowInteractions?.onPointerDown?.(event, row, { pageRowIds })
              }
              onPointerEnter={(event) =>
                rowInteractions?.onPointerEnter?.(event, row, { pageRowIds })
              }
            >
              <TableCell>
                <Checkbox
                  aria-label={`${rowLabel}を選択`}
                  checked={selectedRowIds.has(rowId)}
                  onCheckedChange={() => onToggleSelection(rowId)}
                />
              </TableCell>
              {columns.map((column) => (
                <TableCell
                  className={cn(column.align === "right" && "text-right")}
                  key={column.id}
                >
                  {column.cell(row)}
                </TableCell>
              ))}
              {detail && (
                <TableCell className="text-right">
                  <Button
                    onClick={() => onOpenDetail(row)}
                    size="sm"
                    variant="ghost"
                  >
                    表示
                  </Button>
                </TableCell>
              )}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

function DataTableCards<T>({
  columns,
  detail,
  getRowId,
  getRowLabel,
  onOpenDetail,
  onToggleSelection,
  rows,
  selectedRowIds,
}: {
  columns: ReadonlyArray<DataTableColumn<T>>;
  detail: DataTableDetail<T> | undefined;
  getRowId: (row: T) => string;
  getRowLabel: (row: T) => string;
  onOpenDetail: (row: T) => void;
  onToggleSelection: (rowId: string) => void;
  rows: readonly T[];
  selectedRowIds: ReadonlySet<string>;
}) {
  return (
    <div className="grid gap-3">
      {rows.map((row) => {
        const rowId = getRowId(row);
        const rowLabel = getRowLabel(row);

        return (
          <Card key={rowId}>
            <CardHeader className="flex-row items-start justify-between gap-3">
              <CardTitle>{rowLabel}</CardTitle>
              <Checkbox
                aria-label={`${rowLabel}を選択`}
                checked={selectedRowIds.has(rowId)}
                onCheckedChange={() => onToggleSelection(rowId)}
              />
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                {columns
                  .filter((column) => !column.hideInCard)
                  .map((column) => (
                    <div className="contents" key={column.id}>
                      <dt className="text-muted-foreground">{column.label}</dt>
                      <dd className="text-right">{column.cell(row)}</dd>
                    </div>
                  ))}
              </dl>
            </CardContent>
            {detail && (
              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() => onOpenDetail(row)}
                  variant="outline"
                >
                  詳細を表示
                </Button>
              </CardFooter>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function DataTableDetailSheet<T>({
  detail,
  onOpenChange,
  onOpenChangeComplete,
  open,
  row,
}: {
  detail: DataTableDetail<T>;
  onOpenChange: (open: boolean) => void;
  onOpenChangeComplete: (open: boolean) => void;
  open: boolean;
  row: T | null;
}) {
  const description =
    row && detail.description
      ? typeof detail.description === "function"
        ? detail.description(row)
        : detail.description
      : null;

  return (
    <Sheet
      onOpenChange={onOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
      open={open}
    >
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{row ? detail.title(row) : "詳細"}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>
        {row && (
          <div className="flex flex-col gap-4 px-4">{detail.content(row)}</div>
        )}
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>閉じる</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function DataTableLoadingState<T>({
  columns,
  hasDetail,
}: {
  columns: ReadonlyArray<DataTableColumn<T>>;
  hasDetail: boolean;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead key="data-table-loading-select">
            <Skeleton className="h-4 w-4" />
          </TableHead>
          {columns.map((column) => (
            <TableHead key={column.id}>
              <Skeleton className="h-4 w-16" />
            </TableHead>
          ))}
          {hasDetail && (
            <TableHead key="data-table-loading-detail">
              <Skeleton className="h-4 w-12" />
            </TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {LOADING_ROW_IDS.map((rowId) => (
          <TableRow key={rowId}>
            <TableCell key={`${rowId}-select`}>
              <Skeleton className="h-4 w-4" />
            </TableCell>
            {columns.map((column) => (
              <TableCell key={`${rowId}-${column.id}`}>
                <Skeleton className="h-4 w-full" />
              </TableCell>
            ))}
            {hasDetail && (
              <TableCell key={`${rowId}-detail`}>
                <Skeleton className="h-4 w-12" />
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function DataTablePagination({
  onPageChange,
  onPageSizeChange,
  page,
  pageCount,
  pageSize,
  pageSizeOptions,
  range,
  total,
}: {
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  page: number;
  pageCount: number;
  pageSize: number;
  pageSizeOptions: readonly number[];
  range: { end: number; start: number };
  total: number;
}) {
  const pageSizeItems = pageSizeOptions.map((value) => ({
    label: `${value}件`,
    value: String(value),
  }));

  return (
    <div className="flex flex-col gap-3 border-t pt-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>
          {range.start}–{range.end}件 / {total}件
        </span>
        <Select
          items={pageSizeItems}
          onValueChange={(value) => onPageSizeChange(Number(value))}
          value={String(pageSize)}
        >
          <SelectTrigger aria-label="1ページあたりの表示件数" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {pageSizeItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      {pageCount > 1 && (
        <Pagination className="md:mx-0 md:w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  onPageChange(Math.max(1, page - 1));
                }}
                text="前へ"
              />
            </PaginationItem>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (pageNumber) => (
                <PaginationItem key={pageNumber}>
                  <PaginationLink
                    href="#"
                    isActive={pageNumber === page}
                    onClick={(event) => {
                      event.preventDefault();
                      onPageChange(pageNumber);
                    }}
                  >
                    {pageNumber}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  onPageChange(Math.min(pageCount, page + 1));
                }}
                text="次へ"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
