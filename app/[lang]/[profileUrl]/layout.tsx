import { getUsers } from "@/utils/users";
import type { ReactNode } from "react";
import { dictionaryCodes } from "@/app/[lang]/dictionaries";

export async function generateStaticParams() {
  const users = await getUsers();

  const usernames = users?.length
    ? users.map((u) => u.username ?? u.url)
    : ["demo-user"];

  return dictionaryCodes.flatMap((lang) =>
    usernames.map((profileUrl) => ({
      lang,
      profileUrl,
    })),
  );
}

interface IProfileLayout {
  children: ReactNode;
  params: Promise<{ profileUrl: string; lang: string }>;
}

export default async function ProfileLayout({ children }: IProfileLayout) {
  return <>{children}</>;
}
