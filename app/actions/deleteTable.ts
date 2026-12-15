"use server";

import { getGroupRootId } from "@/domain/tables/groupRoot";
import {
  ActionErrorCode,
  ActionError,
  raiseActionError,
} from "@/utils/actionErrors";
import { assertTableOwner } from "@/utils/authz";
import { prisma } from "@/utils/db";
import { revalidateFixturesByTableId } from "@/utils/fixtures";
import { revalidateParticipantsByTableId } from "@/utils/participants";
import { revalidateStatsByTableId } from "@/utils/stats";
import {
  revalidateGroupedTablesById,
  revalidateProfileTables,
  revalidateTableAndGroupedTablesById,
  revalidateTableById,
  revalidateUserTablesById,
} from "@/utils/tables";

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
