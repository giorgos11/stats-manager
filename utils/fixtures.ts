import { revalidateTag } from "next/cache";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { prisma } from "./db";

type TFixturesByTableId = {
  tableId: string;
};

export const getFixturesByTableId = async ({ tableId }: TFixturesByTableId) => {
  "use cache";
  cacheTag(`fixturesByTableId:${tableId}`); // cache per table id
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
    console.error("Error fetching fixtures by table id", error);
    throw new Error("Failed to fetch fixtures by table id");
  }
};

export const revalidateFixturesByTableId = async ({
  tableId,
}: TFixturesByTableId) => {
  revalidateTag(`fixturesByTableId:${tableId}`);
};

type TFixturesById = {
  id: string;
};

export const getFixtureById = async ({ id }: TFixturesById) => {
  "use cache";
  cacheTag(`fixturesById:${id}`); // cache per id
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
  revalidateTag(`fixturesById:${id}`);
};
