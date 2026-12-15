import { isValidScore } from "@/features/fixtures/domain/isValidScore";

export type TFixtureGoals = {
  homeGoals: string;
  awayGoals: string;
};

/** Fold homeGoals_* / awayGoals_* entries into a map by fixture id. */
export const parseResultsFormEntries = (
  entries: Iterable<readonly [string, string]>,
): Record<string, TFixtureGoals> => {
  const resultsByFixtureId: Record<string, TFixtureGoals> = {};

  for (const [key, value] of entries) {
    if (key.startsWith("homeGoals_")) {
      const fixtureId = key.replace("homeGoals_", "");
      const current = resultsByFixtureId[fixtureId] ?? {
        homeGoals: "",
        awayGoals: "",
      };
      resultsByFixtureId[fixtureId] = {
        ...current,
        homeGoals: value,
      };
    }
    if (key.startsWith("awayGoals_")) {
      const fixtureId = key.replace("awayGoals_", "");
      const current = resultsByFixtureId[fixtureId] ?? {
        homeGoals: "",
        awayGoals: "",
      };
      resultsByFixtureId[fixtureId] = {
        ...current,
        awayGoals: value,
      };
    }
  }

  return resultsByFixtureId;
};

export const filterValidResultEntries = (
  resultsByFixtureId: Record<string, TFixtureGoals>,
): Array<[string, TFixtureGoals]> =>
  Object.entries(resultsByFixtureId).filter(
    ([, { homeGoals, awayGoals }]) =>
      isValidScore(homeGoals) && isValidScore(awayGoals),
  );
