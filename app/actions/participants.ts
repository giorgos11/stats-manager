"use server";

import { defaultStatsPerType } from "@/constants/stats";
import { TStats } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";
import {
  getParticipantsByTableId,
  revalidateParticipantsByTableId,
} from "@/utils/participants";
import { getStatsByTableId, revalidateStatsByTableId } from "@/utils/stats";
import { getUserTables } from "@/utils/tables";

import { Participant } from "@prisma/client";
import { redirect } from "next/navigation";

type TParticipantsWithoutId = Omit<Participant, "id">;

export async function addParticipants(
  _currentState: string | null,
  formData: FormData,
) {
  const user = await getUserByClerkID();
  const tableId = formData.get("tableId") as string;

  if (!user) {
    throw new Error("User don't found");
  }

  try {
    const currentParticipants = await getParticipantsByTableId({ tableId });
    const currentStats = (await getStatsByTableId({ tableId })) as TStats[];

    const currentParticipantsNames = currentParticipants.map((participant) =>
      participant.name.toLocaleLowerCase(),
    );

    const tables = await getUserTables();
    const table = tables.find((table) => table.id === tableId);

    if (!table) {
      console.error("Not table owner");
      throw new Error("Not table owner");
    }

    const participants: string[] = [];
    for (const [key, value] of formData.entries()) {
      if (key.startsWith("participant_")) {
        if (
          currentParticipantsNames.includes(
            (value as string).trim().toLocaleLowerCase(),
          ) ||
          participants.includes((value as string).trim().toLocaleLowerCase())
        ) {
          continue;
        }
        participants.push((value as string).trim());
      }
    }

    const data: TParticipantsWithoutId[] = participants.map((participant) => ({
      name: participant as string,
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

    const initialStats = defaultStatsPerType[table.type as TTableType];

    const customTableCurrentStats = currentStats[0]?.stats ?? [];
    const initialCustomStats = customTableCurrentStats.map((stat) => ({
      name: stat.name,
      value: 0,
    }));

    const newParticipantsWithStats = newParticipants.map((participant) => ({
      tableId,
      stats: table.type === "custom" ? initialCustomStats : initialStats,
      participantId: participant.id,
    }));

    await prisma.stats.createMany({ data: newParticipantsWithStats });

    await revalidateParticipantsByTableId({ tableId });
    await revalidateStatsByTableId({ tableId });
  } catch (error) {
    console.error("Error creating table:", error);
    return "error";
  }
  redirect(`/${user?.username ?? user?.url}/${tableId}`);
}
