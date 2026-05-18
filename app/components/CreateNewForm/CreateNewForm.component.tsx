import { createTable } from "@/app/actions/create";
import { SubmitButton } from "@/app/components/SubmitButton/SubmitButton.component.client";
import { p14 } from "@/constants/css";
import { supportedTypes } from "@/constants/tableTypes";
import { IRootDictionary } from "@/types/dictionary";
import { TTableType } from "@/types/tableType";
import { getUserByClerkID } from "@/utils/auth";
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
import { redirect } from "next/navigation";

interface ICreateNewForm {
  defaultType?: TTableType;
  dict: IRootDictionary;
}

export const CreateNewForm = async ({ defaultType, dict }: ICreateNewForm) => {
  const tables = await getUserTables();
  const user = await getUserByClerkID();

  if (!user) {
    redirect(`/sign-in`);
  }

  return (
    <form action={createTable}>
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
        {defaultType && <input type="hidden" name="type" value={defaultType} />}
        <FormControl>
          <InputLabel id="type">{`${dict.create.new.type} *`}</InputLabel>
          <Select
            name="type"
            labelId="type"
            label={`${dict.create.new.type} *`}
            defaultValue={defaultType ?? ""}
            disabled={!!defaultType}
            required
          >
            {supportedTypes.map((type) => (
              <MenuItem key={type} sx={{ fontSize: p14 }} value={type}>
                {dict.supportedTypes[type].toLocaleLowerCase()}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label={dict.create.new.name}
          name="leagueName"
          required
          variant="outlined"
        />

        <FormControl sx={{ display: "flex", gap: "8px", position: "relative" }}>
          <TextField
            label={dict.create.new.season}
            name="season"
            required
            variant="outlined"
          />
          <Tooltip
            title={dict.create.new.seasonInfo}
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
              {dict.create.new.groupTable}
            </InputLabel>
            <Select
              name="groupedWith"
              labelId="grouped-with-label"
              label={dict.create.new.groupTable}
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
              title={dict.create.new.groupTableInfo}
              sx={{ position: "absolute", right: "-32px", top: "16px" }}
            >
              <InfoIcon />
            </Tooltip>
          </FormControl>
        )}
        <SubmitButton />
      </FormControl>
    </form>
  );
};
