import { mappedErrors } from "@/constants/errors";
import { Box, Button, Typography } from "@mui/material";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";

interface IDefaultError {
  onClick: () => void;
  message: string;
}

export const DefaultError = ({ onClick, message }: IDefaultError) => {
  const dict = useTranslation();
  const showMessage = mappedErrors.includes(message);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        height: "calc(100vh - 64px);",
        padding: "16px",
      }}
    >
      <Typography variant="body1" sx={{
        textAlign: "center"
      }}>
        {dict.errorMessages.somethingWentWrong}
      </Typography>
      {showMessage && (
        <Typography variant="body2" sx={{
          textAlign: "center"
        }}>
          {dict[message as keyof typeof dict] as string}
        </Typography>
      )}
      <Button onClick={onClick} variant="contained">
        {dict.errorMessages.tryAgain}
      </Button>
    </Box>
  );
};
