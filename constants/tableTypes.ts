import { TTableType } from "@/types/tableType";

export const supportedTypes: TTableType[] = [
  "football",
  "basketball",
  "volley",
  "tennis",
  "custom",
];

export const prefixedOptions = supportedTypes.filter(
  (type) => type !== "custom",
);
