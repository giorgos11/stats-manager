import { auth } from "@clerk/nextjs/server";
import { unstable_cacheTag as cacheTag, revalidateTag } from "next/cache";
import { prisma } from "./db";

type TGetUser = {
  userId: string;
};

const userCacheKey = (userId: string) => `user:${userId}`;

const getUser = async ({ userId }: TGetUser) => {
  "use cache";
  cacheTag(userCacheKey(userId)); // cache per user

  try {
    const user = await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
    });
    return user;
  } catch (error) {
    console.error(`Error fetching user with ID ${userId}:`, error);
    throw new Error("Failed to fetch user");
  }
};

export const getUserByClerkID = async () => {
  const { userId } = await auth();

  if (!userId) return null;

  return getUser({ userId });
};

export const revalidateUserCache = async () => {
  const { userId } = await auth();
  revalidateTag(userCacheKey(userId ?? ""));
};
