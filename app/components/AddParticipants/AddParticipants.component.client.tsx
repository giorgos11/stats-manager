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
import { useTranslations } from "next-intl";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useSnackbar } from "../Snackbars/useSnackbar.hook.client";

interface IAddParticipants {
  tableId: string;
  user: User;
}

export const AddParticipants = ({ tableId, user }: IAddParticipants) => {
  const t = useTranslations();
  const router = useRouter();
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
      router.push(`/${user.url}/${tableId}`);
      return;
    }

    if (message === "error" && !isPending) {
      showSnackbar(
        `${t("errorMessages.somethingWentWrong")} ${t("errorMessages.tryAgain")}`,
        true,
        "error",
      ); //TODO: fix loop
      return;
    }

    if (isPending) {
      showSnackbar(
        `${t("errorMessages.somethingWentWrong")} ${t("errorMessages.tryAgain")}`,
        false,
        "error",
      );
    }
  }, [isPending, message, router, showSnackbar, t, tableId, user.url]);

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
                label={`${t("participants.label")} ${index + 1}`}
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
            {t("participants.add")}
          </Button>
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
