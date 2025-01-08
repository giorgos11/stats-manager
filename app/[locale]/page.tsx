import { Box } from "@mui/material";
import { CreateNewOptions } from "../components/CreateNewOptions/CreateNewOptions.component";

export default async function Home() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
        paddingY: "20px",
      }}
    >
      <CreateNewOptions />
    </Box>
  );
}
