import { getUsers } from "@/utils/users";
import { TLocale } from "../dictionaries";

export async function generateStaticParams() {
  const users = await getUsers();

  if (!users || !users.length) {
    return [{ profileUrl: "test-user" }];
  }

  return users.map((user) => ({ profileUrl: user.username ?? user.url }));
}
interface IProfileLayout {
  children: React.ReactNode;
  params: Promise<{ profileUrl: string; lang: TLocale }>;
}

export default async function ProfileLayout({ children }: IProfileLayout) {
  return <>{children}</>;
}
