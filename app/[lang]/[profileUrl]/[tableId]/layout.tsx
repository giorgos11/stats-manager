import { getAllTables } from "@/utils/tables";
import { TLocale } from "../../dictionaries";

export async function generateStaticParams() {
  const tables = await getAllTables();
  return tables.map((table) => ({ tableId: table.id }));
}

interface ITableIdLayout {
  children: React.ReactNode;
  params: Promise<{ profileUrl: string; lang: TLocale; tableId: string }>;
}

export default async function TableIdLayout({ children }: ITableIdLayout) {
  return <>{children}</>;
}
