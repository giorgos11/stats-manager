import { ActionErrorCode, raiseActionError } from "@/utils/actionErrors";
import { getUserByClerkID } from "@/utils/auth";
import { getTableById } from "@/utils/tables";
import { Tables, User } from "@prisma/client";

export async function assertTableOwner(tableId: string): Promise<{
  user: User;
  table: Tables;
}> {
  const user = await getUserByClerkID();
  if (!user) {
    raiseActionError({
      action: "assertTableOwner",
      code: ActionErrorCode.UNAUTHORIZED,
      message: "Unauthorized",
      context: { tableId },
    });
  }

  const table = await getTableById({ tableId });
  if (!table) {
    raiseActionError({
      action: "assertTableOwner",
      code: ActionErrorCode.NOT_FOUND,
      message: "Table not found",
      context: { tableId, userId: user.id },
    });
  }

  if (table.userId !== user.id) {
    raiseActionError({
      action: "assertTableOwner",
      code: ActionErrorCode.FORBIDDEN,
      message: "Not table owner",
      context: { tableId, userId: user.id },
    });
  }

  return { user, table };
}
