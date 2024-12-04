"use server";

import { supportedTypes } from "@/constants/tableTapes";
import { TTableTape } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";
import {
  getUserTables,
  revalidateProfileTables,
  revalidateUserTablesById,
} from "@/utils/tables";
import { Tables } from "@prisma/client";

import { redirect } from "next/navigation";

type TablesWithoutId = Omit<Tables, "id">;

export async function createTable(formData: FormData) {
  const name = formData.get("leagueName") as string;
  const season = formData.get("season") as string;
  const groupedWith = (formData.get("groupedWith") as string) ?? "";
  const type = formData.get("type") as string;

  if (!name || !season || !type) {
    throw new Error("Empty form data values");
  }

  if (!supportedTypes.includes(type as TTableTape)) {
    throw new Error("Invalid type");
  }

  const user = await getUserByClerkID();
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

  if (!user) {
    throw new Error("Invalid user");
  }

  const data: TablesWithoutId = {
    name,
    season,
    type,
    userId: user.id,
    groupedWith,
  };

  if (typeof groupedWith === "string" && groupedWith.trim() !== "") {
    data.groupedWith = groupedWith;
  }

  try {
    await prisma.tables.create({ data });
    await revalidateProfileTables({ profileUrl: user.url });
    await revalidateUserTablesById();

    redirect(`/${user.url}`);
  } catch (error) {
    console.error("Error creating table:", error);
    throw new Error("Failed to create the table. Please try again.");
  }
}
