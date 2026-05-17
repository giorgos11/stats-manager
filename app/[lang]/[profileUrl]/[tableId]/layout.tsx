import { getAllTables } from "@/utils/tables";
import type { ReactNode } from "react";
import { dictionaryCodes } from "@/app/[lang]/dictionaries";

export async function generateStaticParams() {
  const tables = await getAllTables();

  if (!tables || tables.length === 0) {
    return dictionaryCodes.map((lang) => ({
      lang,
      profileUrl: "demo-user",
      tableId: "demo-table",
    }));
  }

  return dictionaryCodes.flatMap((lang) =>
    tables.map((table) => ({
      lang,
      profileUrl: table.userId,
      tableId: table.id,
    })),
  );
}
interface ITableIdLayout {
  children: ReactNode;
  params: Promise<{ profileUrl: string; lang: string; tableId: string }>;
}

export default async function TableIdLayout({ children }: ITableIdLayout) {
  return <>{children}</>;
}
