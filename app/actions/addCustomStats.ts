"use server";

import { TStat } from "@/types/stats";
import { prisma } from "@/utils/db";
import { getParticipantsByTableId } from "@/utils/participants";
import { revalidateStatsByTableId } from "@/utils/stats";
import { getUserTables } from "@/utils/tables";

type TStatsData = {
  tableId: string;
  participantId: string;
  stats: TStat[];
};

export async function addCustomStats(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;
  const participants = await getParticipantsByTableId({ tableId });

  const tables = await getUserTables();

  const isTableOwner = !!tables.find((table) => table.id === tableId);

  if (!isTableOwner) {
    console.error("Not table owner");
    throw new Error("Not table owner");
  }

  const stats: TStat[] = [];
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("stat_")) {
      stats.push({ name: value as string, value: 0 });
    }
  }

  const data: TStatsData[] = participants.map((participant) => ({
    stats, //TODO: add old stats to give user the ability to add stats?
    tableId,
    participantId: participant.id,
  }));

  try {
    await prisma.stats.createMany({ data });
    revalidateStatsByTableId({ tableId });

    return "success";
  } catch (error) {
    console.error("Error adding custom stats:", error);
    return "error";
  }
}
