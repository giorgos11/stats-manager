import { createTable } from "@/app/actions/create";
import { p14 } from "@/constants/css";
import { supportedTypes } from "@/constants/tableTypes";
import { TTableType } from "@/types/tableType";
import { getUserTables } from "@/utils/tables";
import InfoIcon from "@mui/icons-material/Info";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Tooltip,
} from "@mui/material";
import { getTranslations } from "next-intl/server";
import Form from "next/form";
import { SubmitButton } from "../SubmitButton/SubmitButton.component.client";

interface ICreateNewForm {
  defaultType?: TTableType;
}

export const CreateNewForm = async ({ defaultType }: ICreateNewForm) => {
  const t = await getTranslations();
  const tables = await getUserTables();

  return (
    <Form action={createTable}>
      <FormControl
        size="small"
        sx={{
          marginY: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          width: "300px",
        }}
      >
        <FormControl>
          <InputLabel id="type">{`${t("create.new.type")} *`}</InputLabel>
          <Select
            name="type"
            labelId="type"
            label={`${t("create.new.type")} *`}
            defaultValue={defaultType ?? ""}
            required
          >
            {supportedTypes.map((type) => (
              <MenuItem key={type} sx={{ fontSize: p14 }} value={type}>
                {t(`supportedTypes.${type}`).toLocaleLowerCase()}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label={t("create.new.name")}
          name="leagueName"
          required
          variant="outlined"
        />

        <FormControl sx={{ display: "flex", gap: "8px", position: "relative" }}>
          <TextField
            label={t("create.new.season")}
            name="season"
            required
            variant="outlined"
          />
          <Tooltip
            title={t("create.new.seasonInfo")}
            sx={{ position: "absolute", right: "-32px", top: "16px" }}
          >
            <InfoIcon />
          </Tooltip>
        </FormControl>

        {!!tables.length && (
          <FormControl
            sx={{ display: "flex", gap: "8px", position: "relative" }}
          >
            <InputLabel id="grouped-with-label">
              {t("create.new.groupTable")}
            </InputLabel>
            <Select
              name="groupedWith"
              labelId="grouped-with-label"
              label={t("create.new.groupTable")}
              defaultValue=""
            >
              {tables.map((table) => (
                <MenuItem
                  key={table.id}
                  sx={{ fontSize: p14 }}
                  value={table.id}
                >
                  {`${table.name}-${table.season}`}
                </MenuItem>
              ))}
            </Select>
            <Tooltip
              title={t("create.new.groupTableInfo")}
              sx={{ position: "absolute", right: "-32px", top: "16px" }}
            >
              <InfoIcon />
            </Tooltip>
          </FormControl>
        )}
        <SubmitButton />
      </FormControl>
    </Form>
  );
};
