import {
  button,
  container,
  content,
  titleText,
} from "@/features/standings/components/EmptyTable/EmptyTable.styles";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import { ErrorHandler } from "@/components/ErrorHandler/ErrorHandler.component";

interface IEmptyTable {
  title: string;
  url: string;
  buttonLabel: string;
  message: string;
}

export const EmptyTable = async ({
  title,
  url,
  buttonLabel,
  message,
}: IEmptyTable) => {
  return (
    <Box sx={container}>
      <Tooltip title={title}>
        <Typography variant="body1" sx={titleText}>
          {title}
        </Typography>
      </Tooltip>
      <Box sx={content}>
        <ErrorHandler message={message}>
          <Button sx={button} href={url} variant="contained">
            {buttonLabel}
          </Button>
        </ErrorHandler>
      </Box>
    </Box>
  );
};
