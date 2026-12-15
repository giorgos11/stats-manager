import {
  container,
  errorMessage,
  title,
} from "@/app/components/DefaultError/DefaultError.styles";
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
    <Box sx={container}>
      <Typography variant="body1" sx={title}>
        {dict.errorMessages.somethingWentWrong}
      </Typography>
      {showMessage && (
        <Typography variant="body2" sx={errorMessage}>
          {dict[message as keyof typeof dict] as string}
        </Typography>
      )}
      <Button onClick={onClick} variant="contained">
        {dict.errorMessages.tryAgain}
      </Button>
    </Box>
  );
};
