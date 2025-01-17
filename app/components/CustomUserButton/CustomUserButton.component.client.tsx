"use client";

import { UserButton } from "@clerk/nextjs";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import Person2Icon from "@mui/icons-material/Person2";
import { User } from "@prisma/client";
import { useTranslations } from "next-intl";

interface ICustomUserButton {
  user: User | null;
}

export const CustomUserButton = ({ user }: ICustomUserButton) => {
  const t = useTranslations();

  return (
    <UserButton>
      <UserButton.MenuItems>
        <UserButton.Link
          label={t("header.userButton.profile")}
          labelIcon={<Person2Icon sx={{ width: "16px", height: "16px" }} />}
          href={`/${user?.url}`}
        />
        {!user?.username && (
          <UserButton.Link
            label={t("username")}
            labelIcon={
              <FingerprintIcon sx={{ width: "16px", height: "16px" }} />
            }
            href="/username"
          />
        )}
        <UserButton.Action label="manageAccount" />
        <UserButton.Action label="signOut" />
      </UserButton.MenuItems>
    </UserButton>
  );
};
