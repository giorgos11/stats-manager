import { revalidateTag } from "next/cache";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { prisma } from "./db";

type TParticipantsByTableId = {
  tableId: string;
};

export const getParticipantsByTableId = async ({
  tableId,
}: TParticipantsByTableId) => {
  "use cache";
  cacheTag(`participantsOf:${tableId}`); // cache per table id
  try {
    const participants = await prisma.participant.findMany({
      where: {
        tableId,
      },
    });
    return participants;
  } catch (error) {
    console.error("Error fetching participants", error);
    throw new Error("Failed to fetch participants");
  }
};

export const revalidateParticipantsByTableId = async ({
  tableId,
}: TParticipantsByTableId) => {
  revalidateTag(`participantsOf:${tableId}`);
};
