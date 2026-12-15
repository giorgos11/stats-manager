import {
  eyebrow,
  sectionHeader,
  sectionSubtitle,
  sectionTitle,
} from "@/features/marketing/components/HomePage/HomeSectionHeader/HomeSectionHeader.styles";
import { Box, Typography } from "@mui/material";

interface IHomeSectionHeader {
  eyebrowText: string;
  title: string;
  subtitle: string;
}

export const HomeSectionHeader = ({
  eyebrowText,
  title,
  subtitle,
}: IHomeSectionHeader) => {
  return (
    <Box sx={sectionHeader}>
      <Typography sx={eyebrow}>{eyebrowText}</Typography>
      <Typography component="h2" sx={sectionTitle}>
        {title}
      </Typography>
      <Typography sx={sectionSubtitle}>{subtitle}</Typography>
    </Box>
  );
};
