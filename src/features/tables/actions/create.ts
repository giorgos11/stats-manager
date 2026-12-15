"use server";

import { supportedTypes } from "@/constants/tableTypes";
import {
  isDuplicateTableIdentity,
  ownsGroupedTable,
} from "@/features/tables/domain/tableIdentity";
import { TTableType } from "@/types/tableType";
import {
  ActionErrorCode,
  ActionError,
  raiseActionError,
} from "@/lib/actionErrors";
import { getUserByClerkID } from "@/services/auth";
import { prisma } from "@/services/db";
import {
  getUserTables,
  revalidateProfileTables,
  revalidateTableAndGroupedTablesById,
  revalidateUserTablesById,
} from "@/lib/tables";
import { Prisma } from "@prisma/client";
import { redirect, RedirectType } from "next/navigation";

export async function createTable(formData: FormData) {
  const name = formData.get("leagueName") as string;
  const season = formData.get("season") as string;
  const groupedWith = (formData.get("groupedWith") as string) ?? "";
  const type = formData.get("type") as string;

  if (!name || !season || !type) {
    raiseActionError({
      action: "createTable",
      code: ActionErrorCode.VALIDATION,
      message: "Empty form data values",
    });
  }

  if (!supportedTypes.includes(type as TTableType)) {
    raiseActionError({
      action: "createTable",
      code: ActionErrorCode.VALIDATION,
      message: "Invalid type",
      context: { type },
    });
  }

  const user = await getUserByClerkID();
  if (!user) {
    raiseActionError({
      action: "createTable",
      code: ActionErrorCode.UNAUTHORIZED,
      message: "Invalid user",
    });
  }

  const tables = await getUserTables();

  if (
    isDuplicateTableIdentity(tables, {
      type,
      name,
      season,
    })
  ) {
    raiseActionError({
      action: "createTable",
      code: ActionErrorCode.CONFLICT,
      message: "errorMessages.duplicateTable",
      context: { name, season, type, userId: user.id },
    });
  }

  if (
    !ownsGroupedTable(
      tables.map((table) => table.id),
      groupedWith,
    )
  ) {
    raiseActionError({
      action: "createTable",
      code: ActionErrorCode.FORBIDDEN,
      message: "Not table owner",
      context: { groupedWith, userId: user.id },
    });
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
    await revalidateTableAndGroupedTablesById({ tableId: groupedWith });
  } catch (error) {
    if (error instanceof ActionError) {
      throw error;
    }
    // Race: two creates with the same userId+name+season+type
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      raiseActionError({
        action: "createTable",
        code: ActionErrorCode.CONFLICT,
        message: "errorMessages.duplicateTable",
        cause: error,
        context: { name, season, type, userId: user.id },
      });
    }
    raiseActionError({
      action: "createTable",
      code: ActionErrorCode.UNEXPECTED,
      message: "Failed to create the table. Please try again.",
      cause: error,
      context: { userId: user.id, type },
    });
  }
  redirect(
    `/${user.username ?? user.url}/${table.id}/participants`,
    RedirectType.push,
  );
}
