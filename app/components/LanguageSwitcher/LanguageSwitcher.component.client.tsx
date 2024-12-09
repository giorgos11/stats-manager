"use client";

import { p14 } from "@/constants/css";
import { routing, usePathname, useRouter } from "@/i18n/routing";
import { Locale } from "@/types/locale";
import LanguageIcon from "@mui/icons-material/Language";
import {
  Box,
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { useLocale } from "next-intl";
import { useParams } from "next/navigation";

const LanguageSwitcher = () => {
  const router = useRouter();
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();

  const handleChange = (event: SelectChangeEvent<string>) => {
    const newLocale = event.target.value as Locale;
    router.push(
      // @ts-expect-error -- TypeScript will validate that only known `params`
      // are used in combination with a given `pathname`. Since the two will
      // always match for the current route, we can skip runtime checks.
      { pathname, params },
      { locale: newLocale },
    );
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
          value={locale || "en"}
          onChange={handleChange}
        >
          {routing.locales.map((locale) => (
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

export default LanguageSwitcher;
