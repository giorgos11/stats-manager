"use client";

import { CreateFixturesAuto } from "@/app/components/CreateFixturesAuto/CreateFixturesAuto.component.client";
import { CreateFixturesManual } from "@/app/components/CreateFixturesManual/CreateFixturesManual.component.client";
import { IRootDictionary } from "@/types/dictionary";
import { TFixture } from "@/types/fixtues";
import { Box, Chip } from "@mui/material";
import { Participant, User } from "@prisma/client";
import { useEffect, useState } from "react";

type TFixtureMode = "auto" | "manual";

interface ICreateFixtures {
  fixtures: TFixture[];
  participants: Participant[];
  tableId: string;
  dict: IRootDictionary;
  user: User;
}

export const CreateFixtures = ({
  fixtures,
  participants,
  tableId,
  dict,
  user,
}: ICreateFixtures) => {
  const isFixturesGenerated = fixtures.length > 0;
  const defaultMode = isFixturesGenerated ? "manual" : "auto";
  const [mode, setMode] = useState<TFixtureMode>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        width: "100%",
      }}
    >
      <Box
        role="group"
        aria-label={dict.fixtures.create}
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          justifyContent: "center",
        }}
      >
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
          user={user}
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
