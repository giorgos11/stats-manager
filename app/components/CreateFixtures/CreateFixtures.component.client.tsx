import { addFixture } from "@/app/actions/fixtures";
import { p14 } from "@/constants/css";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { Participant } from "@prisma/client";
import { useTranslations } from "next-intl";
import Form from "next/form";
import { SubmitButton } from "../SubmitButton/SubmitButton.component.client";

interface ICreateFixtures {
  participants: Participant[];
  tableId: string;
}

export const CreateFixtures = ({ participants, tableId }: ICreateFixtures) => {
  const t = useTranslations();

  return (
    <Form action={addFixture}>
      <FormControl
        sx={{
          marginY: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          width: "300px",
        }}
      >
        <input type="hidden" name="tableId" value={tableId} />
        <FormControl>
          <InputLabel id="homeTeam">{`${t("fixtures.homeTeam")} *`}</InputLabel>
          <Select
            name="homeTeam"
            labelId="homeTeam"
            label={`${t("fixtures.homeTeam")} *`}
            defaultValue=""
            required
          >
            {participants.map((participant) => (
              <MenuItem
                key={participant.id}
                sx={{ fontSize: p14 }}
                value={participant.id}
              >
                {participant.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel id="awayTeam">{`${t("fixtures.awayTeam")} *`}</InputLabel>
          <Select
            name="awayTeam"
            labelId="awayTeam"
            label={`${t("fixtures.awayTeam")} *`}
            defaultValue=""
            required
          >
            {participants.map((participant) => (
              <MenuItem
                key={participant.id}
                sx={{ fontSize: p14 }}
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
