import type { ReactNode } from "react";

interface IProfileLayout {
  children: ReactNode;
  params: Promise<{ profileUrl: string; lang: string }>;
}

export default async function ProfileLayout({ children }: IProfileLayout) {
  return <>{children}</>;
}
