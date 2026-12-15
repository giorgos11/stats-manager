import { getUserByClerkID } from "@/utils/auth";

export const getIsAdmin = async (profileUrl: string) => {
  const user = await getUserByClerkID();

  return user?.url === profileUrl || user?.username === profileUrl;
};
