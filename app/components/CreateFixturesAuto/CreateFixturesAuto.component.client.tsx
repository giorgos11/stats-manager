"use client";

import { SubmitButton } from "@/app/components/SubmitButton/SubmitButton.component.client";
import { TournamentFormatOptions } from "@/app/components/TournamentFormatOptions/TournamentFormatOptions.component.clent";
import { IRootDictionary } from "@/types/dictionary";
import { Box, Typography } from "@mui/material";
import { Participant } from "@prisma/client";
import { useState } from "react";

type TTournamentFormat = "roundRobin" | "singleElim" | "doubleElim";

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
      <SubmitButton />

      <Typography
        variant="body1"
        sx={{ textAlign: "center", display: "block", my: "24px" }}
      >
        {dict.fixtures.previewFixtures}
      </Typography>
    </Box>
  );
};
