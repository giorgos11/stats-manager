import { getUserByClerkID } from "@/utils/auth";
import { prisma } from "@/utils/db";

// use only for static params
export const getUsers = async () => {
  try {
    const users = await prisma.user.findMany();
    return users;
  } catch {
    return [];
  }
};

export const getIsAdmin = async (profileUrl: string) => {
  const user = await getUserByClerkID();

  return user?.url === profileUrl || user?.username === profileUrl;
};
