"use client";

import { dictionaries, TLocale } from "@/app/[lang]/dictionaries";
import {
  container,
  icon,
  menuItem,
  select,
} from "@/app/components/LanguageSwitcher/LanguageSwitcher.styles";
import LanguageIcon from "@mui/icons-material/Language";
import {
  Box,
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { usePathname, useRouter } from "next/navigation";

interface ILanguageSwitcher {
  lang: TLocale;
}

export const LanguageSwitcher = ({ lang }: ILanguageSwitcher) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (event: SelectChangeEvent<string>) => {
    const newLocale = event.target.value as TLocale;
    const newPath = pathname.replace(`/${lang}`, `/${newLocale}`);

    document.cookie = `lang=${newLocale}; path=/; max-age=31536000`;

    router.push(newPath);
    router.refresh();
  };

  return (
    <Box sx={container}>
      <FormControl size="small">
        <Select
          sx={select}
          value={lang}
          onChange={handleChange}
          inputProps={{ "aria-label": "Language switcher" }}
        >
          {Object.keys(dictionaries).map((locale: string) => (
            <MenuItem
              sx={menuItem}
              key={locale}
              value={locale}
              aria-label={`Switch to ${locale.toUpperCase()} language`}
            >
              {locale.toUpperCase()}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <LanguageIcon sx={icon} />
    </Box>
  );
};
