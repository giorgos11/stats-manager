import { Box, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

export const AccessDenied = async () => {
  const t = await getTranslations();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
        justifyContent: "center",
        height: "calc(100vh - 64px);",
      }}
    >
      <Typography textAlign="center" padding="16px" maxWidth="600px">
        {t.rich("accessDenied", {
          important: (chunks) => <b>{chunks}</b>,
        })}
      </Typography>
    </Box>
  );
};
