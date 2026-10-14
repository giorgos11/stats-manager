import {
  primaryCta,
  section,
  sectionInner,
} from "@/app/components/HomePage/home.shared.styles";
import {
  customMetricsGrid,
  featureIcon,
  featureList,
  featureRow,
  studioCard,
} from "@/app/components/HomePage/HomeCustomMetrics/HomeCustomMetrics.styles";
import { sectionTitle } from "@/app/components/HomePage/HomeSectionHeader/HomeSectionHeader.styles";
import { IHome } from "@/types/dictionary";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import CalculateOutlinedIcon from "@mui/icons-material/CalculateOutlined";
import SportsEsportsOutlinedIcon from "@mui/icons-material/SportsEsportsOutlined";
import TuneIcon from "@mui/icons-material/Tune";
import { Box, Button, Chip, Typography } from "@mui/material";
import Link from "next/link";

interface IHomeCustomMetrics {
  home: IHome;
}

const features = [
  {
    key: "bespoke" as const,
    icon: <AddBoxOutlinedIcon fontSize="small" />,
    bg: "success.dark",
    color: "success.light",
  },
  {
    key: "aggregations" as const,
    icon: <CalculateOutlinedIcon fontSize="small" />,
    bg: "primary.dark",
    color: "primary.light",
  },
  {
    key: "anyActivity" as const,
    icon: <SportsEsportsOutlinedIcon fontSize="small" />,
    bg: "secondary.dark",
    color: "secondary.light",
  },
];

const leaderboard = [
  { name: "Alex Rivera (North Star)", value: "18", highlight: true },
  { name: "Marcus Thompson (Vanguard)", value: "14", highlight: false },
];

export const HomeCustomMetrics = ({ home }: IHomeCustomMetrics) => {
  const { customMetrics } = home;

  return (
    <Box component="section" id="custom-metrics" sx={section}>
      <Box sx={sectionInner}>
        <Box sx={customMetricsGrid}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Chip
              icon={<TuneIcon sx={{ fontSize: 16 }} />}
              label={customMetrics.badge}
              color="primary"
              variant="outlined"
              sx={{
                alignSelf: "flex-start",
                fontSize: "0.7rem",
                fontWeight: 700,
              }}
            />
            <Typography
              component="h2"
              sx={{ ...sectionTitle, textAlign: "left" }}
            >
              {customMetrics.title}
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {customMetrics.body}
            </Typography>

            <Box sx={featureList}>
              {features.map(({ key, icon, bg, color }) => {
                const feature = customMetrics.features[key];
                return (
                  <Box key={key} sx={featureRow}>
                    <Box sx={{ ...featureIcon, bgcolor: bg, color }}>
                      {icon}
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ mt: 0.25, display: "block" }}
                      >
                        {feature.body}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>

            <Box sx={{ pt: 1 }}>
              <Link
                href="/create?type=custom"
                style={{ textDecoration: "none" }}
              >
                <Button
                  variant="contained"
                  color="inherit"
                  endIcon={<TuneIcon />}
                  sx={{
                    ...primaryCta,
                    bgcolor: "grey.100",
                    color: "grey.900",
                    "&:hover": { bgcolor: "common.white" },
                  }}
                >
                  {customMetrics.cta}
                </Button>
              </Link>
            </Box>
          </Box>

          <Box sx={studioCard}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pb: 2,
                borderBottom: 1,
                borderColor: "divider",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <TuneIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>
                    {customMetrics.studioTitle}
                  </Typography>
                  <Typography variant="caption" color="text.disabled">
                    {customMetrics.studioSubtitle}
                  </Typography>
                </Box>
              </Box>
              <Chip
                size="small"
                label={customMetrics.activeTemplate}
                color="success"
                sx={{ fontSize: "0.6rem", fontWeight: 700 }}
              />
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 500, mb: 0.75, display: "block" }}
                >
                  {customMetrics.statName}
                </Typography>
                <Box
                  sx={{
                    px: 1.75,
                    py: 1.25,
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                    bgcolor: "action.hover",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <Typography variant="caption" sx={{ fontWeight: 500 }}>
                    {customMetrics.statNameValue}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.disabled"
                    sx={{ fontFamily: "monospace" }}
                  >
                    Custom
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 1.5,
                }}
              >
                <Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontWeight: 500, mb: 0.75, display: "block" }}
                  >
                    {customMetrics.appliesTo}
                  </Typography>
                  <Box
                    sx={{
                      px: 1.5,
                      py: 1.25,
                      borderRadius: 2,
                      border: 1,
                      borderColor: "divider",
                      bgcolor: "action.hover",
                    }}
                  >
                    <Typography variant="caption">
                      {customMetrics.appliesToValue}
                    </Typography>
                  </Box>
                </Box>
                <Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontWeight: 500, mb: 0.75, display: "block" }}
                  >
                    {customMetrics.metricType}
                  </Typography>
                  <Box
                    sx={{
                      px: 1.5,
                      py: 1.25,
                      borderRadius: 2,
                      border: 1,
                      borderColor: "divider",
                      bgcolor: "action.hover",
                    }}
                  >
                    <Typography variant="caption">
                      {customMetrics.metricTypeValue}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box sx={{ pt: 2, borderTop: 1, borderColor: "divider" }}>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 500, mb: 1.25, display: "block" }}
                >
                  {customMetrics.leaderboardTitle}
                </Typography>
                <Box
                  sx={{
                    bgcolor: "action.hover",
                    borderRadius: 2,
                    border: 1,
                    borderColor: "divider",
                    p: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      pb: 1,
                      mb: 1,
                      borderBottom: 1,
                      borderColor: "divider",
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {customMetrics.player}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {customMetrics.interceptions}
                    </Typography>
                  </Box>
                  {leaderboard.map((row) => (
                    <Box
                      key={row.name}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 0.75,
                        gap: 1,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 500,
                          minWidth: 0,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.name}
                      </Typography>
                      <Box
                        sx={{
                          px: 1,
                          py: 0.25,
                          borderRadius: 1,
                          fontFamily: "monospace",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          flexShrink: 0,
                          bgcolor: row.highlight
                            ? "primary.dark"
                            : "action.selected",
                          color: row.highlight
                            ? "primary.contrastText"
                            : "text.primary",
                        }}
                      >
                        {row.value}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
