"use client";

import { useCallback } from "react";
import {
  type ISnackbarContext,
  useSnackbarContext,
} from "@/app/components/Snackbars/SnackbarProvider.context.client";

export const useSnackbar = () => {
  const { setIsOpen, setMessage, setSeverity } = useSnackbarContext();

  const showSnackbar = useCallback(
    (
      message: string,
      isVisible: boolean,
      severity?: ISnackbarContext["severity"],
    ) => {
      setMessage(message);
      setIsOpen(isVisible);
      setSeverity(severity ?? "success");
    },
    [setIsOpen, setMessage, setSeverity],
  );

  return { showSnackbar };
};
