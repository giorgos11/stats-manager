import { getUpdatedStats } from "@/features/standings/domain/getUpdatedStats";
import { TFixtureGoals } from "@/features/fixtures/domain/parseResultsForm";
import { TStat } from "@/types/stats";
import { TTableType } from "@/types/tableType";

type TFixtureRef = {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeGoals: string | null;
  awayGoals: string | null;
};

export type TApplyResultsResult = {
  runningStats: Map<string, TStat[]>;
  updatedParticipantIds: Set<string>;
  appliedResults: Array<[string, TFixtureGoals]>;
};

/**
 * Apply valid score pairs onto a running stats map, skipping fixtures that
 * already have both scores set.
 */
export const applyResultsToStandings = ({
  type,
  fixturesById,
  validResults,
  initialStats,
}: {
  type: TTableType;
  fixturesById: Map<string, TFixtureRef>;
  validResults: Array<[string, TFixtureGoals]>;
  initialStats: Map<string, TStat[]>;
}): TApplyResultsResult => {
  const runningStats = new Map(initialStats);
  const updatedParticipantIds = new Set<string>();
  const appliedResults: Array<[string, TFixtureGoals]> = [];

  for (const [fixtureId, goals] of validResults) {
    const fixture = fixturesById.get(fixtureId);
    if (!fixture) continue;

    if (fixture.homeGoals != null && fixture.awayGoals != null) {
      continue;
    }

    const updatedStats = getUpdatedStats({
      type,
      homeParticipantStats: runningStats.get(fixture.homeTeamId),
      awayParticipantStats: runningStats.get(fixture.awayTeamId),
      homeGoals: goals.homeGoals,
      awayGoals: goals.awayGoals,
    });

    runningStats.set(fixture.homeTeamId, updatedStats.home);
    runningStats.set(fixture.awayTeamId, updatedStats.away);
    updatedParticipantIds.add(fixture.homeTeamId);
    updatedParticipantIds.add(fixture.awayTeamId);
    appliedResults.push([fixtureId, goals]);
  }

  return { runningStats, updatedParticipantIds, appliedResults };
};
