"use client";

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
    <Box
      key={fixture.id}
      sx={{
        display: "flex",
        gap: "16px",
        borderBottom: "1px solid",
        borderColor: "grey.800",
        width: "360px",
        justifyContent: "space-between",
      }}
    >
      <Tooltip title={participantsNameMap.get(fixture.homeTeamId)}>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 500,
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
            width: "170px",
          }}
        >
          {participantsNameMap.get(fixture.homeTeamId)}
        </Typography>
      </Tooltip>
      <Typography variant="caption">vs</Typography>
      <Tooltip title={participantsNameMap.get(fixture.awayTeamId)}>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 500,
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
            width: "170px",
            textAlign: "right",
          }}
        >
          {participantsNameMap.get(fixture.awayTeamId)}
        </Typography>
      </Tooltip>
    </Box>
  );
};
