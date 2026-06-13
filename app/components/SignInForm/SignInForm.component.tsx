import { container } from "@/app/components/SignInForm/SignInForm.styles";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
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
