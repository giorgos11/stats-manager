import { Box, Button, Tooltip, Typography } from "@mui/material";
import { ErrorHandler } from "@/app/components/ErrorHandler/ErrorHandler.component";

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
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Tooltip title={title}>
        <Typography
          variant="body1"
          sx={{
            fontWeight: "500",
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
            maxWidth: "360px",
            paddingBottom: "8px",
          }}
        >
          {title}
        </Typography>
      </Tooltip>
      <Box
        sx={{ border: "1px solid", borderColor: "grey.800", padding: "16px" }}
      >
        <ErrorHandler message={message}>
          <Button sx={{ marginTop: "4px" }} href={url} variant="contained">
            {buttonLabel}
          </Button>
        </ErrorHandler>
      </Box>
    </Box>
  );
};
