import { revalidateTag } from "next/cache";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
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
  const tables = await prisma.tables.findMany({
    where: {
      userId,
    },
  });
  return tables;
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

export const getAllTables = async () => {
  const tables = await prisma.tables.findMany();
  return tables;
};
