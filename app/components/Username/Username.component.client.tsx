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
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, type ChangeEvent } from "react";
import { useSnackbar } from "@/app/components/Snackbars/useSnackbar.hook.client";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";

interface IUsername {
  existingUsername?: string;
}

export const Username = ({ existingUsername }: IUsername) => {
  const dict = useTranslation();
  const router = useRouter();
  const [username, setUsername] = useState(existingUsername);

  const { showSnackbar } = useSnackbar();

  const [message, formAction, isPending] = useActionState(addUsername, null);

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value.toLowerCase());
  };

  useEffect(() => {
    if (message === "success" && !isPending) {
      router.push(`/${username}`);
      return;
    }

    if (message?.includes("errorMessages") && !isPending) {
      showSnackbar(
        `${dict[message as keyof typeof dict]} ${dict.errorMessages.tryAgain}`,
        true,
        "error",
      );
      return;
    }

    if (isPending && message) {
      showSnackbar(
        `${dict[message as keyof typeof dict]} ${dict.errorMessages.tryAgain}`,
        false,
        "error",
      );
    }
  }, [isPending, message, router, showSnackbar, username, dict]);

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
          ? dict.usernamePage.existing.title
          : dict.usernamePage.title}
      </Typography>

      {!existingUsername && (
        <Typography
          variant="caption"
          sx={{ textAlign: "center", display: "block", mb: "16px" }}
        >
          {dict.usernamePage.body}
        </Typography>
      )}

      <Typography
        variant="caption"
        sx={{ display: "block", textAlign: "center", mb: "16px" }}
      >
        {existingUsername
          ? dict.usernamePage.existing.rules
          : dict.usernamePage.rules}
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
            label={dict.username}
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
            {isPending ? <CircularProgress size={24} /> : dict.submit}
          </Button>
          <Button type="button" sx={{ width: "100%" }} href="/">
            {dict.skip}{" "}
            <ArrowForwardIcon sx={{ width: "16px", height: "16px" }} />
          </Button>
        </FormControl>
      </Form>
    </Box>
  );
};
