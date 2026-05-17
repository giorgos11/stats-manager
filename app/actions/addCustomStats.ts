"use server";

import { TStat, TStats } from "@/types/stats";
import { prisma } from "@/utils/db";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId, revalidateStatsByTableId } from "@/utils/stats";
import { getUserTables } from "@/utils/tables";

export async function addCustomStats(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;

  const tables = await getUserTables();

  const table = tables.find((table) => table.id === tableId);

  if (!table) {
    console.error("Not table owner");
    throw new Error("Not table owner");
  }

  if (table.type !== "custom") {
    console.error("Table type is not custom");
    throw new Error("Table type is not custom");
  }

  const participants = await getParticipantsByTableId({ tableId });
  const currentStats = (await getStatsByTableId({ tableId })) as TStats[];

  const stats: TStat[] = [];
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("stat_")) {
      stats.push({ name: (value as string).trim(), value: 0 });
    }
  }
  try {
    const statsUpdates = participants.map((participant) => {
      const participantCurrentStats = currentStats.find(
        (stat) => stat.participantId === participant.id,
      );
      const validStats =
        participantCurrentStats?.stats.filter((stat) => stat.name) ?? [];

      return prisma.stats.update({
        where: { tableId, participantId: participant.id },
        data: { stats: [...validStats, ...stats] },
      });
    });

    await Promise.all(statsUpdates);

    await revalidateStatsByTableId({ tableId });

    return "success";
  } catch (error) {
    console.error("Error adding custom stats:", error);
    return "error";
  }
}
