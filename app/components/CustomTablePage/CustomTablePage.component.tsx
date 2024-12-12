import { getUserByClerkID } from "@/utils/auth";
import { getParticipantsByTableId } from "@/utils/participants";
import { getStatsByTableId } from "@/utils/stats";
import { Box } from "@mui/material";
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

  if (isAdmin && !participants.length)
    return redirect(`/${user?.url}/${table.id}/participants`);

  if (isAdmin && !stats.length)
    return redirect(`/${user?.url}/${table.id}/custom-stats`);

  if (!isAdmin && (!participants.length || !stats.length)) {
    return (
      <Box>Table not ready. Wait for the owner to add participants & stats</Box>
    ); //TODO: Build this
  }

  return <>custom</>;
};
