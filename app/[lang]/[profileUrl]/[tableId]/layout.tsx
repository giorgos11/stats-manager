import { getAllTables } from "@/utils/tables";
import { dictionaryCodes, TLocale } from "../../dictionaries";

export async function generateStaticParams() {
  console.log("✅ Running in Vercel:", !!process.env.VERCEL);
  console.log("🔍 DATABASE_URL:", process.env.DATABASE_URL);
  console.log("🔍 DATABASE_URL:", process.env.DATABASE_URL);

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
  children: React.ReactNode;
  params: Promise<{ profileUrl: string; lang: TLocale; tableId: string }>;
}

export default async function TableIdLayout({ children }: ITableIdLayout) {
  return <>{children}</>;
}
