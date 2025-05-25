"use client";
import { Button, CircularProgress } from "@mui/material";
import { useFormStatus } from "react-dom";
import { useTranslation } from "../TranslationProvider/TranslationProvider.context";

export const SubmitButton = () => {
  const status = useFormStatus();
  const dict = useTranslation();

  return (
    <Button type="submit" disabled={status.pending} variant="contained">
      {status.pending ? <CircularProgress size={24} /> : dict.submit}
    </Button>
  );
};
