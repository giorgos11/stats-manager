import { red } from "@mui/material/colors";

export const deleteText = {
  color: red[500],
};

export const modalBox = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 375,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 2,
  p: 2,
};

export const modalTitle = {
  fontWeight: "500",
  textOverflow: "ellipsis",
  overflow: "hidden",
  whiteSpace: "nowrap",
  maxWidth: "100%",
  borderBottom: "2px solid",
  borderColor: "grey.500",
  mb: 2,
};

export const modalActions = {
  display: "flex",
  justifyContent: "flex-end",
  mt: 2,
};

export const deleteButton = {
  color: `${red[500]}`,
};
