"use client";

import { generateRoundRobinFixtures } from "@/app/components/CreateFixturesAuto/CreateFixturesAuto.service";
import { SubmitButton } from "@/app/components/SubmitButton/SubmitButton.component.client";
import { TournamentFormatOptions } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.component.clent";
import { TTournamentFormat } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.service";
import { UpcomingFixture } from "@/app/components/UpcomingFixture/UpcomingFixture.component";
import { IRootDictionary } from "@/types/dictionary";
import { Box, Typography } from "@mui/material";
import { Participant } from "@prisma/client";
import { useMemo, useState } from "react";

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
  const [selected, setSelected] = useState<TTournamentFormat>("roundRobin");

  const onSelect = (format: TTournamentFormat) => {
    setSelected(format);
  };

  const previewFixtures = useMemo(() => {
    if (selected !== "roundRobin" && selected !== "twoRounds") {
      return [];
    }
    return generateRoundRobinFixtures({
      participants,
      tableId,
      rounds: selected === "roundRobin" ? 1 : 2,
    });
  }, [participants, selected, tableId]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: "360px",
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
      <SubmitButton />
    </Box>
  );
};
