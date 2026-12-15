"use client";

import { container } from "@/features/auth/components/NewUserSetup.styles";
import { createNewUser } from "@/features/auth/actions/addNewUser";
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
    <Box sx={container}>
      <CircularProgress />
    </Box>
  );
};
