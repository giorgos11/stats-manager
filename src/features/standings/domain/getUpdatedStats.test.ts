import { describe, expect, it } from "vitest";
import { getUpdatedStats } from "@/features/standings/domain/getUpdatedStats";
import { TStat } from "@/types/stats";

const toMap = (stats: TStat[]) =>
  Object.fromEntries(stats.map((stat) => [stat.name, stat.value]));

describe("getUpdatedStats", () => {
  it("awards a football home win with 3 points", () => {
    const result = getUpdatedStats({
      type: "football",
      homeParticipantStats: undefined,
      awayParticipantStats: undefined,
      homeGoals: "2",
      awayGoals: "1",
    });

    expect(toMap(result.home)).toMatchObject({
      gp: 1,
      w: 1,
      d: 0,
      l: 0,
      pts: 3,
      gf: 2,
      ga: 1,
      gd: 1,
    });
    expect(toMap(result.away)).toMatchObject({
      gp: 1,
      w: 0,
      d: 0,
      l: 1,
      pts: 0,
      gf: 1,
      ga: 2,
      gd: -1,
    });
  });

  it("awards one point each on a football draw", () => {
    const result = getUpdatedStats({
      type: "football",
      homeParticipantStats: undefined,
      awayParticipantStats: undefined,
      homeGoals: "1",
      awayGoals: "1",
    });

    expect(toMap(result.home)).toMatchObject({
      w: 0,
      d: 1,
      l: 0,
      pts: 1,
      gd: 0,
    });
    expect(toMap(result.away)).toMatchObject({
      w: 0,
      d: 1,
      l: 0,
      pts: 1,
      gd: 0,
    });
  });

  it("accumulates onto existing participant stats", () => {
    const existingHome: TStat[] = [
      { name: "gp", value: 2 },
      { name: "w", value: 1 },
      { name: "d", value: 0 },
      { name: "l", value: 1 },
      { name: "gf", value: 3 },
      { name: "ga", value: 2 },
      { name: "gd", value: 1 },
      { name: "pts", value: 3 },
    ];

    const result = getUpdatedStats({
      type: "football",
      homeParticipantStats: existingHome,
      awayParticipantStats: undefined,
      homeGoals: "0",
      awayGoals: "2",
    });

    expect(toMap(result.home)).toMatchObject({
      gp: 3,
      w: 1,
      d: 0,
      l: 2,
      pts: 3,
      gf: 3,
      ga: 4,
      gd: -1,
    });
  });

  it("updates basketball columns without draw or points", () => {
    const result = getUpdatedStats({
      type: "basketball",
      homeParticipantStats: undefined,
      awayParticipantStats: undefined,
      homeGoals: "80",
      awayGoals: "75",
    });

    expect(toMap(result.home)).toEqual({
      gp: 1,
      w: 1,
      l: 0,
      gf: 80,
      ga: 75,
      gd: 5,
    });
    expect(result.home.find((stat) => stat.name === "pts")).toBeUndefined();
    expect(result.home.find((stat) => stat.name === "d")).toBeUndefined();
  });
});
