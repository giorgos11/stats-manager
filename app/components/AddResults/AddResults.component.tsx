"use client";

import { addResults } from "@/app/actions/fixtures";
import {
  addResultsAwayTeamName,
  addResultsFixtureRow,
  addResultsFormControl,
  addResultsInput,
  addResultsInputBase,
  addResultsTeamBox,
  addResultsTeamName,
} from "@/app/components/AddResults/AddResults.styles";
import { useSnackbar } from "@/app/components/Snackbars/useSnackbar.hook.client";
import { SubmitButton } from "@/app/components/SubmitButton/SubmitButton.component.client";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";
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
      <FormControl sx={addResultsFormControl}>
        {upcomingFixtures.map((fixture) => (
          <Box key={fixture.id} sx={addResultsFixtureRow}>
            <Box sx={addResultsTeamBox}>
              <Tooltip title={participantsNameMap[fixture.homeTeamId]}>
                <Typography sx={addResultsTeamName}>
                  {participantsNameMap[fixture.homeTeamId]}
                </Typography>
              </Tooltip>
              <TextField
                label=""
                name={`homeGoals_${fixture.id}`}
                slotProps={{
                  input: {
                    sx: addResultsInputBase,
                  },
                  htmlInput: {
                    style: addResultsInput,
                  },
                }}
                defaultValue=""
              ></TextField>
            </Box>

            <Box sx={addResultsTeamBox}>
              <TextField
                label=""
                name={`awayGoals_${fixture.id}`}
                slotProps={{
                  input: {
                    sx: addResultsInputBase,
                  },
                  htmlInput: {
                    style: addResultsInput,
                  },
                }}
                defaultValue=""
              ></TextField>
              <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
                <Typography sx={addResultsAwayTeamName}>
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
