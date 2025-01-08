"use client";

import { p16 } from "@/constants/css";
import MenuIcon from "@mui/icons-material/Menu";
import { Box, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import { Tables } from "@prisma/client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState } from "react";

interface IActions {
  table: Tables;
  isAdmin: boolean;
}

export const Actions: React.FC<IActions> = ({ table, isAdmin }) => {
  const t = useTranslations();

  const params = useParams<{ profileUrl: string }>();
  const { profileUrl } = params;
  const prefixUrl = `/${profileUrl}/${table.id}`;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box>
      <IconButton onClick={handleClick}>
        <MenuIcon />
      </IconButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        {isAdmin && (
          <MenuItem onClick={handleClose}>
            <Link href={`${prefixUrl}/participants`}>
              <Typography fontSize={p16}>
                {t("actions.participants")}
              </Typography>
            </Link>
          </MenuItem>
        )}
        {table.type !== "custom" && isAdmin && (
          <MenuItem onClick={handleClose}>
            <Link href={`${prefixUrl}/fixtures`}>
              <Typography fontSize={p16}>{t("actions.fixtures")}</Typography>
            </Link>
          </MenuItem>
        )}
        {table.type !== "custom" && (
          <MenuItem onClick={handleClose}>
            <Link href={`${prefixUrl}/results`}>
              <Typography fontSize={p16}>{t("actions.results")}</Typography>
            </Link>
          </MenuItem>
        )}
        {table.type === "custom" && isAdmin && (
          <MenuItem onClick={handleClose}>
            <Link href={`${prefixUrl}/custom-stats`}>
              <Typography fontSize={p16}>{t("actions.customStats")}</Typography>
            </Link>
          </MenuItem>
        )}
      </Menu>
    </Box>
  );
};
