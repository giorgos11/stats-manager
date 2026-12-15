"use client";

import { addFixture } from "@/features/fixtures/actions/fixtures";
import {
  formControl,
  menuItem,
} from "@/features/fixtures/components/CreateFixturesManual/CreateFixturesManual.styles";
import {
  formatActionFailureSnackbar,
  isActionFailureMessage,
} from "@/components/Snackbars/actionFailureMessage";
import { useSnackbar } from "@/components/Snackbars/useSnackbar.hook.client";
import { SubmitButton } from "@/components/SubmitButton/SubmitButton.component.client";
import { IRootDictionary } from "@/types/dictionary";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { Participant } from "@prisma/client";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

interface ICreateFixtures {
  participants: Participant[];
  tableId: string;
  dict: IRootDictionary;
}

export const CreateFixturesManual = ({
  participants,
  tableId,
  dict,
}: ICreateFixtures) => {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();

  const [message, formAction, isPending] = useActionState(addFixture, null);

  useEffect(() => {
    if (message === "success" && !isPending) {
      router.refresh();
      showSnackbar(
        dict.fixtures.createdSuccessfully || "Fixture created successfully",
        false,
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
    router,
    showSnackbar,
    dict.errorMessages.somethingWentWrong,
    dict.errorMessages.tryAgain,
    dict.fixtures.createdSuccessfully,
  ]);

  return (
    <Form action={formAction}>
      <FormControl sx={formControl}>
        <input type="hidden" name="tableId" value={tableId} />
        <FormControl>
          <InputLabel id="homeTeam">{`${dict.fixtures.homeTeam} *`}</InputLabel>
          <Select
            name="homeTeam"
            labelId="homeTeam"
            label={`${dict.fixtures.homeTeam} *`}
            defaultValue=""
            required
          >
            {participants.map((participant) => (
              <MenuItem
                key={participant.id}
                sx={menuItem}
                value={participant.id}
              >
                {participant.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel id="awayTeam">{`${dict.fixtures.awayTeam} *`}</InputLabel>
          <Select
            name="awayTeam"
            labelId="awayTeam"
            label={`${dict.fixtures.awayTeam} *`}
            defaultValue=""
            required
          >
            {participants.map((participant) => (
              <MenuItem
                key={participant.id}
                sx={menuItem}
                value={participant.id}
              >
                {participant.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <SubmitButton />
      </FormControl>
    </Form>
  );
};
