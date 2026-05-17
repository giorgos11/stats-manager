import { addParticipants } from "@/app/actions/participants";
import { useSnackbar } from "@/app/components/Snackbars/useSnackbar.hook.client";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";
import { redirectDelay } from "@/constants/redirections";
import { User } from "@prisma/client";
import { useRouter } from "next/navigation";
import {
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";

interface IAddParticipantsService {
  tableId: string;
  user: User;
}

export const useAddParticipantsService = ({
  tableId,
  user,
}: IAddParticipantsService) => {
  const router = useRouter();
  const dict = useTranslation();
  const [name, setName] = useState("");
  const [participants, setParticipants] = useState<string[]>([]);

  const { showSnackbar } = useSnackbar();

  const [message, formAction, isPending] = useActionState(
    addParticipants,
    null,
  );
  const wasPendingRef = useRef(false);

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
    tableId,
    user?.username,
    user?.url,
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
