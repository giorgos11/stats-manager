"use client";

import { addFixturesAuto } from "@/features/fixtures/actions/fixtures";
import {
  formControl,
  previewList,
  previewTitle,
  root,
} from "@/features/fixtures/components/CreateFixturesAuto/CreateFixturesAuto.styles";
import {
  formatActionFailureSnackbar,
  isActionFailureMessage,
} from "@/components/Snackbars/actionFailureMessage";
import { useSnackbar } from "@/components/Snackbars/useSnackbar.hook.client";
import { SubmitButton } from "@/components/SubmitButton/SubmitButton.component.client";
import { TournamentFormatOptions } from "@/features/fixtures/components/TournamentFormatOptions/TournamentFormatOptions.component.clent";
import { TTournamentFormat } from "@/features/fixtures/components/TournamentFormatOptions/TournamentFormatOptions.options";
import { UpcomingFixture } from "@/features/fixtures/components/UpcomingFixture/UpcomingFixture.component";
import { generateRoundRobinFixtures } from "@/features/fixtures/domain/generateRoundRobinFixtures";
import { IRootDictionary } from "@/types/dictionary";
import { Box, FormControl, Typography } from "@mui/material";
import { Participant } from "@prisma/client";
import Form from "next/form";
import { useActionState, useEffect, useMemo, useState } from "react";

interface ICreateFixturesAuto {
  participants: Participant[];
  tableId: string;
  dict: IRootDictionary;
}
export const CreateFixturesAuto = ({
  participants,
  tableId,
  dict,
}: ICreateFixturesAuto) => {
  const { showSnackbar } = useSnackbar();
  const [selected, setSelected] = useState<TTournamentFormat>("roundRobin");
  const [message, formAction, isPending] = useActionState(
    addFixturesAuto,
    null,
  );

  const onSelect = (format: TTournamentFormat) => {
    setSelected(format);
  };

  const rounds = selected === "twoRounds" ? 2 : 1;

  const previewFixtures = useMemo(() => {
    if (selected !== "roundRobin" && selected !== "twoRounds") {
      return [];
    }
    return generateRoundRobinFixtures({
      participants,
      tableId,
      rounds,
    });
  }, [participants, rounds, tableId, selected]);

  useEffect(() => {
    if (isActionFailureMessage(message)) {
      showSnackbar(
        formatActionFailureSnackbar(
          message,
          `${dict.errorMessages.somethingWentWrong} ${dict.errorMessages.tryAgain}`,
        ),
        true,
        "error",
      );
    }
  }, [
    isPending,
    message,
    showSnackbar,
    dict.errorMessages.somethingWentWrong,
    dict.errorMessages.tryAgain,
  ]);

  return (
    <Box sx={root}>
      <TournamentFormatOptions
        selected={selected}
        onSelect={onSelect}
        dict={dict}
      />

      {!!previewFixtures.length && (
        <>
          <Typography variant="body1" sx={previewTitle}>
            {dict.fixtures.previewFixtures}
          </Typography>

          <Box sx={previewList}>
            {previewFixtures.map((fixture) => (
              <UpcomingFixture
                key={fixture.id}
                fixture={fixture}
                participants={participants}
              />
            ))}
          </Box>
        </>
      )}
      <Form action={formAction}>
        <FormControl sx={formControl}>
          <input type="hidden" name="tableId" value={tableId} />
          <input type="hidden" name="rounds" value={rounds} />
          <SubmitButton disabled={!previewFixtures.length} />
        </FormControl>
      </Form>
    </Box>
  );
};
