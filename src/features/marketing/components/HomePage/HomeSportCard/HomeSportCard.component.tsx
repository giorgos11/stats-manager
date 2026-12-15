import {
  sportCard,
  sportCardCustom,
  sportCta,
  sportIconBox,
  sportTag,
  sportTags,
} from "@/features/marketing/components/HomePage/HomeSportCard/HomeSportCard.styles";
import { TableTypeIcon } from "@/features/tables/components/TableTypeIcon/TableTypeIcon.component";
import { TTableType } from "@/types/tableType";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TuneIcon from "@mui/icons-material/Tune";
import { Box, Chip, Typography } from "@mui/material";
import Link from "next/link";

interface IHomeSportCard {
  type: TTableType;
  title: string;
  description: string;
  cta: string;
  tags: string[];
  customBadge?: string;
}

export const HomeSportCard = ({
  type,
  title,
  description,
  cta,
  tags,
  customBadge,
}: IHomeSportCard) => {
  const isCustom = type === "custom";

  return (
    <Link
      href={`/create?type=${type}`}
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
        height: "100%",
      }}
    >
      <Box sx={isCustom ? sportCardCustom : sportCard}>
        <Box>
          {isCustom && customBadge && (
            <Chip
              size="small"
              label={customBadge}
              color="primary"
              sx={{
                mb: 2,
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            />
          )}
          <Box
            sx={{
              ...sportIconBox,
              ...(isCustom
                ? { bgcolor: "primary.main", color: "primary.contrastText" }
                : {}),
            }}
          >
            {isCustom ? <TuneIcon /> : <TableTypeIcon type={type} />}
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: "18px" }}>
            {title}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ mt: 1, display: "block", lineHeight: 1.6 }}
          >
            {description}
          </Typography>
          <Box sx={sportTags}>
            {tags.map((tag) => (
              <Box
                key={tag}
                component="span"
                sx={{
                  ...sportTag,
                  ...(isCustom
                    ? { bgcolor: "primary.dark", color: "primary.contrastText" }
                    : {}),
                }}
              >
                {tag}
              </Box>
            ))}
          </Box>
        </Box>
        <Typography
          sx={{ ...sportCta, ...(isCustom ? { color: "primary.light" } : {}) }}
        >
          {cta}
          <ArrowForwardIcon sx={{ fontSize: 16 }} />
        </Typography>
      </Box>
    </Link>
  );
};
