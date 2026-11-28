import { prisma } from "@/utils/db";
import { cacheTag, updateTag } from "next/cache";

export { getUpdatedStats } from "@/domain/standings/getUpdatedStats";

type TStatsByTableId = {
  tableId: string;
};

const statsByTableIdCacheKey = (tableId: string) => `statsOf:${tableId}`;

export const getStatsByTableId = async ({ tableId }: TStatsByTableId) => {
  "use cache";
  cacheTag(statsByTableIdCacheKey(tableId)); // cache per table id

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
  await updateTag(statsByTableIdCacheKey(tableId));
};
