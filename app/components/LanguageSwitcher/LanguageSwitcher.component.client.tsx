"use client";

import { dictionaries, TLocale } from "@/app/[lang]/dictionaries";
import { p14 } from "@/constants/css";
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
  // const locale = useLocale();
  const pathname = usePathname();

  const handleChange = (event: SelectChangeEvent<string>) => {
    const newLocale = event.target.value as TLocale;
    // Calculate new path
    const newPath = pathname.replace(`/${lang}`, `/${newLocale}`);

    document.cookie = `lang=${newLocale}; path=/; max-age=31536000`;

    // Navigate to the new path
    router.push(newPath);
    router.refresh();
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: "4px",
        alignItems: "center",
      }}
    >
      <FormControl size="small">
        <Select
          sx={{ fontSize: p14, width: "64px" }}
          value={lang}
          onChange={handleChange}
        >
          {Object.keys(dictionaries).map((locale: string) => (
            <MenuItem sx={{ fontSize: p14 }} key={locale} value={locale}>
              {locale.toUpperCase()}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <LanguageIcon sx={{ width: "16px", height: "16px" }} />
    </Box>
  );
};
