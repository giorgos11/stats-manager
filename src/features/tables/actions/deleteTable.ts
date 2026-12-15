"use server";

import { getGroupRootId } from "@/features/tables/domain/groupRoot";
import {
  ActionErrorCode,
  ActionError,
  raiseActionError,
} from "@/lib/actionErrors";
import { assertTableOwner } from "@/lib/authz";
import { prisma } from "@/services/db";
import { revalidateFixturesByTableId } from "@/lib/fixtures";
import { revalidateParticipantsByTableId } from "@/lib/participants";
import { revalidateStatsByTableId } from "@/lib/stats";
import {
  revalidateGroupedTablesById,
  revalidateProfileTables,
  revalidateTableAndGroupedTablesById,
  revalidateTableById,
  revalidateUserTablesById,
} from "@/lib/tables";

export async function deleteTable(tableId: string) {
  try {
    const { user, table } = await assertTableOwner(tableId);
    const groupRootId = getGroupRootId(table);

    await prisma.stats.deleteMany({
      where: {
        tableId,
      },
    });
    await revalidateStatsByTableId({ tableId });

    await prisma.fixtures.deleteMany({
      where: {
        tableId,
      },
    });
    await revalidateFixturesByTableId({ tableId });

    await prisma.participant.deleteMany({
      where: {
        tableId,
      },
    });
    await revalidateParticipantsByTableId({ tableId });

    // Children store the parent's id in groupedWith. Clear that before delete
    // so they are not left pointing at a missing table.
    await prisma.tables.updateMany({
      where: { groupedWith: tableId },
      data: { groupedWith: null },
    });

    await prisma.tables.delete({
      where: {
        id: tableId,
      },
    });
    await revalidateProfileTables({ profileUrl: user.username ?? user.url });
    await revalidateUserTablesById();

    await revalidateTableById({ tableId });
    await revalidateGroupedTablesById({ tableId });
    await revalidateGroupedTablesById({ tableId: groupRootId });
    await revalidateTableAndGroupedTablesById({ tableId });
    if (groupRootId !== tableId) {
      await revalidateTableAndGroupedTablesById({ tableId: groupRootId });
    }
  } catch (error) {
    if (error instanceof ActionError) {
      throw error;
    }
    raiseActionError({
      action: "deleteTable",
      code: ActionErrorCode.UNEXPECTED,
      message: "Error deleting table",
      cause: error,
      context: { tableId },
    });
  }
  return { success: true };
}
