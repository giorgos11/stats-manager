"use client";

import { createNewUser } from "@/app/actions/addNewUser";
import { Box, CircularProgress } from "@mui/material";
import { useEffect, useRef } from "react";

export const NewUserSetup = () => {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void createNewUser();
  }, []);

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
