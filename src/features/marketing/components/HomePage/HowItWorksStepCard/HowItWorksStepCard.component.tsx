import {
  stepBody,
  stepCard,
  stepFooter,
  stepNumber,
} from "@/features/marketing/components/HomePage/HowItWorksStepCard/HowItWorksStepCard.styles";
import { Box, Typography } from "@mui/material";
import { ReactNode } from "react";

interface IHowItWorksStepCard {
  number: string;
  title: string;
  body: string;
  note: string;
  icon: ReactNode;
}

export const HowItWorksStepCard = ({
  number,
  title,
  body,
  note,
  icon,
}: IHowItWorksStepCard) => {
  return (
    <Box sx={stepCard}>
      <Box sx={stepNumber}>{number}</Box>
      <Box sx={stepBody}>
        <Typography sx={{ fontWeight: 700, fontSize: "20px" }}>
          {title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1.25, lineHeight: 1.7 }}
        >
          {body}
        </Typography>
      </Box>
      <Box sx={stepFooter}>
        {icon}
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontWeight: 500 }}
        >
          {note}
        </Typography>
      </Box>
    </Box>
  );
};
