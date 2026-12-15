import { title } from "@/features/fixtures/components/UpcomingFixtures/UpcomingFixtures.styles";
import { UpcomingFixture } from "@/features/fixtures/components/UpcomingFixture/UpcomingFixture.component";
import { IRootDictionary } from "@/types/dictionary";
import { getFixturesByTableId } from "@/lib/fixtures";
import { Typography } from "@mui/material";
import { Participant } from "@prisma/client";

interface IUpcomingFixtures {
  participants: Participant[];
  tableId: string;
  dict: IRootDictionary;
}

export const UpcomingFixtures = async ({
  participants,
  tableId,
  dict,
}: IUpcomingFixtures) => {
  const fixtures = await getFixturesByTableId({ tableId });

  const upcomingFixtures = fixtures.filter(
    (fixture) => fixture.homeGoals === null,
  );

  if (!upcomingFixtures.length) {
    return null;
  }

  return (
    <>
      <Typography variant="body1" sx={title}>
        {dict.fixtures.label}
      </Typography>
      {upcomingFixtures.map((fixture) => (
        <UpcomingFixture
          key={fixture.id}
          fixture={fixture}
          participants={participants}
        />
      ))}
    </>
  );
};
