import {
  fixtureRow,
  fixtureRowAwayTeamName,
  fixtureRowInput,
  fixtureRowInputBase,
  fixtureRowTeamBox,
  fixtureRowTeamName,
} from "@/features/fixtures/components/FixtureRow/FixtureRow.styles";
import { Box, TextField, Tooltip, Typography } from "@mui/material";
import { Fixtures, Participant } from "@prisma/client";

interface IFixtureRow {
  fixture: Fixtures;
  participants: Participant[];
}

export const FixtureRow = ({ fixture, participants }: IFixtureRow) => {
  const participantsNameMap = Object.fromEntries(
    participants.map((p) => [p.id, p.name]),
  );

  return (
    <Box sx={fixtureRow}>
      <Box sx={fixtureRowTeamBox}>
        <Tooltip title={participantsNameMap[fixture.homeTeamId]}>
          <Typography sx={fixtureRowTeamName}>
            {participantsNameMap[fixture.homeTeamId]}
          </Typography>
        </Tooltip>
        <TextField
          label=""
          name={`homeGoals_${fixture.id}`}
          slotProps={{
            input: {
              sx: fixtureRowInputBase,
            },
            htmlInput: {
              style: fixtureRowInput,
            },
          }}
          defaultValue={fixture.homeGoals}
          disabled={!!fixture.homeGoals}
        ></TextField>
      </Box>

      <Box sx={fixtureRowTeamBox}>
        <TextField
          label=""
          name={`awayGoals_${fixture.id}`}
          slotProps={{
            input: {
              sx: fixtureRowInputBase,
            },
            htmlInput: {
              style: fixtureRowInput,
            },
          }}
          defaultValue={fixture.awayGoals}
          disabled={!!fixture.awayGoals}
        ></TextField>
        <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
          <Typography sx={fixtureRowAwayTeamName}>
            {participantsNameMap[fixture.awayTeamId]}
          </Typography>
        </Tooltip>
      </Box>
    </Box>
  );
};
