"use server";

import { supportedTypes, TTableTape } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";
import {
  revalidateProfileTables,
  revalidateUserTablesById,
} from "@/utils/tables";

import { redirect } from "next/navigation";

export async function createTable(formData: FormData) {
  const name = formData.get("leagueName");
  const season = formData.get("season");
  const groupedWith = formData.get("groupedWith");
  const type = formData.get("type");

  if (
    typeof name !== "string" ||
    typeof season !== "string" ||
    typeof type !== "string"
  ) {
    throw new Error("Invalid form data values");
  }

  if (!supportedTypes.includes(type as TTableTape)) {
    throw new Error("Invalid type");
  }

  const data: any = { name, season };
  if (typeof groupedWith === "string" && groupedWith.trim() !== "") {
    data.groupedWith = groupedWith;
  }

  try {
    await prisma.tables.create({ data });
    const user = await getUserByClerkID();
    await revalidateProfileTables({ profileUrl: user?.url ?? "" });
    await revalidateUserTablesById();

    redirect(`/${user?.id}`);
  } catch (error) {
    console.error("Error creating table:", error);
    throw new Error("Failed to create the table. Please try again.");
  }
}
