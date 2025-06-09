import { TLocale } from "../dictionaries";

interface IProfileLayout {
  children: React.ReactNode;
  params: Promise<{ profileUrl: string; lang: TLocale }>;
}

export default async function ProfileLayout({ children }: IProfileLayout) {
  return <>{children}</>;
}
