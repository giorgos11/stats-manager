"use client";
import { Button, CircularProgress } from "@mui/material";
import { useTranslations } from "next-intl";
import { useFormStatus } from "react-dom";

export const SubmitButton = () => {
  const status = useFormStatus();
  const t = useTranslations();

  return (
    <Button type="submit" disabled={status.pending} variant="contained">
      {status.pending ? <CircularProgress size={24} /> : t("submit")}
    </Button>
  );
};
