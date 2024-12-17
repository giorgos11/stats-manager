import { revalidateTag } from "next/cache";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { prisma } from "./db";

type TFixturesByTableId = {
  tableId: string;
};

export const getFixturesByTableId = async ({ tableId }: TFixturesByTableId) => {
  "use cache";
  cacheTag(`fixturesOf:${tableId}`); // cache per table id
  try {
    const fixtures = await prisma.fixtures.findMany({
      where: {
        tableId,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });
    return fixtures;
  } catch (error) {
    console.error("Error fetching fixtures", error);
    throw new Error("Failed to fetch fixtures");
  }
};

export const revalidateFixturesByTableId = async ({
  tableId,
}: TFixturesByTableId) => {
  revalidateTag(`fixturesOf:${tableId}`);
};
