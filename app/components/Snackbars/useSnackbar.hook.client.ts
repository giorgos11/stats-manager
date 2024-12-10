"use client";

import {
  SnackbarContextI,
  useSnackbarContext,
} from "./SnackbarProvider.context.client";

export const useSnackbar = () => {
  const { setIsOpen, setMessage, setSeverity } = useSnackbarContext();

  const showSnackbar = (
    message: string,
    isVisible: boolean,
    severity?: SnackbarContextI["severity"],
  ) => {
    setMessage(message);
    setIsOpen(isVisible);
    setSeverity(severity ?? "success");
  };

  return { showSnackbar };
};
