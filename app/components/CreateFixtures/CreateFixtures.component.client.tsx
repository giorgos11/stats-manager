import { addFixture } from "@/app/actions/fixtures";
import { p14 } from "@/constants/css";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { Participant } from "@prisma/client";
import Form from "next/form";
import { SubmitButton } from "../SubmitButton/SubmitButton.component.client";
import { useTranslation } from "../TranslationProvider/TranslationProvider.context";

interface ICreateFixtures {
  participants: Participant[];
  tableId: string;
}

export const CreateFixtures = ({ participants, tableId }: ICreateFixtures) => {
  const dict = useTranslation();

  return (
    <Form action={addFixture}>
      <FormControl
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          width: "300px",
        }}
      >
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
                sx={{ fontSize: p14 }}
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
