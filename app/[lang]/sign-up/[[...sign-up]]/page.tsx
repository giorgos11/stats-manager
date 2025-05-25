import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { SignUp } from "@clerk/nextjs";
import { Box } from "@mui/material";

export default function SignUpPage() {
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
        <SignUp signInUrl="/sign-in" />
      </SuspenseWithLoader>
    </Box>
  );
}
