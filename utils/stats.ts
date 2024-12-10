import { revalidateTag } from "next/cache";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { prisma } from "./db";

type TStatsByTableId = {
  tableId: string;
};

export const getStatsByTableId = async ({ tableId }: TStatsByTableId) => {
  "use cache";
  cacheTag(`statsOf:${tableId}`); // cache per table id
  try {
    const stats = await prisma.stats.findMany({
      where: {
        tableId,
      },
    });
    return stats;
  } catch (error) {
    console.error("Error creating table:", error);
    throw new Error("Failed to get stats. Please try again.");
  }
};

export const revalidateStatsByTableId = async ({
  tableId,
}: TStatsByTableId) => {
  revalidateTag(`statsOf:${tableId}`);
};
