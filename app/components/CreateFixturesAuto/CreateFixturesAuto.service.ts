import { TFixture } from "@/types/fixtues";
import { Participant } from "@prisma/client";

interface IGenerateRoundRobinFixtures {
  participants: Participant[];
  tableId: string;
}

export const generateRoundRobinFixtures = ({
  participants,
  tableId,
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

  return fixtures;
};
