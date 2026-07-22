import { describe, expect, test } from "bun:test";
import {
  filterDataTableRows,
  paginateDataTableRows,
  setDataTablePageSelection,
  sortDataTableRows,
  toggleDataTableRowSelection,
} from "./data-table";

interface WorkItem {
  id: string;
  title: string;
  priority: number | null;
  status: "active" | "planned";
}

const workItems: WorkItem[] = [
  { id: "alpha", title: "Release notes", priority: 2, status: "active" },
  { id: "beta", title: "Design review", priority: 1, status: "planned" },
  { id: "gamma", title: "Release checklist", priority: null, status: "active" },
  { id: "delta", title: "Accessibility audit", priority: 3, status: "active" },
  { id: "epsilon", title: "Roadmap update", priority: 4, status: "planned" },
];

describe("filterDataTableRows", () => {
  test("applies the normalized query and every active filter", () => {
    const rows = filterDataTableRows(workItems, {
      filters: [(row) => row.status === "active"],
      matchesQuery: (row, query) => row.title.toLowerCase().includes(query),
      query: " RELEASE ",
    });

    expect(rows.map((row) => row.id)).toEqual(["alpha", "gamma"]);
  });
});

describe("sortDataTableRows", () => {
  test("sorts a copied row set and keeps empty values at the end", () => {
    const ascendingRows = sortDataTableRows(
      workItems,
      { columnId: "priority", direction: "asc" },
      { priority: (row) => row.priority },
    );
    const descendingRows = sortDataTableRows(
      workItems,
      { columnId: "priority", direction: "desc" },
      { priority: (row) => row.priority },
    );

    expect(ascendingRows.map((row) => row.id)).toEqual([
      "beta",
      "alpha",
      "delta",
      "epsilon",
      "gamma",
    ]);
    expect(descendingRows.map((row) => row.id)).toEqual([
      "epsilon",
      "delta",
      "alpha",
      "beta",
      "gamma",
    ]);
    expect(workItems.map((row) => row.id)).toEqual([
      "alpha",
      "beta",
      "gamma",
      "delta",
      "epsilon",
    ]);
  });
});

describe("paginateDataTableRows", () => {
  test("clamps an out-of-range page and reports the visible range", () => {
    const page = paginateDataTableRows(workItems, { page: 99, pageSize: 2 });

    expect(page.items.map((row) => row.id)).toEqual(["epsilon"]);
    expect(page.page).toBe(3);
    expect(page.pageCount).toBe(3);
    expect(page.range).toEqual({ end: 5, start: 5 });
  });
});

describe("data table selection", () => {
  test("toggles a row and replaces selection for the current page", () => {
    const selected = toggleDataTableRowSelection(new Set(["alpha"]), "beta");
    const pageSelection = setDataTablePageSelection(
      selected,
      ["beta", "gamma"],
      true,
    );

    expect([...pageSelection].sort()).toEqual(["alpha", "beta", "gamma"]);
    expect(
      [...toggleDataTableRowSelection(pageSelection, "beta")].sort(),
    ).toEqual(["alpha", "gamma"]);
  });
});
