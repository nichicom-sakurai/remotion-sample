import { describe, expect, test } from "bun:test";
import {
  clearFilterToolbarValues,
  getActiveFilterToolbarCount,
} from "./filter-toolbar";

describe("filter toolbar state", () => {
  test("counts only filters with a selected value", () => {
    expect(
      getActiveFilterToolbarCount({
        area: null,
        status: "in-progress",
        type: "",
      }),
    ).toBe(1);
  });

  test("clears only the filter values owned by the toolbar", () => {
    expect(
      clearFilterToolbarValues(
        {
          area: "design",
          page: "2",
          status: "in-progress",
        },
        ["area", "status"],
      ),
    ).toEqual({
      area: null,
      page: "2",
      status: null,
    });
  });
});
