"use client";

import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { SignIn } from "@clerk/nextjs";
import { Box } from "@mui/material";

export const SignInClientPage = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
      }}
    >
      <SuspenseWithLoader>
        <SignIn signUpUrl="/sign-up" />
      </SuspenseWithLoader>
    </Box>
  );
};
