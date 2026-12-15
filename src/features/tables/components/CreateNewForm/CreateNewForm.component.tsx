import {
  fieldWithTooltip,
  formControl,
  menuItem,
  tooltip,
} from "@/features/tables/components/CreateNewForm/CreateNewForm.styles";
import { createTable } from "@/features/tables/actions/create";
import { SubmitButton } from "@/components/SubmitButton/SubmitButton.component.client";
import { supportedTypes } from "@/constants/tableTypes";
import { IRootDictionary } from "@/types/dictionary";
import { TTableType } from "@/types/tableType";
import { getUserByClerkID } from "@/services/auth";
import { getUserTables } from "@/lib/tables";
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
      <FormControl size="small" sx={formControl}>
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
              <MenuItem key={type} sx={menuItem} value={type}>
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

        <FormControl sx={fieldWithTooltip}>
          <TextField
            label={dict.create.new.season}
            name="season"
            required
            variant="outlined"
          />
          <Tooltip title={dict.create.new.seasonInfo} sx={tooltip}>
            <InfoIcon />
          </Tooltip>
        </FormControl>

        {!!tables.length && (
          <FormControl sx={fieldWithTooltip}>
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
                <MenuItem key={table.id} sx={menuItem} value={table.id}>
                  {`${table.name}-${table.season}`}
                </MenuItem>
              ))}
            </Select>
            <Tooltip title={dict.create.new.groupTableInfo} sx={tooltip}>
              <InfoIcon />
            </Tooltip>
          </FormControl>
        )}
        <SubmitButton />
      </FormControl>
    </form>
  );
};
