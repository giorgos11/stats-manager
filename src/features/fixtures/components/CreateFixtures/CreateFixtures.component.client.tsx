"use client";

import {
  modeSelector,
  root,
} from "@/features/fixtures/components/CreateFixtures/CreateFixtures.styles";
import { CreateFixturesAuto } from "@/features/fixtures/components/CreateFixturesAuto/CreateFixturesAuto.component.client";
import { CreateFixturesManual } from "@/features/fixtures/components/CreateFixturesManual/CreateFixturesManual.component.client";
import { IRootDictionary } from "@/types/dictionary";
import { TFixture } from "@/types/fixtues";
import { Box, Chip } from "@mui/material";
import { Participant } from "@prisma/client";
import { useEffect, useState } from "react";

type TFixtureMode = "auto" | "manual";

interface ICreateFixtures {
  fixtures: TFixture[];
  participants: Participant[];
  tableId: string;
  dict: IRootDictionary;
}

export const CreateFixtures = ({
  fixtures,
  participants,
  tableId,
  dict,
}: ICreateFixtures) => {
  const isFixturesGenerated = fixtures.length > 0;
  const defaultMode = isFixturesGenerated ? "manual" : "auto";
  const [mode, setMode] = useState<TFixtureMode>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  return (
    <Box sx={root}>
      <Box role="group" aria-label={dict.fixtures.create} sx={modeSelector}>
        <Chip
          label={dict.fixtures.generateFromFormat}
          onClick={() => setMode("auto")}
          color={mode === "auto" ? "primary" : "default"}
          variant={mode === "auto" ? "filled" : "outlined"}
          aria-pressed={mode === "auto"}
          disabled={isFixturesGenerated}
        />
        <Chip
          label={dict.fixtures.addManually}
          onClick={() => setMode("manual")}
          color={mode === "manual" ? "primary" : "default"}
          variant={mode === "manual" ? "filled" : "outlined"}
          aria-pressed={mode === "manual"}
        />
      </Box>
      {mode === "auto" ? (
        <CreateFixturesAuto
          participants={participants}
          tableId={tableId}
          dict={dict}
        />
      ) : (
        <CreateFixturesManual
          participants={participants}
          tableId={tableId}
          dict={dict}
        />
      )}
    </Box>
  );
};
