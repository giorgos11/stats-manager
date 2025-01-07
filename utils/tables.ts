import { unstable_cacheTag as cacheTag, revalidateTag } from "next/cache";
import { getUserByClerkID } from "./auth";
import { prisma } from "./db";

type TGetUser = {
  profileUrl: string;
};

/**
 * Fetches the tables associated with the user of the visited profile.
 * This function determines which tables belong to the user whose profile is being viewed.
 *
 * @param {string} profileUrl - The URL of the profile the current user is visiting.
 * @returns {Array} An array of tables that belong to the user associated with the given {profileUrl}.
 */
export const getProfileTables = async ({ profileUrl }: TGetUser) => {
  "use cache";
  cacheTag(`profileTables:${profileUrl}`); // cache per profileUrl
  try {
    const user = await prisma.user.findUnique({
      where: {
        url: profileUrl,
      },
    });

    if (!user?.id) return [];

    const tables = await prisma.tables.findMany({
      where: {
        userId: user.id,
      },
    });
    return tables;
  } catch (error) {
    console.error("Error fetching profile tables", error);
    throw new Error("Failed to fetch profile tables");
  }
};

/**
 * Revalidates the tables associated with the user of the visited profile.
 * @param {string} profileUrl - The URL of the profile the current user is visiting.
 */
export const revalidateProfileTables = async ({ profileUrl }: TGetUser) => {
  revalidateTag(`profileTables:${profileUrl}`);
};

type TGetUserTablesById = {
  userId: string;
};

// const userTablesCacheKey = (userId: string) => `userTables:${userId}`; // TODO: do it like this to avoid typos for all cache keys

/**
 * Retrieves the tables associated with the current user.
 * This function fetches the tables linked to the user based on their user ID.
 *
 * @param {string} userId - The unique ID of the current user whose associated tables are being fetched.
 * @returns {Array} An array of tables associated with the user identified by {userId}.
 */
const getUserTablesById = async ({ userId }: TGetUserTablesById) => {
  "use cache";
  cacheTag(`userTables:${userId}`); // cache per user
  try {
    const tables = await prisma.tables.findMany({
      where: {
        userId,
      },
    });
    return tables;
  } catch (error) {
    console.error("Error fetching tables by id", error);
    throw new Error("Failed to fetch tables by id");
  }
};

/**
 * Revalidates the tables of the current user
 */
export const revalidateUserTablesById = async () => {
  const user = await getUserByClerkID();
  revalidateTag(`userTables:${user?.id}`);
};

export const getUserTables = async () => {
  const user = await getUserByClerkID();

  if (!user?.id) return [];

  return getUserTablesById({ userId: user.id });
};

// Use this only to get static params
export const getAllTables = async () => {
  try {
    const tables = await prisma.tables.findMany();
    return tables;
  } catch (error) {
    console.error("Error fetching all tables", error);
    return [];
  }
};

type TGetTableById = {
  tableId: string;
};

export const getTableById = async ({ tableId }: TGetTableById) => {
  "use cache";
  cacheTag(`tableById:${tableId}`); // cache per table id
  try {
    const table = await prisma.tables.findUnique({
      where: {
        id: tableId,
      },
    });

    return table;
  } catch (error) {
    console.error("Error fetching table by id", error);
    throw new Error("Failed to fetch table by id");
  }
};

export const revalidateTableById = async ({ tableId }: TGetTableById) => {
  revalidateTag(`tableById:${tableId}`);
};

type TGetGroupedTablesById = {
  tableId: string;
};

export const getGroupedTablesById = async ({
  tableId,
}: TGetGroupedTablesById) => {
  "use cache";
  cacheTag(`groupedTablesById:${tableId}`); // cache per table id
  try {
    const table = await prisma.tables.findMany({
      where: {
        groupedWith: tableId,
      },
    });

    return table;
  } catch (error) {
    console.error("Error fetching table by id", error);
    throw new Error("Failed to fetch table by id");
  }
};

export const revalidateGroupedTablesById = async ({
  tableId,
}: TGetTableById) => {
  revalidateTag(`groupedTablesById:${tableId}`);
};

type TGetTableAndGroupTableById = {
  tableId: string;
};

export const getTableAndGroupedTablesById = async ({
  tableId,
}: TGetTableAndGroupTableById) => {
  "use cache";
  cacheTag(`tableAndGroup:${tableId}`); // cache per table id
  try {
    const tables = await prisma.tables.findMany({
      where: {
        OR: [{ id: tableId }, { groupedWith: tableId }],
      },
    });

    return tables;
  } catch (error) {
    console.error("Error fetching tables and grouped tables by id", error);
    throw new Error("Failed to fetch tables and grouped tables by id");
  }
};

type TTableAndGroupedTablesById = {
  tableId: string;
};

export const revalidateTableAndGroupedTablesById = async ({
  tableId,
}: TTableAndGroupedTablesById) => {
  revalidateTag(`tableAndGroup:${tableId}`);
};
