import { getUserByClerkID } from "./auth";
import { prisma } from "./db";

// use only for static params
export const getUsers = async () => {
  try {
    const users = await prisma.user.findMany();
    return users;
  } catch (err) {
    return [];
  }
};

export const getIsAdmin = async (profileUrl: string) => {
  const user = await getUserByClerkID();

  return user?.url === profileUrl || user?.username === profileUrl;
};
