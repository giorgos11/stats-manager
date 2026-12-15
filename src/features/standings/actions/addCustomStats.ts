"use server";

import { TStat, TStats } from "@/types/stats";
import {
  ActionErrorCode,
  raiseActionError,
  toActionFailure,
} from "@/utils/actionErrors";
import { assertTableOwner } from "@/utils/authz";
import { prisma } from "@/utils/db";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId, revalidateStatsByTableId } from "@/utils/stats";

export async function addCustomStats(
  _currentState: string | null,
  formData: FormData,
) {
  const tableId = formData.get("tableId") as string;

  const { table } = await assertTableOwner(tableId);

  if (table.type !== "custom") {
    raiseActionError({
      action: "addCustomStats",
      code: ActionErrorCode.VALIDATION,
      message: "Table type is not custom",
      context: { tableId, type: table.type },
    });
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
    return toActionFailure("addCustomStats", error, { tableId });
  }
}
