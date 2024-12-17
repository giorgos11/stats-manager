import { addResults } from "@/app/actions/fixtures";
import {
  Box,
  FormControl,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { Fixtures, Participant } from "@prisma/client";
import Form from "next/form";
import { SubmitButton } from "../SubmitButton/SubmitButton.component.client";

interface IAddResults {
  upcomingFixtures: Fixtures[];
  participants: Participant[];
  tableId: string;
}

export const AddResults = ({
  upcomingFixtures,
  participants,
  tableId,
}: IAddResults) => {
  const participantsNameMap = participants.reduce(
    (acc, participant) => ({
      ...acc,
      [participant.id]: participant.name,
    }),
    {} as { [key: string]: string },
  );

  if (!upcomingFixtures.length) {
    return <>TODO no upcoming fixtures. Go there to add new</>;
  }

  return (
    <Form action={addResults}>
      <input type="hidden" name="tableId" value={tableId} />
      <FormControl sx={{ display: "flex", gap: "16px" }}>
        {upcomingFixtures.map((fixture) => (
          <Box
            key={fixture.id}
            sx={{ display: "flex", width: "340px", gap: "16px" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between ",
                flex: 0.5,
              }}
            >
              <Tooltip title={participantsNameMap[fixture.homeTeamId]}>
                <Typography
                  sx={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    maxWidth: "110px",
                  }}
                >
                  {participantsNameMap[fixture.homeTeamId]}
                </Typography>
              </Tooltip>
              <TextField
                label=""
                name={`homeGoals_${fixture.id}`}
                sx={{
                  width: "56px",
                  height: "56px",
                }}
                defaultValue=""
              ></TextField>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between ",
                flex: 0.5,
              }}
            >
              <TextField
                label=""
                name={`awayGoals_${fixture.id}`}
                sx={{
                  width: "56px",
                  height: "56px",
                }}
                defaultValue=""
              ></TextField>
              <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
                <Typography>
                  {participantsNameMap[fixture.awayTeamId]}
                </Typography>
              </Tooltip>
            </Box>
          </Box>
        ))}
        <SubmitButton />
      </FormControl>
    </Form>
  );
};
