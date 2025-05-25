import { SnackbarProvider } from "@/app/components/Snackbars/SnackbarProvider.context.client";
import { Username } from "@/app/components/Username/Username.component.client";
import { getUserByClerkID } from "@/utils/auth";
import { Box } from "@mui/material";

const UsernamePage = async () => {
  const user = await getUserByClerkID();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <SnackbarProvider>
        <Username existingUsername={user?.username ?? ""} />
      </SnackbarProvider>
    </Box>
  );
};

export default UsernamePage;
