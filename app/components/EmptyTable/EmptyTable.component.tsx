import { IRootDictionary } from "@/types/dictionary";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import { ErrorHandler } from "../ErrorHandler/ErrorHandler.component";

interface IEmptyTable {
  title: string;
  url: string;
  buttonLabelKey: string;
  messageKey: string;
  dict: IRootDictionary;
}

export const EmptyTable = async ({
  title,
  url,
  buttonLabelKey,
  messageKey,
  dict,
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
        <ErrorHandler messageKey={messageKey} dict={dict}>
          <Button sx={{ marginTop: "4px" }} href={url} variant="contained">
            {dict[buttonLabelKey as keyof IRootDictionary] as string}
          </Button>
        </ErrorHandler>
      </Box>
    </Box>
  );
};
