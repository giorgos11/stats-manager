"use client";

import { addFixturesAuto } from "@/app/actions/fixtures";
import { generateRoundRobinFixtures } from "@/app/components/CreateFixturesAuto/CreateFixturesAuto.service";
import { useSnackbar } from "@/app/components/Snackbars/useSnackbar.hook.client";
import { SubmitButton } from "@/app/components/SubmitButton/SubmitButton.component.client";
import { TournamentFormatOptions } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.component.clent";
import { TTournamentFormat } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.service";
import { UpcomingFixture } from "@/app/components/UpcomingFixture/UpcomingFixture.component";
import { redirectDelay } from "@/constants/redirections";
import { IRootDictionary } from "@/types/dictionary";
import { Box, FormControl, Typography } from "@mui/material";
import { Participant, User } from "@prisma/client";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";

interface ICreateFixturesAuto {
  participants: Participant[];
  tableId: string;
  dict: IRootDictionary;
  user: User;
}
export const CreateFixturesAuto = ({
  participants,
  tableId,
  dict,
  user,
}: ICreateFixturesAuto) => {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const [selected, setSelected] = useState<TTournamentFormat>("roundRobin");
  const [message, formAction, isPending] = useActionState(
    addFixturesAuto,
    null,
  );
  const wasPendingRef = useRef(false);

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
    if (isPending) {
      wasPendingRef.current = true;
      return;
    }

    if (!wasPendingRef.current) {
      return;
    }

    wasPendingRef.current = false;

    if (message === "success") {
      setTimeout(() => {
        router.push(`/${user?.username ?? user?.url}/${tableId}`);
      }, redirectDelay);
      return;
    }

    if (message === "error") {
      showSnackbar(
        `${dict.errorMessages.somethingWentWrong} ${dict.errorMessages.tryAgain}`,
        true,
        "error",
      );
    }
  }, [
    isPending,
    message,
    router,
    showSnackbar,
    dict.errorMessages.somethingWentWrong,
    dict.errorMessages.tryAgain,
    user?.username,
    user?.url,
    tableId,
  ]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: "360px",
        paddingBottom: "24px",
      }}
    >
      <TournamentFormatOptions
        selected={selected}
        onSelect={onSelect}
        dict={dict}
      />

      {!!previewFixtures.length && (
        <>
          <Typography
            variant="body1"
            sx={{ textAlign: "center", display: "block", my: "24px" }}
          >
            {dict.fixtures.previewFixtures}
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
            }}
          >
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
        <FormControl sx={{ width: "100%" }}>
          <input type="hidden" name="tableId" value={tableId} />
          <input type="hidden" name="rounds" value={rounds} />
          <SubmitButton disabled={!previewFixtures.length} />
        </FormControl>
      </Form>
    </Box>
  );
};
