"use client";

import { addUsername } from "@/app/actions/username";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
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

interface IUsername {
  existingUsername?: string;
}

export const Username = ({ existingUsername }: IUsername) => {
  const t = useTranslations();
  const router = useRouter();
  const [username, setUsername] = useState(existingUsername);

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

    if (isPending && message) {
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
        sx={{ textAlign: "center", display: "block", mb: "24px" }}
      >
        {existingUsername
          ? t("usernamePage.existing.title")
          : t("usernamePage.title")}
      </Typography>

      {!existingUsername && (
        <Typography
          variant="caption"
          sx={{ textAlign: "center", display: "block", mb: "16px" }}
        >
          {t("usernamePage.body")}
        </Typography>
      )}

      <Typography
        variant="caption"
        sx={{ display: "block", textAlign: "center", mb: "16px" }}
      >
        {existingUsername
          ? t("usernamePage.existing.rules")
          : t("usernamePage.rules")}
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
            disabled={!!existingUsername}
          >
            {username}
          </TextField>

          <Button
            type="submit"
            disabled={isPending || !!existingUsername}
            variant="contained"
            sx={{ width: "100%" }}
          >
            {isPending ? <CircularProgress size={24} /> : t("submit")}
          </Button>
          <Button type="button" sx={{ width: "100%" }} href="/">
            {t("skip")}{" "}
            <ArrowForwardIcon sx={{ width: "16px", height: "16px" }} />
          </Button>
        </FormControl>
      </Form>
    </Box>
  );
};
