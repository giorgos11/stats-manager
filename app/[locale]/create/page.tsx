import { Box } from "@mui/material";
import { CreateNewOption } from "../components/CreateNewOptions/CreateNewOptions";

export default async function CreateOptions() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <CreateNewOption />
    </Box>
  );
}
