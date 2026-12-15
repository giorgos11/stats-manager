"use client";

import { addParticipants } from "@/features/participants/actions/participants";
import {
  formatActionFailureSnackbar,
  isActionFailureMessage,
} from "@/components/Snackbars/actionFailureMessage";
import { useSnackbar } from "@/components/Snackbars/useSnackbar.hook.client";
import { useTranslation } from "@/components/TranslationProvider/TranslationProvider.context";
import {
  useActionState,
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";

export const useAddParticipants = () => {
  const dict = useTranslation();
  const [name, setName] = useState("");
  const [participants, setParticipants] = useState<string[]>([]);

  const { showSnackbar } = useSnackbar();

  const [message, formAction, isPending] = useActionState(
    addParticipants,
    null,
  );

  const commitDraft = useCallback(() => {
    if (!name.trim()) return;
    setParticipants((prev) => [...prev, name.trim()]);
    setName("");
  }, [name, setParticipants]);

  const deleteParticipant = useCallback((index: number) => {
    setParticipants((prev) => prev.filter((_p, i) => i !== index));
  }, []);

  const onChangeParticipantName = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setName(e.target.value);
    },
    [],
  );

  const handleKeyDownParticipantName = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commitDraft();
      }
    },
    [commitDraft],
  );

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

  return {
    formAction,
    isPending,
    participants,
    name,
    setParticipants,
    onChangeParticipantName,
    commitDraft,
    deleteParticipant,
    handleKeyDownParticipantName,
  };
};
