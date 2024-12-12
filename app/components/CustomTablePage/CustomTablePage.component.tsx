import { getUserByClerkID } from "@/utils/auth";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Tables } from "@prisma/client";
import { redirect } from "next/navigation";

interface ICustomTable {
  table: Tables;
  isAdmin: boolean;
}

export const CustomTablePage = async ({ table, isAdmin }: ICustomTable) => {
  const participants = await getParticipantsByTableId({ tableId: table.id });
  const stats = await getStatsByTableId({ tableId: table.id });
  const user = await getUserByClerkID();

  if (isAdmin) {
    console.log("table", table);
  }

  if (!participants.length)
    return redirect(`/${user?.url}/${table.id}/participants`);

  if (!stats.length) return redirect(`/${user?.url}/${table.id}/custom-stats`);

  return <>custom</>;
};
