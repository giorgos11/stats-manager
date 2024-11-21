import logo from "@/app/favicon.ico";
import { getUserByClerkID } from "@/utils/auth";
import { SignedOut } from "@clerk/nextjs";
import { AppBar, Toolbar, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { CustomUserButton } from "../CustomUserButton/CustomUserButton.client";

export const Header = async () => {
  const user = await getUserByClerkID();
  console.log("user", user);

  return (
    <AppBar component="nav" position="static">
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid",
          borderColor: "grey.800",
          bgcolor: "grey.900",
        }}
      >
        <Link href="/">
          <Image src={logo} alt="stats manager" width={24} height={24} />
        </Link>

        <CustomUserButton user={user} />

        <SignedOut>
          <Link href="/sign-in">
            <Typography>Sign in</Typography>
          </Link>
        </SignedOut>
      </Toolbar>
    </AppBar>
  );
};
