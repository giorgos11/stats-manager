import { TLocale } from "../../dictionaries";

interface ITableIdLayout {
  children: React.ReactNode;
  params: Promise<{ profileUrl: string; lang: TLocale; tableId: string }>;
}

export default async function TableIdLayout({ children }: ITableIdLayout) {
  return <>{children}</>;
}
