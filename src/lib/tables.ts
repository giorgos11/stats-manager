import { getGroupRootId } from "@/features/tables/domain/groupRoot";
import { getUserByClerkID } from "@/services/auth";
import { prisma } from "@/services/db";
import { cacheTag, updateTag } from "next/cache";

type TGetUser = {
  profileUrl: string;
};

const profileTablesCacheKey = (profileUrl: string) =>
  `profileTables:${profileUrl}`;

/**
 * Fetches the tables associated with the user of the visited profile.
 * This function determines which tables belong to the user whose profile is being viewed.
 *
 * @param {string} profileUrl - The URL of the profile the current user is visiting.
 * @returns {Array} An array of tables that belong to the user associated with the given {profileUrl}.
 */
export const getProfileTables = async ({ profileUrl }: TGetUser) => {
  "use cache";
  cacheTag(profileTablesCacheKey(profileUrl)); // cache per profileUrl
  try {
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ url: profileUrl }, { username: profileUrl }],
      },
    });

    if (!user?.id) return [];

    const tables = await prisma.tables.findMany({
      where: {
        userId: user.id,
      },
      orderBy: [
        {
          createdAt: "desc",
        },
      ],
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
  await updateTag(profileTablesCacheKey(profileUrl));
};

type TGetUserTablesById = {
  userId: string;
};

const userTablesCacheKey = (userId: string) => `userTables:${userId}`;

/**
 * Retrieves the tables associated with the current user.
 * This function fetches the tables linked to the user based on their user ID.
 *
 * @param {string} userId - The unique ID of the current user whose associated tables are being fetched.
 * @returns {Array} An array of tables associated with the user identified by {userId}.
 */
const getUserTablesById = async ({ userId }: TGetUserTablesById) => {
  "use cache";
  cacheTag(userTablesCacheKey(userId)); // cache per user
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
  await updateTag(userTablesCacheKey(user?.id ?? ""));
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

const tableByIdCacheKey = (tableId: string) => `tableById:${tableId}`;

export const getTableById = async ({ tableId }: TGetTableById) => {
  "use cache";
  cacheTag(tableByIdCacheKey(tableId)); // cache per table id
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
  await updateTag(tableByIdCacheKey(tableId));
};

type TGetGroupedTablesById = {
  tableId: string;
};

const groupedTablesByIdCacheKey = (tableId: string) =>
  `groupedTablesById:${tableId}`;

export const getGroupedTablesById = async ({
  tableId,
}: TGetGroupedTablesById) => {
  "use cache";
  cacheTag(groupedTablesByIdCacheKey(tableId)); // cache per table id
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
  await updateTag(groupedTablesByIdCacheKey(tableId));
};

type TGetTableAndGroupTableById = {
  tableId: string;
};

const tableAndGroupedTablesByIdCacheKey = (tableId: string) =>
  `tableAndGroup:${tableId}`;

export const getTableAndGroupedTablesById = async ({
  tableId,
}: TGetTableAndGroupTableById) => {
  "use cache";
  cacheTag(tableAndGroupedTablesByIdCacheKey(tableId));
  try {
    const current = await prisma.tables.findUnique({
      where: { id: tableId },
    });

    if (!current) return [];

    const rootId = getGroupRootId(current);
    if (rootId !== tableId) {
      cacheTag(tableAndGroupedTablesByIdCacheKey(rootId));
    }

    const tables = await prisma.tables.findMany({
      where: {
        OR: [{ id: rootId }, { groupedWith: rootId }],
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
  await updateTag(tableAndGroupedTablesByIdCacheKey(tableId));
};
