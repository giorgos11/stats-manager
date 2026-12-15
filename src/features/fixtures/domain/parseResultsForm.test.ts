import { describe, expect, it } from "vitest";
import {
  filterValidResultEntries,
  parseResultsFormEntries,
} from "@/features/fixtures/domain/parseResultsForm";

describe("parseResultsFormEntries", () => {
  it("merges home and away goals by fixture id", () => {
    expect(
      parseResultsFormEntries([
        ["tableId", "t1"],
        ["homeGoals_f1", "2"],
        ["awayGoals_f1", "1"],
        ["homeGoals_f2", "0"],
      ]),
    ).toEqual({
      f1: { homeGoals: "2", awayGoals: "1" },
      f2: { homeGoals: "0", awayGoals: "" },
    });
  });
});

describe("filterValidResultEntries", () => {
  it("keeps only pairs with valid non-negative integer scores", () => {
    expect(
      filterValidResultEntries({
        f1: { homeGoals: "2", awayGoals: "1" },
        f2: { homeGoals: "0", awayGoals: "" },
        f3: { homeGoals: "-1", awayGoals: "1" },
      }),
    ).toEqual([["f1", { homeGoals: "2", awayGoals: "1" }]]);
  });
});
