import { getUsers } from "@/utils/users";
import { TLocale } from "../dictionaries";

export async function generateStaticParams() {
  const users = await getUsers();
  // return users.map((user) => ({ profileUrl: user.username ?? user.url }));

  const langs = ["en", "el"];

  if (!users || users.length === 0) {
    // Optionally throw a friendly error
    throw new Error("No profiles found in the database for static generation.");
  }

  return langs.flatMap((lang) =>
    users.map((user) => ({
      lang,
      profileUrl: user.username ?? user.url,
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
