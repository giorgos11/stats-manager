import { CircularProgress } from "@mui/material";
import { Suspense } from "react";

interface ISuspenseWithLoader {
  children: React.ReactNode;
}

export const SuspenseWithLoader = ({ children }: ISuspenseWithLoader) => {
  return (
    <Suspense
      fallback={
        <div
          style={{ display: "flex", justifyContent: "center", padding: "20px" }}
        >
          <CircularProgress />
        </div>
      }
    >
      {children}
    </Suspense>
  );
};
