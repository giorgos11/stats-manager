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
      <Username existingUsername={user?.username ?? ""} />
    </Box>
  );
};

export default UsernamePage;
