import { getUserByClerkID } from "@/utils/auth";
import { getTableById } from "@/utils/tables";
import { Tables, User } from "@prisma/client";

export async function assertTableOwner(tableId: string): Promise<{
  user: User;
  table: Tables;
}> {
  const user = await getUserByClerkID();
  if (!user) {
    throw new Error("Unauthorized");
  }

  const table = await getTableById({ tableId });
  if (!table) {
    throw new Error("Table not found");
  }

  if (table.userId !== user.id) {
    throw new Error("Not table owner");
  }

  return { user, table };
}
