import { TFixture } from "@/types/fixtues";

export type TRoundRobinRounds = 1 | 2;

type TParticipantRef = {
  id: string;
};

interface IGenerateRoundRobinFixtures {
  participants: TParticipantRef[];
  tableId: string;
  rounds: TRoundRobinRounds;
}

export const generateRoundRobinFixtures = ({
  participants,
  tableId,
  rounds,
}: IGenerateRoundRobinFixtures): TFixture[] => {
  const now = new Date();
  const fixtures: TFixture[] = [];

  for (let i = 0; i < participants.length; i++) {
    for (let j = i + 1; j < participants.length; j++) {
      const home = participants[i];
      const away = participants[j];

      fixtures.push({
        id: `preview-${home.id}-${away.id}`,
        homeTeamId: home.id,
        awayTeamId: away.id,
        homeGoals: null,
        awayGoals: null,
        date: now,
        tableId,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  if (rounds === 1) {
    return fixtures;
  }

  const returnLegFixtures = fixtures.map((fixture) => ({
    ...fixture,
    id: `preview-${fixture.awayTeamId}-${fixture.homeTeamId}`,
    homeTeamId: fixture.awayTeamId,
    awayTeamId: fixture.homeTeamId,
  }));

  return [...fixtures, ...returnLegFixtures];
};
