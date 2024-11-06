import { ClerkProvider, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Stats Manager",
  description:
    "Game stats, leagues, standings and every other stat you can think of all in once place!",
};

import logo from "@/app/favicon.ico";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className=" bg-gray-950 text-white">
          <nav className="flex justify-between border-b-[1px] border-gray-800 bg-gray-900 p-[8px]">
            <Link href="/">
              <Image src={logo} alt="stats manager" width={24} height={24} />
            </Link>
            <SignedIn>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <div className="flex gap-[8px]">
                <Link href="/sign-in">Sign in</Link> |
                <Link href="/sign-up">Create account</Link>
              </div>
            </SignedOut>
          </nav>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
