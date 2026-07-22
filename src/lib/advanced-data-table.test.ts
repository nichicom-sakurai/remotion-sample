import { describe, expect, test } from "bun:test";
import {
  extendDataTableSelectionRange,
  getSelectedDataTableRows,
  pruneDataTableSelection,
  resolveDataTableContextSelection,
  selectDataTableRow,
} from "./advanced-data-table";

const visibleRowIds = ["alpha", "beta", "gamma", "delta"];

describe("advanced data table selection", () => {
  test("extends a selection from its anchor across the current row order", () => {
    const initial = selectDataTableRow("beta");
    const selection = extendDataTableSelectionRange(
      visibleRowIds,
      initial,
      "delta",
    );

    expect(selection.anchorId).toBe("beta");
    expect([...selection.selectedRowIds]).toEqual(["beta", "gamma", "delta"]);
  });

  test("keeps a multi-row selection for a context action and replaces other rows", () => {
    const selected = {
      anchorId: "beta",
      selectedRowIds: new Set(["beta", "gamma"]),
    };

    expect(resolveDataTableContextSelection(selected, "gamma")).toEqual(
      selected,
    );
    expect(resolveDataTableContextSelection(selected, "delta")).toEqual({
      anchorId: "delta",
      selectedRowIds: new Set(["delta"]),
    });
  });

  test("prunes selection to the rows that remain visible", () => {
    const selection = pruneDataTableSelection(
      {
        anchorId: "beta",
        selectedRowIds: new Set(["alpha", "beta", "delta"]),
      },
      ["alpha", "delta"],
    );

    expect(selection).toEqual({
      anchorId: null,
      selectedRowIds: new Set(["alpha", "delta"]),
    });
  });

  test("returns selected rows in source order", () => {
    const rows = [
      { id: "gamma", title: "Gamma" },
      { id: "alpha", title: "Alpha" },
      { id: "delta", title: "Delta" },
    ];

    expect(
      getSelectedDataTableRows(
        rows,
        (row) => row.id,
        new Set(["alpha", "delta"]),
      ),
    ).toEqual([
      { id: "alpha", title: "Alpha" },
      { id: "delta", title: "Delta" },
    ]);
  });
});
