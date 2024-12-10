import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { prisma } from "./db";

type TGetUser = {
  profile: string;
};

export const getProfileTables = async ({ profile }: TGetUser) => {
  "use cache";
  cacheTag(`userTables:${profile}`); // cache per profile
  const usersProfile = await prisma.user.findUnique({
    where: {
      url: profile,
    },
  });

  if (!usersProfile) return null;

  const tables = await prisma.tables.findMany({
    where: {
      userId: usersProfile.id,
    },
  });

  return tables;
};
