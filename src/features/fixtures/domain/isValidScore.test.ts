import { describe, expect, it } from "vitest";
import { isValidScore } from "@/features/fixtures/domain/isValidScore";

describe("isValidScore", () => {
  it("accepts zero and positive integers", () => {
    expect(isValidScore("0")).toBe(true);
    expect(isValidScore("1")).toBe(true);
    expect(isValidScore("12")).toBe(true);
  });

  it("rejects empty, negative, decimal, and non-numeric values", () => {
    expect(isValidScore("")).toBe(false);
    expect(isValidScore("-1")).toBe(false);
    expect(isValidScore("1.5")).toBe(false);
    expect(isValidScore("abc")).toBe(false);
    expect(isValidScore("1e2")).toBe(false);
    expect(isValidScore(" 1")).toBe(false);
  });
});
