"use client";

import { icon } from "@/app/components/CustomUserButton/CustomUserButton.styles";
import { TLocale } from "@/app/[lang]/dictionaries";
import { useTranslation } from "@/app/components/TranslationProvider/TranslationProvider.context";
import { UserButton } from "@clerk/nextjs";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import Person2Icon from "@mui/icons-material/Person2";
import { User } from "@prisma/client";
interface ICustomUserButton {
  user: User | null;
  lang: TLocale;
}

export const CustomUserButton = ({ user }: ICustomUserButton) => {
  const dict = useTranslation();

  return (
    <UserButton>
      <UserButton.MenuItems>
        <UserButton.Link
          label={dict.header.userButton.profile}
          labelIcon={<Person2Icon sx={icon} />}
          href={`/${user?.username ?? user?.url}`}
        />
        {!user?.username && (
          <UserButton.Link
            label={dict.username}
            labelIcon={
              <FingerprintIcon sx={icon} />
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
