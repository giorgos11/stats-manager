import {
  awayTeamName,
  fixtureRow,
  score,
  teamBox,
  teamName,
} from "@/app/components/ViewResults/ViewResults.styles";
import { Box, Tooltip, Typography } from "@mui/material";
import { Fixtures, Participant } from "@prisma/client";

interface IViewResults {
  participants: Participant[];
  fixtures: Fixtures[];
}

export const ViewResults = ({ participants, fixtures }: IViewResults) => {
  const participantsNameMap = participants.reduce(
    (acc, participant) => ({
      ...acc,
      [participant.id]: participant.name,
    }),
    {} as { [key: string]: string },
  );

  return (
    <>
      {fixtures.map((fixture) => (
        <Box key={fixture.id} sx={fixtureRow}>
          <Box sx={teamBox}>
            <Tooltip title={participantsNameMap[fixture.homeTeamId]}>
              <Typography sx={teamName}>
                {participantsNameMap[fixture.homeTeamId]}
              </Typography>
            </Tooltip>
            <Typography sx={score}>{fixture.homeGoals}</Typography>
          </Box>

          <Box sx={teamBox}>
            <Typography sx={score}>{fixture.awayGoals}</Typography>
            <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
              <Typography sx={awayTeamName}>
                {participantsNameMap[fixture.awayTeamId]}
              </Typography>
            </Tooltip>
          </Box>
        </Box>
      ))}
    </>
  );
};
