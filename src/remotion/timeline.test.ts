import { describe, expect, test } from "bun:test";
import { progressAtFrame } from "./timeline";

describe("progressAtFrame", () => {
  test("returns normalized progress for a local frame", () => {
    expect(progressAtFrame(15, 60)).toBe(15 / 59);
  });

  test("clamps frames before and after the scene", () => {
    expect(progressAtFrame(-10, 60)).toBe(0);
    expect(progressAtFrame(100, 60)).toBe(1);
  });

  test("handles a one-frame scene", () => {
    expect(progressAtFrame(0, 1)).toBe(0);
    expect(progressAtFrame(1, 1)).toBe(1);
  });
});
