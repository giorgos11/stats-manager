"use server";

import { prisma } from "@/utils/db";
import { revalidateParticipantsByTableId } from "@/utils/participants";

import { Participant } from "@prisma/client";

type ParticipantsWithoutId = Omit<Participant, "id">;

export async function addParticipants(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;

  const participants = [];
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("participant_")) {
      participants.push(value);
    }
  }

  console.log("Received participants:", participants);

  const data: ParticipantsWithoutId[] = participants.map((participant) => ({
    name: participant as string,
    tableId,
  }));

  try {
    await prisma.participant.createMany({ data });
    revalidateParticipantsByTableId({ tableId });

    return "success";
  } catch (error) {
    console.error("Error creating table:", error);
    return "error";
  }
}
