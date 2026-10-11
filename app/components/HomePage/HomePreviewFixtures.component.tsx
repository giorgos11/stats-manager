import {
  fixtureCard,
  fixtureMetaRow,
  fixtureScore,
  fixtureTeamName,
  fixtureTeamsRow,
  panelHeader,
} from "@/app/components/HomePage/HomePage.styles";
import { IHomePreview } from "@/types/dictionary";
import SportsScoreIcon from "@mui/icons-material/SportsScore";
import { Box, Chip, Typography } from "@mui/material";

interface IHomePreviewFixtures {
  preview: IHomePreview;
}

export const HomePreviewFixtures = ({ preview }: IHomePreviewFixtures) => {
  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        borderRadius: 2,
        border: 1,
        borderColor: "divider",
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: 0,
      }}
    >
      <Box sx={panelHeader}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
          <SportsScoreIcon color="primary" fontSize="small" />
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {preview.fixtures}
          </Typography>
        </Box>
        <Chip
          size="small"
          label={preview.liveScoring}
          color="success"
          variant="outlined"
          sx={{ fontSize: "0.65rem", height: 22, flexShrink: 0 }}
        />
      </Box>

      <Box sx={{ ...fixtureCard, bgcolor: "action.hover", borderStyle: "solid" }}>
        <Box sx={fixtureMetaRow}>
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ fontFamily: "monospace", minWidth: 0 }}
          >
            Thursday · Pitch 1
          </Typography>
          <Typography
            variant="caption"
            color="success.main"
            sx={{ fontWeight: 700, textTransform: "uppercase", flexShrink: 0 }}
          >
            {preview.final}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Box sx={fixtureTeamsRow}>
            <Typography variant="caption" sx={fixtureTeamName}>
              North Star Athletic
            </Typography>
            <Box sx={fixtureScore}>3</Box>
          </Box>
          <Box sx={fixtureTeamsRow}>
            <Typography variant="caption" sx={fixtureTeamName}>
              Stadia Titans
            </Typography>
            <Box sx={fixtureScore}>1</Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ ...fixtureCard, borderStyle: "dashed" }}>
        <Box sx={fixtureMetaRow}>
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ fontFamily: "monospace", minWidth: 0 }}
          >
            Tonight · 20:30 · Pitch 2
          </Typography>
          <Typography
            variant="caption"
            color="primary.main"
            sx={{ fontWeight: 700, textTransform: "uppercase", flexShrink: 0 }}
          >
            {preview.readyForResults}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
            gap: { xs: 0.75, sm: 1.5 },
          }}
        >
          <Typography variant="caption" sx={{ ...fixtureTeamName, width: "auto", flex: 1 }}>
            Vanguard United
          </Typography>
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{
              fontFamily: "monospace",
              textAlign: "center",
              flexShrink: 0,
              alignSelf: { xs: "flex-start", sm: "center" },
            }}
          >
            vs
          </Typography>
          <Typography
            variant="caption"
            sx={{
              ...fixtureTeamName,
              width: "auto",
              flex: 1,
              textAlign: { xs: "left", sm: "right" },
            }}
          >
            Kingsmen Elite
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
