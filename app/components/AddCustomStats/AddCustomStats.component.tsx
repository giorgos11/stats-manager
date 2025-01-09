"use client";

import { addCustomStats } from "@/app/actions/addCustomStats";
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

interface IAddCustomStats {
  tableId: string;
  user: User;
}

export const AddCustomStats = ({ tableId, user }: IAddCustomStats) => {
  const t = useTranslations();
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
      router.push(`/${user.url}/${tableId}`);
      return;
    }

    if (message === "error" && !isPending) {
      showSnackbar(
        `${t("errorMessages.somethingWentWrong")} ${t("errorMessages.tryAgain")}`,
        true,
        "error",
      );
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
          {stats.map((stat, index) => (
            <FormControl
              size="small"
              key={index}
              sx={{
                position: "relative",
                width: "100%",
              }}
            >
              <TextField
                label={`${t("stats.label")} ${index + 1}`}
                name={`stat_${index}`}
                required
                sx={{ width: "100%" }}
              >
                {stat}
              </TextField>
              {stats.length > 1 && (
                <IconButton
                  onClick={() => deleteStat(index)}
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
            onClick={addStat}
            startIcon={<AddIcon />}
            sx={{ width: "100%" }}
          >
            {t("stats.add")}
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
