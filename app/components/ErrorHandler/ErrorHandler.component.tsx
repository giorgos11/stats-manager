"use client";

import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface IErrorHandler {
  message: string;
  children?: ReactNode;
}

export const ErrorHandler = ({ message, children }: IErrorHandler) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "calc(100% - 64px);",
      }}
    >
      <Typography
        variant="body1"
        sx={{
          maxWidth: 360,
          textAlign: "center",
          textWrap: "balance"
        }}>
        {message}
      </Typography>
      {children}
    </Box>
  );
};
