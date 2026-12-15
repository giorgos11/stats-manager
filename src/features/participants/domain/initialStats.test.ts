import { describe, expect, it } from "vitest";
import { buildInitialStatsForType } from "@/features/participants/domain/initialStats";

describe("buildInitialStatsForType", () => {
  it("zeros existing custom column names", () => {
    expect(
      buildInitialStatsForType({
        tableType: "custom",
        existingCustomStats: [
          { name: "kills", value: 9 },
          { name: "assists", value: 2 },
        ],
      }),
    ).toEqual([
      { name: "kills", value: 0 },
      { name: "assists", value: 0 },
    ]);
  });

  it("returns football preset columns", () => {
    const stats = buildInitialStatsForType({
      tableType: "football",
      existingCustomStats: [],
    });
    expect(stats.find((stat) => stat.name === "pts")).toEqual({
      name: "pts",
      value: 0,
    });
  });
});
