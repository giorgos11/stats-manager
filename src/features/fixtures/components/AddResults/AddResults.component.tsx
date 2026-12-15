"use client";

import { addResults } from "@/features/fixtures/actions/fixtures";
import { addResultsFormControl } from "@/features/fixtures/components/AddResults/AddResults.styles";
import { FixtureRow } from "@/features/fixtures/components/FixtureRow/FixtureRow.component";
import {
  formatActionFailureSnackbar,
  isActionFailureMessage,
} from "@/components/Snackbars/actionFailureMessage";
import { useSnackbar } from "@/components/Snackbars/useSnackbar.hook.client";
import { SubmitButton } from "@/components/SubmitButton/SubmitButton.component.client";
import { useTranslation } from "@/components/TranslationProvider/TranslationProvider.context";
import { FormControl } from "@mui/material";
import { Fixtures, Participant } from "@prisma/client";
import Form from "next/form";
import { Fragment, useActionState, useEffect } from "react";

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
  const { showSnackbar } = useSnackbar();
  const dict = useTranslation();

  const [message, formAction, isPending] = useActionState(addResults, null);

  useEffect(() => {
    if (message === "success" && !isPending) {
      showSnackbar(
        dict.results.addedSuccessfully || "Results added successfully",
        true,
        "success",
      );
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
  }, [
    isPending,
    message,
    showSnackbar,
    dict.errorMessages.somethingWentWrong,
    dict.errorMessages.tryAgain,
    dict.results.addedSuccessfully,
  ]);

  if (!upcomingFixtures.length) {
    return null;
  }

  return (
    <Form action={formAction}>
      <input type="hidden" name="tableId" value={tableId} />
      <FormControl sx={addResultsFormControl}>
        {upcomingFixtures.map((fixture) => (
          <Fragment key={fixture.id}>
            <FixtureRow fixture={fixture} participants={participants} />
          </Fragment>
        ))}
        <SubmitButton />
      </FormControl>
    </Form>
  );
};
