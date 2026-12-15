"use server";

import { ActionErrorCode, raiseActionError } from "@/lib/actionErrors";
import { assertTableOwner } from "@/lib/authz";
import { prisma } from "@/services/db";
import { revalidateStatsByTableId } from "@/lib/stats";

export type TRow = {
  id: string;
  participant: string;
} & Record<string, string>;

export async function updateStats(updatedRow: TRow): Promise<TRow> {
  if (!updatedRow) {
    raiseActionError({
      action: "updateStats",
      code: ActionErrorCode.VALIDATION,
      message: "Invalid new row structure",
    });
  }

  const keys = Object.keys(updatedRow);
  if (keys.includes("")) {
    raiseActionError({
      action: "updateStats",
      code: ActionErrorCode.VALIDATION,
      message: "errorMessages.noNameColumn",
      context: { participantId: updatedRow.id },
    });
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
    raiseActionError({
      action: "updateStats",
      code: ActionErrorCode.NOT_FOUND,
      message: "Stats not found",
      context: { participantId: updatedRow.id },
    });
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
    raiseActionError({
      action: "updateStats",
      code: ActionErrorCode.UNEXPECTED,
      message: "Error on updating stats",
      cause: error,
      context: {
        participantId: updatedRow.id,
        tableId: existing.tableId,
      },
    });
  }
}
