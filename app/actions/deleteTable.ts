"use server";

import { getUserByClerkID } from "@/utils/auth";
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
import { Tables } from "@prisma/client";
import { redirect } from "next/navigation";

export async function deleteTable(table: Tables) {
  const tableId = table.id;
  let user = null;
  try {
    user = await getUserByClerkID();
    if (!user) {
      console.error("User not found");
      throw new Error("Invalid user");
    }

    if (user.id !== table.userId) {
      console.error("User not table owner");
      throw new Error("Invalid user");
    }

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
    await revalidateTableAndGroupedTablesById({ tableId });
  } catch (error) {
    console.error("Error deleting table:", error);
    throw new Error("Error deleting table");
  }
  redirect(`/${user.url}`);
}
