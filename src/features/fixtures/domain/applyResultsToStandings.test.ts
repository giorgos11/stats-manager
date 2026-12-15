import { describe, expect, it } from "vitest";
import { applyResultsToStandings } from "@/features/fixtures/domain/applyResultsToStandings";

describe("applyResultsToStandings", () => {
  const fixturesById = new Map([
    [
      "f1",
      {
        id: "f1",
        homeTeamId: "home",
        awayTeamId: "away",
        homeGoals: null,
        awayGoals: null,
      },
    ],
    [
      "f2",
      {
        id: "f2",
        homeTeamId: "home",
        awayTeamId: "away",
        homeGoals: "1",
        awayGoals: "0",
      },
    ],
  ]);

  it("updates standings and skips already-scored fixtures", () => {
    const result = applyResultsToStandings({
      type: "football",
      fixturesById,
      validResults: [
        ["f1", { homeGoals: "2", awayGoals: "1" }],
        ["f2", { homeGoals: "3", awayGoals: "3" }],
        ["missing", { homeGoals: "1", awayGoals: "1" }],
      ],
      initialStats: new Map(),
    });

    expect(result.appliedResults).toHaveLength(1);
    expect(result.appliedResults[0][0]).toBe("f1");
    expect(result.updatedParticipantIds.has("home")).toBe(true);
    expect(result.updatedParticipantIds.has("away")).toBe(true);

    const homePts = result.runningStats
      .get("home")
      ?.find((stat) => stat.name === "pts")?.value;
    expect(homePts).toBe(3);
  });
});
