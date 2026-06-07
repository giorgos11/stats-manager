"use client";

import { addResults } from "@/app/actions/fixtures";
import {
  addResultsInputBaseSx,
  addResultsInputSx,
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
      <FormControl sx={{ display: "flex", gap: "16px" }}>
        {upcomingFixtures.map((fixture) => (
          <Box key={fixture.id} sx={{ display: "flex", gap: "16px" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between ",
                flex: 0.5,
                gap: "16px",
              }}
            >
              <Tooltip title={participantsNameMap[fixture.homeTeamId]}>
                <Typography
                  sx={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    width: { xs: "110px", md: "160px" },
                  }}
                >
                  {participantsNameMap[fixture.homeTeamId]}
                </Typography>
              </Tooltip>
              <TextField
                label=""
                name={`homeGoals_${fixture.id}`}
                slotProps={{
                  input: {
                    sx: addResultsInputBaseSx,
                  },
                  htmlInput: {
                    style: addResultsInputSx,
                  },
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
                gap: "16px",
              }}
            >
              <TextField
                label=""
                name={`awayGoals_${fixture.id}`}
                slotProps={{
                  input: {
                    sx: addResultsInputBaseSx,
                  },
                  htmlInput: {
                    style: addResultsInputSx,
                  },
                }}
                defaultValue=""
              ></TextField>
              <Tooltip title={participantsNameMap[fixture.awayTeamId]}>
                <Typography
                  sx={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    width: { xs: "110px", md: "160px" },
                    textAlign: "right",
                  }}
                >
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
