"use server";

import { assertTableOwner } from "@/utils/authz";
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
  if (keys.includes("")) {
    throw new Error("errorMessages.noNameColumn");
  }
  const stats = keys.filter((key) => key !== "id" && key !== "participant");

  const data = stats.map((stat) => ({
    name: stat,
    value: updatedRow[stat],
  }));

  const existing = await prisma.stats.findUnique({
    where: {
      participantId: updatedRow.id,
    },
  });

  if (!existing) {
    throw new Error("Stats not found");
  }

  await assertTableOwner(existing.tableId);

  try {
    const updatedStats = await prisma.stats.update({
      where: {
        participantId: updatedRow.id,
      },
      data: {
        stats: data,
      },
    });
    await revalidateStatsByTableId({ tableId: updatedStats.tableId });
    return updatedRow;
  } catch (error) {
    console.error("Error on updating stats", error);
    throw new Error("Error on updating stats");
  }
}
