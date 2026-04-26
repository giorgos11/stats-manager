"use client";

import { addResults } from "@/app/actions/fixtures";
import {
  Box,
  FormControl,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { Fixtures, Participant } from "@prisma/client";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { useSnackbar } from "@/app/components/Snackbars/useSnackbar.hook.client";
import { SubmitButton } from "@/app/components/SubmitButton/SubmitButton.component.client";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";

interface IAddResults {
  upcomingFixtures: Fixtures[];
  participants: Participant[];
  tableId: string;
}

export const AddResults = ({
  upcomingFixtures,
  participants,
  tableId,
}: IAddResults) => {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const dict = useTranslation();

  const [message, formAction, isPending] = useActionState(addResults, null);

  useEffect(() => {
    if (message === "success" && !isPending) {
      router.refresh();
      showSnackbar(
        dict.results.addedSuccessfully || "Results added successfully",
        false,
        "success",
      );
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
  }, [
    isPending,
    message,
    router,
    showSnackbar,
    dict.errorMessages.somethingWentWrong,
    dict.errorMessages.tryAgain,
    dict.results.addedSuccessfully,
  ]);

  const participantsNameMap = participants.reduce(
    (acc, participant) => ({
      ...acc,
      [participant.id]: participant.name,
    }),
    {} as { [key: string]: string },
  );

  if (!upcomingFixtures.length) {
    return null;
  }

  return (
    <Form action={formAction}>
      <input type="hidden" name="tableId" value={tableId} />
      <FormControl sx={{ display: "flex", gap: "16px" }}>
        {upcomingFixtures.map((fixture) => (
          <Box
            key={fixture.id}
            sx={{ display: "flex", width: "340px", gap: "16px" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between ",
                flex: 0.5,
              }}
            >
              <Tooltip title={participantsNameMap[fixture.homeTeamId]}>
                <Typography
                  sx={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    maxWidth: "110px",
                  }}
                >
                  {participantsNameMap[fixture.homeTeamId]}
                </Typography>
              </Tooltip>
              <TextField
                label=""
                name={`homeGoals_${fixture.id}`}
                sx={{
                  width: "56px",
                  height: "56px",
                }}
                defaultValue=""
              ></TextField>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between ",
                flex: 0.5,
              }}
            >
              <TextField
                label=""
                name={`awayGoals_${fixture.id}`}
                sx={{
                  width: "56px",
                  height: "56px",
                }}
                defaultValue=""
              ></TextField>
              <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
                <Typography>
                  {participantsNameMap[fixture.awayTeamId]}
                </Typography>
              </Tooltip>
            </Box>
          </Box>
        ))}
        <SubmitButton />
      </FormControl>
    </Form>
  );
};
