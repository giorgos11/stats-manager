"use client";

import { addCustomStats } from "@/features/standings/actions/addCustomStats";
import {
  deleteButton,
  formControl,
  fullWidthButton,
  root,
  statFormControl,
  textField,
} from "@/features/standings/components/AddCustomStats/AddCustomStats.styles";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  IconButton,
  TextField,
} from "@mui/material";
import { User } from "@prisma/client";

import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import {
  formatActionFailureSnackbar,
  isActionFailureMessage,
} from "@/components/Snackbars/actionFailureMessage";
import { useSnackbar } from "@/components/Snackbars/useSnackbar.hook.client";
import { useTranslation } from "@/components/TranslationProvider/TranslationProvider.context";

interface IAddCustomStats {
  tableId: string;
  user: User;
}

export const AddCustomStats = ({ tableId, user }: IAddCustomStats) => {
  const dict = useTranslation();
  const router = useRouter();
  const [stats, setStats] = useState([""]);
  const { showSnackbar } = useSnackbar();
  const [message, formAction, isPending] = useActionState(addCustomStats, null);

  const addStat = () => {
    setStats([...stats, ""]);
  };

  const deleteStat = (index: number) => {
    const updatedStats = stats.filter((_stat, i) => i !== index);
    setStats(updatedStats);
  };

  useEffect(() => {
    if (message === "success" && !isPending) {
      router.push(`/${user.username ?? user.url}/${tableId}`);
      return;
    }

    if (isActionFailureMessage(message) && !isPending) {
      showSnackbar(
        formatActionFailureSnackbar(
          message,
          `${dict.errorMessages.somethingWentWrong} ${dict.errorMessages.tryAgain}`,
        ),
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
    dict.errorMessages.somethingWentWrong,
    dict.errorMessages.tryAgain,
    isPending,
    message,
    router,
    showSnackbar,
    tableId,
    user.username,
    user.url,
  ]);

  return (
    <Box sx={root}>
      <Form action={formAction}>
        <input type="hidden" name="tableId" value={tableId} />

        <FormControl sx={formControl}>
          {stats.map((stat, index) => (
            <FormControl size="small" key={index} sx={statFormControl}>
              <TextField
                label={`${dict.stats.label} ${index + 1}`}
                name={`stat_${index}`}
                required
                sx={textField}
              >
                {stat}
              </TextField>
              {stats.length > 1 && (
                <IconButton
                  onClick={() => deleteStat(index)}
                  aria-label="Add"
                  sx={deleteButton}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              )}
            </FormControl>
          ))}

          <Button
            onClick={addStat}
            startIcon={<AddIcon />}
            sx={fullWidthButton}
          >
            {dict.stats.add}
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            variant="contained"
            sx={fullWidthButton}
          >
            {isPending ? <CircularProgress size={24} /> : dict.submit}
          </Button>
        </FormControl>
      </Form>
    </Box>
  );
};
