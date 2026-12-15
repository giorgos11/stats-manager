"use client";

import {
  deleteButton,
  deleteText,
  modalActions,
  modalBox,
  modalTitle,
} from "@/features/tables/components/Actions/Actions.styles";
import { deleteTable } from "@/features/tables/actions/deleteTable";
import { useTranslation } from "@/components/TranslationProvider/TranslationProvider.context";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Modal,
  Typography,
} from "@mui/material";
import { Tables } from "@prisma/client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, type FC, type MouseEvent } from "react";

interface IActions {
  table: Tables;
  isAdmin: boolean;
}

export const Actions: FC<IActions> = ({ table, isAdmin }) => {
  const dict = useTranslation();
  const router = useRouter();
  const params = useParams<{ profileUrl: string }>();
  const { profileUrl } = params;
  const prefixUrl = `/${profileUrl}/${table.id}`;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const onCloseMenu = () => {
    setAnchorEl(null);
  };

  const onCloseModal = () => {
    setIsModalOpen(false);
  };

  const onDelete = () => {
    setIsModalOpen(true);
  };

  const onConfirm = async () => {
    const result = await deleteTable(table.id);
    if (result.success) {
      onCloseModal();
      router.refresh();
    }
  };

  if (!isAdmin && table.type === "custom") return null;

  return (
    <Box>
      <IconButton onClick={onClick}>
        <MenuIcon />
      </IconButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={onCloseMenu}>
        {isAdmin && (
          <Link href={`${prefixUrl}/participants`} onClick={onCloseMenu}>
            <MenuItem>
              <Typography variant="body2">
                {dict.actions.participants}
              </Typography>
            </MenuItem>
          </Link>
        )}
        {table.type !== "custom" && isAdmin && (
          <Link href={`${prefixUrl}/fixtures`} onClick={onCloseMenu} passHref>
            <MenuItem>
              <Typography variant="body2">{dict.actions.fixtures}</Typography>
            </MenuItem>
          </Link>
        )}
        {table.type !== "custom" && (
          <Link href={`${prefixUrl}/results`} onClick={onCloseMenu}>
            <MenuItem>
              <Typography variant="body2">{dict.actions.results}</Typography>
            </MenuItem>
          </Link>
        )}
        {table.type === "custom" && isAdmin && (
          <Link href={`${prefixUrl}/custom-stats`} onClick={onCloseMenu}>
            <MenuItem>
              <Typography variant="body2">
                {dict.actions.customStats}
              </Typography>
            </MenuItem>
          </Link>
        )}
        {isAdmin && (
          <MenuItem onClick={onDelete}>
            <Typography variant="body2" sx={deleteText}>
              {dict.delete}
            </Typography>
          </MenuItem>
        )}
        <Modal
          open={isModalOpen}
          onClose={onCloseModal}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={modalBox}>
            <Typography variant="body1" sx={modalTitle}>
              {table.name} - {table.season}
            </Typography>

            <Typography>{dict.actions.deleteTable}</Typography>
            <Box sx={modalActions}>
              <Button onClick={onCloseModal}>{dict.cancel}</Button>
              <Button onClick={onConfirm} sx={deleteButton}>
                {dict.delete}
              </Button>
            </Box>
          </Box>
        </Modal>
      </Menu>
    </Box>
  );
};
