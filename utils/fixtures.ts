import { cacheTag, revalidateTag } from "next/cache";

import { TFixture } from "@/types/fixtues";
import { prisma } from "@/utils/db";

type TFixturesByTableId = {
  tableId: string;
};

const fixturesByTableIdCacheKey = (tableId: string) =>
  `fixturesByTableId:${tableId}`;

export const getFixturesByTableId = async ({ tableId }: TFixturesByTableId) => {
  "use cache";
  cacheTag(fixturesByTableIdCacheKey(tableId), "max"); // cache per table id
  try {
    const fixtures = await prisma.fixtures.findMany({
      where: {
        tableId,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });
    return fixtures as TFixture[];
  } catch (error) {
    console.error("Error fetching fixtures by table id", error);
    throw new Error("Failed to fetch fixtures by table id");
  }
};

export const revalidateFixturesByTableId = async ({
  tableId,
}: TFixturesByTableId) => {
  await revalidateTag(fixturesByTableIdCacheKey(tableId), "max");
};

type TFixturesById = {
  id: string;
};

const fixturesByIdCacheKey = (id: string) => `fixturesById:${id}`;

export const getFixtureById = async ({ id }: TFixturesById) => {
  "use cache";
  cacheTag(fixturesByIdCacheKey(id)); // cache per id
  try {
    const fixture = await prisma.fixtures.findUnique({
      where: {
        id,
      },
    });
    return fixture;
  } catch (error) {
    console.error("Error fetching fixture by id", error);
    throw new Error("Failed to fetch fixture by id");
  }
};

export const revalidateFixturesById = async ({ id }: TFixturesById) => {
  await revalidateTag(fixturesByIdCacheKey(id), "max");
};
