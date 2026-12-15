import { container } from "@/features/auth/components/SignInForm/SignInForm.styles";
import { SuspenseWithLoader } from "@/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { SignIn } from "@clerk/nextjs";
import { Box } from "@mui/material";

export const SignInClientPage = () => {
  return (
    <Box sx={container}>
      <SuspenseWithLoader>
        <SignIn signUpUrl="/sign-up" />
      </SuspenseWithLoader>
    </Box>
  );
};
