"use server";

import { buildInitialStatsForType } from "@/domain/participants/initialStats";
import { collectUniqueParticipantNames } from "@/domain/participants/participantNames";
import { TStats } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import { toActionFailure } from "@/utils/actionErrors";
import { assertTableOwner } from "@/utils/authz";
import { prisma } from "@/utils/db";
import {
  getParticipantsByTableId,
  revalidateParticipantsByTableId,
} from "@/utils/participants";
import { getStatsByTableId, revalidateStatsByTableId } from "@/utils/stats";

import { Participant } from "@prisma/client";
import { redirect } from "next/navigation";

type TParticipantsWithoutId = Omit<Participant, "id">;

export async function addParticipants(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;

  const { user, table } = await assertTableOwner(tableId);

  try {
    const currentParticipants = await getParticipantsByTableId({ tableId });
    const currentStats = (await getStatsByTableId({ tableId })) as TStats[];

    const submittedNames: string[] = [];
    for (const [key, value] of formData.entries()) {
      if (key.startsWith("participant_")) {
        submittedNames.push(value as string);
      }
    }

    const participants = collectUniqueParticipantNames({
      existingNames: currentParticipants.map((participant) => participant.name),
      submittedNames,
    });

    const data: TParticipantsWithoutId[] = participants.map((participant) => ({
      name: participant,
      tableId,
    }));

    await prisma.participant.createMany({ data });

    const allParticipants = await prisma.participant.findMany({
      where: {
        tableId,
      },
    });

    const newParticipants = allParticipants.filter((participant) => {
      return participants.includes(participant.name);
    });

    const initialStats = buildInitialStatsForType({
      tableType: table.type as TTableType,
      existingCustomStats: currentStats[0]?.stats ?? [],
    });

    const newParticipantsWithStats = newParticipants.map((participant) => ({
      tableId,
      stats: initialStats,
      participantId: participant.id,
    }));

    await prisma.stats.createMany({ data: newParticipantsWithStats });

    await revalidateParticipantsByTableId({ tableId });
    await revalidateStatsByTableId({ tableId });
  } catch (error) {
    return toActionFailure("addParticipants", error, { tableId });
  }
  redirect(`/${user.username ?? user.url}/${tableId}`);
}
