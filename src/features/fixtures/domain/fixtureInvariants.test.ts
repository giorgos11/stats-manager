import { describe, expect, it } from "vitest";
import {
  canAutoGenerateFixtures,
  isValidFixturePairing,
  isValidRoundRobinRounds,
} from "@/features/fixtures/domain/fixtureInvariants";

describe("isValidFixturePairing", () => {
  it("requires two distinct team ids", () => {
    expect(isValidFixturePairing({ homeTeamId: "a", awayTeamId: "b" })).toBe(
      true,
    );
    expect(isValidFixturePairing({ homeTeamId: "a", awayTeamId: "a" })).toBe(
      false,
    );
    expect(isValidFixturePairing({ homeTeamId: "", awayTeamId: "b" })).toBe(
      false,
    );
  });
});

describe("isValidRoundRobinRounds", () => {
  it("allows only 1 or 2", () => {
    expect(isValidRoundRobinRounds(1)).toBe(true);
    expect(isValidRoundRobinRounds(2)).toBe(true);
    expect(isValidRoundRobinRounds(3)).toBe(false);
  });
});

describe("canAutoGenerateFixtures", () => {
  it("rejects bad rounds, existing fixtures, or fewer than two teams", () => {
    expect(
      canAutoGenerateFixtures({
        rounds: 3,
        existingFixturesCount: 0,
        participantCount: 4,
      }),
    ).toEqual({ ok: false, reason: "rounds" });
    expect(
      canAutoGenerateFixtures({
        rounds: 1,
        existingFixturesCount: 1,
        participantCount: 4,
      }),
    ).toEqual({ ok: false, reason: "exists" });
    expect(
      canAutoGenerateFixtures({
        rounds: 1,
        existingFixturesCount: 0,
        participantCount: 1,
      }),
    ).toEqual({ ok: false, reason: "participants" });
  });

  it("allows a valid first-time generation", () => {
    expect(
      canAutoGenerateFixtures({
        rounds: 2,
        existingFixturesCount: 0,
        participantCount: 4,
      }),
    ).toEqual({ ok: true });
  });
});
