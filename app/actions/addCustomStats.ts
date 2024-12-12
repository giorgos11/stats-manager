"use server";

import { prisma } from "@/utils/db";
import { getParticipantsByTableId } from "@/utils/participants";
import { revalidateStatsByTableId } from "@/utils/stats";

type TStat = {
  name: string;
  value: number;
};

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

  const stats: TStat[] = [];
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("stat_")) {
      stats.push({ name: value as string, value: 0 });
    }
  }

  const data: TStatsData[] = participants.map((participant) => ({
    stats,
    tableId,
    participantId: participant.id,
  }));

  try {
    await prisma.stats.createMany({ data });
    revalidateStatsByTableId({ tableId });

    return "success";
  } catch (error) {
    console.error("Error creating table:", error);
    return "error";
  }
}
