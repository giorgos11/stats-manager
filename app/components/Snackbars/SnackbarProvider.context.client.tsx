"use client";

import { Alert, AlertProps, Snackbar } from "@mui/material";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
  type FC,
  type ReactNode,
} from "react";

type TSnackbarSeverity = AlertProps["severity"];

export interface ISnackbarContext {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
  severity: TSnackbarSeverity;
  setSeverity: Dispatch<SetStateAction<TSnackbarSeverity>>;
}

const SnackbarContext = createContext<ISnackbarContext | undefined>(undefined);

export const useSnackbarContext = () => {
  const snackbarContext = useContext(SnackbarContext);

  if (!snackbarContext) {
    throw new Error("No SnackbarProvider found");
  }

  return snackbarContext;
};

export interface ISnackbarProviderProps {
  children: ReactNode;
}

export const SnackbarProvider: FC<ISnackbarProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<TSnackbarSeverity>("success");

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
