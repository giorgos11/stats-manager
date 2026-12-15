import { container } from "@/app/[lang]/username/username.page.styles";
import { Username } from "@/features/auth/components/Username/Username.component.client";
import { getUserByClerkID } from "@/services/auth";
import { Box } from "@mui/material";

const UsernamePage = async () => {
  const user = await getUserByClerkID();

  return (
    <Box sx={container}>
      <Username existingUsername={user?.username ?? ""} />
    </Box>
  );
};

export default UsernamePage;
