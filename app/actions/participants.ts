"use server";

import { prisma } from "@/utils/db";
import { revalidateParticipantsByTableId } from "@/utils/participants";
import { getUserTables } from "@/utils/tables";

import { Participant } from "@prisma/client";

type ParticipantsWithoutId = Omit<Participant, "id">;

export async function addParticipants(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;

  const tables = await getUserTables();

  const isTableOwner = !!tables.find((table) => table.id === tableId);

  if (!isTableOwner) {
    console.error("Not table owner");
    throw new Error("Not table owner");
  }

  const participants = [];
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("participant_")) {
      participants.push(value);
    }
  }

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
