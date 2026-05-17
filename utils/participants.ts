import { prisma } from "@/utils/db";
import { cacheTag, revalidateTag } from "next/cache";

type TParticipantsByTableId = {
  tableId: string;
};

const participantsByTableIdCacheKey = (tableId: string) =>
  `participantsOf:${tableId}`;

export const getParticipantsByTableId = async ({
  tableId,
}: TParticipantsByTableId) => {
  "use cache";
  cacheTag(participantsByTableIdCacheKey(tableId)); // cache per table id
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
  await revalidateTag(participantsByTableIdCacheKey(tableId), "max");
};

type TParticipantsById = {
  id: string;
};

const participantsByIdCacheKey = (id: string) => `participantsById:${id}`;

export const getParticipantsById = async ({ id }: TParticipantsById) => {
  "use cache";
  cacheTag(participantsByIdCacheKey(id)); // cache per table id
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
  await revalidateTag(participantsByIdCacheKey(id), "max");
};
