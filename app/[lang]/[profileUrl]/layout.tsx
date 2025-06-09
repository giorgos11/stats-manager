import { getUsers } from "@/utils/users";
import { dictionaryCodes, TLocale } from "../dictionaries";

export async function generateStaticParams() {
  const users = await getUsers();

  console.log("✅ Building static paths for profileUrls");
  console.log("🔍 Found users:", users);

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
