import { pulseDot } from "@/features/marketing/components/HomePage/home.shared.styles";
import {
  metricCard,
  metricLabel,
  metricValue,
  metricsGrid,
  previewBody,
  previewChrome,
  previewDot,
  previewDots,
  previewShell,
  previewSplit,
} from "@/features/marketing/components/HomePage/HomePreview/HomePreview.styles";
import { HomePreviewFixtures } from "@/features/marketing/components/HomePage/HomePreviewFixtures/HomePreviewFixtures.component";
import { HomePreviewStandings } from "@/features/marketing/components/HomePage/HomePreviewStandings/HomePreviewStandings.component";
import { IHome, IRootDictionary } from "@/types/dictionary";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import { Box, Chip, Typography } from "@mui/material";

const chipBase = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  height: 24,
  pl: 0.75,
  pr: 1.25,
  borderRadius: "16px",
  fontSize: "10px",
  fontWeight: 500,
  lineHeight: 1,
};

const seasonChip = {
  ...chipBase,
  bgcolor: "grey.800",
};

const editChip = {
  ...chipBase,
  bgcolor: "primary.main",
  color: "primary.contrastText",
};

const EditIcon = () => (
  <Box
    component="svg"
    viewBox="0 0 24 24"
    aria-hidden
    sx={{ width: 14, height: 14, fill: "currentColor", flexShrink: 0 }}
  >
    <path d="M14.06 9.02l.92.92L5.92 19H5v-.92l9.06-9.06M17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75z" />
  </Box>
);

interface IHomePreviewSection {
  home: IHome;
  dict: IRootDictionary;
}

export const HomePreview = ({ home, dict }: IHomePreviewSection) => {
  const { preview } = home;

  return (
    <Box id="product-preview" sx={previewShell}>
      <Box sx={previewChrome}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1.5,
          }}
        >
          <Box sx={previewDots}>
            <Box sx={previewDot("error.main")} />
            <Box sx={previewDot("warning.main")} />
            <Box sx={previewDot("success.main")} />
          </Box>
          <Chip
            size="small"
            label={preview.sampleLeague}
            color="primary"
            variant="outlined"
            sx={{ fontSize: "10px", height: 22 }}
          />
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {preview.leagueName}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", sm: "inline" } }}
          >
            · {preview.sport}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexWrap: "wrap",
          }}
        >
          <Box sx={seasonChip}>
            <Box sx={{ ...pulseDot, width: 6, height: 6 }} />
            {`${preview.activeSeason} 2`}
          </Box>
          <Box sx={editChip}>
            <EditIcon />
            {preview.editConfig}
          </Box>
        </Box>
      </Box>

      <Box sx={previewBody}>
        <Box sx={metricsGrid}>
          <Box sx={metricCard}>
            <Typography sx={metricLabel}>{preview.teams}</Typography>
            <Typography sx={metricValue}>{preview.teamsValue}</Typography>
            <Typography
              variant="caption"
              color="success.main"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                mt: 0.5,
                fontWeight: 500,
              }}
            >
              <CheckCircleOutlinedIcon sx={{ fontSize: 14 }} />
              {preview.rosterVerified}
            </Typography>
          </Box>
          <Box sx={metricCard}>
            <Typography sx={metricLabel}>{preview.matches}</Typography>
            <Typography sx={metricValue}>{preview.matchesValue}</Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 0.5, display: "block" }}
            >
              {preview.matchesStage}
            </Typography>
          </Box>
          <Box sx={metricCard}>
            <Typography sx={metricLabel}>{preview.cleanSheets}</Typography>
            <Typography sx={{ ...metricValue, color: "primary.main" }}>
              {preview.cleanSheetsValue}
            </Typography>
            <Typography
              variant="caption"
              color="primary.light"
              sx={{ mt: 0.5, display: "block", fontWeight: 500 }}
            >
              {preview.cleanSheetsLeader}
            </Typography>
          </Box>
          <Box sx={metricCard}>
            <Typography sx={metricLabel}>{preview.mvpStars}</Typography>
            <Typography sx={{ ...metricValue, color: "warning.main" }}>
              {preview.mvpStarsValue}
            </Typography>
            <Typography
              variant="caption"
              color="warning.light"
              sx={{ mt: 0.5, display: "block", fontWeight: 500 }}
            >
              {preview.mvpStarsNote}
            </Typography>
          </Box>
        </Box>

        <Box sx={previewSplit}>
          <HomePreviewStandings
            preview={preview}
            columnLabels={dict.tables.columns.football}
          />
          <HomePreviewFixtures preview={preview} />
        </Box>
      </Box>
    </Box>
  );
};
