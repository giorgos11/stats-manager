"use server";

import { supportedTypes } from "@/constants/tableTypes";
import { TTableType } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";
import {
  getUserTables,
  revalidateProfileTables,
  revalidateTableAndGroupedTablesById,
  revalidateUserTablesById,
} from "@/utils/tables";

import { redirect, RedirectType } from "next/navigation";

export async function createTable(formData: FormData) {
  const name = formData.get("leagueName") as string;
  const season = formData.get("season") as string;
  const groupedWith = (formData.get("groupedWith") as string) ?? "";
  const type = formData.get("type") as string;

  if (!name || !season || !type) {
    throw new Error("Empty form data values");
  }

  if (!supportedTypes.includes(type as TTableType)) {
    throw new Error("Invalid type");
  }

  const user = await getUserByClerkID();
  if (!user) {
    throw new Error("Invalid user");
  }

  const tables = await getUserTables();

  const isDuplicate = tables.some(
    (table) =>
      table.type.toLocaleLowerCase() === type.toLocaleLowerCase() &&
      table.name.toLocaleLowerCase() === name.toLocaleLowerCase() &&
      table.season.toLocaleLowerCase() === season.toLocaleLowerCase(),
  );

  if (isDuplicate) {
    throw new Error("errorMessages.duplicateTable");
  }

  if (groupedWith) {
    const ownsGroupedTable = tables.some((table) => table.id === groupedWith);
    if (!ownsGroupedTable) {
      throw new Error("Not table owner");
    }
  }

  const data = {
    name,
    season,
    type,
    userId: user.id,
    groupedWith,
  };
  let table = { id: "" };
  try {
    table = await prisma.tables.create({ data });
    await revalidateProfileTables({ profileUrl: user.username ?? user.url });
    await revalidateUserTablesById();
    // if user grouped the new table we should revalidate the request that returns
    // grouped tables of that table
    await revalidateTableAndGroupedTablesById({ tableId: groupedWith });
  } catch (error) {
    console.error("Error creating table:", error);
    throw new Error("Failed to create the table. Please try again.");
  }
  redirect(
    `/${user.username ?? user.url}/${table.id}/participants`,
    RedirectType.push,
  );
}
