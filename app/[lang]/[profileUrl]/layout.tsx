import { getUsers } from "@/utils/users";
import { dictionaryCodes, TLocale } from "../dictionaries";

export async function generateStaticParams() {
  console.log("process.env.DATABASE_URL", process.env.DATABASE_URL);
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
  children: React.ReactNode;
  params: Promise<{ profileUrl: string; lang: TLocale }>;
}

export default async function ProfileLayout({ children }: IProfileLayout) {
  return <>{children}</>;
}
