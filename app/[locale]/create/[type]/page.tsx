import { createTable } from "@/app/actions/create";
import { TTableTape, supportedTypes } from "@/types/tableType";
import { getUserTables } from "@/utils/tables";
import {
  Box,
  FormControl,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { getTranslations } from "next-intl/server";
import Form from "next/form";
import { SearchButton } from "../../components/SubmitButton/SubmitButton.client";

export async function generateStaticParams() {
  return supportedTypes.map((type) => ({ type }));
}

export async function generateMetadata({ params }: ICreateTable) {
  const t = await getTranslations(),
    { type } = await params;

  return {
    title: `${t("siteName")} | ${t(`create.${type}`)}`,
    description: t(`create.meta.descriptions.${type}`),
    openGraph: {
      title: `${t("siteName")} | ${t(`create.${type}`)}`,
      description: t(`create.meta.descriptions.${type}`),
    },
  };
}

interface ICreateTable {
  readonly params: Promise<{ type: TTableTape }>;
}

export default async function CreateTable({ params }: ICreateTable) {
  const { type } = await params,
    t = await getTranslations(),
    tables = await getUserTables();

  //TODO: Move code to "components" for eslint

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        paddingTop: "16px",
        alignItems: "center",
      }}
    >
      <Typography fontSize="20px" textAlign="center">
        {t(`create.${type}`)}
      </Typography>

      <Form action={createTable}>
        <FormControl
          size="small"
          sx={{
            marginY: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <TextField
            label={t("create.new.type")}
            name="type"
            required
            slotProps={{
              htmlInput: { readOnly: true },
            }}
            value={t(`supportedTables.${type}`).toLocaleLowerCase()}
            variant="outlined"
          />

          <TextField
            label={t("create.new.name")}
            name="leagueName"
            required
            variant="outlined"
          />

          <TextField
            label={t("create.new.season")}
            name="season"
            required
            variant="outlined"
          />

          {Boolean(tables.length) && (
            <Select name="groupedWith">
              {tables.map((table) => (
                <MenuItem
                  key={table.id}
                  sx={{ fontSize: "14px" }}
                  value={table.id}
                >
                  {`${table.name}-${table.season}`}
                </MenuItem>
              ))}
            </Select>
          )}

          <SearchButton />
        </FormControl>
      </Form>
    </Box>
  );
}
