"use client";

import { useCallback } from "react";
import {
  SnackbarContextI,
  useSnackbarContext,
} from "./SnackbarProvider.context.client";

export const useSnackbar = () => {
  const { setIsOpen, setMessage, setSeverity } = useSnackbarContext();

  const showSnackbar = useCallback(
    (
      message: string,
      isVisible: boolean,
      severity?: SnackbarContextI["severity"],
    ) => {
      setMessage(message);
      setIsOpen(isVisible);
      setSeverity(severity ?? "success");
    },
    [setIsOpen, setMessage, setSeverity],
  );

  return { showSnackbar };
};
