import type { ReactNode } from "react";

interface ITableIdLayout {
  children: ReactNode;
  params: Promise<{ profileUrl: string; lang: string; tableId: string }>;
}

export default async function TableIdLayout({ children }: ITableIdLayout) {
  return <>{children}</>;
}
