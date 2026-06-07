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
        <Box key={fixture.id} sx={{ display: "flex", gap: "16px" }}>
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
                  width: { xs: "110px", md: "160px" },
                }}
              >
                {participantsNameMap[fixture.homeTeamId]}
              </Typography>
            </Tooltip>
            <Typography
              sx={{
                border: "1px solid",
                borderColor: "grey.800",
                bgcolor: "grey.900",
                padding: "4px 12px",
              }}
            >
              {fixture.homeGoals}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between ",
              flex: 0.5,
            }}
          >
            <Typography
              sx={{
                border: "1px solid",
                borderColor: "grey.800",
                bgcolor: "grey.900",
                padding: "4px 12px",
              }}
            >
              {fixture.awayGoals}
            </Typography>
            <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
              <Typography
                sx={{
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  width: { xs: "110px", md: "160px" },
                  textAlign: "right",
                }}
              >
                {participantsNameMap[fixture.awayTeamId]}
              </Typography>
            </Tooltip>
          </Box>
        </Box>
      ))}
    </>
  );
};
