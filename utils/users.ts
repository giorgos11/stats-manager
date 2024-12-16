import { prisma } from "./db";

// use only for static params
export const getUsers = async () => {
  const users = await prisma.user.findMany();

  return users;
};
