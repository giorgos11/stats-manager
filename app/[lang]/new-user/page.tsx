import { createNewUser } from "@/app/actions/addNewUser";
import { SuspenseWithLoader } from "@/app/components/SuspenseWithLoader/SuspenseWithLoader.component";
import { Box, CircularProgress } from "@mui/material";

const NewUserWrapper = async () => {
  await createNewUser();
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <CircularProgress />
    </Box>
  );
};

const NewUser = async () => {
  return (
    <SuspenseWithLoader>
      <NewUserWrapper />
    </SuspenseWithLoader>
  );
};

export default NewUser;
