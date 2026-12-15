"use client";

import {
  container,
  messageText,
} from "@/components/ErrorHandler/ErrorHandler.styles";
import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface IErrorHandler {
  message: string;
  children?: ReactNode;
}

export const ErrorHandler = ({ message, children }: IErrorHandler) => {
  return (
    <Box sx={container}>
      <Typography variant="body1" sx={messageText}>
        {message}
      </Typography>
      {children}
    </Box>
  );
};
