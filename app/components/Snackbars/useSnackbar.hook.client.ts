"use client";

import {
  SnackbarContextI,
  useSnackbarContext,
} from "./SnackbarProvider.context.client";

export const useSnackbar = () => {
  const { setIsOpen, setMessage, setSeverity } = useSnackbarContext();

  const showSnackbar = (
    message: string,
    severity?: SnackbarContextI["severity"]
  ) => {
    setMessage(message);
    setIsOpen(true);
    setSeverity(severity ?? "success");
  };

  return { showSnackbar };
};
