import { Box, CircularProgress } from "@mui/material";
import { Suspense, type ReactNode } from "react";

interface ISuspenseWithLoader {
  children: ReactNode;
}

export const SuspenseWithLoader = ({ children }: ISuspenseWithLoader) => {
  return (
    <Suspense
      fallback={
        <Box
          sx={{ display: "flex", justifyContent: "center", padding: "20px" }}
        >
          <CircularProgress />
        </Box>
      }
    >
      {children}
    </Suspense>
  );
};
