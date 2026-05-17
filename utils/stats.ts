import { columnsPerType } from "@/constants/tableColumns";
import { TStat } from "@/types/stats";
import { TTableType } from "@/types/tableType";
import { getColumnValue } from "@/utils/columns";
import { prisma } from "@/utils/db";
import { cacheTag, revalidateTag } from "next/cache";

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
  await revalidateTag(statsByTableIdCacheKey(tableId), "max");
};

type TGetUpdatedStats = {
  type: TTableType;
  homeParticipantStats: TStat[] | undefined;
  awayParticipantStats: TStat[] | undefined;
  homeGoals: string;
  awayGoals: string;
};

type TCurrentStats = {
  home: TStat[];
  away: TStat[];
};

export const getUpdatedStats = ({
  type,
  homeParticipantStats,
  awayParticipantStats,
  homeGoals,
  awayGoals,
}: TGetUpdatedStats) => {
  const columns = columnsPerType[type];

  const additionHome = {
    gp: 1,
    w: Number(homeGoals) > Number(awayGoals) ? 1 : 0,
    d: Number(homeGoals) === Number(awayGoals) ? 1 : 0,
    l: Number(homeGoals) < Number(awayGoals) ? 1 : 0,
    pts:
      Number(homeGoals) >= Number(awayGoals)
        ? Number(homeGoals) === Number(awayGoals)
          ? 1
          : 3
        : 0,
    gf: Number(homeGoals),
    ga: Number(awayGoals),
    gd: Number(homeGoals) - Number(awayGoals),
  };

  const additionAway = {
    gp: 1,
    w: Number(awayGoals) > Number(homeGoals) ? 1 : 0,
    d: Number(awayGoals) === Number(homeGoals) ? 1 : 0,
    l: Number(awayGoals) < Number(homeGoals) ? 1 : 0,
    pts:
      Number(awayGoals) >= Number(homeGoals)
        ? Number(awayGoals) === Number(homeGoals)
          ? 1
          : 3
        : 0,
    gf: Number(awayGoals),
    ga: Number(homeGoals),
    gd: Number(awayGoals) - Number(homeGoals),
  };

  const updatedStats = columns.reduce(
    (acc, column) => {
      const currentHomeValues = getColumnValue({
        participantStats: homeParticipantStats,
        column,
      });
      const currentAwayValues = getColumnValue({
        participantStats: awayParticipantStats,
        column,
      });

      return {
        ...acc,
        home: [
          ...acc.home,
          {
            name: column,
            value:
              currentHomeValues +
              additionHome[column as keyof typeof additionHome],
          },
        ],
        away: [
          ...acc.away,
          {
            name: column,
            value:
              currentAwayValues +
              additionAway[column as keyof typeof additionAway],
          },
        ],
      };
    },
    { home: [], away: [] } as TCurrentStats,
  );

  return updatedStats;
};
