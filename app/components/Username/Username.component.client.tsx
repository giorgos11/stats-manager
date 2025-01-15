"use client";

import { addUsername } from "@/app/actions/username";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  TextField,
  Typography,
} from "@mui/material";
import { useTranslations } from "next-intl";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useSnackbar } from "../Snackbars/useSnackbar.hook.client";

export const Username = () => {
  const t = useTranslations();
  const router = useRouter();
  const [username, setUsername] = useState("");

  const { showSnackbar } = useSnackbar();

  const [message, formAction, isPending] = useActionState(addUsername, null);

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value.toLowerCase());
  };

  useEffect(() => {
    if (message === "success" && !isPending) {
      router.push(`/${username}`);
      return;
    }

    if (message?.includes("errorMessages") && !isPending) {
      showSnackbar(
        `${t(message)} ${t("errorMessages.tryAgain")}`,
        true,
        "error",
      );
      return;
    }

    if (isPending) {
      showSnackbar(
        `${t(message)} ${t("errorMessages.tryAgain")}`,
        false,
        "error",
      );
    }
  }, [isPending, message, router, showSnackbar, t, username]);

  return (
    <Box
      sx={{
        width: "300px",
      }}
    >
      <Typography
        variant="body1"
        sx={{ textAlign: "center", display: "block", mb: "32px" }}
      >
        {t("usernamePage.title")}
      </Typography>

      <Form action={formAction}>
        <FormControl
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "16px",
            width: "100%",
          }}
        >
          <TextField
            label={t("username")}
            name="username"
            value={username}
            onChange={onChange}
            required
            sx={{ width: "100%" }}
          >
            {username}
          </TextField>

          <Typography variant="caption" sx={{ display: "block" }}>
            {t("usernamePage.rules")}
          </Typography>

          <Button
            type="submit"
            disabled={isPending}
            variant="contained"
            sx={{ width: "100%" }}
          >
            {isPending ? <CircularProgress size={24} /> : t("submit")}
          </Button>
        </FormControl>
      </Form>
    </Box>
  );
};
