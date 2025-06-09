import { getAllTables } from "@/utils/tables";
import { TLocale } from "../../dictionaries";

export async function generateStaticParams() {
  console.log("✅ Running in Vercel:", !!process.env.VERCEL);
  console.log("🔍 DATABASE_URL:", process.env.DATABASE_URL);

  const tables = await getAllTables();

  return tables.map((table) => ({
    tableId: table.id,
  }));
}

interface ITableIdLayout {
  children: React.ReactNode;
  params: Promise<{ profileUrl: string; lang: TLocale; tableId: string }>;
}

export default async function TableIdLayout({ children }: ITableIdLayout) {
  return <>{children}</>;
}
