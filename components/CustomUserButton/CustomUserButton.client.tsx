"use client";

import { SignedIn, UserButton } from "@clerk/nextjs";
import Person2Icon from "@mui/icons-material/Person2";
import { User } from "@prisma/client";

interface ICustomUserButton {
  user: User | null;
}

export const CustomUserButton = ({ user }: ICustomUserButton) => {
  return (
    <SignedIn>
      <UserButton>
        <UserButton.MenuItems>
          <UserButton.Link
            label="Profile"
            labelIcon={<Person2Icon sx={{ width: "16px", height: "16px" }} />}
            href={`/${user?.url}`}
          />
          <UserButton.Action label="manageAccount" />
          <UserButton.Action label="signOut" />
        </UserButton.MenuItems>
      </UserButton>
    </SignedIn>
  );
};
