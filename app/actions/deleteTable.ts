"use server";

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
    const groupRootId = table.groupedWith || tableId;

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
    console.error("Error deleting table:", error);
    throw new Error("Error deleting table");
  }
  return { success: true };
}
