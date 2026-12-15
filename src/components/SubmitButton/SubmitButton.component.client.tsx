"use client";
import { Button, CircularProgress } from "@mui/material";
import { useFormStatus } from "react-dom";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";

interface ISubmitButton {
  disabled?: boolean;
}

export const SubmitButton = ({ disabled }: ISubmitButton) => {
  const status = useFormStatus();
  const dict = useTranslation();

  return (
    <Button
      type="submit"
      disabled={status.pending || disabled}
      variant="contained"
    >
      {status.pending ? <CircularProgress size={24} /> : dict.submit}
    </Button>
  );
};
