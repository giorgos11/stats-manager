"use server";

import { prisma } from "@/utils/db";
import { revalidateStatsByTableId } from "@/utils/stats";

export type TRow = {
  id: string;
  participant: string;
} & Record<string, string>;

export async function updateStats(updatedRow: TRow): Promise<TRow> {
  if (!updatedRow) {
    throw new Error("Invalid new row structure");
  }

  const keys = Object.keys(updatedRow);
  const getStats = keys.filter((key) => key !== "id" && key !== "participant");

  const data = getStats.map((stat) => ({
    name: stat,
    value: updatedRow[stat],
  }));

  try {
    const updatedStats = await prisma.stats.update({
      where: {
        participantId: updatedRow.id,
      },
      data: {
        stats: data,
      },
    });
    revalidateStatsByTableId({ tableId: updatedStats.tableId });
    return updatedRow;
  } catch (error) {
    console.error("Error on updating stats", error);
    throw new Error("Error on updating stats");
  }
}
