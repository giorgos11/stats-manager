import { unstable_cacheTag as cacheTag, revalidateTag } from "next/cache";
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

type TParticipantsById = {
  id: string;
};

export const getParticipantsById = async ({ id }: TParticipantsById) => {
  "use cache";
  cacheTag(`participantsById:${id}`); // cache per table id
  try {
    const participants = await prisma.participant.findUnique({
      where: {
        id,
      },
    });
    return participants;
  } catch (error) {
    console.error("Error fetching participants", error);
    throw new Error("Failed to fetch participants");
  }
};

export const revalidateParticipantsById = async ({ id }: TParticipantsById) => {
  revalidateTag(`participantsById:${id}`);
};
