"use client";

import {
  awayTeam,
  fixtureRow,
  homeTeam,
} from "@/features/fixtures/components/UpcomingFixture/UpcomingFixture.styles";
import { TFixture } from "@/types/fixtues";
import { Box, Tooltip, Typography } from "@mui/material";
import { Participant } from "@prisma/client";

interface IUpcomingFixture {
  fixture: TFixture;
  participants: Participant[];
}

export const UpcomingFixture = ({
  fixture,
  participants,
}: IUpcomingFixture) => {
  const participantsNameMap = new Map(
    participants.map((participant) => [participant.id, participant.name]),
  );

  return (
    <Box key={fixture.id} sx={fixtureRow}>
      <Tooltip title={participantsNameMap.get(fixture.homeTeamId)}>
        <Typography variant="body2" sx={homeTeam}>
          {participantsNameMap.get(fixture.homeTeamId)}
        </Typography>
      </Tooltip>
      <Typography variant="caption">vs</Typography>
      <Tooltip title={participantsNameMap.get(fixture.awayTeamId)}>
        <Typography variant="body2" sx={awayTeam}>
          {participantsNameMap.get(fixture.awayTeamId)}
        </Typography>
      </Tooltip>
    </Box>
  );
};
