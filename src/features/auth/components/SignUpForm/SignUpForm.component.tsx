import { container } from "@/features/auth/components/SignUpForm/SignUpForm.styles";
import { SuspenseWithLoader } from "@/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { SignUp } from "@clerk/nextjs";
import { Box } from "@mui/material";

export const SignUpClientPage = () => {
  return (
    <Box sx={container}>
      <SuspenseWithLoader>
        <SignUp signInUrl="/sign-in" />
      </SuspenseWithLoader>
    </Box>
  );
};
