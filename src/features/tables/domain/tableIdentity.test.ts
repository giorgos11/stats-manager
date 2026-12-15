import { describe, expect, it } from "vitest";
import {
  isDuplicateTableIdentity,
  ownsGroupedTable,
} from "@/features/tables/domain/tableIdentity";

describe("isDuplicateTableIdentity", () => {
  const existing = [{ type: "football", name: "League A", season: "2024" }];

  it("detects case-insensitive duplicates", () => {
    expect(
      isDuplicateTableIdentity(existing, {
        type: "Football",
        name: "league a",
        season: "2024",
      }),
    ).toBe(true);
  });

  it("allows a different season or name", () => {
    expect(
      isDuplicateTableIdentity(existing, {
        type: "football",
        name: "League A",
        season: "2025",
      }),
    ).toBe(false);
  });
});

describe("ownsGroupedTable", () => {
  it("allows empty groupedWith", () => {
    expect(ownsGroupedTable(["a"], "")).toBe(true);
  });

  it("requires the parent id to be owned", () => {
    expect(ownsGroupedTable(["a", "b"], "b")).toBe(true);
    expect(ownsGroupedTable(["a"], "missing")).toBe(false);
  });
});
