"use client";

import { Alert, AlertProps, Snackbar } from "@mui/material";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

type SeverityI = AlertProps["severity"];

export interface SnackbarContextI {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
  severity: SeverityI;
  setSeverity: Dispatch<SetStateAction<SeverityI>>;
}

const SnackbarContext = createContext<SnackbarContextI | undefined>(undefined);

export const useSnackbarContext = () => {
  const snackbarContext = useContext(SnackbarContext);

  if (!snackbarContext) {
    throw new Error("No SnackbarProvider found");
  }

  return snackbarContext;
};

export interface SnackbarProviderProps {
  children: React.ReactNode;
}

export const SnackbarProvider: React.FC<SnackbarProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<SeverityI>("success");

  const onClose = () => setIsOpen(false);

  return (
    <SnackbarContext.Provider
      value={{
        isOpen,
        setIsOpen,
        message,
        setMessage,
        severity,
        setSeverity,
      }}
    >
      {children}
      <Snackbar
        open={isOpen}
        autoHideDuration={5000}
        onClose={onClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          onClose={onClose}
          severity={severity}
          sx={{ width: "100%", justifyContent: "center" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
};
