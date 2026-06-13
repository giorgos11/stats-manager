"use client";

import { addUsername } from "@/app/actions/username";
import {
  arrowIcon,
  body,
  formControl,
  fullWidthButton,
  root,
  rules,
  textField,
  title,
} from "@/app/components/Username/Username.styles";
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
    <Box sx={root}>
      <Typography variant="body1" sx={title}>
        {existingUsername
          ? dict.usernamePage.existing.title
          : dict.usernamePage.title}
      </Typography>

      {!existingUsername && (
        <Typography variant="caption" sx={body}>
          {dict.usernamePage.body}
        </Typography>
      )}

      <Typography variant="caption" sx={rules}>
        {existingUsername
          ? dict.usernamePage.existing.rules
          : dict.usernamePage.rules}
      </Typography>

      <Form action={formAction}>
        <FormControl sx={formControl}>
          <TextField
            label={dict.username}
            name="username"
            value={username}
            onChange={onChange}
            required
            sx={textField}
            disabled={!!existingUsername}
          >
            {username}
          </TextField>

          <Button
            type="submit"
            disabled={isPending || !!existingUsername}
            variant="contained"
            sx={fullWidthButton}
          >
            {isPending ? <CircularProgress size={24} /> : dict.submit}
          </Button>
          <Button type="button" sx={fullWidthButton} href="/">
            {dict.skip}{" "}
            <ArrowForwardIcon sx={arrowIcon} />
          </Button>
        </FormControl>
      </Form>
    </Box>
  );
};
