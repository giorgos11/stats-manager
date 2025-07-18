"use client";

import { addParticipants } from "@/app/actions/participants";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  IconButton,
  TextField,
} from "@mui/material";
import { red } from "@mui/material/colors";
import { User } from "@prisma/client";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useSnackbar } from "../Snackbars/useSnackbar.hook.client";
import { useTranslation } from "../TranslationProvider/TranslationProvider.context";

interface IAddParticipants {
  tableId: string;
  user: User;
}

export const AddParticipants = ({ tableId, user }: IAddParticipants) => {
  const router = useRouter();
  const dict = useTranslation();
  const [participants, setParticipants] = useState([""]);

  const { showSnackbar } = useSnackbar();

  const [message, formAction, isPending] = useActionState(
    addParticipants,
    null,
  );

  const addParticipant = () => {
    setParticipants([...participants, ""]);
  };

  const deleteParticipant = (index: number) => {
    const updatedParticipants = participants.filter(
      (_participant, i) => i !== index,
    );
    setParticipants(updatedParticipants);
  };

  useEffect(() => {
    if (message === "success" && !isPending) {
      router.push(`/${user.username ?? user.url}/${tableId}`);
      return;
    }

    if (message === "error" && !isPending) {
      showSnackbar(
        `${dict.errorMessages.somethingWentWrong} ${dict.errorMessages.tryAgain}`,
        true,
        "error",
      );
      return;
    }

    if (isPending) {
      showSnackbar(
        `${dict.errorMessages.somethingWentWrong} ${dict.errorMessages.tryAgain}`,
        false,
        "error",
      );
    }
  }, [
    isPending,
    message,
    router,
    showSnackbar,
    tableId,
    user.username,
    user.url,
    dict.errorMessages.somethingWentWrong,
    dict.errorMessages.tryAgain,
  ]);

  return (
    <Box
      sx={{
        width: "300px",
      }}
    >
      <Form action={formAction}>
        <input type="hidden" name="tableId" value={tableId} />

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
          {participants.map((participant, index) => (
            <FormControl
              size="small"
              key={index}
              sx={{
                position: "relative",
                width: "100%",
              }}
            >
              <TextField
                label={`${dict.participants.label} ${index + 1}`}
                name={`participant_${index}`}
                required
                sx={{ width: "100%" }}
              >
                {participant}
              </TextField>
              {participants.length > 1 && (
                <IconButton
                  onClick={() => deleteParticipant(index)}
                  aria-label="Add"
                  sx={{
                    position: "absolute",
                    right: "0",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: red[500],
                  }}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              )}
            </FormControl>
          ))}

          <Button
            onClick={addParticipant}
            startIcon={<AddIcon />}
            sx={{ width: "100%" }}
          >
            {dict.participants.add}
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            variant="contained"
            sx={{ width: "100%" }}
          >
            {isPending ? <CircularProgress size={24} /> : dict.submit}
          </Button>
        </FormControl>
      </Form>
    </Box>
  );
};
