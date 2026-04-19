import { IRootDictionary } from "@/types/dictionary";
import { getFixturesByTableId } from "@/utils/fixtures";
import { Box, Tooltip, Typography } from "@mui/material";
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

  const participantsNameMap = new Map(
    participants.map((participant) => [participant.id, participant.name]),
  );

  return (
    <>
      <Typography
        fontWeight={500}
        variant="body1"
        textAlign="center"
        sx={{ padding: "24px 0 8px" }}
      >
        {dict.fixtures.label}
      </Typography>
      {upcomingFixtures.map((fixture) => (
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
              fontWeight={500}
              sx={{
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
              fontWeight={500}
              sx={{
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
      ))}
    </>
  );
};
