import { Box, Button, Typography } from "@mui/material";
import { useTranslations } from "next-intl";

interface IDefaultError {
  onClick: () => void;
}

export const DefaultError = ({ onClick }: IDefaultError) => {
  const t = useTranslations();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        height: "calc(100vh - 64px);",
      }}
    >
      <Typography fontSize="20px">{t("somethingWentWrong")}</Typography>
      <Button onClick={onClick} variant="contained">
        {t("tryAgain")}
      </Button>
    </Box>
  );
};
