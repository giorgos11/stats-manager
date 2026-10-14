import { pulseDot } from "@/app/components/HomePage/home.shared.styles";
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
} from "@/app/components/HomePage/HomePreview/HomePreview.styles";
import { HomePreviewFixtures } from "@/app/components/HomePage/HomePreviewFixtures/HomePreviewFixtures.component";
import { HomePreviewStandings } from "@/app/components/HomePage/HomePreviewStandings/HomePreviewStandings.component";
import { IHome, IRootDictionary } from "@/types/dictionary";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Box, Chip, Typography } from "@mui/material";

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
            sx={{ fontSize: "0.65rem", height: 22 }}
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
          <Chip
            size="small"
            icon={<Box sx={{ ...pulseDot, width: 6, height: 6, ml: 1 }} />}
            label={`${preview.activeSeason} 2`}
            sx={{ fontSize: "0.65rem", height: 24, bgcolor: "grey.800" }}
          />
          <Chip
            size="small"
            icon={<EditOutlinedIcon sx={{ fontSize: 14 }} />}
            label={preview.editConfig}
            color="primary"
            sx={{ fontSize: "0.65rem", height: 24 }}
          />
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
