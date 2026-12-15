import { describe, expect, it } from "vitest";
import { generateRoundRobinFixtures } from "@/features/fixtures/domain/generateRoundRobinFixtures";

const participants = [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }];

describe("generateRoundRobinFixtures", () => {
  it("creates one fixture per unique pair for a single round", () => {
    const fixtures = generateRoundRobinFixtures({
      participants,
      tableId: "table-1",
      rounds: 1,
    });

    // C(4, 2) = 6
    expect(fixtures).toHaveLength(6);
    expect(fixtures.every((fixture) => fixture.tableId === "table-1")).toBe(
      true,
    );
    expect(
      fixtures.every(
        (fixture) => fixture.homeGoals === null && fixture.awayGoals === null,
      ),
    ).toBe(true);
  });

  it("doubles fixtures and swaps home/away for two rounds", () => {
    const single = generateRoundRobinFixtures({
      participants,
      tableId: "table-1",
      rounds: 1,
    });
    const double = generateRoundRobinFixtures({
      participants,
      tableId: "table-1",
      rounds: 2,
    });

    expect(double).toHaveLength(single.length * 2);

    const returnLegs = double.slice(single.length);
    for (let i = 0; i < single.length; i++) {
      expect(returnLegs[i].homeTeamId).toBe(single[i].awayTeamId);
      expect(returnLegs[i].awayTeamId).toBe(single[i].homeTeamId);
    }
  });

  it("returns no fixtures when there are fewer than two participants", () => {
    expect(
      generateRoundRobinFixtures({
        participants: [{ id: "solo" }],
        tableId: "table-1",
        rounds: 1,
      }),
    ).toHaveLength(0);
  });
});
