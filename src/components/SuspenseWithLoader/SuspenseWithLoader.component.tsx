import { loader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.styles";
import { Box, CircularProgress } from "@mui/material";
import { Suspense, type ReactNode } from "react";

interface ISuspenseWithLoader {
  children: ReactNode;
}

export const SuspenseWithLoader = ({ children }: ISuspenseWithLoader) => {
  return (
    <Suspense
      fallback={
        <Box sx={loader}>
          <CircularProgress />
        </Box>
      }
    >
      {children}
    </Suspense>
  );
};
