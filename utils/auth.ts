import { auth } from "@clerk/nextjs/server";
import { unstable_cacheTag as cacheTag, revalidateTag } from "next/cache";
import { prisma } from "./db";

type TGetUser = {
  userId: string;
};

const getUser = async ({ userId }: TGetUser) => {
  "use cache";
  cacheTag(`user:${userId}`); // cache per user
  const user = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  return user;
};

export const getUserByClerkID = async () => {
  const { userId } = await auth();

  if (!userId) return null;

  return getUser({ userId });
};

export const revalidateUserCache = async () => {
  const { userId } = await auth();
  revalidateTag(`user:${userId}`);
};
