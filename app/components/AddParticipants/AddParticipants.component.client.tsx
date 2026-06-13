"use client";

import AddIcon from "@mui/icons-material/Add";
import {
  Box,
  Button,
  FormControl,
  InputBase,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { User } from "@prisma/client";
import Form from "next/form";
import { ParticipantCard } from "@/app/components/ParticipantCard/ParticipantCard.component";
import { ParticipantCardDeleteAction } from "@/app/components/ParticipantCard/ParticipantCardDeleteAction.component.client";
import { SubmitButton } from "@/app/components/SubmitButton/SubmitButton.component.client";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";
import {
  addParticipantsAddButton,
  addParticipantsFormControl,
  addParticipantsInputBase,
  addParticipantsInputPaper,
  addParticipantsRosterCount,
  addParticipantsRosterHeaderStack,
  addParticipantsRosterTitle,
  addParticipantsRoot,
} from "@/app/components/AddParticipants/AddParticipants.styles";
import { useAddParticipantsService } from "@/app/components/AddParticipants/AddParticipants.service";

interface IAddParticipants {
  tableId: string;
  user: User;
}

export const AddParticipants = ({ tableId, user }: IAddParticipants) => {
  const dict = useTranslation();

  const {
    formAction,
    isPending,
    participants,
    name,
    onChangeParticipantName,
    commitDraft,
    deleteParticipant,
    handleKeyDownParticipantName,
  } = useAddParticipantsService({ tableId, user });

  return (
    <Box sx={addParticipantsRoot}>
      <Form action={formAction}>
        <input type="hidden" name="tableId" value={tableId} />
        {participants.map((participant, index) => (
          <input
            key={`participant_${index}_${participant}`}
            type="hidden"
            name={`participant_${index}`}
            value={participant}
          />
        ))}

        <FormControl sx={addParticipantsFormControl}>
          <Paper elevation={0} sx={addParticipantsInputPaper}>
            <InputBase
              sx={addParticipantsInputBase}
              placeholder={dict.participants.placeholder}
              value={name}
              onChange={onChangeParticipantName}
              onKeyDown={handleKeyDownParticipantName}
              autoComplete="off"
            />
            <Button
              type="button"
              variant="contained"
              disableElevation
              onClick={commitDraft}
              aria-label={dict.participants.add}
              sx={addParticipantsAddButton}
            >
              <AddIcon />
            </Button>
          </Paper>

          <Stack direction="row" sx={addParticipantsRosterHeaderStack}>
            <Typography
              component="span"
              variant="h6"
              sx={addParticipantsRosterTitle}
            >
              {dict.participants.yourRoster}
            </Typography>
            <Typography
              variant="h6"
              color="primary"
              sx={addParticipantsRosterCount}
            >
              {participants.length}
            </Typography>
          </Stack>

          <Stack
            spacing={1.25}
            sx={{ minHeight: participants.length > 0 ? "auto" : 0 }}
          >
            {participants.map((name, index) => (
              <ParticipantCard
                key={`${index}-${name}`}
                name={name}
                index={index}
                subtitle={`${dict.participants.label} · #${index + 1}`}
              >
                <ParticipantCardDeleteAction
                  ariaLabel={dict.delete}
                  onClick={() => deleteParticipant(index)}
                />
              </ParticipantCard>
            ))}
          </Stack>

          <SubmitButton disabled={isPending || participants.length === 0} />
        </FormControl>
      </Form>
    </Box>
  );
};
